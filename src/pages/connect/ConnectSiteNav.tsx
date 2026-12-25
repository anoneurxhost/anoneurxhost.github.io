import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import blacklinkLogo from "@/assets/blacklink/logo.svg";

interface NavChild {
  label: string;
  to: string;
  description?: string;
}

interface NavGroup {
  label: string;
  to: string;
  children?: NavChild[];
}

interface ConnectSiteNavProps {
  dark: boolean;
  /** "violet" gives the dashboard button the dark ink look of the home page hero. */
  tone?: "blue" | "violet";
}

const groups: NavGroup[] = [
  {
    label: "Product",
    to: "/blacklink",
    children: [
      { label: "Overview", to: "/blacklink" },
      { label: "Features", to: "/blacklink/features" },
      { label: "How It Works", to: "/blacklink/how-it-works" },
      { label: "Connect Agent", to: "/blacklink/agent" },
      { label: "Changelog", to: "/blacklink/changelog" },
    ],
  },
  {
    label: "Security",
    to: "/blacklink/security",
  },
  {
    label: "Docs",
    to: "/blacklink/docs",
    children: [
      { label: "All docs", to: "/blacklink/docs" },
      { label: "Installation", to: "/blacklink/docs/installation" },
      { label: "First connection", to: "/blacklink/docs/first-connection" },
      { label: "Using the dashboard", to: "/blacklink/docs/dashboard" },
      { label: "Troubleshooting", to: "/blacklink/docs/troubleshooting" },
    ],
  },
  {
    label: "Pricing",
    to: "/blacklink/pricing",
  },
  {
    label: "Status",
    to: "/blacklink/status",
  },
];

const linkBase =
  "relative rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60";
/** Current page: violet text with a short pink underline, matching the page accents. */
const linkActive =
  "text-violet-700 after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-pink-400 dark:text-white";

const ConnectSiteNav = ({ dark, tone = "blue" }: ConnectSiteNavProps) => {
  const ctaClass =
    tone === "violet"
      ? "bg-slate-950 text-white shadow-lg shadow-violet-500/20 hover:bg-violet-700"
      : "bg-slate-950 text-white shadow-lg shadow-violet-500/20 hover:bg-violet-700";
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    if (!openGroup) return;
    const panel = document.querySelector<HTMLElement>(`[data-dropdown-panel="${openGroup}"]`);
    const onDocClick = (e: MouseEvent) => {
      if (!panel || !panel.contains(e.target as Node)) {
        setOpenGroup(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenGroup(null);
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [openGroup]);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#f7f5fd]/75 shadow-[0_1px_0_rgba(124,58,237,0.08),0_8px_24px_-16px_rgba(124,58,237,0.25)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/blacklink"
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60"
          aria-label="Anoneurx Black Link home"
        >
          <img
            src={blacklinkLogo}
            alt="Anoneurx Black Link logo"
            className={`h-9 w-9 object-contain brightness-0 ${dark ? "invert" : ""}`}
          />
        </Link>

        {/* Desktop groups */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Black Link navigation">
          {groups.map((g) =>
            g.children ? (
              <div key={g.label} className="relative" data-dropdown-panel={g.label}>
                <button
                  type="button"
                  onClick={() => setOpenGroup(openGroup === g.label ? null : g.label)}
                  aria-expanded={openGroup === g.label}
                  aria-haspopup="true"
                  className={`${linkBase} inline-flex items-center gap-1 ${openGroup === g.label ? "text-slate-950" : ""}`}
                >
                  {g.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${openGroup === g.label ? "rotate-180" : ""}`}
                  />
                </button>
                {openGroup === g.label && (
                  <div className="absolute right-0 top-full w-64 pt-2">
                    <div className="rounded-xl border border-violet-100 bg-[#f7f5fd]/95 p-2 shadow-xl shadow-violet-500/10 backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0b0d]/95">
                      {g.children.map((c) => (
                        <NavLink
                          key={c.label}
                          to={c.to}
                          end={c.to === "/blacklink" || c.to === "/blacklink/docs"}
                          className={({ isActive }) =>
                            `block rounded-lg px-3 py-2.5 text-sm text-slate-600 transition-colors hover:bg-violet-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60 ${isActive ? "text-slate-900 dark:text-white" : ""}`
                          }
                          onClick={() => setOpenGroup(null)}
                        >
                          {c.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={g.label}
                to={g.to}
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? linkActive : ""}`
                }
              >
                {g.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="https://auth.anoneurx.com/blacklink"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60"
          >
            Sign In
          </Link>
          <Link
            to="https://blacklink.anoneurx.com/"
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-4 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 ${ctaClass}`}
          >
            Open Dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-violet-50 dark:text-slate-200 dark:hover:bg-white/[0.06] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-violet-100/70 bg-[#f7f5fd]/95 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#050506]/95 lg:hidden">
          <nav className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6" aria-label="Black Link mobile navigation">
            {groups.map((g) =>
              g.children ? (
                <div key={g.label} className="rounded-lg">
                  <button
                    type="button"
                    onClick={() => setMobileGroup(mobileGroup === g.label ? null : g.label)}
                    aria-expanded={mobileGroup === g.label}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-violet-50 dark:text-slate-200 dark:hover:bg-white/[0.06]"
                  >
                    {g.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${mobileGroup === g.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  {mobileGroup === g.label && (
                    <div className="mt-1 space-y-1 pl-3">
                      {g.children.map((c) => (
                        <Link
                          key={c.label}
                          to={c.to}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={g.label}
                  to={g.to}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-violet-50 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-white/[0.06] dark:hover:text-white"
                >
                  {g.label}
                </Link>
              )
            )}
            <div className="mt-4 flex flex-col gap-3 border-t border-violet-100 pt-4 dark:border-white/[0.06]">
              <Link
                to="https://auth.anoneurx.com/blacklink"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-violet-100 px-4 py-2.5 text-center text-sm font-semibold text-slate-900 hover:bg-violet-50 dark:border-white/10 dark:text-white dark:hover:bg-white/[0.06]"
              >
                Sign In
              </Link>
              <Link
                to="https://blacklink.anoneurx.com/"
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-4 py-2.5 text-center text-sm font-semibold ${ctaClass}`}
              >
                Open Dashboard
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default ConnectSiteNav;