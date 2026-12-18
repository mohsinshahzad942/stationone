# Testing report

Run on 18 December 2026 against a production build (`next build && next start`) on Linux, Chrome 158 headless. Re-run with the commands at the end.

## Summary

| Area | Result |
|---|---|
| TypeScript (`npm run lint`) | Passes, no errors |
| Production build | Passes; 201 routes generated (198 static HTML pages + sitemap, robots, enquiry API) |
| Link and SEO crawl (`npm run test:links`) | 200 URLs crawled, 198 pages return 200, 95 images load. **No broken links, no broken images, no missing titles, descriptions or canonicals, no duplicate titles or descriptions, every page has exactly one H1, all JSON-LD parses** |
| Legacy URLs | All **231** URLs from the old site return 200, directly or after one 301 |
| Sitemap | 197 URLs, all 200, no redirected or noindex URLs |
| robots.txt | Allows the site, blocks `/api/`, points to the sitemap |
| Horizontal overflow | None at 390 px (mobile) or 1440 px (desktop) on home, service, contracts and blog pages |
| Console errors | None (after the hero poster was added) |

## Booking form (`/api/enquiry/`)

| Case | Expected | Result |
|---|---|---|
| Valid enquiry, webhook configured | 200, enquiry delivered | ✅ 200, JSON received by a local test webhook |
| Valid enquiry, no delivery configured | 503 and WhatsApp fallback, never a fake success | ✅ 503 `fallback: whatsapp` |
| Missing or invalid fields | 422 with per-field messages | ✅ |
| Honeypot field filled | Rejected | ✅ 400 |
| Submitted faster than a human could fill it | Rejected | ✅ 400 |
| Request from another origin | Rejected | ✅ 403 |
| More than 5 requests from one IP in 10 minutes | Rate limited | ✅ 429 from the 6th request |

SMTP delivery uses Nodemailer and was not tested against a real mailbox, because no SMTP credentials are part of this repository. Send one test enquiry after setting the variables in production.

## Lighthouse (mobile, simulated slow 4G and 4× CPU slowdown)

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 87 | 100 | 100 | 100 | 3.6 s | 0 | 215 ms |
| `/services/car-ac-repair-dubai/` | 93 | 98 | 100 | 100 | 3.0 s | 0 | 116 ms |
| `/service-contracts/` | 94 | 100 | 100 | 100 | 2.9 s | 0 | 121 ms |
| `/blog/honda-service-cost-in-dubai/` | 94 | 100 | 100 | 100 | 3.0 s | 0 | 70 ms |
| `/contact/` | 96 | 100 | 100 | 100 | 2.7 s | 0 | 94 ms |

Notes:

- The test machine has no GPU, so the homepage 3D falls back to the poster image there (by design, see README). On a phone with a GPU the lighter 3D scene loads after the page is idle, so it does not delay first paint or LCP.
- LCP is above the 2.5 s target in Lighthouse's throttled simulation; most of it is render delay from hydration under the 4× CPU slowdown. Field data (Search Console's Core Web Vitals report) after launch is the real measure. CLS is 0 on every page tested.
- Remaining accessibility notes: one heading-level skip on service pages (migrated content jumps from H2 to H4 in places) and two migrated tables on a blog post without header cells.

## 3D hero

Checked visually at 1440 × 900 and 390 × 844 in three scroll positions: front three-quarter, head-on, rear. Paint finish selector, mouse parallax and scroll camera work. Logos in the model's textures (Khronos, 3D Commerce) were found and removed. Poster image is a real render of the same scene.

## Not tested here

- Real devices (iOS Safari, Android Chrome) and real GPUs.
- Live SMTP delivery and Cloudflare Turnstile with real keys.
- Google's Rich Results Test (needs the public URL). The JSON-LD uses AutoRepair, Organization, WebSite, Service, OfferCatalog/Offer, BlogPosting and BreadcrumbList. There is no FAQPage markup (Google only shows FAQ results for government and health sites) and no AggregateRating (the review count could not be verified).

## How to re-run

```bash
npm run lint
npm run build && npm start &
npm run test:links -- http://localhost:3000
npx lighthouse http://localhost:3000/ --only-categories=performance,accessibility,best-practices,seo
```
