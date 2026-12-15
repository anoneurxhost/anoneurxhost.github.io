import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  type PanInfo,
  type Variants,
} from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

// Product wallpapers & screenshots
import opensourceImg from "@/assets/opensource/bg.png";
import blackwallImg from "@/assets/blackwall/bg.png";
import blackwallServerImg from "@/assets/blackwall/server.svg";
import blackwallKinetImg from "@/assets/blackwall/Chrome Android in Amber Light.png";
import blacklinkImg from "@/assets/blacklink/Dreamy Lavender Cloud Portal.png";
import aegisImg from "@/assets/aegis/bg.png";

type Product = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  path: string;
  tag: string;
  /** Button text; defaults to "Learn more". */
  cta?: string;
  /** Accent used for the tag, glow and progress bar. */
  accent: { text: string; border: string; bg: string; bar: string; glow: string };
};

const PRODUCTS: Product[] = [
  {
    id: "opensource",
    title: "Opensource",
    subtitle: "Transparent, community-driven repositories and libraries.",
    image: opensourceImg,
    path: "/opensource",
    tag: "Open Ecosystem",
    accent: { text: "text-white/85", border: "border-white/20", bg: "bg-white/[0.08]", bar: "bg-white", glow: "rgba(129,140,248,0.16)" },
  },
  {
    id: "blackwall",
    title: "Black Wall",
    subtitle: "Memory-safe, zero-trust desktop operating system.",
    image: blackwallImg,
    path: "/blackwall",
    tag: "Operating System",
    accent: { text: "text-white/85", border: "border-white/20", bg: "bg-white/[0.08]", bar: "bg-white", glow: "rgba(129,140,248,0.16)" },
  },
  {
    id: "blackwall-server",
    title: "Black Wall Server",
    subtitle: "Enterprise mission-critical server kernel and CLI.",
    image: blackwallServerImg,
    path: "/blackwall/server",
    tag: "Server OS",
    accent: { text: "text-white/85", border: "border-white/20", bg: "bg-white/[0.08]", bar: "bg-white", glow: "rgba(129,140,248,0.16)" },
  },
  {
    id: "blackwall-kinet",
    title: "Black Wall Kinet",
    subtitle: "Real-time operating system for robotics.",
    image: blackwallKinetImg,
    path: "/blackwall/kinet",
    tag: "Robotics OS",
    accent: { text: "text-white/85", border: "border-white/20", bg: "bg-white/[0.08]", bar: "bg-white", glow: "rgba(129,140,248,0.16)" },
  },
  {
    id: "blacklink",
    title: "Black Link",
    subtitle: "Reach every server. Expose none of them.",
    image: blacklinkImg,
    path: "/blacklink",
    tag: "Secure Server Access",
    accent: { text: "text-white/85", border: "border-white/20", bg: "bg-white/[0.08]", bar: "bg-white", glow: "rgba(129,140,248,0.16)" },
  },
  {
    id: "aegis",
    title: "Aegis",
    subtitle: "Find the flaw before attackers do. AI that hunts bugs and vulnerabilities, and shields your apps and servers while they run.",
    image: aegisImg,
    path: "/aegis",
    tag: "AI Security",
    cta: "Secure your app",
    accent: { text: "text-white/85", border: "border-white/20", bg: "bg-white/[0.08]", bar: "bg-white", glow: "rgba(129,140,248,0.16)" },
  },
];

const SLIDE_MS = 6500;
const EASE = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

