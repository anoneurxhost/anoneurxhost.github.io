import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";
import { spawn } from "child_process";
import { fileURLToPath } from "url";
import { chromium } from "playwright";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dist = resolve(__dirname, "../dist");

const SRC = readFileSync(resolve(dist, "index.html"), "utf-8");

// Extract bundled JS and CSS references from built index.html
const jsMatch = SRC.match(/<script[^>]*src="(\/assets\/index-[^"]+\.js)"[^>]*><\/script>/);
const cssMatch = SRC.match(/<link[^>]*href="(\/assets\/index-[^"]+\.css)"[^>]*>/);
const jsPath = jsMatch ? jsMatch[1] : "/assets/index.js";
const cssPath = cssMatch ? cssMatch[1] : "/assets/index.css";

const SITE = "https://anoneurx.com";
// Every public page lives under this locale prefix (see src/lib/site.ts).
// Canonical pages are written under dist/en-us/… and additionally copied to
// their legacy unprefixed location so old URLs stay 200 and are canonicalised
// onto the new address by the client rewrite in src/main.tsx.
const LOCALE = "/en-us";
const PREVIEW_PORT = 4173;
const PREVIEW_URL = `http://localhost:${PREVIEW_PORT}`;

// Section registry, mirroring src/lib/seoSections.ts. Section landing pages keep
// the brand prefix; pages inside a section are prefixed by the section instead:
//   /blacklink         -> "ANONEURX | Black Link"
//   /blacklink/agent   -> "BLACK LINK | Agent"
const SEO_SECTIONS = [
  ["/blacklink", "Black Link", ["Black Link", "Blacklink"]],
  ["/community", "Community", ["Anoneurx Community", "Community"]],
  ["/people", "People", ["Anoneurx Team", "People"]],
  ["/arcadeum", "Arcadeum", ["Anoneurx Arcadeum", "Arcadeum"]],
  ["/connect", "Connect", ["Anoneurx Connect", "Connect"]],
  ["/notes", "Notes", ["Notes"]],
];

const findSection = (pathname) =>
  SEO_SECTIONS.find(([prefix]) => pathname === prefix || pathname.startsWith(`${prefix}/`)) ?? null;

// Strips brand and section noise so a title never reads
// "OPEN SOURCE | Anoneurx Open Source Projects". Section-phrase stripping is
// skipped on section landing pages, where the product name is the whole title.
const cleanPageLabel = (raw, sectionWords, stripSection) => {
  let label = String(raw || "")
    .replace(/\s*[([][^)\]]*anoneurx[^)\]]*[)\]]\s*$/i, "")
    .replace(/\s[—–·|]+\s*anoneurx\b[^—–·|]*$/i, "")
    .replace(/(\S+)\s+anoneurx$/i, (all, before) => (/^(at|of|with|from|by|to|for|about|in|on|join|contact|your|the|and)$/i.test(before) ? all : before))
    .replace(/\s*\|\s*anoneurx\s*$/i, "")
    .trim()
    .replace(/^anoneurx\s+/i, "")
    .trim();

  if (stripSection) {
    for (const word of sectionWords ?? []) {
      const stripped = label.replace(new RegExp(`^${word}\\s+`, "i"), "").trim();
      if (stripped !== label && stripped.replace(/[^\p{L}\p{N}]/gu, "").length >= 3) {
        label = stripped;
        break;
      }
    }
  }
  return label.replace(/^[—–·|\s]+/, "").trim();
};

const formatTitle = (t, pathname = "/") => {
  if (pathname === "/") return "Anoneurx | Secure software and servers";
  const section = findSection(pathname);
  const isRoot = !section || pathname === section[0] || pathname === `${section[0]}/`;
  const label = cleanPageLabel(t, section?.[2], !isRoot);
  if (!label) return "ANONEURX";
  return isRoot ? `ANONEURX | ${label}` : `${section[1].toUpperCase()} | ${label}`;
};

