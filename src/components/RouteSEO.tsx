import { useLocation, matchPath } from "react-router-dom";
import { POLICY_TITLES, PRODUCT_POLICY_META, isPolicyProduct } from "@/pages/legal/products/meta";
import SEO from "./SEO";
import { canonicalUrl } from "@/lib/site";

/**
 * Site-wide SEO injector. Mounted once in PublicLayout, it looks up the current
 * pathname in the map below and injects a unique <SEO /> with title,
 * description, canonical, OG, Twitter and JSON-LD for that route.
 *
 * Pages that already render their own <SEO /> component simply override this
 * via react-helmet-async's dedupe on <title> / <meta name|property>.
 */

type Entry = {
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: object | object[];
  /** Overrides the canonical/og:url path (used by /share/* aliases). */
  canonicalPath?: string;
  noindex?: boolean;
};


const SITE = "https://anoneurx.com";

const BREADCRUMB = (items: { name: string; item: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: canonicalUrl(it.item),
  })),
});

const SOFTWARE = (name: string, path: string, description: string, extra: object = {}) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name,
  url: canonicalUrl(path),
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Cross-platform",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description,
  ...extra,
});

const humanize = (s?: string) =>
  (s || "")
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const PERSON = (name: string, path: string, jobTitle: string, department?: string) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  url: canonicalUrl(path),
  jobTitle,
  worksFor: { "@type": "Organization", name: "Anoneurx", url: SITE },
  ...(department ? { memberOf: { "@type": "Organization", name: `Anoneurx ${department}` } } : {}),
});

