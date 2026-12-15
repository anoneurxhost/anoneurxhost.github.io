import { Outlet, useLocation } from "react-router-dom";
import RouteSEO from "@/components/RouteSEO";
import ConnectSiteNav from "./ConnectSiteNav";
import ConnectSiteFooter from "./ConnectSiteFooter";

const CONSOLE_PREFIXES = [
  "/blacklink/dashboard",
  "/blacklink/auth",
];

const isConsolePath = (pathname: string) =>
  CONSOLE_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"));

const ConnectSiteLayout = () => {
  const { pathname } = useLocation();
  const isConsole = isConsolePath(pathname);
  const isHome = pathname === "/blacklink";

  if (isConsole) return <Outlet />;

  // The public Black Link site uses one light lavender theme on every page.
  return (
    <div className="bl-light">
      <div className="relative min-h-screen bg-[#f7f5fd] text-slate-900">
        {/* Ambient lavender / pink wash (the home page has its own hero image instead). */}
        <div className={`pointer-events-none fixed inset-0 -z-10 ${isHome ? "hidden" : ""}`} aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(167,139,250,0.22),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(244,114,182,0.12),transparent_55%)]" />
        </div>

        <div className="relative z-10 flex min-h-screen flex-col">
          <RouteSEO />
          <ConnectSiteNav dark={false} tone="violet" />
          <main className="flex-1">
            <Outlet />
          </main>
          <ConnectSiteFooter dark={false} />
        </div>
      </div>
    </div>
  );
};

export default ConnectSiteLayout;