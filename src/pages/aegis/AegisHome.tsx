import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import SEO from "@/components/SEO";
import PageTransition from "@/components/PageTransition";
import HeroCards from "./HeroCards";
import { AutoFixVideo, CodeScanVideo, ServerHardenVideo, TrafficShieldVideo, VideoFrame } from "./MiniVideos";

const EASE = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
  show: (i = 0) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, delay: 0.1 + i * 0.12, ease: EASE } }),
};
const inView = { once: true, amount: 0.3 } as const;

/* --------------------------------------------------------------- hero art */

/* ----------------------------------------------------------- article parts */

const SECTIONS = [
  { id: "how-it-works", label: "How Aegis works" },
  { id: "find", label: "Finds bugs before you ship" },
  { id: "stop", label: "Stops attacks as they happen" },
  { id: "harden", label: "Hardens your servers" },
  { id: "fix", label: "Fixes, not just alerts" },
  { id: "control", label: "You stay in control" },
  { id: "access", label: "Early access" },
];

const useActiveSection = () => {
  const [active, setActive] = useState(SECTIONS[0].id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
};

const Section = ({ id, title, children }: { id: string; title?: string; children: ReactNode }) => (
  <motion.section
    id={id}
    initial="hidden"
    whileInView="show"
    viewport={inView}
    className="scroll-mt-28 space-y-6"
  >
    {title && (
      <motion.h2 variants={rise} className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {title}
      </motion.h2>
    )}
    {children}
  </motion.section>
);

const P = ({ children, i = 1 }: { children: ReactNode; i?: number }) => (
  <motion.p variants={rise} custom={i} className="text-base leading-[1.8] text-white/70 sm:text-[17px]">
    {children}
  </motion.p>
);

const Clip = ({ children, caption }: { children: ReactNode; caption: string }) => (
  <motion.div variants={rise} custom={2} className="!mt-10 lg:-mx-16">
    {children}
    <p className="mt-3 text-center text-xs text-white/40">{caption}</p>
  </motion.div>
);

/* --------------------------------------------------------------------- page */

const AegisHome = () => {
  const active = useActiveSection();

  return (
    <PageTransition>
      <SEO
        title="Aegis — AI Security"
        path="/aegis"
        description="Aegis is an AI security engineer: it finds bugs and vulnerabilities before you ship, blocks attacks as they happen, hardens your servers and proposes fixes your team can merge."
      />
      {/* ===================== HERO ===================== */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pb-20 pt-32 sm:px-6">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" aria-hidden="true" />
        <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="max-w-xl">
          <motion.p variants={rise} initial="hidden" animate="show" custom={0} className="text-[11px] font-medium uppercase tracking-[0.4em] text-white/55">
            Aegis · AI security
          </motion.p>
          <motion.h1 variants={rise} initial="hidden" animate="show" custom={1} className="mt-5 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Meet Astra Aegis
          </motion.h1>
          <motion.p variants={rise} initial="hidden" animate="show" custom={2} className="mt-5 text-lg text-white/70 sm:text-xl">
            Find the flaw before attackers do.
          </motion.p>
          <motion.div variants={rise} initial="hidden" animate="show" custom={3} className="mt-9 flex flex-col items-start gap-3 sm:flex-row">
            <a
              href="#access"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-white/90 hover:shadow-[0_10px_40px_-10px_rgba(255,255,255,0.5)]"
            >
              Secure your app
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#how-it-works"
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-7 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:border-white/45 hover:bg-white/10"
            >
              See how it works
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>
        </div>

        <HeroCards />
      </section>

      {/* ===================== ARTICLE ===================== */}
      {/* Scrim: the globe dims behind the reading column, fading in below the hero. */}
      <div className="relative bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.86)_14rem)] px-4 pb-32 pt-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[200px_minmax(0,1fr)]">
          {/* sticky contents */}
          <nav aria-label="On this page" className="hidden lg:block">
            <ul className="sticky top-28 space-y-1 border-l border-white/10">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`-ml-px block border-l py-1.5 pl-4 text-[13px] transition-colors duration-300 ${
                      active === s.id ? "border-white text-white" : "border-transparent text-white/45 hover:text-white/80"
                    }`}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="mx-auto w-full max-w-2xl space-y-24">
            <Section id="how-it-works">
              <P i={0}>
                Aegis is an AI security engineer that works alongside your team. It reads your code to find bugs and
                vulnerabilities before they ship, watches live traffic to stop attacks as they happen, and keeps the
                servers your apps run on hardened.
              </P>
              <P>
                When it finds a problem, it doesn't just raise an alert. It explains what's wrong, shows the exact line,
                and proposes a fix your team can review and merge.
              </P>
            </Section>

            <Section id="find" title="Finds bugs before you ship">
              <P>
                Aegis scans every change for the mistakes attackers look for: injection flaws, broken authentication,
                unsafe dependencies and leaked secrets. Findings come with a severity and the exact location, so nothing
                gets lost in a report.
              </P>
              <Clip caption="Aegis flags an SQL injection in a login handler and rewrites it as a parameterised query.">
                <VideoFrame label="Aegis scanning a login handler, flagging an SQL injection and fixing it">
                  {(playing) => <CodeScanVideo playing={playing} />}
                </VideoFrame>
              </Clip>
            </Section>

            <Section id="stop" title="Stops attacks as they happen">
              <P>
                In production, Aegis sits in front of your app and inspects each request. Path traversal, injection and
                cross-site scripting attempts are blocked before they reach your code, while real users pass straight
                through.
              </P>
              <Clip caption="Malicious requests are blocked in real time; ordinary traffic is untouched.">
                <VideoFrame label="Live request stream with malicious requests blocked">
                  {(playing) => <TrafficShieldVideo playing={playing} />}
                </VideoFrame>
              </Clip>
            </Section>

            <Section id="harden" title="Hardens your servers">
              <P>
                Aegis watches your servers for brute-force logins and suspicious access, bans offending addresses
                automatically, and checks every host against a hardening baseline: firewall rules, key-only SSH, modern
                TLS and security updates.
              </P>
              <Clip caption="Repeated failed logins trigger an automatic ban while the hardening checklist completes.">
                <VideoFrame label="Failed SSH logins rising until the IP is banned, beside a hardening checklist">
                  {(playing) => <ServerHardenVideo playing={playing} />}
                </VideoFrame>
              </Clip>
            </Section>

            <Section id="fix" title="Fixes, not just alerts">
              <P>
                Every finding can become a pull request. Aegis writes the patch, re-scans it, and runs your tests, so
                your team reviews a ready change instead of a ticket.
              </P>
              <Clip caption="Aegis opens a pull request with the fix; tests and a security re-scan pass before merge.">
                <VideoFrame label="A pull request with the security fix, checks passing">
                  {(playing) => <AutoFixVideo playing={playing} />}
                </VideoFrame>
              </Clip>
            </Section>

            <Section id="control" title="You stay in control">
              <P>
                Aegis proposes; your team decides. Fixes are never merged without review, blocking rules can be tuned or
                switched off, and every action Aegis takes is logged so you can see exactly what it did and why.
              </P>
              <motion.ul variants={rise} custom={2} className="grid gap-3 sm:grid-cols-3">
                {[
                  ["Human review", "Patches wait for your approval."],
                  ["Tunable rules", "Adjust or disable any protection."],
                  ["Full audit log", "Every action, with its reason."],
                ].map(([t, d]) => (
                  <li key={t} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <Check className="h-4 w-4 text-white/70" />
                    <p className="mt-3 text-sm font-semibold text-white">{t}</p>
                    <p className="mt-1 text-sm text-white/55">{d}</p>
                  </li>
                ))}
              </motion.ul>
            </Section>

            <Section id="access" title="Early access">
              <P>
                Aegis is in development. We're opening early access to teams that want an AI security engineer on
                their apps and servers.
              </P>
              <motion.div variants={rise} custom={2} className="flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/aegis/early-access"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-white/90"
                >
                  Secure your app
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </Section>
          </article>
        </div>
      </div>
    </PageTransition>
  );
};

export default AegisHome;
