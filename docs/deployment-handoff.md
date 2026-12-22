# Sakshi Taxi Service: deployment handoff

Context for an AI assistant (or person) picking up this task. Written 21 Dec 2026.

## How to help the owner of this task

- Reply in simple Hinglish (Hindi in Latin script). Keep it short and give a final answer, not many options.
- They have not deployed a website before. Give numbered steps.
- Never make purchases or payments for them.

## Goal

Put the finished website of a client, Sakshi Taxi Service (a taxi service in Ludhiana, Punjab), online on Hostinger with a domain.

## Constraints

- The client has a small budget: keep cost as low as possible.
- Hosting is to be sold to the client for 1 or 2 years.
- SSH is not needed.
- Deployment is manual (upload a zip). No auto-deploy branch or CI for now.

## Project facts

- Next.js 16.5.1, React 19, Tailwind 4. Repo folder: `sakshi-travel`.
- `next.config.ts` uses `output: "export"`, so `npm run build` writes a plain static site to `out/` (HTML, CSS, JS, images, videos, `.htaccess`). No Node.js server or database is needed.
- `postbuild` runs `scripts/postbuild-flatten.mjs`, which copies prefetch files so they work on Apache.
- Current build: 295 route pages, 2186 files, `out/` about 140 MB, `site.zip` about 37 MB.
- Booking forms open a prefilled WhatsApp message.
- Editable content is JSON in `content/`.

## Decisions

| Item | Decision |
|---|---|
| Host | Hostinger |
| Plan | Single |
| Billing period | 12 months (24 if the client wants 2 years) |
| Domain | `sakshitaxiservice.in` |
| Site type in hPanel | **PHP/HTML** (custom website). Not "Web Apps", WordPress or AI Builder |
| Deploy method | File Manager upload into `public_html` |

## Approximate cost (check in the cart before paying)

Including 18% GST:

| | 1 year | 2 years |
|---|---|---|
| Single hosting | about ₹2,250 (₹159/month) | about ₹3,370 (₹119/month) |
| `.in` domain | about ₹1,060 | about ₹2,120 |
| Total | about ₹3,310 | about ₹5,490 |

- The 12 and 24 month hosting rates come from a third-party site (https://www.vgraple.com/hosting/hostinger-plans-india/), and another one disagrees. They are not confirmed by Hostinger.
- Hostinger's page showed Single at ₹69/month on a 48-month term, renewing at ₹289/month (https://www.hostinger.com/in/web-hosting).
- `.in` renews at ₹899/year before GST (https://www.hostinger.com/in/domain-name-search).
- Whether Single includes a free domain is unclear: Hostinger's own pages disagree.
- The domain looked unregistered when checked, but checkout is the final confirmation.

## Done so far

- `content/site.json`: `siteUrl` set to `https://sakshitaxiservice.in`.
- `README.md`: domain checklist line updated.
- `.gitignore`: added `site.zip`.
- Built the site and made `site.zip` in the project root. The zip passed an extraction test and contains `index.html`, `.htaccess` and `sitemap.xml` at its top level.
- The three file changes above are **not committed**. The owner works on branch `himanshu`.

## Not done

- Nothing has been bought or deployed.
- SSL and HTTPS redirect are not set up.

## Deploy steps

1. In Hostinger, buy the Single plan and the domain `sakshitaxiservice.in`.
2. Websites → Add website → PHP/HTML → choose the domain.
3. File Manager → `public_html`: remove the default file, upload `site.zip`, extract it there.
4. Check that `index.html` is directly inside `public_html`, not in a subfolder. Delete `site.zip` from the server.
5. Turn on SSL. Then uncomment the HTTPS redirect lines in `public/.htaccess`, rebuild, zip and upload again.

### Rebuild and zip after any change (Windows PowerShell)

```powershell
npm run build
```

```powershell
tar -a -c -f site.zip -C out .
```

Run the second command only after the first has fully finished.

## Before public launch

- **Sample reviews are live on the site** (`content/reviews.json`, `isSample: true`). Replace them with real Google reviews or remove them. The owner has not decided yet.
- **Route fares need the client's confirmation.** Some came from another operator's public fare list. See the checklist in `README.md`.
- **Many similar route pages** may be treated by Google as low-value. Give the main routes real details (distance, time, tolls, fare).
- Confirm the address, map pin and social links (checklist in `README.md`).

## SEO

Already in the code: page titles and descriptions, canonical links, `sitemap.xml`, `robots.txt`, Open Graph tags, and LocalBusiness, TaxiService, FAQ and breadcrumb structured data.

After launch:

1. Create a Google Business Profile (category: Taxi service). This matters most for local searches.
2. Collect real reviews from customers.
3. Add the domain to Google Search Console and submit `https://sakshitaxiservice.in/sitemap.xml`.
4. List the business on Justdial and Sulekha with the same name, address and phone everywhere.
