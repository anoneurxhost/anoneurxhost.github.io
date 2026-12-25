/**
 * The Black Link guides: order, grouping, titles and SEO descriptions.
 * Also read by scripts/prerender-all-routes.mjs and RouteSEO (keep paths in sync).
 */
export interface DocMeta {
  slug: string;
  title: string;
  group: "Getting started" | "Using Black Link" | "Operating";
  /** One sentence: shown on the docs index and used as the meta description. */
  description: string;
}

export const DOCS: DocMeta[] = [
  {
    slug: "introduction",
    title: "Introduction",
    group: "Getting started",
    description: "What Black Link is, how your browser connects directly to your server, and what you need.",
  },
  {
    slug: "installation",
    title: "Installation",
    group: "Getting started",
    description: "Install the signed Black Link agent and console on a Linux server with one command.",
  },
  {
    slug: "first-connection",
    title: "First connection",
    group: "Getting started",
    description: "Create your account on the server and sign in to the dashboard for the first time.",
  },
  {
    slug: "dashboard",
    title: "Using the dashboard",
    group: "Using Black Link",
    description: "A tour of every dashboard page: monitoring, terminal, firewall, users, security center and automation.",
  },
  {
    slug: "two-factor",
    title: "Two-factor authentication",
    group: "Using Black Link",
    description: "Require an authenticator-app code to sign in, and keep recovery codes for emergencies.",
  },
  {
    slug: "account",
    title: "Your account",
    group: "Using Black Link",
    description: "Change or reset your Black Link password and sign out every session.",
  },
  {
    slug: "configuration",
    title: "Configuration",
    group: "Operating",
    description: "Change the console's IP, port or certificate, and find every Black Link file on the server.",
  },
  {
    slug: "updating",
    title: "Updating",
    group: "Operating",
    description: "Update the Black Link agent and console to the latest signed release.",
  },
  {
    slug: "uninstalling",
    title: "Uninstalling",
    group: "Operating",
    description: "Remove Black Link and its data from a server completely.",
  },
  {
    slug: "troubleshooting",
    title: "Troubleshooting",
    group: "Operating",
    description: "Fixes for connection, certificate, sign-in and agent problems.",
  },
  {
    slug: "cli",
    title: "Command reference",
    group: "Operating",
    description: "Every blacklink command you can run on the server.",
  },
];

export const DOC_GROUPS = ["Getting started", "Using Black Link", "Operating"] as const;

export const docPath = (slug: string) => `/blacklink/docs/${slug}`;
