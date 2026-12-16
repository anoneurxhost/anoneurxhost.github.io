/**
 * Signs in directly to the operator's Black Link agent from the browser:
 * POST https://<server>:<port>/api/sessions. The password goes only to that
 * origin, over HTTPS; no Anoneurx server is involved.
 */

export interface LoginPayload {
  /** The address the operator entered; the agent records it in its audit log. */
  host: string;
  port: number;
  username: string;
  password: string;
  /** TOTP or recovery code, once the operator has enabled a second factor. */
  code?: string;
}

export interface AgentSession {
  token: string;
  username: string;
  /** Hostname the agent reports (may be empty). */
  hostname: string;
}

export type LoginOutcome =
  | { ok: true; session: AgentSession }
  | { ok: false; status: number; message: string };

const LOGIN_TIMEOUT_MS = 20_000;
const TOKEN_SHAPE = /^[A-Za-z0-9._~+/=-]{16,4096}$/;

async function errorMessage(res: Response): Promise<string> {
  try {
    const body: unknown = await res.json();
    if (body && typeof body === "object") {
      const b = body as { error?: unknown; message?: unknown };
      const m = typeof b.error === "string" ? b.error : typeof b.message === "string" ? b.message : "";
      if (m.trim()) return m.trim().slice(0, 300);
    }
  } catch {
    /* not JSON */
  }
  return `The server refused the sign-in (HTTP ${res.status}).`;
}

export async function loginToAgent(origin: string, payload: LoginPayload): Promise<LoginOutcome> {
  let res: Response;
  try {
    res = await fetch(`${origin}/api/sessions`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      mode: "cors",
      credentials: "omit", // no cookies: the session is the token the agent returns
      cache: "no-store",
      redirect: "error", // never follow the agent somewhere else
      referrerPolicy: "no-referrer",
      signal: AbortSignal.timeout(LOGIN_TIMEOUT_MS),
    });
  } catch (err) {
    const timedOut = err instanceof DOMException && err.name === "TimeoutError";
    return { ok: false, status: 0, message: timedOut ? "The server took too long to answer." : "Can't reach the server." };
  }

  if (!res.ok) {
    const message =
      res.status === 401
        ? "Wrong username, password or 2FA code."
        : res.status === 429
          ? "Too many sign-in attempts. Wait a minute, then try again."
          : await errorMessage(res);
    return { ok: false, status: res.status, message };
  }

  let body: { token?: unknown; username?: unknown; hostname?: unknown } | null = null;
  try {
    body = await res.json();
  } catch {
    /* handled below */
  }
  if (!body || typeof body.token !== "string" || !TOKEN_SHAPE.test(body.token)) {
    return { ok: false, status: res.status, message: "The server's answer wasn't a valid Black Link session." };
  }
  return {
    ok: true,
    session: {
      token: body.token,
      username: typeof body.username === "string" && body.username ? body.username : payload.username,
      hostname: typeof body.hostname === "string" ? body.hostname.slice(0, 253) : "",
    },
  };
}
