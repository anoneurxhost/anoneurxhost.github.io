import React, { useMemo, useState } from "react";
import { Loader2, Eye, EyeOff, Lock, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { DEFAULT_AGENT_PORT, formatAgentAddress, parseAgentAddress } from "./blacklink/agentAddress";
import { loginToAgent } from "./blacklink/agentLogin";
import { handOffToDashboard } from "./blacklink/handoff";
import logoJpeg from "@/assets/blacklink/logo.svg";

/* Remembered server: address and username only, never the password or token. */
const REMEMBER_KEY = "blacklink:last-server";

const loadRemembered = (): { address: string; username: string } | null => {
  try {
    const v = JSON.parse(localStorage.getItem(REMEMBER_KEY) ?? "null");
    if (v && typeof v.address === "string" && typeof v.username === "string" && "value" in parseAgentAddress(v.address)) {
      return { address: v.address.slice(0, 300), username: v.username.slice(0, 64) };
    }
  } catch {
    /* ignore */
  }
  return null;
};

const USERNAME = /^[A-Za-z0-9._-]{1,64}$/;

const inputClass =
  "bg-white/[0.06] border-white/15 text-white placeholder:text-gray-500 h-11 focus-visible:ring-offset-0";

export const ConnectAuth = () => {
  const params = new URLSearchParams(window.location.search);
  // Page to reopen on the dashboard after sign-in (sent by blacklink.anoneurx.com).
  const returnPath = params.get("return");
  // Discover on the dashboard sends ?server=<ip> to sign in to another server.
  const serverParam = params.get("server");

  const remembered = useMemo(loadRemembered, []);
  const [address, setAddress] = useState(serverParam ?? remembered?.address ?? "");
  const [username, setUsername] = useState(serverParam ? "" : remembered?.username ?? "");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(Boolean(remembered));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unreachableOrigin, setUnreachableOrigin] = useState<string | null>(null);

  const parsed = useMemo(() => parseAgentAddress(address), [address]);

  const fail = (msg: string, origin: string | null = null) => {
    setError(msg);
    setUnreachableOrigin(origin);
  };

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);
    setUnreachableOrigin(null);

    if ("error" in parsed) return fail(parsed.error);
    const user = username.trim();
    if (!USERNAME.test(user)) return fail("Enter the username you set with sudo blacklink.");
    if (!password) return fail("Enter your password.");
    const otp = code.replace(/[\s-]/g, "");
    if (otp && !/^[A-Za-z0-9]{6,32}$/.test(otp)) return fail("That 2FA code doesn't look right.");

    const { host, port, origin } = parsed.value;
    setLoading(true);
    const result = await loginToAgent(origin, { host, port, username: user, password, ...(otp ? { code: otp } : {}) });
    setCode("");

    if ("message" in result) {
      setLoading(false);
      fail(result.message, result.status === 0 ? origin : null);
      toast.error(result.message);
      return;
    }

    try {
      if (remember) localStorage.setItem(REMEMBER_KEY, JSON.stringify({ address: formatAgentAddress({ host, port }), username: user }));
      else localStorage.removeItem(REMEMBER_KEY);
    } catch {
      /* storage unavailable */
    }
    setPassword("");

    handOffToDashboard(
      {
        demo: false,
        origin,
        token: result.session.token,
        server: { name: result.session.hostname || host, host, port, username: result.session.username },
      },
      returnPath
    );
  };

  return (
    <div className="w-full">
      {/* Header Logo */}
      <div className="flex flex-col items-center justify-center text-center mb-6">
        <img src={logoJpeg} alt="Black Link" className="w-16 h-16 object-contain mb-2" />
        <div className="text-xl font-brand tracking-wider text-white font-semibold">BLACK  L I NK</div>
      </div>

      <form onSubmit={handleConnect} noValidate className="space-y-4">
        {/* Server address */}
        <div className="space-y-1.5">
          <Label htmlFor="connect-ip" className="text-xs text-gray-400">
            Server address
          </Label>
          <Input
            id="connect-ip"
            type="text"
            placeholder="203.0.113.5/32"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value);
              setError(null);
            }}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            inputMode="url"
            className={`${inputClass} font-mono`}
          />
          {"value" in parsed ? (
            <p className="flex items-center gap-1.5 text-xs text-gray-500">
              <Lock className="w-3 h-3 shrink-0" />
              Connects directly to <span className="font-mono text-gray-300">{parsed.value.origin}</span>
            </p>
          ) : (
            <p className="text-xs text-gray-500">
              The Public CIDR shown by <code className="font-mono">sudo blacklink</code>. Add{" "}
              <code className="font-mono">:port</code> if the agent doesn't use {DEFAULT_AGENT_PORT}.
            </p>
          )}
          {"value" in parsed && parsed.value.isPrivate && (
            <p className="text-xs text-amber-400">
              Private network address: it only works from the same network, and your browser may ask to allow
              access to local devices.
            </p>
          )}
        </div>

        {/* Username */}
        <div className="space-y-1.5">
          <Label htmlFor="connect-username" className="text-xs text-gray-400">
            Username
          </Label>
          <Input
            id="connect-username"
            type="text"
            placeholder="admin"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError(null);
            }}
            autoComplete="username"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={64}
            className={inputClass}
          />
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <Label htmlFor="connect-password" className="text-xs text-gray-400">
            Password
          </Label>
          <div className="relative">
            <Input
              id="connect-password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(null);
              }}
              autoComplete="current-password"
              maxLength={1024}
              className={`${inputClass} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Second factor */}
        <div className="space-y-1.5">
          <Label htmlFor="connect-code" className="text-xs text-gray-400">
            2FA code <span className="text-gray-500">(only if you turned on 2FA)</span>
          </Label>
          <Input
            id="connect-code"
            type="text"
            placeholder="123456 or a recovery code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            autoComplete="one-time-code"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={40}
            className={`${inputClass} font-mono`}
          />
        </div>

        <label className="flex items-start gap-2.5 text-xs text-gray-400 cursor-pointer select-none">
          <Checkbox checked={remember} onCheckedChange={(v) => setRemember(v === true)} className="mt-0.5" />
          <span>
            Remember the address and username on this device.
            <span className="block text-gray-500">Your password is never saved.</span>
          </span>
        </label>

        {error && (
          <div role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-xs text-red-300 space-y-2">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
              <p className="font-medium">{error}</p>
            </div>
            {unreachableOrigin && (
              <ul className="list-disc pl-9 space-y-1 text-gray-300">
                <li>
                  The console is running: <code className="font-mono">sudo systemctl status blacklink-console</code>
                </li>
                <li>The port is open in the server's firewall and your cloud provider's security group.</li>
                <li>
                  The agent has an HTTPS certificate your browser trusts. Open{" "}
                  <a
                    href={`${unreachableOrigin}/healthz`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono underline break-all"
                  >
                    {unreachableOrigin}/healthz
                  </a>
                  : a certificate warning there means the browser doesn't trust it.
                </li>
              </ul>
            )}
          </div>
        )}

        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11 bg-blue-600 hover:bg-blue-500 text-white font-medium mt-2"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Connect Console"}
        </Button>
      </form>

      <p className="mt-4 text-center text-xs text-gray-500">
        Your browser talks to your server directly over HTTPS. No Anoneurx server sees your password or session.{" "}
        <button
          type="button"
          onClick={() => handOffToDashboard({ demo: true }, returnPath)}
          className="text-gray-300 underline hover:text-white"
        >
          Explore the demo
        </button>
      </p>
    </div>
  );
};

export default ConnectAuth;