// Exact-path map. For dynamic routes we fall back to pattern matching below.
const map: Record<string, Entry> = {
  "/": {
    title: "Anoneurx",
    description:
      "Anoneurx builds Black Wall OS and the ASTRA research lab, and maintains open source developer tools and published research.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Anoneurx",
        url: SITE,
        logo: `${SITE}/assets/logo.jpeg`,
        sameAs: [],
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Anoneurx",
        url: SITE,
      },
    ],
  },
  "/blacklink": { title: "Anoneurx Black Link — Secure Server Management", description: "Securely connect to and manage your Linux infrastructure with Anoneurx Black Link." },
  "/blacklink/features": { title: "Features — Anoneurx Black Link", description: "Terminal, files, processes, services, metrics, logs, network and security — all through one secure connection." },
  "/blacklink/how-it-works": { title: "How It Works — Anoneurx Black Link", description: "Learn how Anoneurx Black Link orchestrates the dashboard, connection layer, Agent and Linux system." },
  "/blacklink/security": { title: "Security — Anoneurx Black Link", description: "Designed around trust: encrypted sessions, server identity, least privilege, capability-based access and auditability." },
  "/blacklink/agent": { title: "Anoneurx Black Link Agent", description: "Install the Anoneurx Black Link Agent and securely connect your Linux server to Anoneurx Black Link." },
  "/blacklink/docs": { title: "Documentation — Anoneurx Black Link", description: "Guides and references for installing, configuring and integrating Anoneurx Black Link." },
  "/blacklink/pricing": { title: "Pricing — Anoneurx Black Link", description: "Simple infrastructure. Transparent pricing. Plans coming soon." },
  "/blacklink/status": { title: "Status — Anoneurx Black Link", description: "Current state of Anoneurx Black Link services." },
  "/blacklink/changelog": { title: "Changelog — Anoneurx Black Link", description: "Release notes for Anoneurx Black Link." },
  "/blacklink/auth": { title: "Black Link Authentication — Anoneurx", description: "Sign in to Anoneurx Black Link." },
  "/about": { title: "About Anoneurx", description: "Anoneurx is a global software company shipping operating systems, AI, cloud and open source infrastructure for developers." },
  "/contact": { title: "Contact Anoneurx", description: "Get in touch with Anoneurx for partnerships, support, press or general enquiries." },
  "/people": { title: "Anoneurx Team — Engineers, Researchers & Designers", description: "Meet the engineers, researchers and designers of Anoneurx across every department." },
  "/community/leaderboard": { title: "Community Leaderboard", description: "Top Anoneurx community contributors ranked by activity and impact." },
  "/community/mentorship": { title: "Mentorship Program", description: "Apply for the Anoneurx mentorship program and grow alongside experienced engineers." },
  "/community/forums": { title: "Community Forums", description: "Discuss code, releases, roadmaps and ideas with the Anoneurx community." },
  "/artificial-intelligence": { title: "Artificial Intelligence — Anoneurx", description: "Anoneurx AI — research, applied models, edge inference and enterprise deployments." },
  "/robotics-systems": { title: "Robotics Systems — Anoneurx", description: "Robotics research and platforms from Anoneurx — perception, control and autonomy." },
  "/space-projects": { title: "Space Projects — Anoneurx", description: "Anoneurx space projects — satellite imagery, ground stations and edge compute in orbit." },
  "/web-development": { title: "Web Development — Anoneurx", description: "Anoneurx builds high-performance web applications, platforms and design systems." },
  "/blockchain-systems": { title: "Blockchain Systems — Anoneurx", description: "Anoneurx builds blockchain infrastructure and applied cryptography systems." },
  "/operating-systems": { title: "Operating Systems — Anoneurx", description: "Every operating system from Anoneurx — Black Wall, Black Wall Server and more." },
  "/notes": { title: "Notes — Anoneurx", description: "Study notes, cheatsheets and reference material curated by Anoneurx." },
  "/arcadeum": { title: "Anoneurx Arcadeum", description: "Anoneurx Arcadeum — indie games, engines and creator tools." },
  "/privacy": { title: "Privacy Policy — Anoneurx", description: "How Anoneurx protects your data — the privacy policy in full." },
  "/terms": { title: "Terms of Service — Anoneurx", description: "The terms of service for using Anoneurx products." },
  "/cookies": { title: "Cookie Policy — Anoneurx", description: "How Anoneurx uses cookies on its websites and apps." },
  "/auth": { title: "Sign in — Anoneurx", description: "Sign in to Anoneurx." },
  "/login": { title: "Log in — Anoneurx", description: "Log in to Anoneurx." },
  "/signup": { title: "Create your Anoneurx account", description: "Create a free Anoneurx account." },
  "/verify": {
    title: "Verify Anoneurx Participation",
    description: "Verify Anoneurx internship credentials, hackathon participation, developer team applications, and program opportunity records in real time. Official Anoneurx verification portal.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Anoneurx Verification Portal",
        url: canonicalUrl("/verify"),
        applicationCategory: "BusinessApplication",
        description: "Verify Anoneurx internship credentials and hackathon participation certificates in real time.",
        publisher: { "@type": "Organization", name: "Anoneurx", url: SITE },
      },
      BREADCRUMB([{ name: "Anoneurx", item: "/" }, { name: "Verify", item: "/verify" }]),
    ],
  },
  "/intern/verify": {
    title: "Verify Anoneurx Intern",
    description: "Verify an Anoneurx intern instantly. Confirm internship credentials, department, batch, status, certificates and service records using an intern ID or email address.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Anoneurx Internship Verification Portal",
        url: `${canonicalUrl("/verify")}?mode=internship`,
        applicationCategory: "BusinessApplication",
        description: "Verify Anoneurx intern credentials, certificates, and service records in real time using an intern ID or email address.",
        publisher: { "@type": "Organization", name: "Anoneurx", url: SITE },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Anoneurx", item: SITE },
          { "@type": "ListItem", position: 2, name: "Interns", item: canonicalUrl("/intern") },
          { "@type": "ListItem", position: 3, name: "Verify", item: `${canonicalUrl("/verify")}?mode=internship` },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How do I verify an Anoneurx intern?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Enter the intern's ID or registered email address into the verification form at anoneurx.com/verify to instantly confirm their credentials.",
            },
          },
          {
            "@type": "Question",
            name: "What information does Anoneurx intern verification show?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Verification displays the intern's name, department, intern ID, email, batch, status (active/completed), institution, location, internship history, badges and awards.",
            },
          },
          {
            "@type": "Question",
            name: "Can I verify an Anoneurx internship certificate?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Use the Anoneurx internship verification portal at anoneurx.com/verify?mode=internship to confirm the authenticity of any Anoneurx internship certificate or credential.",
            },
          },
        ],
      },
    ],
  },

  "/ceo": {
    title: "Muhammad Qasim — Founder & CEO of Anoneurx",
    description: "Meet Muhammad Qasim, founder and CEO of Anoneurx — vision, leadership message, milestones and focus areas.",
    jsonLd: [
      PERSON("Muhammad Qasim", "/ceo", "Founder & Chief Executive Officer"),
      BREADCRUMB([{ name: "Anoneurx", item: "/" }, { name: "CEO", item: "/ceo" }]),
    ],
  },
};

