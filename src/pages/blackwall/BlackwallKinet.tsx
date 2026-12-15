import { useEffect, useState } from "react";
import { MotionConfig, motion, type Variants } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight, Bell, Bot, Brain, CheckCircle2, ChevronDown, Cpu, Plane, RadioTower, RefreshCw, Shield, Timer, Truck, Wrench,
} from "lucide-react";
import SEO from "@/components/SEO";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const EASE = [0.22, 1, 0.36, 1] as const;

const features = [
  { icon: Timer, title: "Real-Time Core", desc: "Deterministic scheduling with bounded latency for control loops that cannot miss a tick." },
  { icon: Shield, title: "Safety Supervisor", desc: "Watchdogs, motion limits and a hardware e-stop path that sit outside the application layer." },
  { icon: RadioTower, title: "Sensor Pipeline", desc: "Time-synchronised capture from cameras, lidar, IMUs and encoders through one data bus." },
  { icon: Brain, title: "On-Device AI", desc: "Run perception and planning models at the edge, without a round trip to the cloud." },
  { icon: RefreshCw, title: "Fleet Updates", desc: "Signed A/B images and staged rollouts, so a robot never boots into a half-applied update." },
  { icon: Cpu, title: "Black Wall Security", desc: "The same memory-safe core, capability isolation and zero-trust identity as Black Wall OS." },
];

const useCases = [
  { icon: Wrench, title: "Industrial arms", desc: "Pick-and-place, assembly and inspection cells." },
  { icon: Truck, title: "Mobile robots", desc: "Warehouse AMRs and autonomous delivery platforms." },
  { icon: Plane, title: "Drones", desc: "Flight controllers and onboard mission computers." },
  { icon: Bot, title: "Research labs", desc: "Humanoids, manipulators and experimental platforms." },
];

const highlights = ["Real-time core", "Safety supervisor", "Fleet updates"];

const faq = [
  { q: "What is Black Wall Kinet?", a: "Kinet is the Black Wall operating system built for robots: a real-time core with safety, sensing and fleet management built in." },
  { q: "How does it relate to Black Wall OS?", a: "Kinet shares the Black Wall core and security model, and adds real-time scheduling, motion safety and robotics drivers on top." },
  { q: "Can I try it today?", a: "Kinet is in development. Join the notify list and we'll email you when early-access builds are available." },
];

const NOTIFY_KEY = "blackwall_kinet_notify";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease: EASE } }),
};

/** Text that rises and sharpens as it scrolls into view. */
const textReveal: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: (i = 0) => ({
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.8, delay: i * 0.12, ease: EASE },
  }),
};

/** Cards rise, scale in and sharpen in a staggered wave. */
const cardReveal: Variants = {
  hidden: { opacity: 0, y: 48, scale: 0.94, filter: "blur(6px)" },
  show: (i = 0) => ({
    opacity: 1, y: 0, scale: 1, filter: "blur(0px)",
    transition: { duration: 0.75, delay: i * 0.1, ease: EASE },
  }),
};

const inView = { once: true, amount: 0.25 } as const;

