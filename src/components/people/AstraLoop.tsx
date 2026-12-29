import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import astra from "@/assets/people/astra.png";

/** The six steps, as published on astra.anoneurx.com. */
const STEPS = [
  ["Perceive", "Observe the task and its context."],
  ["Reason", "Form a plan and predict an outcome."],
  ["Act", "Carry out the plan."],
  ["Record", "Store what happened and how it turned out."],
  ["Reflect", "Compare the result with the prediction."],
  ["Improve", "Update from what was learned, then start again."],
] as const;

const RADIUS = 41; // % of the box

/** ASTRA's learning loop. Goes round once when it comes into view, then follows the visitor. */
const AstraLoop = () => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!seen || touched || reduce || step >= STEPS.length - 1) return;
    const timer = window.setTimeout(() => setStep((s) => s + 1), 750);
    return () => window.clearTimeout(timer);
  }, [seen, touched, reduce, step]);

  const pick = (i: number) => {
    setTouched(true);
    setStep(i);
  };

  return (
    <div ref={ref} className="mx-auto w-full max-w-[460px]">
      <div className="relative aspect-square">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="#4b3a78" strokeWidth="0.5" />
          <motion.circle
            cx="50" cy="50" r={RADIUS} fill="none" stroke="#c9a8ff" strokeWidth="0.9"
            initial={false}
            animate={{ pathLength: step === STEPS.length - 1 ? 1 : step / STEPS.length }}
            transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <img src={astra} alt="" width={455} height={414} className="absolute left-1/2 top-1/2 h-auto w-[34%] -translate-x-1/2 -translate-y-1/2" />
        {STEPS.map(([name], i) => {
          const angle = (i / STEPS.length) * 2 * Math.PI - Math.PI / 2;
          const on = i === step;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={on}
              onClick={() => pick(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
              style={{ left: `${50 + RADIUS * Math.cos(angle)}%`, top: `${50 + RADIUS * Math.sin(angle)}%` }}
              className={`absolute min-h-[40px] -translate-x-1/2 -translate-y-1/2 rounded-full px-3.5 text-[15px] font-medium transition-colors duration-200 sm:px-4 sm:text-base ${on ? "bg-[#e6d8ff] text-[#21143f]" : "bg-[#21143f] text-[#cfc3ea] hover:text-white"}`}
            >
              {name}
            </button>
          );
        })}
      </div>
      <div className="mt-6 min-h-[3.5rem] text-center text-lg leading-snug text-[#e9e2f8]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={step} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>
            {STEPS[step][1]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AstraLoop;
