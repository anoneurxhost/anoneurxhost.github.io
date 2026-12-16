/**
 * Hands a Black Link session from this site's sign-in page to the dashboard at
 * blacklink.anoneurx.com (repo: blacklinksetups.github.io).
 *
 * The session travels in the URL fragment:
 *
 *   https://blacklink.anoneurx.com/<path>#bl=<base64url(JSON)>
 *
 * A fragment is never sent to any server (GitHub Pages, anoneurx.com or
 * anyone else) and never appears in a Referer header. The dashboard reads it
 * once, erases it from the address bar and history, and keeps the session in
 * memory only. It must arrive within 60 seconds.
 *
 * Keep the format in sync with src/handoff.ts in blacklinksetups.github.io.
 */

/** Where the dashboard lives. Override with VITE_BLACKLINK_DASHBOARD_URL (e.g. http://localhost:5174/). */
export const DASHBOARD_URL: string =
  (import.meta.env.VITE_BLACKLINK_DASHBOARD_URL as string | undefined) ?? "https://blacklink.anoneurx.com/";

export const HANDOFF_KEY = "bl";

export type HandoffSession =
  | {
      v: 2;
      demo: false;
      /** Agent's HTTPS origin, e.g. https://203.0.113.5:8443. */
      origin: string;
      /** Session token the agent issued at sign-in. */
      token: string;
      server: { name: string; host: string; port: number; username: string };
      exp: number;
    }
  | { v: 2; demo: true; exp: number };

type HandoffInput =
  | { demo: false; origin: string; token: string; server: { name: string; host: string; port: number; username: string } }
  | { demo: true };

/** Only same-site paths like "/firewall" may be used as a return target. */
const safeReturnPath = (path: string | null): string =>
  path && path.startsWith("/") && !path.startsWith("//") && !path.includes("\\") ? path : "/";

const toBase64Url = (text: string): string => {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

/** Send the browser to the dashboard with the session in the URL fragment. */
export const handOffToDashboard = (input: HandoffInput, returnPath: string | null) => {
  const payload: HandoffSession = { v: 2, ...input, exp: Date.now() + 60_000 } as HandoffSession;
  const url = new URL(safeReturnPath(returnPath), DASHBOARD_URL);
  url.hash = `${HANDOFF_KEY}=${toBase64Url(JSON.stringify(payload))}`;
  // replace(): the sign-in page (and the token) is not kept as a back-button entry.
  window.location.replace(url.toString());
};
