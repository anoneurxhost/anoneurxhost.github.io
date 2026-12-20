import React, { useMemo, useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useUserContext } from "@/contexts/UserContext";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";
import { apiClient } from "@/services/apiClient";
import { ArrowLeft, ChevronLeft, Loader2, ShieldCheck } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import SEO from "@/components/SEO";
import logoSvg from "@/assets/logo.jpeg";
import { LoginComponent } from "./LoginComponent";
import { SignupComponent } from "./SignupComponent";
import { ConnectAuth } from "./ConnectAuth";
import AuthWaves from "./AuthWaves";

type Mode =
  | "login"
  | "signup"
  | "blacklink"
  | "forgot"
  | "verify"
  | "reset";
const MODES: Mode[] = [
  "login",
  "signup",
  "blacklink",
  "forgot",
  "verify",
  "reset",
];

const fieldClass =
  "bg-white/[0.06] border-white/15 text-white placeholder:text-gray-500 h-11 focus-visible:ring-offset-0";

import { trackAuth } from "@/lib/analytics";

const Auth = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawMode = searchParams.get("mode") as Mode | null;
  const mode: Mode = rawMode && MODES.includes(rawMode) ? rawMode : "login";
  const redirectTo = searchParams.get("redirect");

  const { updateLoginHistory } = useUserContext();
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [forgotForm, setForgotForm] = useState({
    email: "",
    code: "",
    password: "",
    confirm: "",
  });

  const setMode = (next: Mode) => {
    setError(null);
    const params = new URLSearchParams(searchParams);
    trackAuth("mode_switch", { to: next });
    params.set("mode", next);
    setSearchParams(params, { replace: false });
  };

  const brandName = useMemo(() => {
    const path = window.location.pathname.toLowerCase();
    if (path.includes("blackwall")) return "Black Wall";
    return "Anoneurx";
  }, []);

  useEffect(() => {
    trackAuth("view", { mode });
  }, [mode]);

  const finishLogin = (data: any, emailInput?: string, nameInput?: string) => {
    const roles = data.roles || (data.role ? [data.role] : ["user"]);
    const user = {
      _id: data._id,
      anxId: data.anxId,
      programIds: data.programIds,
      initials: data.initials,
      email: data.email ?? emailInput ?? "",
      name: data.name ?? nameInput ?? emailInput ?? "User",
      role: data.role ?? roles[0],
      roles,
      ...(data.memberships ? { memberships: data.memberships } : {}),
    };
    trackAuth("success", { mode });
    login(user, data.token);
    updateLoginHistory(user.email);
    toast({ title: "Welcome back", description: `Signed in as ${user.name}.` });
    navigate(redirectTo ? decodeURIComponent(redirectTo) : "/dashboard");
  };

  const handleLoginSubmit = async ({
    email,
    password,
    keepSignedIn,
  }: {
    email: string;
    password?: string;
    keepSignedIn?: boolean;
  }) => {
    setError(null);
    setLoading(true);
    try {
      // Demo accounts exist only under `npm run dev`. Builds drop this import, so neither
      // the accounts nor their passwords are published.
      const demoAccounts = import.meta.env.DEV ? (await import("./demoAccounts")).DEMO_ACCOUNTS : [];
      const demoAccount = demoAccounts.find(
        (account) => account.email.toLowerCase() === email.toLowerCase() && account.password === password
      );
      if (demoAccount) {
        finishLogin(
          {
            _id: `demo-${demoAccount.label.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`,
            anxId: demoAccount.anxId,
            programIds: demoAccount.programIds,
            email: demoAccount.email,
            name: demoAccount.name,
            token: "demo-token",
            roles: demoAccount.roles,
            memberships: demoAccount.memberships,
          },
          email
        );
        return;
      }
      const data = await apiClient.post<any>("/auth/login", {
        email,
        password,
        remember: keepSignedIn,
      });
      if (!data?.token) throw new Error(data?.message || "Invalid email or password.");
      trackAuth("login_submit", { mode: "login" });
      finishLogin(data, email);
    } catch (err: any) {
      const msg = err?.message || "Invalid email or password.";
      trackAuth("failure", { mode: "login" });
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSignupSubmit = async ({
    email,
    password,
    name,
  }: {
    email: string;
    password: string;
    name: string;
  }) => {
    setError(null);
    setLoading(true);
    try {
      await apiClient.post("/auth/signup", { name, email, password });
      trackAuth("signup_success", { mode: "signup" });
      toast({ title: "Account created", description: "Check your inbox for a verification code." });
    } catch (err: any) {
      const msg = err?.message || "Failed to create account.";
      trackAuth("failure", { mode: "signup" });
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifySubmit = async ({ email, code }: { email: string; code: string }) => {
    setError(null);
    setLoading(true);
    try {
      await apiClient.post("/auth/verify", { email, code });
      toast({ title: "Verified", description: "Your email is confirmed." });
      setMode("login");
    } catch (err: any) {
      const msg = err?.message || "Verification failed.";
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await apiClient.post("/auth/forgot-password", { email: forgotForm.email });
      toast({ title: "Code sent", description: `We emailed a code to ${forgotForm.email}.` });
      setMode("verify");
    } catch (err: any) {
      setError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (forgotForm.password !== forgotForm.confirm) {
      setError("Passwords do not match.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await apiClient.post("/auth/reset-password", {
        email: forgotForm.email,
        code: forgotForm.code,
        password: forgotForm.password,
      });
      toast({ title: "Password updated", description: "You can sign in with your new password." });
      setMode("login");
    } catch (err: any) {
      setError(err?.message || "Failed to reset password.");
    } finally {
      setLoading(false);
    }
  };

  const handleSocial = async (provider: "github" | "google" | "microsoft") => {
    trackAuth("oauth_start", { provider });
    try {
      const data = await apiClient.get<{ url?: string }>(`/auth/oauth/${provider}`);
      if (data?.url) {
        window.location.href = data.url;
        return;
      }
      throw new Error("No redirect URL returned.");
    } catch {
      toast({
        title: `${provider[0].toUpperCase()}${provider.slice(1)} sign-in`,
        description: "This provider isn't configured yet.",
        variant: "destructive",
      });
    }
  };

  return (
    <PageTransition>
      <SEO noindex />
      <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4 py-20">
        {/* slow waving navy / violet / magenta background */}
        <AuthWaves />

        <button
          type="button"
          onClick={() => (window.history.length > 1 ? navigate(-1) : navigate(mode === "blacklink" ? "/blacklink" : "/"))}
          className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] py-2 pl-3 pr-4 text-sm text-white/80 backdrop-blur-md transition-colors hover:bg-white/[0.07] hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>

        <div className="w-full max-w-[440px]">
          {(mode === "login" || mode === "blacklink") && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 text-center"
            >
              <h1 className="text-[30px] font-medium tracking-tight text-white sm:text-[34px]">Yooo, welcome back!</h1>
            </motion.div>
          )}

          <div className="glass backdrop-blur-2xl bg-white/[0.04] border border-white/10 rounded-2xl shadow-2xl px-7 py-9 sm:px-10">
            {mode === "login" && (
              <LoginComponent
                brandName={brandName}
                loading={loading}
                error={error}
                onNavigateToSignup={() => setMode("signup")}
                onNavigateToForgot={() => setMode("forgot")}
                onSubmitLogin={handleLoginSubmit}
                onSocialLogin={handleSocial}
              />
            )}

            {mode === "signup" && (
              <SignupComponent
                brandName={brandName}
                loading={loading}
                error={error}
                onNavigateToLogin={() => setMode("login")}
                onSubmitSignup={handleSignupSubmit}
                onVerifyCode={handleVerifySubmit}
              />
            )}

            {mode === "blacklink" && <ConnectAuth />}

            {mode === "forgot" && (
              <div>
                <div className="flex flex-col items-center justify-center text-center mb-6">
                  <img src={logoSvg} alt="Anoneurx" className="w-16 h-16 object-contain mb-2" />
                  <div className="text-xl font-brand tracking-wider text-white font-semibold">{brandName}</div>
                </div>

                <h1 className="text-2xl font-semibold text-white mb-1.5">Reset password</h1>
                <p className="text-sm text-gray-400 mb-7">Enter your email and we'll send a verification code.</p>

                <form onSubmit={handleForgotSubmit} className="space-y-4">
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={forgotForm.email}
                    onChange={(e) => setForgotForm({ ...forgotForm, email: e.target.value })}
                    required
                    className={fieldClass}
                  />

                  {error && <p className="text-sm text-red-400">{error}</p>}

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-11 bg-blue-600 hover:bg-blue-500 text-white font-medium"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Send code"}
                  </Button>
                </form>
              </div>
            )}

            {mode === "verify" && (
              <div>
                <div className="flex flex-col items-center justify-center text-center mb-6">
                  <img src={logoSvg} alt="Anoneurx" className="w-16 h-16 object-contain mb-2" />
                  <div className="text-xl font-brand tracking-wider text-white font-semibold">{brandName}</div>
                </div>

                <h1 className="text-2xl font-semibold text-white mb-1.5">Verify your email</h1>
                <p className="text-sm text-gray-400 mb-7">Enter the 6-digit code we sent to your inbox.</p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleVerifySubmit({ email: forgotForm.email, code: forgotForm.code });
                  }}
                  className="space-y-4"
                >
                  <div className="flex justify-center py-2">
                    <InputOTP
                      maxLength={6}
                      value={forgotForm.code}
                      onChange={(v) => setForgotForm({ ...forgotForm, code: v })}
                    >
                      <InputOTPGroup>
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                          <InputOTPSlot key={i} index={i} className="border-white/15 text-white h-11 w-11" />
                        ))}
                      </InputOTPGroup>
                    </InputOTP>
                  </div>

                  {error && <p className="text-sm text-red-400 text-center">{error}</p>}

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-11 bg-blue-600 hover:bg-blue-500 text-white font-medium"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify"}
                  </Button>
                </form>
              </div>
            )}

            {mode === "reset" && (
              <div>
                <div className="flex flex-col items-center justify-center text-center mb-6">
                  <img src={logoSvg} alt="Anoneurx" className="w-16 h-16 object-contain mb-2" />
                  <div className="text-xl font-brand tracking-wider text-white font-semibold">{brandName}</div>
                </div>

                <h1 className="text-2xl font-semibold text-white mb-1.5">New password</h1>
                <p className="text-sm text-gray-400 mb-7">Choose a strong password you haven't used before.</p>

                <form onSubmit={handleResetSubmit} className="space-y-4">
                  <Input
                    type="password"
                    placeholder="New password"
                    value={forgotForm.password}
                    onChange={(e) => setForgotForm({ ...forgotForm, password: e.target.value })}
                    required
                    className={fieldClass}
                  />
                  <Input
                    type="password"
                    placeholder="Confirm new password"
                    value={forgotForm.confirm}
                    onChange={(e) => setForgotForm({ ...forgotForm, confirm: e.target.value })}
                    required
                    className={fieldClass}
                  />

                  {error && <p className="text-sm text-red-400">{error}</p>}

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-11 bg-blue-600 hover:bg-blue-500 text-white font-medium"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Update password"}
                  </Button>
                </form>
              </div>
            )}
          </div>

          <p className="mt-7 flex items-center justify-center gap-1.5 text-xs text-white/60">
            <ShieldCheck className="h-3.5 w-3.5 text-white/70" />
            Protected by <span className="font-medium text-white/85">Astra Aegis</span>
            <span className="text-white/30">·</span>
            Powered by <span className="font-medium text-white/85">Anoneurx Identity</span>
          </p>

          <p className="mx-auto mt-4 max-w-xs text-center text-xs leading-relaxed text-white/45">
            You acknowledge that you read, and agree, to our{" "}
            <Link to="/terms" className="underline underline-offset-2 transition-colors hover:text-white/80">Terms of Service</Link> and our{" "}
            <Link to="/privacy" className="underline underline-offset-2 transition-colors hover:text-white/80">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </PageTransition>
  );
};

export default Auth;
