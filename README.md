# DeeQuant Wealth Catalysts: website

Marketing site for DeeQuant Wealth Catalysts: a single-page home (`/`) plus `/privacy` and `/disclaimer`.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · zod · Resend · deploys to Vercel.

Every page is prerendered as static HTML. The only server code is `POST /api/contact`.

---

## 1. Setup

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (type-checks too) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run images` | Re-optimise images from `assets/` into `public/images/` and regenerate the favicons |

## 2. Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | In production | API key from [resend.com/api-keys](https://resend.com/api-keys). |
| `CONTACT_TO_EMAIL` | In production | Where enquiries are delivered. You can list several, separated by commas. |
| `CONTACT_FROM_EMAIL` | Recommended | Sender address, e.g. `DeeQuant Website <enquiries@yourdomain.in>`. It must be on a domain verified in Resend. If blank, Resend's test sender is used, which only delivers to your own Resend account email. |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Production URL without a trailing slash. Used for canonical URLs, the sitemap, Open Graph and JSON-LD. On Vercel it falls back to the project's production domain. |

**Local development without Resend:** if `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is missing, the API logs the enquiry to the terminal and returns success, so you can test the form. In production, missing keys return an error that asks the visitor to call or WhatsApp instead.

## 3. Editing content

Almost everything you'd want to change is in **`src/config/site.ts`**:

- **Business details:** phone, WhatsApp link, email, office address
- **Compliance text:** the risk disclaimer, the registration number, the sample-data note
- **CEO:** name, role, qualifications, experience, bio paragraphs
- **Section content:** the services list, the "How we work" steps, the About intro and values, the contact-form time slots
- **Navigation links**

The illustrative figures in the sample dashboard and plan cards are in `src/config/sample-portfolio.ts`. Keep them obviously sample data.

**Placeholders:** any value written as `[Something]` is a placeholder. It shows on the site with an amber highlight so it can't go live unnoticed. Replace the text and the highlight disappears automatically. Search the code for `TODO` to find all of them.

**Legal pages:** the text is in `src/app/privacy/page.tsx` and `src/app/disclaimer/page.tsx`. Both are drafts and show a "Draft – review with legal" badge, which lives in `src/components/LegalPage.tsx`. Remove the badge once legal has signed off.

**Design tokens:** colours, radii and headline sizes are in the `@theme` block of `src/app/globals.css`. Tailwind v4 keeps its configuration in CSS instead of a `tailwind.config` file. Each token becomes a utility class, e.g. `bg-brand-brown`, `rounded-panel`, `text-display`.

**Images:** original files are in `assets/`. To replace one, overwrite the file in `assets/` with the same name and run `npm run images`. `next/image` then serves AVIF or WebP at the right size for each screen.

## 4. Contact form

- One zod schema, `src/lib/contact-schema.ts`, validates on both the client and the server.
- The API route is `src/app/api/contact/route.ts`. It also has:
  - a 10 KB request size limit
  - a hidden honeypot field: bots that fill it in get a fake "success"
  - rate limiting by IP: 5 requests per 10 minutes (`src/lib/rate-limit.ts`)
- The rate limiter keeps its counts in memory. On Vercel each serverless instance has its own memory, so this only slows down casual abuse. For a strict limit, switch to a shared store such as Upstash Redis.
- Each enquiry is emailed through Resend, with the visitor's email set as Reply-To when they give one.

## 5. Deploying to Vercel

1. Push this repository to GitHub, GitLab or Bitbucket.
2. In Vercel, choose **Add New → Project** and import the repository. The framework preset is detected as Next.js; keep the default build settings.
3. Under **Settings → Environment Variables**, add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` and `NEXT_PUBLIC_SITE_URL` for the Production environment.
4. In Resend, verify the sending domain (add the DNS records it gives you) so that `CONTACT_FROM_EMAIL` works.
5. Deploy. Then, under **Settings → Domains**, add the custom domain and set `NEXT_PUBLIC_SITE_URL` to match it.
6. Redeploy so the sitemap, canonical URLs and Open Graph tags use the final domain.

**After deploying, check:**
- Send a test enquiry through the form.
- Paste the URL into a link-preview tool to check the Open Graph image.
- Run Lighthouse.
- Submit `https://<domain>/sitemap.xml` in Google Search Console.

## 6. Project layout

```
assets/                 original images (source of truth)
public/images/          optimised copies (npm run images)
scripts/                image optimisation script
src/app/                routes: page, privacy, disclaimer, api/contact,
                        sitemap, robots, opengraph-image, icons, not-found
src/components/         Header, Footer, ContactForm, shared UI, icons
src/components/sections one file per home-page section, in page order
src/config/site.ts      business details and copy  ← edit here
src/config/sample-portfolio.ts  illustrative dashboard data
src/lib/                contact schema, rate limiter, image imports
```
