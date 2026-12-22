# Sakshi Taxi Service — website

A multi-page website for **Sakshi Taxi Service, Ludhiana**: outstation (one-way and round-trip), airport cabs
and tempo travellers. It runs entirely in the browser. Every booking enquiry opens **WhatsApp**
with a ready-made message, so there is no backend, database or email server.

- **Stack:** Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS v4,
  Framer Motion (mobile menu and fare result only), lucide-react icons.
- **Output:** plain HTML/CSS/JS in `out/`, which can be uploaded to any static host. It was built for Hostinger shared hosting.
- **Design:** "The Milestone". It borrows from Indian highway milestones, lane dashes and condensed road-sign type, with a sarson-yellow/asphalt palette. See [DESIGN.md](DESIGN.md).

## Pages

| URL | What it is |
| --- | --- |
| `/` | Home: animated hero with quick booking, city ticker, services, why us, fleet, fare teaser, popular routes, how it works, stats, reviews, FAQ, CTA |
| `/book/` | Full booking form (validation + WhatsApp). Accepts prefill: `?vehicle=sedan&seats=16&trip=airport&from=…&to=…&date=YYYY-MM-DD&notes=…` |
| `/fare-estimator/` | Fare estimator (vehicle × trip type × route/custom km × round trip), rate card |
| `/fleet/` | 7 vehicles with photos, seats, luggage, per-km "from" price, comparison, book buttons, photo credits |
| `/services/` | 5 services with anchors (`#outstation`, `#airport`, …) |
| `/routes/` | All 295 routes: search, filters, popular routes and a board grouped by region |
| `/routes/<slug>/` | 295 route pages with copy, fare table, road notes, tips, FAQ (+ JSON-LD) |
| `/about/`, `/faq/`, `/contact/` | About, FAQ (FAQPage JSON-LD), contact form + Google Map |
| `/privacy-policy/`, `/terms/` | Privacy policy and terms (text approved by the client, Dec 2026) |
| `404.html` | Custom not-found page |

The SEO setup includes:
- Per-page title, description, canonical URL, Open Graph and Twitter tags, plus `og-image.png`.
- `sitemap.xml` and `robots.txt`.
- JSON-LD: LocalBusiness/TaxiService, BreadcrumbList, FAQPage and Service.

## Edit content: everything lives in `/data`

All business data lives in **JSON files in `content/`** and is read at build time. See **`content/README.md`** for how to edit
each file. The `data/*.ts` files are thin typed loaders that check the JSON (a bad edit stops the build with a clear message).

| File | Contents |
| --- | --- |
| `content/contact.json` | **Phone, WhatsApp, email, Facebook and Instagram links** |
| `content/site.json` | **Business name, address, hours, founding year, founder, map pin, SITE_URL** |
| `content/routes.json` | All route pages (copy, FAQs, related routes, distance, fixed fares per car, photo) |
| `content/fleet.json` | Vehicles, seats, luggage, AC, fuel, images |
| `content/fares.json` | Per-km rate, minimum fare and waiting charge per vehicle, Tempo Traveller size rates, fare rules |
| `content/services.json` | Service cards and pages |
| `content/faqs.json` | FAQ page and home FAQ |
| `content/reviews.json` | Reviews (currently **sample** reviews) |
| `content/home.json` | Home stats, trust chips, why-us, how-it-works |
| `content/about.json` | About page: story, timeline, founder note, values, stats, driver standards |

Navigation menus are in `data/site.ts`. The WhatsApp message template is in `lib/whatsapp.ts` (`buildBookingMessage`). The fare formula is in `lib/fare.ts`.
Booking forms use shared custom date, time and dropdown controls, with city suggestions from `country-state-city`;
name and phone inputs are filtered and validated before a WhatsApp message is opened.

## ✅ Placeholder checklist (replace before launch)

- [ ] **Domain**: `siteUrl` in `content/site.json` is `https://sakshitaxiservice.in`; buy that domain. It drives
      canonical URLs, the sitemap, robots and JSON-LD. **Rebuild after changing it.**
