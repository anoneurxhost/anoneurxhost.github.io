import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import SEO from "@/components/SEO";
import AstraLoop from "@/components/people/AstraLoop";
import { EmailButton, Mark, ProfileStyles } from "@/components/people/ProfileKit";
import { getSeedPortfolio } from "@/lib/teamStore";

const ease = [0.22, 1, 0.36, 1] as const;

/** A team member's page. The CEO has a page of their own, in marketing/CEO.tsx. */
const TeamPortfolio = () => {
  const { name } = useParams<{ name: string }>();
  const reduce = useReducedMotion();
  const profile = name ? getSeedPortfolio(name) : undefined;
  if (!profile) return <Navigate to="/people" replace />;

  const url = `https://anoneurx.com/en-us/people/${profile.slug}`;
  const links = [
    ["GitHub", profile.github],
    ["LinkedIn", profile.linkedin],
    ["X", profile.twitter],
    ["Website", profile.website],
  ].filter((l): l is [string, string] => !!l[1]);

  const skills = [...profile.skills.core, ...profile.skills.languages, ...profile.skills.frameworks, ...profile.skills.databases, ...profile.skills.tools];
  const facts = [
    ["Team", profile.department],
    ["Based in", profile.location],
    ["Skills", skills.join(", ")],
    ["Education", profile.education.map((e) => [e.degree, e.school, e.period].filter(Boolean).join(", ")).join("; ")],
  ].filter(([, value]) => value);

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease },
  });

  return (
    <PageTransition>
      <SEO
        title={`${profile.name} — ${profile.title}`}
        description={profile.about.bio || profile.tagline}
        path={`/people/${profile.slug}`}
        image={profile.photo || undefined}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            jobTitle: profile.title,
            worksFor: { "@type": "Organization", name: "Anoneurx", url: "https://anoneurx.com" },
            description: profile.about.bio || profile.tagline,
            image: profile.photo || undefined,
            email: profile.email,
            url,
            sameAs: links.map(([, href]) => href),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "People", item: "https://anoneurx.com/en-us/people" },
              { "@type": "ListItem", position: 2, name: profile.name, item: url },
            ],
          },
        ]}
      />
      <ProfileStyles />
      <style>{`
        .member-page ::selection { background: #d9c4ff; color: #21143f; }
        .member-dark :focus-visible { outline-color: #e6d8ff; }
      `}</style>
      <div className="profile-page member-page min-h-screen bg-[#f4f1fa] text-[#21143f]">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <nav aria-label="Profile" className="flex items-center justify-between py-6 text-[15px] font-medium sm:py-8">
            <Link to="/" className="inline-flex items-center gap-2.5 font-semibold"><Mark className="h-9 mix-blend-multiply" />Anoneurx</Link>
            <Link to="/people" className="group inline-flex items-center gap-2 py-2">
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />All people
            </Link>
          </nav>

          <header className="pb-20 pt-10 sm:pt-14 lg:pb-28">
            <motion.h1
              {...rise(0.05)}
              className={`-ml-[0.05em] font-semibold leading-[0.9] tracking-[-0.06em] ${profile.name.length <= 5 ? "text-[34vw] sm:text-[clamp(5.5rem,24vw,19rem)]" : "text-[clamp(3.2rem,10vw,8rem)]"}`}
            >
              {profile.name}
            </motion.h1>
            <div className="mt-10 grid gap-14 lg:mt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
              <motion.div {...rise(0.15)}>
                <p className="text-2xl font-semibold tracking-[-0.025em] text-[#6a23d9] sm:text-3xl">{profile.title}</p>
                <p className="mt-4 max-w-[36ch] text-xl leading-relaxed text-[#4d4366] sm:text-2xl sm:leading-relaxed">{profile.tagline}</p>
                <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                  {profile.email && <EmailButton email={profile.email} />}
                  {links.map(([label, href]) => (
                    <a key={label} href={href} target="_blank" rel="noreferrer" className="py-2 text-[15px] font-medium underline decoration-[#b9a3e3] decoration-2 underline-offset-[6px] transition-colors hover:decoration-[#6a23d9]">{label}</a>
                  ))}
                </div>
              </motion.div>
              <motion.dl {...rise(0.25)} className="self-start text-[17px] leading-relaxed">
                {facts.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-5 border-t border-[#d8cfe9] py-4">
                    <dt className="text-[#6b6085]">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </motion.dl>
            </div>
          </header>
        </div>

        {profile.projects.map((project) => (
          <section key={project.title} aria-label={project.title} className="member-dark bg-[#21143f] text-white">
            <div className="mx-auto grid max-w-[1280px] items-center gap-14 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:py-28">
              <div>
                <h2 className="text-balance text-[clamp(2.25rem,4.6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.045em]">Working on {project.title}</h2>
                <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-[#d5cbe9] sm:text-xl sm:leading-relaxed">{project.description}</p>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer" className="group mt-9 inline-flex h-12 items-center gap-2.5 rounded-full bg-[#e6d8ff] px-5 text-[15px] font-medium text-[#21143f] transition-colors hover:bg-white">
                    See {project.title}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}
              </div>
              {project.title === "ASTRA" && <AstraLoop />}
            </div>
          </section>
        ))}

        {profile.timeline.length > 0 && (
          <section aria-labelledby="path" className="mx-auto max-w-[1280px] px-6 py-20 sm:px-10 lg:py-28">
            <h2 id="path" className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">At Anoneurx</h2>
            <ol className="mt-10">
              {profile.timeline.map((t) => (
                <li key={t.title} className="grid gap-x-10 gap-y-2 border-t border-[#d8cfe9] py-7 sm:grid-cols-[11rem_1fr] lg:grid-cols-[11rem_1fr_1.2fr]">
                  <p className="text-[17px] text-[#6b6085]">{t.year}</p>
                  <h3 className="text-xl font-semibold tracking-[-0.02em]" style={{ color: "inherit" }}>{t.title}</h3>
                  <p className="max-w-[46ch] text-[17px] leading-relaxed text-[#4d4366] sm:col-start-2 lg:col-start-3">{t.description}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {profile.email && (
          <footer className="bg-[#e2d5fa]">
            <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-9 px-6 py-16 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:py-20">
              <p className="max-w-[20ch] text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.035em] sm:text-[2.75rem]">
                Have a question for {profile.name}? Send an email.
              </p>
              <EmailButton email={profile.email} />
            </div>
          </footer>
        )}
      </div>
    </PageTransition>
  );
};

export default TeamPortfolio;
