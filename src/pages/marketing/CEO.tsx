import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight, Check, Copy, Server, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import SEO from "@/components/SEO";
import { teamPortfolios } from "@/data/teamPortfolios";
import logo from "@/assets/logo.jpeg";
import signature from "@/assets/documents/signature-qasim.png";

const ceo = teamPortfolios.muhammadqasim;

// Colours come from the portrait: the hoodie, the hair, and the white it sits on.
const CORAL = "#ee8a74";
const ease = [0.22, 1, 0.36, 1] as const;

const Mark = ({ className }: { className?: string }) => <img src={logo} alt="" width={265} height={308} className={`w-auto ${className}`} />;

/** What I'm working on. `screen` shows on the laptop while the row is pointed at, focused or in the middle of the screen. */
const WORK: { id: string; name: string; text: string; status: string; href: string; screen: ReactNode }[] = [
  {
    id: "blackwall",
    name: "Black Wall",
    text: "An operating system written from scratch in Rust, kernel included. It starts, it gives you a shell, and you can read every line of it.",
    status: "Open source, early",
    href: "https://github.com/anoneurx/blackwall",
    screen: <span className="font-mono text-[13px]">blackwall&gt;<span className="ceo-caret">_</span></span>,
  },
  {
    id: "blacklink",
    name: "Black Link",
    text: "One place to run your own servers, on your own machines. Your browser talks to your server directly.",
    status: "In final development",
    href: "https://blacklink.anoneurx.com",
    screen: <Server className="h-9 w-9" strokeWidth={1.5} />,
  },
  {
    id: "aegis",
    name: "Aegis",
    text: "Security for small teams that don't have a security team. It checks what you run and tells you what to fix first.",
    status: "In development",
    href: "https://aegis.anoneurx.com",
    screen: <ShieldCheck className="h-10 w-10" strokeWidth={1.5} />,
  },
  {
    id: "research",
    name: "Cache policies",
    text: "What it costs to change how a running system uses its memory, measured in Redis, Valkey and Linux. The code and raw results are public.",
    status: "Research",
    href: "https://github.com/anoneurx/runtime-policy-switching",
    screen: <span className="font-mono text-[13px]">lru → lfu</span>,
  },
];

const RULES = [
  ["Build small, sharp tools.", "One job, done properly, is worth more than ten half-finished features."],
  ["Optimize for clarity.", "If you can't tell what it does, you can't tell whether it's safe."],
  ["Respect the user.", "Your machine and your data are yours. Software should ask, not assume."],
  ["Ship.", "People can only use what exists. So we say plainly what's ready and what isn't."],
];

const LINKS = [
  ["GitHub", ceo.github],
  ["LinkedIn", ceo.linkedin],
  ["X", ceo.twitter],
].filter((l): l is [string, string] => !!l[1]);