const BlackwallKinet = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    setSubscribed(!!localStorage.getItem(NOTIFY_KEY));
  }, []);

  const notify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email");
      return;
    }
    localStorage.setItem(NOTIFY_KEY, email);
    setSubscribed(true);
    toast.success("You're on the list. We'll email you when Kinet opens up.");
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="flex flex-col text-white">
      <SEO
        title="Black Wall Kinet — Robotics OS"
        description="Black Wall Kinet is the Black Wall operating system for robotics: a real-time core with motion safety, sensor pipelines, on-device AI and secure fleet updates."
        path="/blackwall/kinet"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Black Wall Kinet",
          applicationCategory: "OperatingSystem",
          operatingSystem: "Black Wall Kinet",
          description: "Real-time robotics operating system from Anoneurx, built on the Black Wall core.",
        }}
      />

      {/* HERO — full screen, text left so the robot in the background stays visible */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pt-24 pb-20">

        <div className="container-responsive relative z-10 w-full">
          <div className="max-w-xl">
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-amber-300"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-400" />
              </span>
              In development
            </motion.div>

            <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
              className="mb-6 font-brand text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl"
            >
              Black Wall <br />
              <span className="bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(251,191,36,0.35)]">
                Kinet
              </span>
            </motion.h1>

            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={2}
              className="mb-6 h-[2px] w-24 rounded-full bg-gradient-to-r from-amber-400 to-transparent shadow-[0_0_12px_rgba(251,191,36,0.8)]"
            />

            <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
              className="mb-8 text-base leading-relaxed text-gray-300 md:text-lg"
            >
              The operating system for robotics. A real-time Black Wall core with motion safety, sensor fusion and
              secure fleet updates built in, from the first prototype to the thousandth unit.
            </motion.p>

            <motion.ul variants={fadeUp} initial="hidden" animate="show" custom={4}
              className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-bold uppercase tracking-widest text-gray-400"
            >
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <span className="h-1 w-3 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
                  {h}
                </li>
              ))}
            </motion.ul>
          </div>
        </div>

        <motion.a
          href="#kinet-features"
          aria-label="Scroll to features"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 6, 0] }}
          transition={{ opacity: { delay: 1 }, y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" } }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-amber-300/80 hover:text-amber-200"
        >
          <ChevronDown className="h-6 w-6" />
        </motion.a>
      </section>

      {/* Sections stay transparent so the background runs the full page; cards use frosted glass. */}
      <div className="relative">
        {/* FEATURES */}
        <section id="kinet-features" className="scroll-mt-20 px-4 py-24">
          <div className="container-responsive mx-auto max-w-6xl">
            <motion.div initial="hidden" whileInView="show" viewport={inView} className="mb-14 text-center">
              <motion.span variants={textReveal} custom={0} className="inline-block text-[10px] font-bold uppercase tracking-[0.3em] text-amber-400">
                Built for machines that move
              </motion.span>
              <motion.h2 variants={textReveal} custom={1} className="mt-3 text-2xl font-bold text-white md:text-4xl">
                Everything a robot needs, below the application
              </motion.h2>
              <motion.p variants={textReveal} custom={2} className="mx-auto mt-3 max-w-2xl text-sm text-gray-300">
                Timing, safety, sensing and updates are handled by the OS, so your team can focus on behaviour.
              </motion.p>
            </motion.div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  variants={cardReveal}
                  initial="hidden"
                  whileInView="show"
                  viewport={inView}
                  custom={i % 3}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md transition-colors hover:border-amber-400/40"
                >
                  {/* light strip, echoing the robot's amber lines */}
                  <span className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent opacity-40 transition-opacity group-hover:opacity-100" />
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 transition-shadow group-hover:shadow-[0_0_20px_rgba(251,191,36,0.35)]">
                    <f.icon className="h-5 w-5 text-amber-300" />
                  </div>
                  <h3 className="mb-2 text-base font-bold text-white">{f.title}</h3>
                  <p className="text-xs leading-relaxed text-gray-400">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* USE CASES */}
        <section className="px-4 py-20">
          <div className="container-responsive mx-auto max-w-6xl">
            <motion.div initial="hidden" whileInView="show" viewport={inView} className="mb-10">
              <motion.span variants={textReveal} custom={0} className="inline-block text-[10px] font-bold uppercase tracking-[0.3em] text-amber-400">
                Applications
              </motion.span>
              <motion.h2 variants={textReveal} custom={1} className="mt-3 text-2xl font-bold text-white md:text-3xl">
                Where Kinet runs
              </motion.h2>
            </motion.div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {useCases.map((u, i) => (
                <motion.div
                  key={u.title}
                  variants={cardReveal}
                  initial="hidden"
                  whileInView="show"
                  viewport={inView}
                  custom={i}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="group rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md transition-colors hover:border-amber-400/40"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <u.icon className="h-6 w-6 text-amber-300" />
                    <span className="font-mono text-[10px] text-gray-600">0{i + 1}</span>
                  </div>
                  <h3 className="mb-1 text-base font-semibold text-white">{u.title}</h3>
                  <p className="text-xs leading-relaxed text-gray-400">{u.desc}</p>
                  <span className="mt-5 block h-[2px] w-8 rounded-full bg-amber-400/60 transition-all duration-500 group-hover:w-full group-hover:bg-amber-400" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-4 py-24">
          <div className="container-responsive mx-auto max-w-3xl">
            <motion.h2
              variants={textReveal}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="mb-10 text-center text-2xl font-bold text-white md:text-3xl"
            >
              Frequently asked
            </motion.h2>
            <div className="space-y-3">
              {faq.map((f, i) => (
                <motion.div
                  key={f.q}
                  variants={cardReveal}
                  initial="hidden"
                  whileInView="show"
                  viewport={inView}
                  custom={i}
                  className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md"
                >
                  <h3 className="mb-2 flex items-center gap-3 text-sm font-bold text-white">
                    <span className="h-3 w-1 rounded-full bg-amber-400" />
                    {f.q}
                  </h3>
                  <p className="pl-4 text-sm leading-relaxed text-gray-400">{f.a}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              variants={textReveal}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="mt-12 flex flex-wrap justify-center gap-3"
            >
              <Link
                to="/blackwall"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition hover:border-amber-400/50 hover:text-amber-200"
              >
                Back to Black Wall <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/blackwall/server"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition hover:border-amber-400/50 hover:text-amber-200"
              >
                Black Wall Server <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
    </MotionConfig>
  );
};

export default BlackwallKinet;
