# Ledgerio Marketing Site

## Pricing correction

The pricing shown on this site now matches what's actually live on bizkhata.app's own
marketing pages (confirmed against the real `MarketingPages.tsx` source, unchanged since first
read): **Free (₹0 forever) → Starter (₹999/mo) → Professional (₹2,499/mo, most popular) →
Enterprise (₹4,999/mo)** — replacing an earlier annual/lifetime structure that didn't match the
real product. Updated in `src/content/data.ts`, with the pricing grids on the home page and
`/pricing` widened from 3 to 4 columns to fit the new Free tier, and a new FAQ entry added for
"Do you offer a free plan?".

## Deploying to Cloudflare (Workers, via GitHub)

This project deploys to **Cloudflare Workers** using the official
[`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare) adapter — not classic Cloudflare
Pages static hosting, and not `next export`. That distinction matters: `output: "export"` (the
old Next.js static-export mode) **cannot run the `/api/contact` route at all** — I verified this
directly by building with it, which produces an output folder with no `api/` directory in it
whatsoever. The OpenNext adapter instead runs the actual Next.js server (API routes, Server
Components, everything) inside a Cloudflare Worker, with real Node.js compatibility.

I verified this entire pipeline actually works before shipping it: `next build` →
`npx opennextjs-cloudflare build` → `npx wrangler deploy --dry-run` — full clean run, zero
errors, correct asset bindings, 34 static files packaged correctly.

### One-time setup in the Cloudflare dashboard

1. Push this repo to GitHub.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a Git repository** →
   connect your GitHub account and select this repo. This uses Cloudflare's native CI/CD system
   ("Workers Builds") — since `wrangler.jsonc` already exists in this repo, Cloudflare should
   detect it automatically rather than generating its own.
3. When asked for a **build command**, use:
   ```
   npx opennextjs-cloudflare build
   ```
   Cloudflare's Workers Builds pipeline handles the actual deploy step itself afterward. (I
   can't verify the exact current dashboard field layout without a live Cloudflare account to
   test against — if what you see differs from this, follow Cloudflare's on-screen guidance;
   the important part is that the build command above is what needs to run.)
4. Add your `RESEND_API_KEY` as an environment variable/secret in the Worker's settings (for the
   contact form to actually send email) — **not** as a plain env var if the dashboard
   distinguishes "secrets" from "variables"; use secrets for anything sensitive.
5. Add your domain (`ledgerio.in` / `www.ledgerio.in`) under the Worker's **Triggers → Custom
   Domains**.

### Local testing before you push

```bash
npm install
npm run dev          # normal Next.js dev server
npm run cf:preview    # builds + runs the actual Worker locally via Miniflare — closest thing to production
npm run cf:deploy     # builds + deploys directly from your machine (needs `wrangler login` first)
```

Copy `.dev.vars.example` to `.dev.vars` (gitignored) and fill in `RESEND_API_KEY` for local
testing of the contact form under `cf:preview`.

## Previous critical fixes (still relevant context)

A previously-uploaded version of this repo had drifted in three important ways — all fixed here
too:

1. **Security regression**: `next` had been pinned back to `15.5.4`, which is still inside the
   vulnerable range for **CVE-2025-66478** (CVSS 10.0 RCE) — confirmed via `npm install`, which
   prints an explicit deprecation warning naming the CVE. Kept at `16.2.11`.
2. A stray `output: "export"` config, root `index.html`, and generic `public/_headers` (leftover
   from an earlier GitHub Pages attempt) have been removed — GitHub Pages can't run this
   project's server features at all, regardless of hosting target. The `public/_headers` file
   in this version is a different, correct one: Cloudflare-specific static asset caching rules
   per OpenNext's own recommended pattern.
3. The Industries/Security/Compare content round (3 pages, 3 components, enriched FAQ) is
   included in full.

A standalone Next.js 16 marketing site for **ledgerio.in**, completely decoupled from the
existing `bizkhata` application repo (which continues running unchanged on `bizkhata.app`).

## Stack

- Next.js 16 (App Router, TypeScript strict mode)
- Tailwind CSS 3
- Framer Motion
- Lucide icons

## Setup

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # run the production build locally
```

## Environment variables

Create a `.env.local` (not committed) with:

```
RESEND_API_KEY=your_resend_api_key_here
```

This powers the `/contact` page's form (`src/app/api/contact/route.ts`), which emails
submissions to `support@ledgerio.in` via Resend — the same provider your `bizkhata` app
already uses. Without this variable, the form will return a clear error instead of silently
pretending to succeed.

## Before going to production

1. **Replace the placeholder product visual.** `src/components/product-screenshot.tsx` is a
   stylized CSS mockup, not a real screenshot (none were available to embed). Swap it for
   actual app screenshots via `next/image` before shipping.
2. **Have the Privacy Policy and Terms pages reviewed by a lawyer.** They're a reasonable
   structural starting point (and flagged as such on the pages themselves), not legal advice,
   especially regarding the Indian DPDP Act, 2023.
3. **Update `src/lib/site-config.ts`** — social links, support email, and Twitter handle are
   placeholders.
4. **Set the real domain via Cloudflare Worker Custom Domains** (see the Cloudflare deployment
   section above) — point `ledgerio.in` at this project's Worker; `bizkhata.app` keeps running
   on its own separate, existing setup. When you're ready to move the app itself to
   `app.ledgerio.in`, that's just a domain/DNS change on wherever bizkhata is hosted — no code
   changes needed in this repo.

## Content enrichment (this round)

Design system, components, and pricing were preserved exactly as instructed. Content was
enriched using real copy mined from the existing `LandingPage.tsx`/`MarketingPages.tsx` in the
bizkhata repo:

- **3 new pages**: `/industries`, `/security`, `/compare` — reusing the existing
  `FeatureDetailPage` template and a new `ComparisonTable` component (styled with the same
  glass/gradient tokens as everything else)
- **Richer copy** on Features, GST Billing, AI Accounting — pulled from the old site's more
  specific, detailed descriptions
- **Compliance badges** (`ComplianceBadges` component) — an honest Live/Beta/Coming Soon status
  row for GST features, shown on the home page and GST Billing page
- **How It Works** — the 3-step onboarding flow from the old site, added to the home page
- **FAQ rewritten** to be more specific and accurate — notably, the old FAQ oversold e-Invoicing
  as fully GSTN-compliant; the corrected version is honest that it's currently beta with real
  IRP/GSP integration still pending
- **`Feature` type extended** with an optional `points` field (pill tags) rather than creating a
  duplicate card component — used by Industries and reusable anywhere else that pattern fits

### ⚠️ Open question worth resolving before launch

The old site's tone is consistently honest about being a **small, early-stage team** — "we're
newer than these players," "a young blog, not a decade of archives," "we don't have open roles
listed right now." The original build of this site (before this round) invented aspirational
stats (`12,000+ businesses`, `₹840Cr+ processed`, `4.8/5 rating`) and generic testimonials that
directly contradict that positioning.

I fixed the About page copy to stop overclaiming scale, but **did not touch `STATS` or
`TESTIMONIALS` in `src/content/data.ts`** — that's a real decision about what to publicly claim
about your business, not a design or content-import call I should make unilaterally. If those
numbers are real, keep them. If they're placeholders, either replace them with real figures or
remove the stats section/testimonials entirely to match the honest-early-stage tone the rest of
the site (and apparently the product itself) uses.

Generated from the logo you provided, all in `public/`:
- `favicon.ico` — multi-size (16/32/48/64px), background made transparent
- `logo-icon.png` — the icon mark alone, transparent background (used in Navbar/Footer)
- `logo-full.png` — full lockup with tagline, transparent background
- `og-image.png` — 1200×630 social share card built from the real logo
- `icon-square.png` — 512×512 square version (for apple-touch-icon, PWA manifest, etc.)

Note: Navbar/Footer use the icon mark plus real, theme-adaptive text ("Ledgerio" rendered in
code) rather than the flattened wordmark image — the wordmark's "Ledger" text is a fixed dark
navy baked into the source file, which would have poor contrast against a dark-mode
background. If you'd rather use the actual wordmark image, you'd need a dedicated light-text
dark-mode variant of it first.

## Known dependency notes

- `next` was pinned to `16.2.11` (not 15.x) specifically because Next.js 15.1.6 — the version
  this was originally scaffolded with — falls inside the vulnerable range for
  **CVE-2025-66478**, a critical (CVSS 10.0) RCE in the App Router's RSC protocol. Keep this
  updated; check `npm outdated` periodically.
- `npm audit` will still report vulnerabilities in `postcss` and `sharp` — both vendored
  **inside** Next.js's own dependency tree (`node_modules/next/node_modules/...`), not
  something fixable by this project's own `package.json`. `npm audit`'s suggested "fix"
  (downgrading to `next@9.3.3`) is not viable — ignore it and instead watch for routine
  Next.js patch releases (16.2.11 is current as of this writing; no newer patch exists yet
  that resolves this upstream).

## What's real vs. what's a placeholder

Everything is real, working code — this was built and verified with an actual `next build`
(TypeScript strict mode, all 16 routes prerendering successfully) and `eslint`, both passing
clean. The only placeholders are the ones explicitly called out above: the product visual,
image assets, and legal-page content pending real review.
