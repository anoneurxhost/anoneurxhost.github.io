import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MotionConfig, motion, type Variants } from "framer-motion";
import {
  ArrowRight, BadgeCheck, Fingerprint, FileText, KeyRound, Lock, ScrollText, Server, ShieldCheck, ShieldHalf,
  SlidersHorizontal, type LucideIcon,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

type Layer = { title: string; description: string; icon: LucideIcon };

/** Outermost first. The server sits inside the last layer; Audit wraps everything. */
const layers: Layer[] = [
  { title: "Identity", description: "Each server proves who it is with a cryptographic identity before anything else happens.", icon: Fingerprint },
  { title: "Authentication", description: "Only authenticated clients can open a session with the Agent.", icon: ShieldCheck },
  { title: "Authorization", description: "Every operation is checked against the capabilities granted to the session.", icon: SlidersHorizontal },
  { title: "Encrypted Session", description: "All management traffic travels over TLS. There is no plaintext channel.", icon: Lock },
];

const audit: Layer = {
  title: "Audit",
  description: "Administrative actions are recorded at every layer, traceable to a session and a user.",
  icon: FileText,
};

const guarantees = ["TLS in transit", "Signed updates", "No plaintext credentials", "Every action audited"];

const principles: { title: string; desc: string; icon: LucideIcon }[] = [
  { title: "Encrypted Sessions", icon: Lock, desc: "Terminal input, file transfers and command output are protected in transit with TLS. There is no plaintext channel between the client and the Agent." },
  { title: "Server Identity", icon: Fingerprint, desc: "Each Agent establishes a cryptographic identity on first provisioning. It is verified before any management session can be created, preventing impersonation." },
  { title: "Least Privilege", icon: ShieldHalf, desc: "The Agent doesn't run every operation with maximum privileges. Operations are scoped to the capabilities granted by the current session." },
  { title: "Capability-Based Access", icon: SlidersHorizontal, desc: "Operations are explicitly authorized. A session that can read logs cannot write files unless it is specifically granted that capability." },
  { title: "Credential Protection", icon: KeyRound, desc: "The Agent never stores or transmits plaintext passwords. Authentication uses scoped, time-limited tokens and cryptographic proofs." },
  { title: "Auditability", icon: ScrollText, desc: "Administrative operations can be logged for accountability. Every action traces back to an authenticated session and user." },
  { title: "Verified Updates", icon: BadgeCheck, desc: "Agent releases are verified before installation. Only signed updates are accepted, and verification is visible to the administrator." },
];

const reveal: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: (i = 0) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.75, delay: i * 0.08, ease: EASE } }),
};
const inView = { once: true, amount: 0.25 } as const;

/* ---------------------------------------------------------------- diagram */

const LayerBox = ({
  depth, active, onActivate,
}: { depth: number; active: number | null; onActivate: (i: number) => void }) => {
  if (depth === layers.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-7 text-center shadow-xl shadow-violet-900/30">
        <Server className="h-6 w-6 text-pink-300" />
        <span className="text-sm font-semibold text-white">Your server</span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-violet-200/80">Connect Agent</span>
      </div>
    );
  }
  const layer = layers[depth];
  const isActive = active === depth;
  return (
    <div
      onMouseOver={(e) => { e.stopPropagation(); onActivate(depth); }}
      className={`relative rounded-[1.4rem] border p-3 pt-9 transition-all duration-500 sm:p-4 sm:pt-10 ${
        isActive
          ? "border-violet-400 bg-violet-100/80 shadow-[0_0_0_4px_rgba(167,139,250,0.18)]"
          : "border-violet-200/80 bg-white/60"
      }`}
    >
      <div className="absolute left-4 top-2.5 flex items-center gap-2">
        <layer.icon className={`h-3.5 w-3.5 transition-colors ${isActive ? "text-violet-700" : "text-violet-400"}`} />
        <span className={`text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${isActive ? "text-violet-800" : "text-slate-500"}`}>
          {layer.title}
        </span>
      </div>
      <LayerBox depth={depth + 1} active={active} onActivate={onActivate} />
    </div>
  );
};

