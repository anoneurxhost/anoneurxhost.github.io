import { motion, type Variants } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export interface FlowStep {
  title: string;
  description: string;
  icon: LucideIcon;
  /** Short tag shown beside the title, e.g. "TLS". */
  tag?: string;
}

interface Props {
  steps: FlowStep[];
  /**
   * Labels under the steps. `span` is how many steps the label covers;
   * spans should add up to the number of steps.
   */
  zones?: { label: string; span: number }[];
}

const EASE = [0.22, 1, 0.36, 1] as const;

const node: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.7, delay: 0.15 + i * 0.15, ease: EASE },
  }),
};

/** Pulses that travel along the line, like packets moving through the tunnel. */
const Pulses = ({ vertical }: { vertical?: boolean }) => (
  <>
    {[0, 1.4].map((delay) => (
      <motion.span
        key={delay}
        aria-hidden="true"
        className={`absolute h-2 w-2 rounded-full bg-pink-400 shadow-[0_0_12px_4px_rgba(244,114,182,0.55)] motion-reduce:hidden ${
          vertical ? "left-1/2 -translate-x-1/2" : "top-1/2 -translate-y-1/2"
        }`}
        initial={vertical ? { top: "0%", opacity: 0 } : { left: "0%", opacity: 0 }}
        animate={
          vertical
            ? { top: ["0%", "100%"], opacity: [0, 1, 1, 0] }
            : { left: ["0%", "100%"], opacity: [0, 1, 1, 0] }
        }
        transition={{ duration: 2.8, delay, repeat: Infinity, ease: "easeInOut", times: [0, 0.1, 0.9, 1] }}
      />
    ))}
  </>
);

const ConnectionFlow = ({ steps, zones }: Props) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.3 }}
    className="relative overflow-hidden rounded-3xl border border-violet-100 bg-white/70 p-6 shadow-[0_20px_60px_-30px_rgba(124,58,237,0.35)] backdrop-blur-xl sm:p-10"
    role="img"
    aria-label={`Connection flow: ${steps.map((s) => s.title).join(", then ")}`}
  >
    {/* soft colour wash */}
    <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-violet-200/50 blur-3xl" />
    <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-pink-200/40 blur-3xl" />

    {/* ---------- Desktop: horizontal ---------- */}
    <div className="relative hidden md:block">
      {/* line through the icon centres (first to last column centre) */}
      <div className="absolute left-[12.5%] right-[12.5%] top-8 h-px" aria-hidden="true">
        <motion.div
          className="absolute inset-0 origin-left bg-gradient-to-r from-violet-300 via-violet-400 to-pink-300"
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.2, ease: EASE } } }}
        />
        <Pulses />
      </div>

      <ol className="relative grid grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <motion.li key={s.title} variants={node} custom={i} className="flex flex-col items-center text-center">
            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white bg-gradient-to-br from-violet-100 via-white to-pink-50 shadow-lg shadow-violet-500/15 ring-1 ring-violet-200/70">
                <s.icon className="h-6 w-6 text-violet-700" />
              </div>
              <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-950 font-mono text-[10px] font-semibold text-white">
                {i + 1}
              </span>
            </div>
            <div className="mt-5 flex items-center gap-2">
              <h3 className="text-sm font-semibold text-slate-950">{s.title}</h3>
              {s.tag && (
                <span className="rounded-full border border-pink-200 bg-pink-50 px-1.5 py-px font-mono text-[9px] font-semibold uppercase text-pink-600">
                  {s.tag}
                </span>
              )}
            </div>
            <p className="mt-1.5 max-w-[14rem] text-xs leading-relaxed text-slate-600">{s.description}</p>
          </motion.li>
        ))}
      </ol>

      {zones && (
        <div className="relative mt-8 grid grid-cols-4 gap-6" aria-hidden="true">
          {zones.map((z, i) => (
            <motion.div
              key={z.label}
              variants={node}
              custom={steps.length + i}
              style={{ gridColumn: `span ${z.span} / span ${z.span}` }}
              className="flex flex-col items-center"
            >
              <div className="h-2 w-full rounded-b-lg border-x border-b border-violet-200" />
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-700">{z.label}</span>
            </motion.div>
          ))}
        </div>
      )}
    </div>

    {/* ---------- Mobile: vertical ---------- */}
    <ol className="relative md:hidden">
      <div className="absolute bottom-8 left-8 top-8 w-px" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-300 via-violet-400 to-pink-300" />
        <Pulses vertical />
      </div>
      {steps.map((s, i) => (
        <motion.li key={s.title} variants={node} custom={i} className="relative flex items-start gap-4 py-3">
          <div className="relative shrink-0">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white bg-gradient-to-br from-violet-100 via-white to-pink-50 shadow-lg shadow-violet-500/15 ring-1 ring-violet-200/70">
              <s.icon className="h-6 w-6 text-violet-700" />
            </div>
            <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-950 font-mono text-[10px] font-semibold text-white">
              {i + 1}
            </span>
          </div>
          <div className="pt-2">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-slate-950">{s.title}</h3>
              {s.tag && (
                <span className="rounded-full border border-pink-200 bg-pink-50 px-1.5 py-px font-mono text-[9px] font-semibold uppercase text-pink-600">
                  {s.tag}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{s.description}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  </motion.div>
);

export default ConnectionFlow;
