# Station One Autos — website

Rebuild of [stationoneautos.com](https://stationoneautos.com/) for Station One Autos, an independent luxury car repair workshop in Al Quoz Industrial Area 1, Dubai.

- **Stack:** Next.js 16 (App Router, static generation), React 19, TypeScript, Tailwind CSS 4, Three.js with React Three Fiber and Drei for the 3D hero, GSAP ScrollTrigger for one cinematic image reveal.
- **Pages:** ~200 static pages. All 231 URLs of the old site are kept or 301-redirected (see [docs/MIGRATION.md](docs/MIGRATION.md)).
- **Content:** every existing page, blog post, FAQ and review was migrated from the live site into `content/` as JSON. Nothing in the content was rewritten except draft placeholders (see [docs/CONTENT-ISSUES.md](docs/CONTENT-ISSUES.md)).

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in what you need (see below)
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Checks:

```bash
npm run lint                         # TypeScript
npm start & npm run test:links -- http://localhost:3000   # crawls the build: links, images, titles, canonicals, JSON-LD, legacy URLs
```

## Environment variables

All configuration lives in environment variables. No key or password is in the code. Copy `.env.example` and set:

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | Public origin, used for canonical URLs, the sitemap and structured data. `https://stationoneautos.com` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | one delivery method | Sends each booking enquiry by email. |
| `ENQUIRY_TO`, `ENQUIRY_FROM` | with SMTP | Recipient (`info@stationoneautos.com`) and sender address. |
| `ENQUIRY_WEBHOOK_URL` | one delivery method | Posts each enquiry as JSON to a CRM, Zapier, Make, n8n or similar. Can be used together with SMTP. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | optional | Cloudflare Turnstile spam check on the booking form. |
| `NEXT_PUBLIC_GA_ID` | optional | Google Analytics 4 measurement ID. Without it no analytics script loads. Tracks `generate_lead`, `whatsapp_click` and `phone_click`. |
| `NEXT_PUBLIC_GSC_VERIFICATION` | optional | Google Search Console HTML-tag verification token. |

**The booking form never pretends to send.** If neither SMTP nor a webhook is configured, or delivery fails, the API answers 503 and the form tells the visitor to use WhatsApp instead, with a prefilled message.

## Booking form security

`app/api/enquiry/route.ts` validates and sanitises every field with zod, checks the request origin, rejects a filled honeypot field and submissions made faster than a human could type, verifies Turnstile when configured, and limits each IP to 5 enquiries per 10 minutes. The rate limit is in memory, so on a multi-instance host put a WAF or Turnstile in front as well.

## Deploying

The site is a standard Next.js app with one server route (`/api/enquiry/`).

**Vercel (simplest):** import the repository, set the environment variables above for Production, deploy, then point `stationoneautos.com` at the project. HTTPS is automatic.

**Any Node host (VPS, Docker, Render, Railway):** `npm ci && npm run build && npm start` behind a reverse proxy with HTTPS. Set `PORT` if needed. Cache `/_next/static/`, `/media/` and `/models/` at the CDN; the right `Cache-Control` headers are already sent.

After the domain switch:

1. Submit `https://stationoneautos.com/sitemap.xml` in Google Search Console.
2. Spot-check a few old URLs from [docs/MIGRATION.md](docs/MIGRATION.md) in the URL Inspection tool.
3. Make sure the Google Business Profile shows the same name, address, phone and hours as the site.
4. Keep the old WordPress uploads URLs (`/wp-content/uploads/...`) redirected or served if other sites link to them; they are not part of this app.

## Editing content

- **Blog posts:** add a Markdown file to `content/blog/`. Front matter: `title`, `description`, `date`, `updated`, `author`, `authorSlug`, `category` (`auto-repair-maintenance`, `uncategorized` or `car-care-tips`), `cover`, `coverAlt`, `draft`. It appears on the blog, its category, the author page and the sitemap at the next build. No code change needed.
- **Pages:** `content/pages/<url-with-__>.json`. Business details (phone, hours, address, socials) are in `lib/site.ts`; services and brands in `lib/catalogue.ts`; contract prices in `lib/contracts.ts`; reviews in `lib/reviews.ts`.
- **Images:** put WebP or JPEG files in `public/media/`. Next.js serves AVIF/WebP at the right size automatically.
- `scripts/import_content.py` regenerates `content/` from the crawl snapshot in `docs/audit/`. Only re-run it if you want to redo the migration; it overwrites migrated pages.

## Project layout

```
app/            routes (App Router), sitemap.ts, robots.ts, api/enquiry
components/     UI; components/hero holds the 3D scene
content/        migrated pages and blog posts (JSON / Markdown)
lib/            business data, catalogue, SEO helpers, redirects, validation
public/         logo, icons, Open Graph image, media, 3D model
scripts/        crawl, import, asset and test scripts
docs/           migration map, testing report, content issues, credits, audit data
```

## The 3D hero

`components/hero/HeroScene.tsx` renders a licensed 3D car (see [docs/CREDITS.md](docs/CREDITS.md)) in a studio lit like the workshop's hexagonal LED ceiling. Mouse movement moves the camera slightly; scrolling moves it around the car in three chapters; a selector changes the paint finish. The scene is loaded only after the page is idle, and:

- the H1 and all text are server-rendered, so nothing depends on WebGL;
- a poster rendered from the same scene shows first and stays when WebGL2 is missing, the browser only has a software renderer, or Data Saver is on;
- phones, low-memory devices and visitors who prefer reduced motion get a lighter scene, and with reduced motion the camera does not move on scroll;
- rendering pauses when the hero is off screen (browsers also stop it in hidden tabs).

Append `?3d=force` to a URL to force the 3D on a software renderer (for screenshots).