// Public indexable routes and their customized head SEO tags
const routes = [
  {
    path: "/",
    title: "Anoneurx",
    description: "Secure software and servers for small organizations. Makers of Black Wall, Black Link and Aegis.",
    ogImage: "/og-images/og-home.png",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Anoneurx",
        url: SITE,
        logo: `${SITE}/logo.png`,
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Anoneurx",
        url: SITE,
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE}/apps/browse?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  },
  {
    path: "/about",
    title: "About Anoneurx",
    description: "Anoneurx is a global software company shipping operating systems, AI, cloud and open source infrastructure for developers.",
  },
  {
    path: "/contact",
    title: "Contact Anoneurx",
    description: "Get in touch with Anoneurx for partnerships, support, press or general enquiries.",
  },
  {
    path: "/verify",
    title: "Verify Anoneurx Participation",
    description: "Verify Anoneurx internship credentials, hackathon participation, developer team applications, and program opportunity records in real time. Official Anoneurx verification portal.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Anoneurx Verification Portal",
        url: `${SITE}/verify`,
        applicationCategory: "BusinessApplication",
        description: "Verify Anoneurx internship credentials, hackathon participation, and program records in real time.",
        publisher: { "@type": "Organization", name: "Anoneurx", url: SITE },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How do I verify an Anoneurx credential?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Select your credential type (Internship or Hackathon) and enter your ID or registered email address at anoneurx.com/verify to view instant digital verification.",
            },
          },
          {
            "@type": "Question",
            name: "What details are displayed on verification?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Verification confirms full name, ID, status (Active/Completed), track/department, issue date, verified badges, and authentic digital seals.",
            },
          },
        ],
      },
    ],
  },
  {
    path: "/people",
    title: "People — Anoneurx",
    description: "Meet the people behind Anoneurx, and see how to join in.",
  },
  {
    path: "/people/insha",
    title: "Insha — Backend Web Developer",
    description: "Insha is a backend web developer at Anoneurx, working on ASTRA.",
  },
  {
    path: "/ceo",
    title: "Muhammad Qasim — Founder & CEO",
    description: "Founder and CEO of Anoneurx. What I build, and how to reach me.",
  },
  {
    path: "/community/mentorship",
    title: "Mentorship Program — Anoneurx",
    description: "Apply for the Anoneurx mentorship program and grow alongside experienced engineers.",
  },
  {
    path: "/artificial-intelligence",
    title: "Artificial Intelligence — Anoneurx",
    description: "Anoneurx AI — research, applied models, edge inference and enterprise deployments.",
  },
  {
    path: "/robotics-systems",
    title: "Robotics Systems — Anoneurx",
    description: "Robotics research and platforms from Anoneurx — perception, control and autonomy.",
  },
  {
    path: "/space-projects",
    title: "Space Projects — Anoneurx",
    description: "Anoneurx space projects — satellite imagery, ground stations and edge compute in orbit.",
  },
  {
    path: "/web-development",
    title: "Web Development — Anoneurx",
    description: "Anoneurx builds high-performance web applications, platforms and design systems.",
  },
  {
    path: "/blockchain-systems",
    title: "Blockchain Systems — Anoneurx",
    description: "Anoneurx builds blockchain infrastructure and applied cryptography systems.",
  },
  {
    path: "/operating-systems",
    title: "Operating Systems — Anoneurx",
    description: "Every operating system from Anoneurx — Black Wall, Black Wall Server and more.",
  },
  {
    path: "/privacy",
    title: "Privacy Policy — Anoneurx",
    description: "How Anoneurx protects your data — the privacy policy in full.",
  },
  {
    path: "/terms",
    title: "Terms of Service — Anoneurx",
    description: "The terms of service for using Anoneurx products.",
  },
  {
    path: "/cookies",
    title: "Cookie Policy — Anoneurx",
    description: "How Anoneurx uses cookies on its websites and apps.",
  },
  // Per-product policies: keep in sync with src/pages/legal/products/meta.ts
  {
    path: "/privacy/aegis",
    title: "Aegis Privacy Policy",
    description: "What personal data Aegis handles today, how source code and server data are treated in early access, and your rights.",
  },
  {
    path: "/terms/aegis",
    title: "Aegis Terms of Service",
    description: "The terms for using Aegis, including authorised security testing, early access and AI-assisted output.",
  },
  {
    path: "/cookies/aegis",
    title: "Aegis Cookie Policy",
    description: "The cookies and browser storage used on the Aegis pages of anoneurx.com, and how to control them.",
  },
  {
    path: "/notes",
    title: "Notes — Anoneurx",
    description: "Study notes, cheatsheets and reference material curated by Anoneurx.",
  },
  {
    path: "/blacklink",
    title: "Anoneurx Black Link — Secure Server Management",
    description: "Securely connect to and manage your Linux infrastructure with Anoneurx Black Link.",
  },
  {
    path: "/blacklink/features",
    title: "Features — Anoneurx Black Link",
    description: "Terminal, files, processes, services, metrics, logs, network and security — all through one secure connection.",
  },
  {
    path: "/blacklink/how-it-works",
    title: "How It Works — Anoneurx Black Link",
    description: "Learn how Anoneurx Black Link orchestrates the dashboard, connection layer, Agent and Linux system.",
  },
  {
    path: "/blacklink/security",
    title: "Security — Anoneurx Black Link",
    description: "Designed around trust: encrypted sessions, server identity, least privilege, capability-based access and auditability.",
  },
  {
    path: "/blacklink/agent",
    title: "Anoneurx Black Link Agent",
    description: "Install the Anoneurx Black Link Agent and securely connect your Linux server to Anoneurx Black Link.",
  },
  {
    path: "/blacklink/docs",
    title: "Documentation — Anoneurx Black Link",
    description: "Guides and references for installing, configuring and integrating Anoneurx Black Link.",
  },
  {
    path: "/blacklink/docs/introduction",
    title: "Introduction \u2014 Black Link Docs",
    description: "What Black Link is, how your browser connects directly to your server, and what you need.",
  },
  {
    path: "/blacklink/docs/installation",
    title: "Installation \u2014 Black Link Docs",
    description: "Install the signed Black Link agent and console on a Linux server with one command.",
  },
  {
    path: "/blacklink/docs/first-connection",
    title: "First connection \u2014 Black Link Docs",
    description: "Create your account on the server and sign in to the dashboard for the first time.",
  },
  {
    path: "/blacklink/docs/dashboard",
    title: "Using the dashboard \u2014 Black Link Docs",
    description: "A tour of every dashboard page: monitoring, terminal, firewall, users, security center and automation.",
  },
  {
    path: "/blacklink/docs/two-factor",
    title: "Two-factor authentication \u2014 Black Link Docs",
    description: "Require an authenticator-app code to sign in, and keep recovery codes for emergencies.",
  },
  {
    path: "/blacklink/docs/account",
    title: "Your account \u2014 Black Link Docs",
    description: "Change or reset your Black Link password and sign out every session.",
  },
  {
    path: "/blacklink/docs/configuration",
    title: "Configuration \u2014 Black Link Docs",
    description: "Change the console's IP, port or certificate, and find every Black Link file on the server.",
  },
  {
    path: "/blacklink/docs/updating",
    title: "Updating \u2014 Black Link Docs",
    description: "Update the Black Link agent and console to the latest signed release.",
  },
  {
    path: "/blacklink/docs/uninstalling",
    title: "Uninstalling \u2014 Black Link Docs",
    description: "Remove Black Link and its data from a server completely.",
  },
  {
    path: "/blacklink/docs/troubleshooting",
    title: "Troubleshooting \u2014 Black Link Docs",
    description: "Fixes for connection, certificate, sign-in and agent problems.",
  },
  {
    path: "/blacklink/docs/cli",
    title: "Command reference \u2014 Black Link Docs",
    description: "Every blacklink command you can run on the server.",
  },
  {
    path: "/blacklink/pricing",
    title: "Pricing — Anoneurx Black Link",
    description: "Simple infrastructure. Transparent pricing. Plans coming soon.",
  },
  {
    path: "/blacklink/status",
    title: "Status — Anoneurx Black Link",
    description: "Current state of Anoneurx Black Link services.",
  },
  {
    path: "/blacklink/changelog",
    title: "Changelog — Anoneurx Black Link",
    description: "Release notes for Anoneurx Black Link.",
  },
];

