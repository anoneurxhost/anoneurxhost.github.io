import SectionHeading from "./components/SectionHeading";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { Cmd } from "./docs/DocsKit";
import { docPath } from "./docs/registry";
import { INSTALL_CMD } from "./docs/guides/GettingStarted";

const guides = [
  { slug: "installation", title: "Installation", desc: "Requirements, firewall ports, and what the installer does." },
  { slug: "first-connection", title: "First connection", desc: "Create your account on the server and sign in." },
  { slug: "configuration", title: "Configuration", desc: "Change the IP, port or certificate; where files live." },
  { slug: "updating", title: "Updating", desc: "Move to the latest signed release." },
  { slug: "uninstalling", title: "Uninstalling", desc: "Remove the agent and its data completely." },
  { slug: "troubleshooting", title: "Troubleshooting", desc: "Connection, certificate and sign-in fixes." },
];

const ConnectAgent = () => (
  <div className="flex flex-col">
    <section className="relative px-4 pb-16 pt-20 sm:pb-24 sm:pt-28">
      <div className="container-responsive">
        <SectionHeading
          eyebrow="Agent"
          title="Install the Black Link Agent."
          description="One command connects your Linux server to Black Link. Your browser then talks to the server directly — nothing in between."
        />

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-violet-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold text-slate-900">Run on your server</p>
          <Cmd label="Install">{INSTALL_CMD}</Cmd>
          <Cmd label="Then create your account">sudo blacklink</Cmd>
          <p className="mt-5 flex items-start gap-2 text-sm text-slate-500">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            Every release is signed with the Anoneurx release key. The installer checks the signature before installing
            anything and stops if it doesn't match.
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Needs a 64-bit (x86_64) Linux server with systemd, a public IP, and ports 8443 and 80 open.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <Link
              key={g.slug}
              to={docPath(g.slug)}
              className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md"
            >
              <h3 className="flex items-center justify-between text-base font-semibold text-slate-900 group-hover:text-violet-800">
                {g.title}
                <ArrowRight className="h-4 w-4 text-violet-500 opacity-0 transition-opacity group-hover:opacity-100" />
              </h3>
              <p className="mt-2 text-sm text-slate-500">{g.desc}</p>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/blacklink/docs"
            className="inline-flex items-center gap-2 font-semibold text-violet-600 transition-colors hover:text-violet-500"
          >
            All documentation <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="https://auth.anoneurx.com/blacklink"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-slate-950 px-6 font-semibold text-white shadow-lg shadow-violet-500/20 transition-all hover:bg-violet-700"
          >
            Sign in to your server <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default ConnectAgent;