- [x] **Email**: set in `content/contact.json`.
- [ ] **Address**: confirm "Street no 2, Bajra Colony, Rahon Road, Basti Jodhewal, Ludhiana 141007".
- [ ] **Map pin**: `geo` in `content/site.json` (approximate 30.9254, 75.8807). Also check the map on `/contact/`.
- [ ] **Social links**: Facebook and Instagram URLs in `content/contact.json`. Set to `""` to hide.
- [ ] **Fares**: rates and route fares follow the client's reference data (Dec 2026). Hatchback and waiting charges are still our own placeholders.
- [ ] **Route fares**: the client must confirm the fares in `content/more-routes.json` and `content/routes.json`; they came from another operator's public fare list (Dec 2026). Delhi to Kharar and back have no fare yet.
- [ ] **Fleet photos**: all seven vehicles use openly licensed photos; keep their credits (see `docs/photo-credits.md`). Photos of your own cars (`.webp`, 1200×750) are better: update `image` in `content/fleet.json`.
- [ ] **Reviews**: `content/reviews.json` holds SAMPLE reviews (`isSample: true`). Replace them with real Google reviews or remove them.
- [ ] **Photos**: founder and office photos are in. Route destination photos show "Photo coming soon" until a path is set (see `content/README.md`).
- [ ] **About story**: review the copy in `content/about.json` with the owner.
- [x] **Legal pages**: text in `app/privacy-policy/page.tsx` and `app/terms/page.tsx` approved by the client (Dec 2026).
- [ ] **Route copy and FAQs**: review timings, tolls and permit notes in `content/routes.json` and `content/faqs.json`.
- [ ] **Logo**: original SVG in `public/images/logo/`. To regenerate the favicon, app icons and OG image
      after changing it, run `npm run generate:assets`.
- [ ] **HTTPS / www**: uncomment the rules in `public/.htaccess` once SSL is active (see below).

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # next typegen + tsc
npm run lint
npm run build        # writes the static site to out/ (postbuild step runs automatically)
npm start            # serve out/ locally to check the production build
```

`npm run build` runs `scripts/postbuild-flatten.mjs` afterwards. That script copies Next's
prefetch payloads (`__next.*.txt`) to the file names the browser asks for on a static host, so
client navigation never hits a 404.

## Deploy to Hostinger (shared hosting)

1. **Build**: run `npm run build`. Everything to upload is in the `out/` folder.
2. **Open hPanel**: go to **Websites → Manage → File Manager** and open `public_html`.
   Delete the default `default.php` / `index.php` if present.
3. **Upload the contents of `out/`, not the folder itself**, so that `public_html/index.html` exists.
   The easiest way:
   - Zip the contents of `out/`.
   - Upload the zip.
   - Right-click it, choose **Extract** into `public_html`, then delete the zip.

   FTP works too (hPanel → **Files → FTP Accounts**; FileZilla into `public_html`).
4. **Check hidden and odd files arrived**:
   - `.htaccess`: File Manager may hide dotfiles; enable "show hidden files".
   - The `_next/` folder.
   - The `__next.*.txt` files inside each page folder.
5. **Domain**: point the domain to Hostinger (hPanel → **Domains**). Make sure `siteUrl` in `content/site.json`
   matches the final address (with or without `www`), then rebuild and re-upload.
6. **SSL**: hPanel → **Security → SSL**, install the free certificate. Then in `public_html/.htaccess`,
   uncomment the **Force HTTPS** lines (and **Force www** if `SITE_URL` uses www).
7. **Search Console**: submit `https://<your-domain>/sitemap.xml` in Google Search Console and
   create or claim the Google Business Profile with the same name, address and phone.

`.htaccess` already provides:
- The custom 404 page.
- Trailing-slash redirects (`/about` → `/about/`).
- gzip compression.
- Long cache headers for `/_next/static` and images, and short cache for HTML.
- Basic security headers.

**Updating later:** edit the files in `/data`, run `npm run build`, and upload `out/` again (overwrite).

## Quality checks done

- `tsc --noEmit` and `eslint` pass. The production build succeeds, with 32 static pages including all 17 routes.
- **Booking form:**
  - Required fields, Indian mobile check and no past dates are validated inline.
  - It focuses the first error and opens nothing until the form is valid.
  - Prefill from URL params works.
  - The WhatsApp message matches the template.
- **Fare estimator:** the maths was checked (e.g. Ludhiana → Amritsar, Ertiga = 180 + 140 km × 13 = ₹2,000).
  "Book this ride" carries the choices to `/book/`.
- **Mobile (375 px):** no horizontal scroll. Swipeable rails, a bottom Call / WhatsApp / Book bar and a lazy-loaded menu drawer.
- **Lighthouse (mobile, gzip-served build):**
  - Accessibility 100, Best Practices 100 and SEO 100 on the audited pages; CLS 0.
  - Performance about 84–91 on home and 86–93 on inner pages. This varies with the run and the throttling.
- **Motion:**
  - It is CSS-first (scroll-driven reveals, hero taxi, ticker, lane dashes) and uses transform/opacity only.
  - It is disabled under `prefers-reduced-motion`.

## Notes

- **Booking:** no form data is stored or sent anywhere except WhatsApp, which the visitor opens and sends themselves.
- **Copy:** all copy, the illustrations and the logo are original. Nothing was copied from the reference sites.
- **Design skill:** the `ui-ux-pro-max` skill was consulted for the design system, but its generic suggestion
  (Swiss/Inter/mint) was rejected in favour of the local "Milestone" direction.
- **Skills not installed:** the other skills named in the brief (and code-review-graph) were not installed in
  `.agents/skills`. Their principles were applied by hand: accessibility, performance and SEO checks.