// Legacy / alias paths that the SPA client-redirects to a canonical page.
// They are emitted as real 200 documents (so crawlers never hit the 404 fallback)
// and canonicalised onto the destination page instead of competing with it.
const aliases = [
  { path: "/people/software-engineering/insha", canonical: "/people/insha" },
  { path: "/intern/verify", canonical: "/verify" },
  { path: "/internship-verify", canonical: "/verify" },
  { path: "/hackathon/verify", canonical: "/verify" },
  { path: "/careers/hackathon/verify", canonical: "/verify" },
  { path: "/careers/join-dev-team/verify", canonical: "/verify" },
  { path: "/careers/other-opportunities/verify", canonical: "/verify" },
];

for (const alias of aliases) {
  const canonicalRoute = routes.find((r) => r.path === alias.canonical);
  if (!canonicalRoute) {
    console.warn(`  ! alias ${alias.path} -> ${alias.canonical}: canonical route not found`);
    continue;
  }
  routes.push({
    path: alias.path,
    canonicalPath: alias.canonical,
    title: canonicalRoute.title,
    description: canonicalRoute.description,
    ogImage: canonicalRoute.ogImage,
    jsonLd: canonicalRoute.jsonLd,
  });
}

/**
 * Builds the head section with custom SEO tags. Adds light/dark theme-color
 * (F-03) and uses the route's ogImage when supplied (F-02).
 */
