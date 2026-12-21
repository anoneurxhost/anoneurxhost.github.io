# anoneurx.com

The main Anoneurx website. Most sections have their own site and repo, `anoneurxhost/anoneurx-<name>`:

aegis, astra, auth, benchmark, blackwall, blogs, careers, dashboard, docs, feedback, lab, magic, opensource,
research, shield, support, university.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # needs a browser once: npx playwright install chromium
```

## Moved pages

Old addresses keep working. `scripts/moved-pages.json` lists the ones that get a redirect page at build time.
`ToSite` in `src/App.tsx` handles every other address under a moved section. `src/lib/site.ts` knows which site
each path belongs to, so `<Link to="/careers">` always goes straight to the right one.
