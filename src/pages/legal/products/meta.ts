/**
 * Products with their own policies at /privacy/:product, /cookies/:product and /terms/:product.
 *
 * To add a product:
 *   1. add an entry here,
 *   2. write its sections in ./<slug>.tsx and register them in ./index.ts,
 *   3. add the three paths to scripts/prerender-all-routes.mjs and public/sitemap.xml.
 *
 * Kept free of JSX because RouteSEO (in the main bundle) reads it.
 */
export type PolicyKind = "privacy" | "cookies" | "terms";

export const POLICY_TITLES: Record<PolicyKind, string> = {
  privacy: "Privacy Policy",
  cookies: "Cookie Policy",
  terms: "Terms of Service",
};

export interface ProductPolicyMeta {
  name: string;
  lastUpdated: string;
  /** Meta descriptions (keep in sync with scripts/prerender-all-routes.mjs). */
  descriptions: Record<PolicyKind, string>;
}

export const PRODUCT_POLICY_META = {
  aegis: {
    name: "Aegis",
    lastUpdated: "December 2026",
    descriptions: {
      privacy: "What personal data Aegis handles today, how source code and server data are treated in early access, and your rights.",
      cookies: "The cookies and browser storage used on the Aegis pages of anoneurx.com, and how to control them.",
      terms: "The terms for using Aegis, including authorised security testing, early access and AI-assisted output.",
    },
  },
} satisfies Record<string, ProductPolicyMeta>;

export type PolicyProduct = keyof typeof PRODUCT_POLICY_META;

export const isPolicyProduct = (slug: string | undefined): slug is PolicyProduct =>
  !!slug && Object.prototype.hasOwnProperty.call(PRODUCT_POLICY_META, slug);
