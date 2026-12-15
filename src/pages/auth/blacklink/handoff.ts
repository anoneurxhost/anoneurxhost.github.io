/**
 * Hands a Black Link session from this site's sign-in page to the dashboard at
 * blacklink.anoneurx.com (repo: blacklinksetups.github.io).
 *
 * Writes a single-use cookie scoped to `.anoneurx.com` with a 60-second
 * lifetime; the dashboard reads it once on load and deletes it, keeping the
 * session in memory only. Cookies ignore ports, so this also works between
 * localhost dev servers.
 *
 * Keep the format in sync with src/handoff.ts in blacklinksetups.github.io.
 */

export const HANDOFF_COOKIE = "bl_handoff";

/** Where the dashboard lives. Override with VITE_BLACKLINK_DASHBOARD_URL (e.g. http://localhost:5174/). */
export const DASHBOARD_URL: string =
  (import.meta.env.VITE_BLACKLINK_DASHBOARD_URL as string | undefined) ?? "https://blacklink.anoneurx.com/";

export type HandoffSession = {
  user: string;
  server: { name: string; host: string; username: string; port: number };
  /** Console backend session token; null in demo mode. */
  token: string | null;
  /** Epoch ms after which the dashboard ignores the handoff. */
  exp: number;
};

const cookieDomain = (): string => {
  const host = window.location.hostname;
  return host === "anoneurx.com" || host.endsWith(".anoneurx.com") ? "; Domain=.anoneurx.com" : "";
};

/** Only same-site paths like "/firewall" may be used as a return target. */
const safeReturnPath = (path: string | null): string =>
  path && path.startsWith("/") && !path.startsWith("//") && !path.includes("\\") ? path : "/";

/** Write the handoff cookie and send the browser to the dashboard. */
export const handOffToDashboard = (session: Omit<HandoffSession, "exp">, returnPath: string | null) => {
  const payload: HandoffSession = { ...session, exp: Date.now() + 60_000 };
  const value = encodeURIComponent(btoa(JSON.stringify(payload)));
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${HANDOFF_COOKIE}=${value}; Path=/; Max-Age=60; SameSite=Lax${secure}${cookieDomain()}`;
  window.location.assign(new URL(safeReturnPath(returnPath), DASHBOARD_URL).toString());
};