export const ProductSlider: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // 0 → 1 progress of the current slide; drives both the bar and the autoplay.
  const progress = useMotionValue(0);
  const paused = hovered || focused || hidden || !inView;

  const goTo = useCallback(
    (next: number, dir?: number) => {
      const total = PRODUCTS.length;
      const target = (next + total) % total;
      progress.set(0);
      setSlide(([current]) => [target, dir ?? (target > current ? 1 : -1)]);
    },
    [progress]
  );
  const next = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  useAnimationFrame((_, delta) => {
    if (paused) return;
    const value = progress.get() + delta / SLIDE_MS;
    if (value >= 1) next();
    else progress.set(value);
  });

  // Pause while the tab is hidden or the section is off screen.
  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    const el = sectionRef.current;
    const observer = el
      ? new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
      : null;
    if (el && observer) observer.observe(el);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) next();
    else if (info.offset.x > 60 || info.velocity.x > 400) prev();
  };

  const product = PRODUCTS[index];

  const imageVariants: Variants = reduceMotion
    ? { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        enter: (dir: number) => ({
          clipPath: dir > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)",
          scale: 1.12,
        }),
        center: { clipPath: "inset(0 0 0 0%)", scale: 1, zIndex: 1 },
        exit: (dir: number) => ({ x: dir > 0 ? "-12%" : "12%", opacity: 0.4, zIndex: 0 }),
      };

  const textContainer: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.08, delayChildren: reduceMotion ? 0 : 0.25 } },
    exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
  };
  const textItem: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
        show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE } },
        exit: { opacity: 0, y: -10, filter: "blur(4px)", transition: { duration: 0.25 } },
      };

  return (
    <section
      ref={sectionRef}
      id="products"
      aria-roledescription="carousel"
      aria-label="Anoneurx products"
      className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 text-white overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={onKeyDown}
    >
      {/* Accent glow follows the active product */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]"
        animate={{ backgroundColor: product.accent.glow }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        style={{ opacity: 0.35 }}
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-white/60"
            >
              <Sparkles className="h-3 w-3" />
              <span>Products</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6, ease: EASE }}
              className="font-brand text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Explore Products
            </motion.h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="font-mono text-sm tabular-nums text-white/50" aria-live="polite">
              <span className="relative inline-block overflow-hidden align-bottom text-white">
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                  <motion.span
                    key={index}
                    custom={direction}
                    initial={{ y: direction > 0 ? "100%" : "-100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: direction > 0 ? "-100%" : "100%", opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="inline-block"
                  >
                    {pad(index + 1)}
                  </motion.span>
                </AnimatePresence>
              </span>
              {" / "}
              {pad(PRODUCTS.length)}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous product"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 backdrop-blur-md transition hover:border-white/40 hover:bg-white/15 active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next product"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 backdrop-blur-md transition hover:border-white/40 hover:bg-white/15 active:scale-95"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div>
          {/* Stage */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/10 bg-slate-950 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)] lg:aspect-[21/9]"
          >
            <motion.div
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
              drag={reduceMotion ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={onDragEnd}
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={product.id}
                  custom={direction}
                  variants={imageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: reduceMotion ? 0.3 : 0.9, ease: EASE }}
                  className="absolute inset-0"
                >
                  {/* Slow Ken Burns drift while the slide is shown */}
                  <motion.img
                    src={product.image}
                    alt=""
                    draggable={false}
                    className="h-full w-full object-cover object-center"
                    initial={{ scale: 1 }}
                    animate={reduceMotion ? undefined : { scale: 1.08 }}
                    transition={{ duration: SLIDE_MS / 1000 + 1.5, ease: "linear" }}
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Legibility gradients */}
            <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-black/50 via-transparent to-transparent" />

            {/* Copy */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] p-6 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={product.id}
                  variants={textContainer}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="max-w-xl space-y-3"
                >
                  <motion.span
                    variants={textItem}
                    className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider backdrop-blur-md ${product.accent.text} ${product.accent.border} ${product.accent.bg}`}
                  >
                    {product.tag}
                  </motion.span>
                  <motion.h3
                    variants={textItem}
                    className="font-brand text-2xl font-extrabold tracking-tight drop-shadow-lg sm:text-4xl"
                  >
                    {product.title}
                  </motion.h3>
                  <motion.p variants={textItem} className="text-sm font-light text-slate-300 sm:text-base">
                    {product.subtitle}
                  </motion.p>
                  <motion.div variants={textItem} className="pointer-events-auto pt-2">
                    <Link
                      to={product.path}
                      className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur-md transition-all hover:border-white/40 hover:bg-white hover:text-black"
                    >
                      {product.cta ?? "Learn more"}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

          </motion.div>

          
        </div>
      </div>
    </section>
  );
};

export default ProductSlider;
