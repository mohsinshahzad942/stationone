# Content issues found on the live site

Found during the audit of all 231 pages of stationoneautos.com (crawl date: December 2026). The migrated copy keeps the old wording unless listed under "Changed in the new site". Items under "Needs a decision" are published as they were on the old site until the workshop confirms them.

## Changed in the new site

| Issue | Where | What the new site does |
|---|---|---|
| Draft placeholders left in published pages: `[INSERT]`, `[XXX]`, `[Workshop Name]`, `[X days]`, `[CONFIRM FROM GOOGLE BUSINESS PROFILE]`, `[CONFIRM towing]`, "Insert your actual pricing range", "confirm sourcing policy before publishing", and five `[INSERT — …]` notes on the tyre page (review text, photo URL, reviewer name, latitude, longitude) | `/brands/land-rover-service-dubai/`, `/brands/maserati-service-center-dubai/`, `/brands/mercedes-repair-dubai/battery-replacement/`, `/brands/mercedes-repair-dubai/wheel-alignment/`, `/brands/range-rover-service-dubai/transmissions-repair/`, `/brands/range-rover-service-dubai/tyre-replacement/`, `/brands/tesla-repair-dubai/transmission-service/`, `/services/car-engine-repair-dubai/`, `/services/tyre-repair-dubai/` | Placeholder text removed; sentences reworded only where needed to read correctly. |
| "50% Off – Limited Time Offer" heading with no price, terms or end date | 29 brand pages | Heading replaced by "What a minor/major service covers". The checklist under it is kept. |
| "<Brand> Exclusive Offers – Limited Period Discounted Prices" | ~25 brand pages | Replaced by "<Brand> service packages". |
| "Hyundai Owners in Dubai — Get Your Minor Service at 50% Off" | `/brands/hyundai-service-center-dubai/` | "Hyundai minor service in Dubai". |
| "3-month / 5,000 km warranty" on every repair, not stated anywhere else | `/brands/range-rover-service-dubai/transmissions-repair/` (a page that also had draft placeholders) | Removed until confirmed. |
| Typo "Sevice" | several pages | Corrected. |
| Email shown only through Cloudflare's email obfuscation | site-wide | `info@stationoneautos.com` shown as a normal `mailto:` link. |
| Opening hours differ: page text says Monday–Saturday 8 AM–10 PM, Sunday closed; the old structured data said 09:00–17:00 every day | site-wide | Uses Monday–Saturday 8:00–22:00 everywhere, including structured data. |
| 6 pages had no H1 and 3 had more than one | various | Every page now has exactly one H1 (checked by `npm run test:links`). |
| Images that look AI-generated or rendered (2025 "*-Car-Station-One-Autos-Services-Dubai" set, "Garage-Front") and the same Mercedes GLE photo reused on many brand pages | brand and service pages | Not used. Brand pages only show photos of that brand. |
| Old pages were 1.2–1.3 MB of HTML with ~62 scripts each | site-wide | Static pages, no third-party scripts unless GA4 is configured. |

These edits are applied in code (`lib/content.ts` → `editorial()`), so `content/` stays a faithful copy of the old site.

## Needs a decision from the workshop

1. **Years of experience.** "20 years", "20+ years", "twenty years", "15 years", "fifteen years", "14 years" and "10+ years" all appear, sometimes two different figures on one page (e.g. `/brands/bmw-car-service-dubai/ac-repair/` says 20 and fifteen; `/brands/bmw-car-service-dubai/engine-repair/` says 15 and 20+). They appear on ~90 pages. Confirm one correct figure (for the team, or for the business) and it will be applied everywhere.
2. **Second phone number.** +971 58 652 2604 appears on some pages next to the main +971 58 652 2602. Keep it or remove it?
3. **Contract prices and VAT.** The contracts page lists prices "+ VAT" (AED 3,999–7,999) with struck-through prices (AED 5,000–9,000), while the homepage block says "price including applicable VAT". The new site shows "+ VAT" as on the contracts page. Confirm which is right, and whether the struck-through prices are still valid.
4. **Colour PPF.** The brief lists Colour PPF, but the old site never mentions it. It is not published as a separate service; `/services/colour-ppf-dubai/` redirects to the PPF page. Confirm whether it is offered.
5. **"Certified" / "dealer-level" wording.** Some pages call technicians "certified" or describe "dealer-level" diagnostics. The new site adds a footer note that Station One Autos is independent and not authorised by any manufacturer. Confirm any certifications you want stated, or the words will be softened.
6. **Battery page.** `/services/car-battery-replacement-dubai/` has the H1 "BMW Battery Replacement in Dubai" and BMW-focused copy although it is the general battery page. Kept as is for rankings; worth broadening.
7. **Review count.** The old reviews widget showed "61 reviews". The new site shows the 9 reviews it could verify, with a link to Google, and does not publish a rating or count in structured data.
8. **Pickup and drop-off.** The old FAQ says availability and charges depend on location; contracts include it free. The new site says exactly that.

## SEO and content clean-up (December 2026)

| Issue | Where | Fix |
|---|---|---|
| Recurring misspellings: "Recomended" (104), "Trasmission" (104), "Staion" (5), "c ommon", "engineeringdifference", "omplete", "servic", "properl", "unsecure" | Brand, service and blog pages | Corrected |
| Pages said "seven days a week" / "7-Day Service" while the published hours are Monday to Saturday, Sunday closed | Several brand and service pages | Changed to "Monday to Saturday" / "Six-Day Service" |
| Two legacy pages carried another brand's copy: `/brands/mazda-repair-dubai/ac-repair/` (McLaren text) and `/brands/range-rover-service-dubai/engine-repair/` (Rolls-Royce text) | Brand sub-pages | Copy moved to `/brands/mclaren-service-repair-dubai/ac-repair/` and `/brands/rolls-royce-service-dubai/engine-repair/`; old URLs 301 to the Mazda brand page and the Range Rover engine service page |
| Author archives and the "uncategorized" blog category added no content | `/author/*`, `/blog/category/uncategorized/` | Removed; 301 to `/blog/`. Posts re-filed under Rolls-Royce, Land Rover, Mercedes-Benz and Car care tips |
| `/brands/tesla-repair-dubai/transmission-service/` was unreachable because the redirect for the upper-case legacy URL matched it too | next.config | Routes are now case-sensitive; the upper-case URL 301s to the lower-case page |
| Titles and meta descriptions too long, too short, duplicated, or carrying unverified claims ("20+ years", "certified", "best", "free pickup", "warranty", "24/7", "30-min") | 105+ pages | Rewritten to 30–62 / 110–160 characters without unverified claims |
| Headings (H1) carrying the same unverified claims | 74 pages | Claim removed, service and location kept |
| Garbled or non-English meta descriptions | Land Rover oil leak, Mercedes common problems posts | Rewritten in plain English |
