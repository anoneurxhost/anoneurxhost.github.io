import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Server,
  Terminal,
  HardDrive,
  Activity,
  Lock,
  Cpu,
  Network,
  Wrench,
  FileText,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import SectionHeading from "./components/SectionHeading";
import StackDiagram, { StackStep } from "./components/StackDiagram";
import CapabilityCard from "./components/CapabilityCard";
import ConnectionFlow, { type FlowStep } from "./components/ConnectionFlow";
import heroImage from "@/assets/blacklink/Dreamy Lavender Cloud Portal.png";

const flowSteps: FlowStep[] = [
  { title: "Connect Dashboard", description: "Your control center in the browser.", icon: Activity },
  { title: "Encrypted Connection", description: "TLS-secured tunnel between you and your server.", icon: Lock, tag: "TLS" },
  { title: "Connect Agent", description: "Lightweight server-side runtime. Self-hosted.", icon: Server },
  { title: "Linux Server", description: "The infrastructure you manage.", icon: Cpu },
];

const flowZones = [
  { label: "In your browser", span: 1 },
  { label: "In transit", span: 1 },
  { label: "On your server", span: 2 },
];

const capabilities = [
  { icon: Terminal, title: "Remote Terminal", description: "Full interactive server shell from your browser." },
  { icon: HardDrive, title: "File Management", description: "Manage server files without leaving Connect." },
  { icon: Activity, title: "System Monitoring", description: "CPU, memory, storage, network and uptime in one place." },
  { icon: Cpu, title: "Process Management", description: "Inspect and manage running processes." },
  { icon: Wrench, title: "Services", description: "Control system services directly from Connect." },
  { icon: FileText, title: "Logs", description: "Inspect and stream server logs." },
  { icon: Network, title: "Network", description: "Understand your server's network state." },
  { icon: ShieldCheck, title: "Security", description: "Authentication, permissions, encrypted sessions and auditability." },
];

const securitySteps: StackStep[] = [
  { id: "identity", title: "Identity", description: "Cryptographic server identity.", icon: Lock },
  { id: "auth", title: "Authentication", description: "Only authenticated clients manage the server.", icon: ShieldCheck },
  { id: "authorization", title: "Authorization", description: "Capability-based access control.", icon: ShieldCheck },
  { id: "session", title: "Encrypted Session", description: "All traffic protected in transit.", icon: Lock },
  { id: "agent2", title: "Connect Agent", description: "Runs on the user's server.", icon: Server },
  { id: "linux2", title: "Linux", description: "The underlying system.", icon: Cpu },
];

const howItSteps: StackStep[] = [
  { id: "install", title: "Install", description: "Install the Agent on the server.", icon: ArrowUpRight },
  { id: "identity2", title: "Identity", description: "The Agent establishes a cryptographic server identity.", icon: Lock },
  { id: "connect", title: "Connect", description: "The server establishes a secure connection.", icon: Network },
  { id: "authenticate", title: "Authenticate", description: "The user authenticates the server and session.", icon: ShieldCheck },
  { id: "manage", title: "Manage", description: "The dashboard communicates with the Agent.", icon: Activity },
  { id: "audit", title: "Audit", description: "Administrative actions can be tracked.", icon: FileText },
];

