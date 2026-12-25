import { ComponentType, useEffect } from "react";
import { Link, Navigate, NavLink, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { DOCS, DOC_GROUPS, docPath } from "./registry";
import { FirstConnection, Installation, Introduction } from "./guides/GettingStarted";
import { Account, DashboardGuide, TwoFactor } from "./guides/Using";
import { CliReference, Configuration, Troubleshooting, Uninstalling, Updating } from "./guides/Operating";

const BODIES: Record<string, ComponentType> = {
  introduction: Introduction,
  installation: Installation,
  "first-connection": FirstConnection,
  dashboard: DashboardGuide,
  "two-factor": TwoFactor,
  account: Account,
  configuration: Configuration,
  updating: Updating,
  uninstalling: Uninstalling,
  troubleshooting: Troubleshooting,
  cli: CliReference,
};

const Sidebar = () => (
  <nav aria-label="Documentation" className="space-y-6">
    {DOC_GROUPS.map((group) => (
      <div key={group}>
        <p className="px-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400">{group}</p>
        <ul className="mt-2 space-y-0.5">
          {DOCS.filter((d) => d.group === group).map((d) => (
            <li key={d.slug}>
              <NavLink
                to={docPath(d.slug)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-1.5 text-sm transition-colors ${
                    isActive
                      ? "bg-violet-100 font-medium text-violet-800"
                      : "text-slate-600 hover:bg-white hover:text-slate-900"
                  }`
                }
              >
                {d.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </nav>
);

const ConnectDocPage = () => {
  const { slug = "" } = useParams();
  const { hash } = useLocation();
  const index = DOCS.findIndex((d) => d.slug === slug);
  const doc = DOCS[index];
  const Body = BODIES[slug];

  // Land on the anchor when one is given, otherwise at the top of the page.
  useEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [slug, hash]);

  if (!doc || !Body) return <Navigate to="/blacklink/docs" replace />;

  const prev = DOCS[index - 1];
  const next = DOCS[index + 1];

  return (
    <div className="px-4 pb-20 pt-10 sm:pt-14">
      <div className="container-responsive grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <Sidebar />
          </div>
        </aside>

        <article className="min-w-0 max-w-3xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-slate-500">
            <Link to="/blacklink/docs" className="hover:text-violet-700">
              Docs
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span>{doc.group}</span>
          </nav>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{doc.title}</h1>
          <p className="mt-3 text-lg text-slate-500">{doc.description}</p>

          <details className="mt-6 rounded-xl border border-slate-200 bg-white p-4 lg:hidden">
            <summary className="cursor-pointer text-sm font-medium text-slate-700">All guides</summary>
            <div className="mt-4">
              <Sidebar />
            </div>
          </details>

          <div className="mt-8">
            <Body />
          </div>

          <div className="mt-16 grid gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2">
            {prev ? (
              <Link
                to={docPath(prev.slug)}
                className="group rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-violet-300"
              >
                <span className="flex items-center gap-1 text-xs text-slate-500">
                  <ArrowLeft className="h-3 w-3" /> Previous
                </span>
                <span className="mt-1 block font-medium text-slate-900 group-hover:text-violet-700">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                to={docPath(next.slug)}
                className="group rounded-xl border border-slate-200 bg-white p-4 text-right transition-colors hover:border-violet-300"
              >
                <span className="flex items-center justify-end gap-1 text-xs text-slate-500">
                  Next <ArrowRight className="h-3 w-3" />
                </span>
                <span className="mt-1 block font-medium text-slate-900 group-hover:text-violet-700">{next.title}</span>
              </Link>
            )}
          </div>
        </article>
      </div>
    </div>
  );
};

export default ConnectDocPage;
