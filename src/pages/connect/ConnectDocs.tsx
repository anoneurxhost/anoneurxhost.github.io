import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, LayoutDashboard, Wrench } from "lucide-react";
import SectionHeading from "./components/SectionHeading";
import { Cmd } from "./docs/DocsKit";
import { DOCS, DOC_GROUPS, docPath } from "./docs/registry";
import { INSTALL_CMD } from "./docs/guides/GettingStarted";

const groupIcons = {
  "Getting started": BookOpen,
  "Using Black Link": LayoutDashboard,
  Operating: Wrench,
} as const;

const ConnectDocs = () => (
  <div className="flex flex-col">
    <section className="relative px-4 pb-16 pt-20 sm:pb-24 sm:pt-28">
      <div className="container-responsive">
        <SectionHeading
          eyebrow="Docs"
          title="Documentation."
          description="Install Black Link on your server, sign in, and manage it from your browser — over a direct, encrypted connection."
        />

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-violet-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-700">Quick start</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900">Up and running in two commands</h2>
          <p className="mt-2 text-sm text-slate-500">On your Linux server: install, then create your account.</p>
          <Cmd label="On your server">{`${INSTALL_CMD}\nsudo blacklink`}</Cmd>
          <p className="mt-4 text-sm text-slate-500">
            Then sign in with the address, username and password it prints.{" "}
            <Link to={docPath("installation")} className="font-medium text-violet-700 hover:underline">
              Full installation guide
            </Link>
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {DOC_GROUPS.map((group) => {
            const Icon = groupIcons[group];
            return (
              <div key={group} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-violet-700" />
                  <h3 className="text-lg font-semibold text-slate-900">{group}</h3>
                </div>
                <ul className="mt-4 space-y-1">
                  {DOCS.filter((d) => d.group === group).map((d) => (
                    <li key={d.slug}>
                      <Link
                        to={docPath(d.slug)}
                        className="group -mx-2 block rounded-lg px-2 py-2 transition-colors hover:bg-violet-50"
                      >
                        <span className="flex items-center justify-between text-sm font-medium text-slate-800 group-hover:text-violet-800">
                          {d.title}
                          <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                        </span>
                        <span className="mt-0.5 block text-xs leading-5 text-slate-500">{d.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-slate-500">
          How it's built and why it's safe:{" "}
          <Link to="/blacklink/how-it-works" className="font-medium text-violet-700 hover:underline">
            How it works
          </Link>{" "}
          ·{" "}
          <Link to="/blacklink/security" className="font-medium text-violet-700 hover:underline">
            Security
          </Link>
        </p>
      </div>
    </section>
  </div>
);

export default ConnectDocs;
