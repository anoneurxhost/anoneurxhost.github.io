import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Link } from "react-router-dom";
import { teamPortfolios } from "@/data/teamPortfolios";
import logo from "@/assets/logo.jpeg";

/** The parts shared by the CEO page and the People page. */

const ceo = teamPortfolios.muhammadqasim;

// Colours come from the portrait: the hoodie, the hair, and the white it sits on.
export const CORAL = "#ee8a74";

export const Mark = ({ className }: { className?: string }) => <img src={logo} alt="" width={265} height={308} className={`w-auto ${className}`} />;

export const ProfileStyles = () => (
  <>
      {/* The site's dark theme colours every tag. Undo that here, at a weight that lets the classes below win. */}
      <style>{`
        :where(.profile-page) :is(h1, h2, p, span, div, li, dt, dd, a) { color: inherit; }
        .profile-page ::selection { background: ${CORAL}; color: #2b2c30; }
        .profile-page :focus-visible { outline-color: #2b2c30; outline-offset: 4px; }
        .profile-caret { animation: profile-caret 1.1s steps(1) infinite; }
        @keyframes profile-caret { 50% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .profile-caret { animation: none; } }
      `}</style>
  </>
);

/** The portrait leans towards the pointer, and its laptop shows `screen`. */
export const Portrait = ({ screen, id }: { screen: ReactNode; id: string }) => {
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

export const EmailButton = ({ email }: { email: string }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = `mailto:${email}`;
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
      aria-label={`Copy ${email}`}
      className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#2b2c30] pl-5 pr-4 text-[15px] font-medium text-white transition-transform duration-150 hover:bg-[#3a3b40] active:scale-[0.97]"
    >
      <span className="grid" aria-live="polite">
        {/* Both labels take up the same space, so the button doesn't change size. */}
        <span className={`col-start-1 row-start-1 transition duration-200 ${copied ? "-translate-y-2 opacity-0" : ""}`} aria-hidden={copied}>{email}</span>
        <span className={`col-start-1 row-start-1 transition duration-200 ${copied ? "" : "translate-y-2 opacity-0"}`} aria-hidden={!copied}>Copied</span>
      </span>
      <Icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
    </button>
  );
};

/** `screen` shows on the laptop while the row is pointed at, focused or in the middle of the screen. */
export type Row = { id: string; name: string; text: string; status?: string; href: string; screen: ReactNode };

/** Large link rows. `onActive` gets the row the visitor is on, or null. */
export const RowList = ({ rows, onActive }: { rows: Row[]; onActive: (id: string | null) => void }) => {
  const [inView, setInView] = useState<string | null>(null);
  const [pointed, setPointed] = useState<string | null>(null);
  const point = (id: string | null) => (e: PointerEvent) => e.pointerType === "mouse" && setPointed(id);
  const active = pointed ?? inView;
  useEffect(() => onActive(active), [active, onActive]);

  return (
    <ul className="mt-8 border-t border-[#d9dbde]">
      {rows.map((w) => {
        const props = {
          onPointerEnter: point(w.id),
          onPointerLeave: point(null),
          onFocus: () => setPointed(w.id),
          onBlur: () => setPointed(null),
          className: "group relative block overflow-hidden py-8 transition-[padding] duration-300 ease-out hover:px-6 focus-visible:px-6",
        };
        const body = (
          <>
            <span className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100" style={{ background: CORAL }} />
            <span className="relative block">
              <span className="flex items-start justify-between gap-6">
                <span className="text-2xl font-semibold tracking-[-0.025em] sm:text-[1.75rem]">{w.name}</span>
                <ArrowUpRight className="mt-1 h-6 w-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.75} />
              </span>
              <span className="mt-3 block max-w-[52ch] text-[17px] leading-relaxed text-[#4b4d53] transition-colors group-hover:text-[#2b2c30] group-focus-visible:text-[#2b2c30]">{w.text}</span>
              {w.status && <span className="mt-4 block text-sm font-medium">{w.status}</span>}
            </span>
          </>
        );
        return (
          <motion.li key={w.id} onViewportEnter={() => setInView(w.id)} onViewportLeave={() => setInView((v) => (v === w.id ? null : v))} viewport={{ margin: "-48% 0px -48% 0px" }} className="border-b border-[#d9dbde]">
            {w.href.startsWith("/") ? <Link to={w.href} {...props}>{body}</Link> : <a href={w.href} target="_blank" rel="noreferrer" {...props}>{body}</a>}
          </motion.li>
        );
      })}
    </ul>
  );
};
