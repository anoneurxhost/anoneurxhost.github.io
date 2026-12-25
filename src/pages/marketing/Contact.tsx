import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import SEO from "@/components/SEO";

const EASE = [0.22, 1, 0.36, 1] as const;

const CONTACT_EMAIL = "connect@anoneurx.com";
/** Web3Forms emails each message to the inbox this key was made for. The key is meant to be public. */
const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const WEB3FORMS_KEY = "47cbcd66-78fc-460d-a6a6-665afde9ac19";

const rise: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  show: (i = 0) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, delay: i * 0.12, ease: EASE } }),
};
const inView = { once: true, amount: 0.25 } as const;

/* ------------------------------------------------------------ hero network */

// Coordinates in a 1200 × 675 view box. The hub sits slightly right of centre.
const HUB = { x: 640, y: 330 };
const SOLID = [
  { x: 330, y: 430, d: 0.2 },
  { x: 720, y: 120, d: 0.45 },
  { x: 790, y: 250, d: 0.6 },
];
const DOTTED = [
  { x: 360, y: 150, d: 0.9 },
  { x: 960, y: 60, d: 1.0 },
  { x: 800, y: 430, d: 1.1 },
  { x: 900, y: 600, d: 1.2 },
];

/** A large soft colour glow that drifts slowly. */
const Glow = ({ className, drift }: { className: string; drift: { x: number[]; y: number[] } }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute rounded-full blur-[90px] ${className}`}
      animate={reduce ? undefined : drift}
      transition={{ duration: 18, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
    />
  );
};

/** Hub with gradient lines that draw themselves out to nodes, plus dotted links. */
const Network = () => (
  <svg viewBox="0 0 1200 675" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
    <defs>
      <linearGradient id="contact-line" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#818cf8" />
        <stop offset="0.55" stopColor="#fb7185" />
        <stop offset="1" stopColor="#fcd34d" />
      </linearGradient>
    </defs>

    {DOTTED.map((n) => (
      <motion.line
        key={`d-${n.x}`}
        x1={HUB.x}
        y1={HUB.y}
        x2={n.x}
        y2={n.y}
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1"
        strokeDasharray="3 5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: n.d, ease: EASE }}
      />
    ))}

    {SOLID.map((n) => (
      <motion.line
        key={`s-${n.x}`}
        x1={HUB.x}
        y1={HUB.y}
        x2={n.x}
        y2={n.y}
        stroke="url(#contact-line)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.4, delay: n.d, ease: EASE }}
      />
    ))}

    {[...SOLID, ...DOTTED].map((n) => (
      <motion.circle
        key={`n-${n.x}`}
        cx={n.x}
        cy={n.y}
        r="5"
        fill="white"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: [0, 1, 0.7, 1], scale: 1 }}
        transition={{
          scale: { duration: 0.6, delay: n.d + 0.9, ease: EASE },
          opacity: { duration: 4, delay: n.d + 0.9, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
        }}
        style={{ transformOrigin: `${n.x}px ${n.y}px` }}
      />
    ))}

    <motion.circle
      cx={HUB.x}
      cy={HUB.y}
      r="6"
      fill="white"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      style={{ transformOrigin: `${HUB.x}px ${HUB.y}px` }}
    />
  </svg>
);

/* ----------------------------------------------------------------- page */

const EMAILS = [
  { address: "connect@anoneurx.com", note: "Partnerships, press and business enquiries" },
  { address: "sayhi@anoneurx.com", note: "Questions, feedback, or just to say hello" },
];

/** Minimal underline field: the label floats up when typing, and a gradient line sweeps in on focus. */
const Field = ({
  id,
  label,
  type = "text",
  value,
  onChange,
  multiline = false,
}: {
  id: "name" | "email" | "message";
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  multiline?: boolean;
}) => {
  const base =
    "peer block w-full resize-none border-0 border-b border-white/15 bg-transparent px-0 pb-3 pt-7 text-lg font-light text-white placeholder-transparent outline-none transition-colors focus:border-white/25";
  return (
    <div className="group relative">
      {multiline ? (
        <textarea id={id} rows={4} placeholder={label} value={value} onChange={onChange} required className={base} />
      ) : (
        <input id={id} type={type} placeholder={label} value={value} onChange={onChange} required className={base} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-1 text-xs uppercase tracking-[0.25em] text-white/45 transition-all duration-300 peer-placeholder-shown:top-7 peer-placeholder-shown:text-lg peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-white/40 peer-focus:top-1 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.25em] peer-focus:text-white/70"
      >
        {label}
      </label>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-indigo-300 via-rose-300 to-amber-200 transition-transform duration-500 ease-out group-focus-within:scale-x-100"
      />
    </div>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const messageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: messageRef, offset: ["start end", "start 0.25"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = new FormData();
    body.append("access_key", WEB3FORMS_KEY);
    body.append("subject", `Website message from ${formData.name}`);
    body.append("from_name", "Anoneurx website");
    Object.entries(formData).forEach(([key, value]) => body.append(key, value));
    if (new FormData(e.currentTarget).get("botcheck")) body.append("botcheck", "true");
    setErrorMessage("");
    setStatus("sending");

    try {
      const response = await fetch(WEB3FORMS_URL, { method: "POST", body });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message);
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      // What the visitor typed stays in the form.
      setStatus("error");
      setErrorMessage(`Your message wasn't sent. Try again, or write to ${CONTACT_EMAIL}.`);
    }
  };

  return (
    <PageTransition>
      <SEO
        title="Contact Anoneurx"
        path="/contact"
        description="Get in touch with Anoneurx for partnerships, support, press or general enquiries."
      />

      <div className="relative bg-[#0b0c12] text-white">
        {/* fine film grain over the whole page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] opacity-[0.07] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* ===================== HERO ===================== */}
        <section className="relative flex min-h-[100svh] items-center overflow-hidden" aria-label="Contact">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="absolute inset-x-0 top-0 z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-7"
          >
            <Link to="/" className="group inline-flex items-center gap-2 text-white/70 transition-colors hover:text-white" aria-label="Back to Anoneurx home">
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
              <span className="font-brand text-sm tracking-[0.3em]">ANONEURX</span>
            </Link>
            <a href="#write" className="text-xs uppercase tracking-[0.3em] text-white/50 transition-colors hover:text-white">
              Write to us
            </a>
          </motion.div>
          <Glow className="left-[30%] top-[8%] h-[420px] w-[420px] bg-rose-900/40" drift={{ x: [0, 40], y: [0, 30] }} />
          <Glow className="left-[46%] top-[30%] h-[380px] w-[380px] bg-indigo-700/35" drift={{ x: [0, -30], y: [0, 20] }} />
          <Glow className="left-[14%] top-[54%] h-[220px] w-[220px] bg-rose-500/25" drift={{ x: [0, 20], y: [0, -20] }} />
          <Glow className="bottom-[-10%] right-[8%] h-[460px] w-[460px] bg-amber-500/20" drift={{ x: [0, -40], y: [0, -30] }} />
          <Glow className="bottom-[2%] right-[2%] h-[360px] w-[360px] bg-indigo-600/25" drift={{ x: [0, 30], y: [0, 10] }} />

          <Network />

          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 text-center md:flex-row md:items-center md:justify-between md:text-left">
            <motion.h1 variants={rise} initial="hidden" animate="show" custom={4} className="text-3xl font-light tracking-tight text-white sm:text-4xl">
              Start a conversation
            </motion.h1>
            <motion.p variants={rise} initial="hidden" animate="show" custom={5} className="text-3xl font-light tracking-tight text-white/90 sm:text-4xl md:text-right">
              with the people behind Anoneurx
            </motion.p>
          </div>

          <motion.a
            href="#write"
            aria-label="Scroll to the contact form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
            className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
          >
            <span className="text-[10px] uppercase tracking-[0.35em] text-white/45">Write to us</span>
            <span className="relative block h-10 w-px overflow-hidden bg-white/15">
              <motion.span
                className="absolute left-0 top-0 block h-3 w-px bg-white motion-reduce:hidden"
                animate={{ y: [-12, 40] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </motion.a>
        </section>

        {/* ===================== MESSAGE ===================== */}
        <section ref={messageRef} id="write" className="relative flex min-h-[100svh] items-center overflow-hidden px-6 py-28">
          <Glow className="left-[-6%] top-[18%] h-[420px] w-[420px] bg-indigo-700/30" drift={{ x: [0, 40], y: [0, -20] }} />
          <Glow className="left-[38%] top-[50%] h-[300px] w-[300px] bg-rose-800/25" drift={{ x: [0, -30], y: [0, 30] }} />
          <Glow className="bottom-[-12%] right-[-4%] h-[460px] w-[460px] bg-amber-500/15" drift={{ x: [0, -30], y: [0, -20] }} />

          {/* gradient line drawing down from the hero as you scroll */}
          <motion.span
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute left-1/2 top-0 h-28 w-px origin-top bg-gradient-to-b from-white/0 via-rose-300/70 to-amber-200/0"
          />

          <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
            <motion.div initial="hidden" whileInView="show" viewport={inView}>
              <motion.p variants={rise} className="text-[11px] font-medium uppercase tracking-[0.45em] text-white/50">
                Write to us
              </motion.p>
              <motion.h2 variants={rise} custom={1} className="mt-6 text-4xl font-light leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Tell us what
                <br />
                you're building.
              </motion.h2>
              <motion.p variants={rise} custom={2} className="mt-6 max-w-md text-base font-light leading-relaxed text-white/60 sm:text-lg">
                Questions, partnerships, press or feedback — send a note and the right person on our team will reply.
              </motion.p>

              <motion.ul variants={rise} custom={3} className="mt-12 space-y-7">
                {EMAILS.map((e) => (
                  <li key={e.address}>
                    <a href={`mailto:${e.address}`} className="group inline-block">
                      <span className="relative inline-flex items-center gap-2 text-xl font-light text-white sm:text-2xl">
                        {e.address}
                        <ArrowUpRight className="h-4 w-4 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-indigo-300 via-rose-300 to-amber-200 transition-transform duration-500 ease-out group-hover:scale-x-100"
                        />
                      </span>
                      <span className="mt-1.5 block text-sm text-white/45">{e.note}</span>
                    </a>
                  </li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.form
              variants={rise}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              custom={2}
              onSubmit={handleSubmit}
              className="relative self-center"
            >
              {/* Hidden from people. Bots tick it, and Web3Forms drops their message. */}
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
              <div className="space-y-8">
                <Field id="name" label="Your name" value={formData.name} onChange={handleChange} />
                <Field id="email" label="Email address" type="email" value={formData.email} onChange={handleChange} />
                <Field id="message" label="How can we help?" value={formData.message} onChange={handleChange} multiline />
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-6">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex h-14 items-center gap-3 rounded-full bg-white pl-8 pr-2 text-sm font-semibold text-slate-950 transition-all duration-300 hover:shadow-[0_10px_50px_-10px_rgba(251,113,133,0.45)] disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>

                <div aria-live="polite" className="text-sm">
                  {status === "success" && (
                    <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-emerald-300">
                      <Check className="h-4 w-4" /> Sent. We'll be in touch soon.
                    </motion.p>
                  )}
                  {status === "error" && (
                    <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="text-rose-300">
                      {errorMessage}
                    </motion.p>
                  )}
                </div>
              </div>
            </motion.form>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Contact;