const buildHead = (title, description, canonicalUrl, ogImageUrl, jsonLd) => {
  const themeColorDark = "#0A0A0B";
  const themeColorLight = "#FAFAFA";
  return `
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <title data-rh="true">${title}</title>
  <meta data-rh="true" name="description" content="${description}" />
  <meta name="author" content="Anoneurx" />
  <meta data-rh="true" name="robots" content="index, follow" />

  <link data-rh="true" rel="canonical" href="${canonicalUrl}" />

  <meta property="og:site_name" content="Anoneurx" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:image" content="${ogImageUrl}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Anoneurx" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${ogImageUrl}" />

  <!-- Light/dark theme colors (F-03) -->
  <meta name="theme-color" content="${themeColorLight}" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="${themeColorDark}" media="(prefers-color-scheme: dark)" />
  <meta name="color-scheme" content="light dark" />

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Instrument+Serif&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />

  <link rel="icon" type="image/png" href="/logo.png" />

  ${jsonLd.map((ld) => `<script type="application/ld+json">${JSON.stringify(ld)}</script>`).join("\n  ")}

  <!-- Start Single Page Apps for GitHub Pages -->
  <script type="text/javascript">
    (function (l) {
      if (l.search[1] === '/') {
        var decoded = l.search.slice(1).split('&').map(function (s) {
          return s.replace(/~and~/g, '&')
        }).join('?');
        window.history.replaceState(null, null,
          l.pathname.slice(0, -1) + decoded + l.hash
        );
      }
    }(window.location))
  </script>
  <!-- End Single Page Apps for GitHub Pages -->

  <script type="module" crossorigin src="${jsPath}"></script>
  <link rel="stylesheet" crossorigin href="${cssPath}">`;
};

let count = 0;

