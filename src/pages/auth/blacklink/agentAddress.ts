/**
 * Turns what the operator types as "server address" into the agent's HTTPS
 * origin. Accepted forms:
 *
 *   203.0.113.5/32        the "Public CIDR" printed by `sudo blacklink`
 *   203.0.113.5           a bare IP or hostname
 *   203.0.113.5:9443      with a port
 *   [2001:db8::1]:9443    IPv6 with a port (bare IPv6 and /128 also work)
 *   https://host:9443     a full origin
 *
 * Only HTTPS is allowed: credentials and the session token must never cross
 * the network in clear text. (Plain http is accepted for a loopback agent
 * while developing over http://localhost.)
 */

/** Port the agent's console listens on when the address gives none. */
export const DEFAULT_AGENT_PORT: number = (() => {
  const raw = Number(import.meta.env.VITE_AGENT_PORT);
  return Number.isInteger(raw) && raw > 0 && raw < 65536 ? raw : 8443;
})();

export interface AgentAddress {
  /** Host as shown to the user (IPv6 without brackets). */
  host: string;
  port: number;
  /** e.g. https://203.0.113.5:8443 — every request goes here and nowhere else. */
  origin: string;
  /** Loopback, RFC 1918, CGNAT or IPv6 ULA/link-local address. */
  isPrivate: boolean;
}

export type ParseResult = { ok: true; value: AgentAddress } | { ok: false; error: string };

const IPV4 = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
const HOSTNAME = /^(?=.{1,253}$)[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i;

const isIPv6 = (h: string) => {
  if (!h.includes(":") || !/^[0-9a-f:.]+$/i.test(h)) return false;
  try {
    new URL(`https://[${h}]/`);
    return true;
  } catch {
    return false;
  }
};

const isLoopbackHost = (h: string) =>
  h === "localhost" || h === "::1" || /^127\./.test(h);

const isPrivateHost = (h: string): boolean => {
  if (isLoopbackHost(h)) return true;
  if (IPV4.test(h)) {
    const [a, b] = h.split(".").map(Number);
    return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254);
  }
  const l = h.toLowerCase();
  return /^f[cd]/.test(l) || /^fe[89ab]/.test(l);
};

const fail = (error: string): ParseResult => ({ ok: false, error });

export function parseAgentAddress(input: string): ParseResult {
  const raw = input.trim();
  if (!raw) return fail("Enter the server address.");
  if (/\s/.test(raw)) return fail("The address can't contain spaces.");

  let scheme: "https" | "http" = "https";
  let rest = raw;

  const schemeMatch = /^([a-z][a-z0-9+.-]*):\/\//i.exec(raw);
  if (schemeMatch) {
    const s = schemeMatch[1].toLowerCase();
    if (s !== "https" && s !== "http") return fail("Use an https:// address.");
    scheme = s;
    let url: URL;
    try {
      url = new URL(raw);
    } catch {
      return fail("That address isn't valid.");
    }
    if (url.username || url.password) return fail("Don't put credentials in the address.");
    if ((url.pathname && url.pathname !== "/") || url.search || url.hash) {
      return fail("Enter only the server address, without a path.");
    }
    rest = url.host;
  }

  // A CIDR suffix is fine as long as it names exactly one address.
  const cidr = /^(.+)\/(\d{1,3})$/.exec(rest);
  if (cidr) {
    const bits = Number(cidr[2]);
    const base = cidr[1].replace(/^\[|\]$/g, "");
    if (IPV4.test(base)) {
      if (bits !== 32) return fail(`/${bits} is a range of addresses. Enter the server's own address (/32).`);
    } else if (isIPv6(base)) {
      if (bits !== 128) return fail(`/${bits} is a range of addresses. Enter the server's own address (/128).`);
    } else {
      return fail("A /prefix only goes after an IP address.");
    }
    rest = base;
  }

  let host: string;
  let portText: string | null = null;
  const bracketed = /^\[([^\]]+)\](?::(\d+))?$/.exec(rest);
  if (bracketed) {
    host = bracketed[1];
    portText = bracketed[2] ?? null;
    if (!isIPv6(host)) return fail("That IPv6 address isn't valid.");
  } else if (isIPv6(rest)) {
    host = rest;
  } else {
    const i = rest.lastIndexOf(":");
    host = i === -1 ? rest : rest.slice(0, i);
    portText = i === -1 ? null : rest.slice(i + 1);
    if (!IPV4.test(host) && !HOSTNAME.test(host)) return fail("That isn't a valid IP address or hostname.");
  }
  host = host.toLowerCase();

  let port = DEFAULT_AGENT_PORT;
  if (portText !== null) {
    if (!/^\d{1,5}$/.test(portText)) return fail("The port must be a number.");
    port = Number(portText);
    if (port < 1 || port > 65535) return fail("The port must be between 1 and 65535.");
  } else if (schemeMatch) {
    port = scheme === "https" ? 443 : 80;
  }

  if (scheme === "http") {
    const devPage = window.location.protocol === "http:";
    if (!(devPage && isLoopbackHost(host))) {
      return fail("The connection must use HTTPS so your password and session stay encrypted.");
    }
  }

  const hostForUrl = host.includes(":") ? `[${host}]` : host;
  let origin: string;
  try {
    origin = new URL(`${scheme}://${hostForUrl}:${port}`).origin;
  } catch {
    return fail("That address isn't valid.");
  }
  if (host === "anoneurx.com" || host.endsWith(".anoneurx.com")) {
    return fail("That's an Anoneurx address. Enter your own server's address.");
  }

  return { ok: true, value: { host, port, origin, isPrivate: isPrivateHost(host) } };
}

/** Short form for display and for the remembered-servers list. */
export const formatAgentAddress = (a: Pick<AgentAddress, "host" | "port">): string => {
  const h = a.host.includes(":") ? `[${a.host}]` : a.host;
  return a.port === DEFAULT_AGENT_PORT ? h : `${h}:${a.port}`;
};