/** The portrait leans towards the pointer, and its laptop shows `screen`. */
const Portrait = ({ screen, id }: { screen: ReactNode; id: string }) => {
  const reduce = useReducedMotion();
  const rotate = useSpring(0, { stiffness: 90, damping: 14 });
  const y = useSpring(0, { stiffness: 260, damping: 12 });

  useEffect(() => {
    if (reduce) return;
    const lean = (e: globalThis.PointerEvent) => e.pointerType === "mouse" && rotate.set((e.clientX / window.innerWidth - 0.3) * 5);
    window.addEventListener("pointermove", lean);
    return () => window.removeEventListener("pointermove", lean);
  }, [reduce, rotate]);

  // A small bounce whenever something new comes up on the laptop.
  useEffect(() => {
    if (reduce) return;
    y.set(-7);
    const back = window.setTimeout(() => y.set(0), 110);
    return () => window.clearTimeout(back);
  }, [id, reduce, y]);

  return (
    <motion.div style={{ rotate, y, transformOrigin: "50% 92%" }} className="relative w-[min(370px,78vw)] mix-blend-multiply">
      <img src={ceo.photo} alt={`Illustration of ${ceo.name} sitting with a laptop`} width={370} height={409} className="block h-auto w-full [mask-image:linear-gradient(to_right,transparent,#000_14%,#000_92%,transparent)]" />
      <div className="absolute left-[25.5%] top-[58.5%] grid h-[21.5%] w-[43%] place-items-center overflow-hidden text-[#5b2a20]" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={id}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.16 }}
          >
            {screen}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const EmailButton = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ceo.email);
    } catch {
      window.location.href = `mailto:${ceo.email}`;
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };
  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${ceo.email}`}
      className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#2b2c30] pl-5 pr-4 text-[15px] font-medium text-white transition-transform duration-150 hover:bg-[#3a3b40] active:scale-[0.97]"
    >
      <span className="grid" aria-live="polite">
        {/* Both labels take up the same space, so the button doesn't change size. */}
        <span className={`col-start-1 row-start-1 transition duration-200 ${copied ? "-translate-y-2 opacity-0" : ""}`} aria-hidden={copied}>{ceo.email}</span>
        <span className={`col-start-1 row-start-1 transition duration-200 ${copied ? "" : "translate-y-2 opacity-0"}`} aria-hidden={!copied}>Copied</span>
      </span>
      <Icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
    </button>
  );
};

const LahoreTime = () => {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const read = () => setNow(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" }).format(new Date()));
    read();
    const timer = window.setInterval(read, 10_000);
    return () => window.clearInterval(timer);
  }, []);
  return <>Lahore{now && <>, where it's <time className="tabular-nums">{now}</time></>}</>;
};

/** Writes itself when it comes into view, and again on click. */
const Signature = () => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const [round, setRound] = useState(0);
  return (
    <button ref={ref} type="button" onClick={() => setRound((r) => r + 1)} aria-label="Sign again" className="-ml-4 block w-[min(420px,84vw)] rounded-lg">
      <motion.img
        key={round}
        src={signature}
        alt={`Signature of ${ceo.name}`}
        width={655}
        height={324}
        className="h-auto w-full"
        initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
        animate={reduce || seen ? { clipPath: "inset(0 0% 0 0)" } : undefined}
        transition={{ duration: 1.7, ease: [0.65, 0, 0.35, 1] }}
      />
    </button>
  );
};

const CEO = () => {
  const reduce = useReducedMotion();
  const [inView, setInView] = useState<string | null>(null);
  const [pointed, setPointed] = useState<string | null>(null);
  const active = WORK.find((w) => w.id === (pointed ?? inView));
  const point = (id: string | null) => (e: PointerEvent) => e.pointerType === "mouse" && setPointed(id);
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease },
  });

  return (
    <PageTransition>
      <SEO
        title={`${ceo.name} — Founder & CEO`}
        description={`${ceo.name} is the founder and CEO of Anoneurx, building an operating system, server tools and security software people can check for themselves.`}
        path="/ceo"
        image={ceo.photo}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: ceo.name,
          jobTitle: "Founder & CEO",
          worksFor: { "@type": "Organization", name: "Anoneurx" },
          image: ceo.photo,
          email: ceo.email,
          url: "https://anoneurx.com/en-us/ceo",
          sameAs: LINKS.map(([, href]) => href),
        }}
      />
      {/* The site's dark theme colours every tag. Undo that here, at a weight that lets the classes below win. */}
      <style>{`
        :where(.ceo-page) :is(h1, h2, p, span, div, li, dt, dd, a) { color: inherit; }
        .ceo-page ::selection { background: ${CORAL}; color: #2b2c30; }
        .ceo-page :focus-visible { outline-color: #2b2c30; outline-offset: 4px; }
        .ceo-caret { animation: ceo-caret 1.1s steps(1) infinite; }
        @keyframes ceo-caret { 50% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .ceo-caret { animation: none; } }
      `}</style>

      <div className="ceo-page bg-white text-[#2b2c30]">
        <div className="lg:grid lg:grid-cols-[42%_1fr]">
          <div className="flex flex-col bg-[#f1f2f3] lg:sticky lg:top-0 lg:h-screen">
            <Link to="/" className="group inline-flex items-center gap-2.5 self-start p-6 text-[15px] font-semibold sm:p-8">
              <Mark className="h-9 transition-transform duration-300 group-hover:-translate-y-0.5" />
              Anoneurx
            </Link>
            <div className="flex flex-1 items-end justify-center px-6 pb-8 pt-2 lg:items-center lg:pb-20">
              <Portrait id={active?.id ?? "home"} screen={active?.screen ?? <Mark className="h-16" />} />
            </div>
          </div>

          <main className="px-6 sm:px-10 lg:px-[6vw]">
            <header className="flex flex-col justify-center py-16 lg:min-h-screen lg:py-24">
              <motion.h1 {...rise(0.05)} className="text-[clamp(3.2rem,7.2vw,6.75rem)] font-semibold leading-[0.93] tracking-[-0.055em]">
                Muhammad<br />Qasim
              </motion.h1>
              <motion.p {...rise(0.15)} className="mt-8 max-w-[34ch] text-xl leading-relaxed text-[#4b4d53] sm:text-2xl sm:leading-relaxed">
                I started Anoneurx to build software you can check for yourself, instead of taking someone's word for it.
              </motion.p>
              <motion.p {...rise(0.22)} className="mt-6 text-[15px] text-[#63666d]">
                Founder &amp; CEO. I work from <LahoreTime />.
              </motion.p>
              <motion.div {...rise(0.3)} className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-5">
                <EmailButton />
                {LINKS.map(([name, href]) => (
                  <a key={name} href={href} target="_blank" rel="noreferrer" className="group relative py-2 text-[15px] font-medium">
                    {name}
                    <span className="absolute inset-x-0 bottom-1 h-0.5 origin-left scale-x-0 bg-[#2b2c30] transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                ))}
              </motion.div>
            </header>

            <section aria-labelledby="work" className="pb-24 lg:pb-36">
              <h2 id="work" className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">What I'm working on</h2>
              <ul className="group/list mt-8 border-t border-[#d9dbde]">
                {WORK.map((w) => (
                  <motion.li key={w.id} onViewportEnter={() => setInView(w.id)} onViewportLeave={() => setInView((v) => (v === w.id ? null : v))} viewport={{ margin: "-48% 0px -48% 0px" }} className="border-b border-[#d9dbde]">
                    <a
                      href={w.href}
                      target="_blank"
                      rel="noreferrer"
                      onPointerEnter={point(w.id)}
                      onPointerLeave={point(null)}
                      onFocus={() => setPointed(w.id)}
                      onBlur={() => setPointed(null)}
                      className="group relative block overflow-hidden py-8 transition-[padding] duration-300 ease-out hover:px-6 focus-visible:px-6"
                    >
                      <span className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100" style={{ background: CORAL }} />
                      <span className="relative block">
                        <span className="flex items-start justify-between gap-6">
                          <span className="text-2xl font-semibold tracking-[-0.025em] sm:text-[1.75rem]">{w.name}</span>
                          <ArrowUpRight className="mt-1 h-6 w-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.75} />
                        </span>
                        <span className="mt-3 block max-w-[52ch] text-[17px] leading-relaxed text-[#4b4d53] transition-colors group-hover:text-[#2b2c30] group-focus-visible:text-[#2b2c30]">{w.text}</span>
                        <span className="mt-4 block text-sm font-medium">{w.status}</span>
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="rules" className="pb-24 lg:pb-36">
              <h2 id="rules" className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">How I work</h2>
              <dl className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
                {RULES.map(([rule, why]) => (
                  <div key={rule}>
                    <dt className="text-xl font-semibold tracking-[-0.02em]">{rule}</dt>
                    <dd className="mt-2 max-w-[34ch] text-[17px] leading-relaxed text-[#4b4d53]">{why}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </main>
        </div>

        <footer className="relative px-6 py-20 sm:px-10 lg:px-[6vw] lg:py-28" style={{ background: CORAL }}>
          <div className="grid items-end gap-12 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="max-w-[22ch] text-balance text-[clamp(2rem,4.4vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
                If something here is useful to you, or wrong, write to me.
              </p>
              <div className="mt-10"><EmailButton /></div>
            </div>
            <Signature />
          </div>
        </footer>
      </div>
    </PageTransition>
  );
};

export default CEO;
