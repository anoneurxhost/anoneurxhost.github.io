import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Each line rises and sharpens out of a soft blur, one after another. */
const line: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, delay: 0.15 + i * 0.14, ease: EASE },
  }),
};

/**
 * Home hero. The page background (blue-violet waves, set in PublicLayout) shows
 * through untouched; this section only adds type, a soft vignette for legibility,
 * and a gentle parallax as the visitor scrolls away.
 */
export const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden text-white"
      aria-label="Introduction"
    >
      {/* Soft vignette so the type reads cleanly over the waves, without hiding them. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(2,3,10,0.55)_0%,rgba(2,3,10,0.15)_55%,transparent_80%)]"
      />

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-16 text-center">
        <motion.p
          variants={line}
          initial="hidden"
          animate="show"
          custom={0}
          className="text-[11px] font-medium uppercase tracking-[0.45em] text-white/60"
        >
          Welcome to
        </motion.p>

        <motion.h1
          variants={line}
          initial="hidden"
          animate="show"
          custom={1}
          className="mt-6 bg-gradient-to-b from-white to-white/70 bg-clip-text font-brand text-5xl font-bold tracking-tight text-transparent sm:text-7xl md:text-8xl lg:text-[7.5rem]"
        >
          ANONEURX
        </motion.h1>

        <motion.div
          variants={line}
          initial="hidden"
          animate="show"
          custom={2}
          aria-hidden="true"
          className="mt-8 h-px w-24 bg-gradient-to-r from-transparent via-white/50 to-transparent"
        />

        <motion.p
          variants={line}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-8 max-w-xl text-balance text-base font-light leading-relaxed text-white/75 sm:text-lg"
        >
          Engineering software, artificial intelligence, research and operating systems.
        </motion.p>

        <motion.div
          variants={line}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#products"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-white/90 hover:shadow-[0_10px_40px_-10px_rgba(255,255,255,0.5)]"
          >
            Explore products
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
          <Link
            to="/research"
            className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-7 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:border-white/50 hover:bg-white/10"
          >
            Research
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll cue: a thin line with a light travelling down it. */}
      <motion.a
        href="#products"
        aria-label="Scroll to products"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="text-[10px] uppercase tracking-[0.35em] text-white/45">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute left-0 top-0 block h-4 w-px bg-white motion-reduce:hidden"
            animate={{ y: [-16, 48] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
};

export default Hero;