// Pattern-based fallbacks for dynamic routes
const patterns: { pattern: string; build: (params: Record<string, string | undefined>) => Entry }[] = [

  { pattern: "/team/:name", build: (p) => ({ title: `${p.name} — Anoneurx Team`, description: `Team member profile: ${p.name}.` }) },
  { pattern: "/team/:dept/:name", build: (p) => ({ title: `${p.name} — Anoneurx ${p.dept}`, description: `${p.name} in the ${p.dept} team at Anoneurx.` }) },
  {
    pattern: "/people/:name",
    build: (p) => ({
      title: `${humanize(p.name)} — Anoneurx Team`,
      description: `${humanize(p.name)} at Anoneurx — role, department and focus areas.`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Person",
          name: humanize(p.name),
          url: canonicalUrl(`/people/${p.name}`),
          jobTitle: "Team Member",
          worksFor: { "@type": "Organization", name: "Anoneurx", url: SITE },
          alternateName: `${humanize(p.name)} — Anoneurx`,
        },
        BREADCRUMB([{ name: "Team", item: "/people" }, { name: humanize(p.name), item: `/people/${p.name}` }]),
      ],
    }),
  },
  {
    pattern: "/people/:dept/:name",
    build: (p) => ({
      title: `${humanize(p.name)} — Anoneurx Team (${humanize(p.dept)})`,
      description: `${humanize(p.name)} works in the ${humanize(p.dept)} department at Anoneurx.`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Person",
          name: humanize(p.name),
          url: canonicalUrl(`/people/${p.dept}/${p.name}`),
          jobTitle: `Team Member, ${humanize(p.dept)}`,
          worksFor: { "@type": "Organization", name: "Anoneurx", url: SITE },
          alternateName: `${humanize(p.name)} — Anoneurx`,
        },
        BREADCRUMB([
          { name: "Team", item: "/people" },
          { name: humanize(p.dept), item: `/people/${p.dept}` },
          { name: humanize(p.name), item: `/people/${p.dept}/${p.name}` },
        ]),
      ],
    }),
  },
  { pattern: "/community/forums/:categoryId", build: (p) => ({ title: `Forum — ${p.categoryId}`, description: `Discussions in the ${p.categoryId} forum category.` }) },
  { pattern: "/challenge/:challengeId", build: (p) => ({ title: `Challenge — ${p.challengeId}`, description: `Details for the ${p.challengeId} community challenge.` }) },
  ...(["privacy", "terms", "cookies"] as const).map((kind) => ({
    pattern: `/${kind}/:product`,
    build: (p: Record<string, string | undefined>) => {
      const meta = isPolicyProduct(p.product) ? PRODUCT_POLICY_META[p.product] : undefined;
      return meta
        ? { title: `${meta.name} ${POLICY_TITLES[kind]}`, description: meta.descriptions[kind] }
        : { title: POLICY_TITLES[kind], description: "", canonicalPath: `/${kind}` };
    },
  })),
  {
    pattern: "/blacklink",
    build: () => ({
      title: "Black Wall Black Link — Cloud Console",
      description: "Black Wall Black Link console — manage servers, storage, network, firewall, users and SSH keys.",
      jsonLd: [
        SOFTWARE("Black Wall Black Link", "/blacklink", "Cloud server management console for Black Wall OS."),
        BREADCRUMB([{ name: "Black Link", item: "/blacklink" }]),
      ],
    }),
  },
  {
    pattern: "/blacklink/:section",
    build: (p) => ({
      title: `Black Wall Black Link — ${humanize(p.section)}`,
      description: `Manage ${humanize(p.section)} in Black Wall Black Link console.`,
      jsonLd: [
        SOFTWARE("Black Wall Black Link", `/blacklink/${p.section}`, "Cloud server management console."),
        BREADCRUMB([
          { name: "Black Link", item: "/blacklink" },
          { name: humanize(p.section), item: `/blacklink/${p.section}` },
        ]),
      ],
    }),
  },
];

const NOINDEX_PREFIXES = ["/auth", "/login", "/signup", "/dashboard", "/checkout/thanks", "/blacklink/auth", "/blacklink/dashboard", "/share/"];
const isNoindexPath = (p: string) => NOINDEX_PREFIXES.some((x) => p === x || p.startsWith(x));

const RouteSEO = () => {
  const { pathname } = useLocation();
  const noindex = isNoindexPath(pathname);

  const exact = map[pathname];
  if (exact) {
    return <SEO title={exact.title} description={exact.description} path={pathname} image={exact.image} type={exact.type} jsonLd={exact.jsonLd} noindex={noindex || exact.noindex} />;
  }

  for (const p of patterns) {
    const match = matchPath(p.pattern, pathname);
    if (match) {
      const entry = p.build(match.params as Record<string, string | undefined>);
      return <SEO title={entry.title} description={entry.description} path={entry.canonicalPath ?? pathname} image={entry.image} type={entry.type} jsonLd={entry.jsonLd} noindex={noindex || entry.noindex} />;

    }
  }

  // Fallback — still unique per pathname
  return <SEO title={undefined} description={undefined} path={pathname} noindex={noindex} />;
};

export default RouteSEO;