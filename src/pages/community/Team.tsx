import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, GraduationCap, Handshake } from "lucide-react";
import { Link } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import { CORAL, EmailButton, Mark, Portrait, ProfileStyles, RowList, type Row } from "@/components/people/ProfileKit";
import astra from "@/assets/people/astra.png";
import { teamPortfolios, type TeamPortfolio } from "@/data/teamPortfolios";
import { fetchAllPortfolios, subscribe } from "@/lib/teamStore";

const ease = [0.22, 1, 0.36, 1] as const;
const CEO_SLUG = "muhammadqasim";
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const personRow = (m: TeamPortfolio): Row =>
  m.slug === CEO_SLUG
    ? {
        id: m.slug,
        name: m.name,
        text: "Started Anoneurx, and builds Black Wall, Black Link and Aegis.",
        status: `Founder & CEO, ${m.location}`,
        href: "/ceo",
        screen: <span className="font-mono text-[13px]">hello<span className="profile-caret">_</span></span>,
      }
    : {
        id: m.slug,
        name: m.name,
        text: m.tagline,
        status: [m.title, m.location].filter(Boolean).join(", "),
        href: `/people/${slugify(m.department) || "team"}/${m.slug}`,
        screen: m.photo
          ? <img src={m.photo} alt="" className="h-16 w-16 rounded-full object-cover" />
          : m.projects.some((p) => p.title === "ASTRA")
          ? <img src={astra} alt="" className="h-14 w-auto" />
          : <span className="text-5xl font-semibold">{m.name.charAt(0)}</span>,
      };

const JOIN: Row[] = [
  {
    id: "code",
    name: "Contribute code",
    text: "Our open source work is on GitHub. Read it, open an issue, or send a change.",
    href: "https://github.com/anoneurx",
    screen: <Code2 className="h-10 w-10" strokeWidth={1.5} />,
  },
  {
    id: "careers",
    name: "Work or intern with us",
    text: "Internships and other ways to get involved are on the careers site.",
    href: "/careers",
    screen: <GraduationCap className="h-10 w-10" strokeWidth={1.5} />,
  },
  {
    id: "collaborate",
    name: "Collaborate",
    text: "For universities, companies and independent builders with a project in mind.",
    href: "/collaboration",
    screen: <Handshake className="h-10 w-10" strokeWidth={1.5} />,
  },
];

const Team = () => {
  const reduce = useReducedMotion();
  const [members, setMembers] = useState<TeamPortfolio[]>(() => Object.values(teamPortfolios));
  const [personId, setPersonId] = useState<string | null>(null);
  const [joinId, setJoinId] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const refresh = () =>
      fetchAllPortfolios()
        .then((all) => mounted && all.length && setMembers(all))
        .catch(() => {});
    refresh();
    const unsubscribe = subscribe(refresh);
    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  // The founder first, then everyone else by name.
  const people = useMemo(
    () => [...members].sort((a, b) => Number(b.slug === CEO_SLUG) - Number(a.slug === CEO_SLUG) || a.name.localeCompare(b.name)).map(personRow),
    [members],
  );
  const active = JOIN.find((r) => r.id === joinId) ?? people.find((r) => r.id === personId);
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease },
  });

  return (
    <PageTransition>
      <ProfileStyles />
      <div className="profile-page bg-white text-[#2b2c30]">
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
            <header className="flex flex-col justify-center py-16 lg:min-h-[72vh] lg:py-24">
              <motion.h1 {...rise(0.05)} className="text-[clamp(3.2rem,7.2vw,6.75rem)] font-semibold leading-[0.93] tracking-[-0.055em]">
                People
              </motion.h1>
              <motion.p {...rise(0.15)} className="mt-8 max-w-[34ch] text-xl leading-relaxed text-[#4b4d53] sm:text-2xl sm:leading-relaxed">
                {people.length === 1
                  ? "Right now, Anoneurx is one person and a laptop. There's room for more."
                  : "The people who build Anoneurx, and how you can join them."}
              </motion.p>
            </header>

            <section aria-labelledby="who" className="pb-24 lg:pb-32">
              <h2 id="who" className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Who's here</h2>
              <RowList rows={people} onActive={setPersonId} />
            </section>

            <section aria-labelledby="join" className="pb-24 lg:pb-36">
              <h2 id="join" className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Join in</h2>
              <RowList rows={JOIN} onActive={setJoinId} />
            </section>
          </main>
        </div>

        <footer className="px-6 py-20 sm:px-10 lg:px-[6vw] lg:py-28" style={{ background: CORAL }}>
          <p className="max-w-[22ch] text-balance text-[clamp(2rem,4.4vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
            Want to build something with us? Write to us.
          </p>
          <div className="mt-10"><EmailButton email="connect@anoneurx.com" /></div>
        </footer>
      </div>
    </PageTransition>
  );
};

export default Team;