(async () => {
  // 1. Build the app
  console.log("▶ Building app for prerender...");
  await new Promise((resolve, reject) => {
    const build = spawn("npx", ["vite", "build"], { stdio: "inherit" });
    build.on("close", (code) => (code === 0 ? resolve() : reject(new Error(`build exited ${code}`))));
  });

  // 2. Start the preview server so Playwright can fetch real routes
  console.log("▶ Starting vite preview on port", PREVIEW_PORT);
  const preview = spawn(process.execPath, [resolve("node_modules/vite/bin/vite.js"), "preview", "--port", String(PREVIEW_PORT), "--host"], {
    stdio: ["ignore", "pipe", "pipe"],
  });
  preview.stdout.on("data", (d) => process.stdout.write(`[preview] ${d}`));
  preview.stderr.on("data", (d) => process.stderr.write(`[preview] ${d}`));

  // Wait for preview server to be ready
  await new Promise((resolve) => setTimeout(resolve, 6000));

  // 3. Launch Playwright and render each route
  const browser = await chromium.launch({ args: ["--no-sandbox", "--disable-setuid-sandbox"] });

  // Give React a moment to hydrate after navigation
  const RENDER_WAIT_MS = 2000;

  for (const route of routes) {
    const logicalCanonical = route.canonicalPath || route.path;
    const isAlias = Boolean(route.canonicalPath);
    // Canonical URLs always carry the locale prefix; logical paths stay
    // unprefixed so the section-registry matching keeps working.
    const canonicalUrl =
      logicalCanonical === "/" ? `${SITE}${LOCALE}/` : `${SITE}${LOCALE}${logicalCanonical}`;
    const title = route.titleOverride || formatTitle(route.title, route.path);
    const description = route.description;
    const defaultOgImage = "/og-images/og-home.png";
    const ogImageUrl = /^(https?:)?\/\//.test(route.ogImage || "")
      ? route.ogImage
      : `${SITE}${route.ogImage || defaultOgImage}`;
    const jsonLd = route.jsonLd || [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: title,
        url: canonicalUrl,
        description: description,
        publisher: { "@type": "Organization", name: "Anoneurx", url: SITE },
      },
    ];

    // Render the route with Playwright to get real body content (fixes F-01)
    // Each route gets its own page to avoid memory buildup / crashes.
    // The SPA mounts under the /en-us basename, so the rendered URL is prefixed.
    let bodyHtml = '<div id="root"></div>';
    const page = await browser.newPage();
    // Keeps the cookie pop-up out of the static HTML (see CookieConsent.tsx).
    await page.addInitScript(() => { window.__PRERENDER__ = true; });
    try {
      const renderPath = route.path === "/" ? LOCALE : `${LOCALE}${route.path}`;
      await page.goto(`${PREVIEW_URL}${renderPath}`, { waitUntil: "networkidle", timeout: 30000 });
      await new Promise((resolve) => setTimeout(resolve, RENDER_WAIT_MS));
      bodyHtml = await page.evaluate(() => document.body.innerHTML);
    } catch (err) {
      console.warn(`  ! failed to render ${route.path}: ${err.message}`);
    }
    await page.close();

    const headContent = buildHead(title, description, canonicalUrl, ogImageUrl, jsonLd);
    const fullHtml = `<!DOCTYPE html>\n<html lang="en">\n<head>${headContent}\n</head>\n<body>${bodyHtml}</body>\n</html>`;

    /**
     * Writes a route to dist in two places:
     *   canonical routes -> dist/en-us/{path}/index.html (canonical address)
     *                      dist/{path}/index.html       (legacy 200 copy)
     *   alias routes     -> dist/en-us/{aliasPath}/…     (prefixed alias)
     *                      dist/{aliasPath}/…           (legacy alias)
     *
     * Every copy carries the canonical head, and src/main.tsx rewrites the
     * browser URL in place so each page renders from one canonical address.
     */
    const writeFilePair = (logicalPath) => {
      if (logicalPath === "/") {
        writeFileSync(resolve(dist, "index.html"), fullHtml, "utf-8");
        mkdirSync(resolve(dist, "en-us"), { recursive: true });
        writeFileSync(resolve(dist, "en-us", "index.html"), fullHtml, "utf-8");
      } else {
        const slug = logicalPath.slice(1);
        const prefixedSlug = `en-us/${slug}`;

        const prefixedDir = resolve(dist, "en-us", slug);
        mkdirSync(prefixedDir, { recursive: true });
        writeFileSync(resolve(prefixedDir, "index.html"), fullHtml, "utf-8");
        mkdirSync(dirname(resolve(dist, `${prefixedSlug}.html`)), { recursive: true });
        writeFileSync(resolve(dist, `${prefixedSlug}.html`), fullHtml, "utf-8");

        const legacyDir = resolve(dist, slug);
        mkdirSync(legacyDir, { recursive: true });
        writeFileSync(resolve(legacyDir, "index.html"), fullHtml, "utf-8");
        mkdirSync(dirname(resolve(dist, `${slug}.html`)), { recursive: true });
        writeFileSync(resolve(dist, `${slug}.html`), fullHtml, "utf-8");
      }
    };
    // Canonical routes write the dual (prefixed + legacy) pair; the homepage
    // is written to dist/index.html plus dist/en-us/index.html.
    writeFilePair(route.path);
    count++;
    if (count % 25 === 0) console.log(`  …${count} routes rendered`);
  }

  await browser.close();
  preview.kill();

  // Pages that moved, mostly to their own anoneurx.com subdomains, keep their old addresses
  // as small redirect pages. Search engines treat an instant refresh as a permanent redirect.
  const moved = JSON.parse(readFileSync(resolve(__dirname, "moved-pages.json"), "utf-8"));
  for (const [oldPath, target] of Object.entries(moved)) {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>This page has moved</title>
  <link rel="canonical" href="${target}" />
  <script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script>
  <meta http-equiv="refresh" content="0; url=${target}" />
</head>
<body><p>This page has moved to <a href="${target}">${target}</a>.</p></body>
</html>
`;
    for (const base of ["en-us", ""]) {
      const file = resolve(dist, base, oldPath.slice(1));
      mkdirSync(file, { recursive: true });
      writeFileSync(resolve(file, "index.html"), html, "utf-8");
      writeFileSync(`${file}.html`, html, "utf-8");
    }
  }

  console.log(`✓ Prerendered ${count} public routes with server-rendered body content!`);
})().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
