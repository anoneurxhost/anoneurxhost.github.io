import React from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import roboticsHeroImg from "@/assets/marketing/robotics-hero.jpg";

const EASE = [0.22, 1, 0.36, 1] as const;

const reveal: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, delay: i * 0.12, ease: EASE },
  }),
};
const inView = { once: true, amount: 0.3 } as const;

export const Research: React.FC = () => {
  return (
    <section className="relative overflow-hidden px-4 py-28 text-white sm:px-6 sm:py-36 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div initial="hidden" whileInView="show" viewport={inView} className="mx-auto max-w-3xl text-center">
          <motion.p variants={reveal} custom={0} className="text-[11px] font-medium uppercase tracking-[0.45em] text-white/55">
            Frontier discovery
          </motion.p>
          <motion.h2
            variants={reveal}
            custom={1}
            className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl"
          >
            Research &amp; Innovation
          </motion.h2>
          <motion.p variants={reveal} custom={2} className="mt-5 text-base font-light leading-relaxed text-white/65 sm:text-lg">
            Advancing the frontiers of computational science through fundamental research and open algorithmic
            breakthroughs.
          </motion.p>
        </motion.div>

        {/* Feature panel */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="relative mt-16 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-[0_40px_120px_-50px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:p-12"
        >
          {/* hairline highlight along the top edge */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <motion.p variants={reveal} custom={0} className="text-[11px] font-medium uppercase tracking-[0.35em] text-white/50">
                Anoneurx Research Labs
              </motion.p>
              <motion.h3 variants={reveal} custom={1} className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                Pioneering intelligent systems &amp; hardware foundations
              </motion.h3>
              <motion.p variants={reveal} custom={2} className="text-base font-light leading-relaxed text-white/65">
                Our interdisciplinary research teams publish peer-reviewed papers, release benchmark datasets, and
                contribute formal proofs directly into the open-source software ecosystem.
              </motion.p>
              <motion.div variants={reveal} custom={3} className="pt-2">
                <Link
                  to="/research"
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-white/90 hover:shadow-[0_10px_40px_-10px_rgba(255,255,255,0.45)]"
                >
                  Explore Research Hub
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </div>

            <motion.div variants={reveal} custom={2} className="flex items-center justify-center lg:col-span-5">
              <div className="group relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                <img
                  src={roboticsHeroImg}
                  alt="Robotics research"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Research;