const ConnectLanding = () => (
  <div className="relative flex flex-col">
    {/* ===================== HERO ===================== */}
    <section
      className="relative -mt-16 flex min-h-[100svh] items-center overflow-hidden bg-[#ece8fb] bg-cover bg-[position:30%_center] px-4 pb-20 pt-36 lg:bg-center"
      style={{ backgroundImage: `url("${heroImage}")` }}
    >
      {/* On small screens the cloud sits behind the copy, so soften it for legibility. */}
      <div className="pointer-events-none absolute inset-0 bg-white/60 lg:hidden" aria-hidden="true" />

      <div className="container-responsive relative z-10 w-full">
        <div className="lg:ml-auto lg:w-[46%]">
          <MotionFadeUp>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-violet-700">
              Secure Infrastructure Management
            </p>
            <h1 className="mt-5 text-5xl font-extrabold leading-[0.95] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
              Access
              <br />
              without
              <br />
              <span className="inline-flex items-baseline gap-4 text-slate-950">
                risk.
                <span className="inline-flex items-center gap-1.5 self-center" aria-hidden="true">
                  <span className="h-2 w-5 rounded-sm bg-slate-950" />
                  <span className="h-2 w-5 rounded-sm bg-pink-400" />
                </span>
              </span>
            </h1>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-slate-700 sm:text-base">
              Manage Linux infrastructure from anywhere with Anoneurx Connect — the secure control layer between you
              and your servers.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <Link
                to="https://blacklink.anoneurx.com/"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-900 px-8 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-950 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60 sm:min-w-[13rem]"
              >
                Open Dashboard
              </Link>
              <Link
                to="/blacklink/agent"
                aria-label="Install the agent"
                title="Install Agent"
                className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-slate-900 text-slate-950 transition-colors hover:bg-slate-950 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60"
              >
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </div>
          </MotionFadeUp>
        </div>
      </div>

      <a
        href="#capabilities"
        aria-label="Scroll to capabilities"
        className="absolute bottom-8 right-8 hidden h-10 w-6 items-start justify-center rounded-full border border-slate-900/60 pt-2 lg:flex"
      >
        <span className="h-2 w-0.5 animate-bounce rounded-full bg-slate-900" />
      </a>
    </section>

    {/* ===================== HOW IT CONNECTS ===================== */}
    <section className="px-4 pt-20 sm:pt-24">
      <div className="container-responsive">
        <SectionHeading
          tone="violet"
          eyebrow="How it connects"
          title="From your browser to your server, sealed end to end."
        />
        <div className="mx-auto mt-12 max-w-5xl">
          <ConnectionFlow steps={flowSteps} zones={flowZones} />
        </div>
      </div>
    </section>

    {/* ===================== CAPABILITIES ===================== */}
    <section id="capabilities" className="scroll-mt-16 py-16 px-4 sm:py-20 lg:py-24">
      <div className="container-responsive">
        <SectionHeading tone="violet"
          eyebrow="Capabilities"
          title="Everything you need to manage infrastructure."
          description="Full-featured server control through a single secure connection — terminal, files, processes, services, logs, network and security."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c) => (
            <CapabilityCard tone="violet" key={c.title} {...c} />
          ))}
        </div>
      </div>
    </section>

    {/* ===================== AGENT ===================== */}
    <section className="py-16 px-4 sm:py-20 lg:py-24">
      <div className="container-responsive">
        <SectionHeading tone="violet"
          eyebrow="Agent"
          title="One lightweight agent. Your server becomes connected."
          description="Install the Anoneurx Connect Agent on your Linux server. It establishes identity, authenticates, and exposes your infrastructure to the dashboard."
        />
        <div className="mt-12 rounded-2xl border border-violet-200/70 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
            <div className="flex-1 space-y-4">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700">1</span>
                <p className="text-sm text-slate-600">Install the Anoneurx Connect Agent on your server.</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700">2</span>
                <p className="text-sm text-slate-600">The Agent establishes its cryptographic server identity.</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700">3</span>
                <p className="text-sm text-slate-600">Authenticate the server through the dashboard.</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700">4</span>
                <p className="text-sm text-slate-600">Manage the server from Connect — terminal, files, processes and more.</p>
              </div>
            </div>
            <div className="shrink-0 lg:w-80">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-violet-700">
                Will be released soon
              </p>
              <div className="flex items-center gap-4 rounded-xl border border-violet-200 bg-violet-50/70 p-5">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-900">Anoneurx Black Link Agent</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    The agent is in final development. Installation will be a single verified command once released.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-violet-300 bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-violet-700">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-500" />
                  Soon
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ===================== SECURITY ===================== */}
    <section id="security" className="py-16 px-4 sm:py-20 lg:py-24">
      <div className="container-responsive">
        <SectionHeading tone="violet"
          eyebrow="Security"
          title="Security isn't an add-on. It's the architecture."
          description="Every layer of the stack is designed around trust: identity, authentication, authorization, encrypted sessions and auditability."
        />
        <div className="mt-12">
          <StackDiagram tone="violet" steps={securitySteps} />
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-violet-100 bg-white/80 p-4 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Encrypted Sessions</p>
            <p className="mt-1 text-xs text-slate-600">Management traffic is protected in transit with TLS.</p>
          </div>
          <div className="rounded-xl border border-violet-100 bg-white/80 p-4 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Capability-Based Access</p>
            <p className="mt-1 text-xs text-slate-600">Operations are explicitly authorized per session.</p>
          </div>
          <div className="rounded-xl border border-violet-100 bg-white/80 p-4 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Credential Protection</p>
            <p className="mt-1 text-xs text-slate-600">No plaintext password storage or transmission.</p>
          </div>
          <div className="rounded-xl border border-violet-100 bg-white/80 p-4 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Auditability</p>
            <p className="mt-1 text-xs text-slate-600">Administrative actions are recorded for accountability.</p>
          </div>
        </div>
      </div>
    </section>

    {/* ===================== HOW IT WORKS ===================== */}
    <section id="how-it-works" className="py-16 px-4 sm:py-20 lg:py-24">
      <div className="container-responsive">
        <SectionHeading tone="violet"
          eyebrow="How It Works"
          title="From install to management in six steps."
          description="The complete flow from bootstrapping a server to managing it through the dashboard."
        />
        <div className="mt-12 max-w-2xl mx-auto">
          <StackDiagram tone="violet" steps={howItSteps} />
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/blacklink/how-it-works"
            className="inline-flex items-center gap-2 font-semibold text-violet-700 transition-colors hover:text-violet-900"
          >
            See how Connect works <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>

    {/* ===================== INFRASTRUCTURE + BLACK WALL + DEVELOPER ===================== */}
    <section className="py-16 px-4 sm:py-20 lg:py-24">
      <div className="container-responsive space-y-16 lg:space-y-24">
        <div>
          <SectionHeading tone="violet"
            eyebrow="Infrastructure"
            title="Built for real servers."
            description="Anoneurx Connect is designed for virtual machines, cloud servers, dedicated hardware, and development machines running Linux."
          />
          <div className="mt-8 flex flex-wrap gap-2">
            {["VPS", "Cloud Servers", "Dedicated Servers", "Private Infrastructure", "Development Machines", "Black Wall"].map((t) => (
              <span key={t} className="rounded-full border border-violet-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading tone="violet"
            eyebrow="Ecosystem"
            title="Built for the infrastructure you are building next."
            description="Anoneurx Connect is designed to eventually work closely with the rest of the Anoneurx platform and Black Wall."
          />
          <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link to="/blackwall" className="inline-flex items-center gap-2 rounded-lg border border-slate-900 px-5 py-2.5 text-sm font-medium text-slate-950 transition-colors hover:bg-slate-950 hover:text-white">
              Explore Black Wall <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div>
          <SectionHeading tone="violet"
            eyebrow="Developer Experience"
            title="Built for people who actually manage servers."
            description="Terminal access, server metrics, logs, services, processes, files and network information — all in one secure connection."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["Terminal", "Server Metrics", "Logs", "Services", "Processes", "Files", "Network Info", "Automation-Ready"].map((f) => (
              <div key={f} className="flex items-center gap-2 rounded-lg border border-violet-100 bg-white/80 px-3 py-2.5 text-sm text-slate-700">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* ===================== FINAL CTA ===================== */}
    <section className="relative py-16 px-4 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-violet-200/50 to-transparent" />
      <div className="container-responsive relative z-10 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Connect to your infrastructure.</h2>
        <p className="mt-4 text-lg text-slate-700">
          Your server is already powerful. Anoneurx Connect gives you a secure interface to manage it.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            to="https://blacklink.anoneurx.com/"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-slate-950 px-6 font-semibold text-white shadow-lg shadow-violet-500/20 transition-colors hover:bg-violet-700"
          >
            Open Dashboard <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/blacklink/agent"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-900 px-6 font-semibold text-slate-950 transition-colors hover:bg-slate-950 hover:text-white"
          >
            Install Agent <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  </div>
);

// Lightweight motion-fade wrapper respecting prefers-reduced-motion
function MotionFadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div
      className={`transition-opacity duration-700 ease-out motion-reduce:opacity-100 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

export default ConnectLanding;