const DefenseDiagram = () => {
  // null = Audit ring highlighted; 0..3 = layers. Cycles until the visitor interacts.
  const [active, setActive] = useState<number | null>(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((a) => (a === null ? 0 : a + 1 >= layers.length ? null : a + 1));
    }, 2400);
    return () => clearInterval(id);
  }, [paused]);

  const auditActive = active === null;
  const items = [...layers, audit];

  return (
    <div
      className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Nested layers */}
      <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={inView}>
        <div
          onMouseOver={() => setActive(null)}
          className={`relative rounded-[1.75rem] border-2 border-dashed p-3 pt-10 transition-colors duration-500 sm:p-5 sm:pt-11 ${
            auditActive ? "border-pink-400 bg-pink-50/70" : "border-pink-200 bg-white/40"
          }`}
          role="img"
          aria-label="Defense in depth: Identity, then Authentication, then Authorization, then Encrypted Session around your server, with Audit covering every layer."
        >
          <div className="absolute left-5 top-3 flex items-center gap-2">
            <FileText className={`h-3.5 w-3.5 ${auditActive ? "text-pink-600" : "text-pink-300"}`} />
            <span className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${auditActive ? "text-pink-700" : "text-slate-500"}`}>
              Audit · every layer
            </span>
          </div>
          <LayerBox depth={0} active={active} onActivate={setActive} />
        </div>
      </motion.div>

      {/* Legend */}
      <ol className="space-y-2">
        {items.map((it, i) => {
          const idx = i < layers.length ? i : null;
          const isActive = active === idx;
          const isAudit = idx === null;
          return (
            <motion.li key={it.title} variants={reveal} custom={i} initial="hidden" whileInView="show" viewport={inView}>
              <button
                type="button"
                onMouseEnter={() => setActive(idx)}
                onFocus={() => { setPaused(true); setActive(idx); }}
                className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50 ${
                  isActive
                    ? isAudit ? "border-pink-300 bg-white shadow-md shadow-pink-500/10" : "border-violet-300 bg-white shadow-md shadow-violet-500/10"
                    : "border-transparent bg-transparent hover:bg-white/60"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-colors ${
                    isActive
                      ? isAudit ? "bg-pink-500 text-white ring-pink-500" : "bg-slate-950 text-white ring-slate-950"
                      : "bg-gradient-to-br from-violet-100 to-pink-50 text-violet-700 ring-violet-200/70"
                  }`}
                >
                  <it.icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-slate-400">{isAudit ? "∞" : `0${i + 1}`}</span>
                    <span className="text-sm font-semibold text-slate-950">{it.title}</span>
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-600">{it.description}</span>
                </span>
              </button>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
};

/* ---------------------------------------------------------------- page */

const ConnectSecurity = () => (
  <MotionConfig reducedMotion="user">
    <div className="flex flex-col">
      {/* HERO */}
      <section className="relative px-4 pb-12 pt-20 sm:pt-28">
        <div className="container-responsive text-center">
          <motion.p variants={reveal} initial="hidden" animate="show" custom={0}
            className="text-[11px] font-semibold uppercase tracking-[0.3em] text-violet-700"
          >
            Security
          </motion.p>
          <motion.h1 variants={reveal} initial="hidden" animate="show" custom={1}
            className="mx-auto mt-5 max-w-4xl text-5xl font-extrabold leading-[0.98] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl"
          >
            Trust is the{" "}
            <span className="inline-flex items-baseline gap-3">
              architecture.
              <span className="inline-flex items-center gap-1.5 self-center" aria-hidden="true">
                <span className="h-2 w-5 rounded-sm bg-slate-950" />
                <span className="h-2 w-5 rounded-sm bg-pink-400" />
              </span>
            </span>
          </motion.h1>
          <motion.p variants={reveal} initial="hidden" animate="show" custom={2}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Security in Anoneurx Connect isn't an add-on. Every request passes through layers of identity, authorization
            and encryption before it reaches your server — and every action leaves a trail.
          </motion.p>
          <motion.ul variants={reveal} initial="hidden" animate="show" custom={3}
            className="mt-8 flex flex-wrap justify-center gap-2"
          >
            {guarantees.map((g) => (
              <li key={g} className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
                {g}
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* DEFENSE IN DEPTH */}
      <section className="px-4 py-16 sm:py-20">
        <div className="container-responsive">
          <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={inView} className="mb-12 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-violet-700">Defense in depth</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Four layers between the internet and your server.</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              A request has to clear every layer, from the outside in. Hover a layer to see what it checks.
            </p>
          </motion.div>
          <DefenseDiagram />
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="px-4 py-16 sm:py-24">
        <div className="container-responsive">
          <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={inView} className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-violet-700">Principles</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">The rules Connect is built on.</h2>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <motion.div
                key={p.title}
                variants={reveal}
                custom={i % 3}
                initial="hidden"
                whileInView="show"
                viewport={inView}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`group rounded-2xl border border-violet-100 bg-white/85 p-6 shadow-sm backdrop-blur transition-colors hover:border-violet-300 hover:shadow-md hover:shadow-violet-500/10 ${
                  i === principles.length - 1 ? "lg:col-start-2" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-pink-50 ring-1 ring-violet-200/70 transition-colors group-hover:from-slate-950 group-hover:to-slate-800">
                    <p.icon className="h-5 w-5 text-violet-700 transition-colors group-hover:text-pink-300" />
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-base font-semibold text-slate-950">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="px-4 pb-8 pt-8">
        <div className="container-responsive">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="relative overflow-hidden rounded-3xl bg-slate-950 px-8 py-12 text-center sm:px-12"
          >
            <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-violet-600/40 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-pink-500/30 blur-3xl" />
            <h2 className="relative text-2xl font-bold tracking-tight text-white sm:text-3xl">Want the details?</h2>
            <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-violet-100/80">
              The security model, permissions, sessions and audit logs are documented in full.
            </p>
            <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/blacklink/docs"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-slate-950 transition-colors hover:bg-pink-100"
              >
                Read the security docs <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/blacklink"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Back to overview
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  </MotionConfig>
);

export default ConnectSecurity;
