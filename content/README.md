# How to edit the website content

All business data for the website lives in this `content/` folder as JSON files.
You do not need to touch any code. Change a file, build, upload. That's it.

## The files

| File | What it controls |
|---|---|
| `contact.json` | **Phone number, WhatsApp number, email, Facebook link, Instagram link.** One small file, used on the whole website |
| `site.json` | Business name, address, opening hours, founding year, founder, map position, cities served, place suggestions in the booking form |
| `routes.json` | Every route page (`/routes/<slug>/`): from, to, distance, time, fixed fares per car, page text, tips, questions, photo |
| `fleet.json` | The cars and vans: name, seats, luggage, AC, fuel, description, photo |
| `fares.json` | Per-km rate, minimum fare and waiting charge for each car, Tempo Traveller size rates, fare notes |
| `services.json` | The services page and home page service cards |
| `faqs.json` | The FAQ page (`homeCount` = how many show on the home page) |
| `home.json` | Home page numbers, trust chips, "why us" and "how it works" |
| `about.json` | The whole About page: story, timeline, founder note, values, numbers, driver standards |
| `reviews.json` | Reviews. The current ones are **samples** (`"isSample": true`). Replace them with real reviews before launch. |

## Common jobs

**Home page video: play by itself, or move with the scroll**
In `site.json`, set `heroVideoAutoplay` (no quotes around the value):
- `true`: the video plays by itself in a loop, with a small pause button.
- `false`: the video moves forward and back as the visitor scrolls.

**Add a new route**
1. Open `routes.json`, copy one whole route block `{ ... }` and paste it after another one (mind the commas).
2. Change `slug` (lowercase with dashes, e.g. `ludhiana-to-solan`), `from`, `to`, `distanceKm`, `time` and the text.
3. `fares` lists the fixed one-way fare for each car, e.g. `"sedan": 4500`. Cars you leave out show "Ask for quote".
4. `hub` must be one of the names in `hubs` at the top of the file.
5. `related` lists other route slugs to link to.
Build, and the new page, its sitemap entry and all links appear by themselves.

**Change a price**
- Fixed route fare: edit `fares` inside that route in `routes.json`.
- Per-km rate or minimum fare: edit `rates` in `fares.json`. Use `null` for "no minimum fare".

**Add a car**
Add a block to `vehicles` in `fleet.json` with a new `id` (e.g. `"fortuner"`), then add a rate for the same `id` in `fares.json` → `rates`. Add the `id` to `estimatorVehicles` if it should show in the fare estimator and route fare tables.

**Add a photo**
1. Put the photo in `public/images/` (for example `public/images/routes/shimla.jpg` or `public/images/about/founder.jpg`). Keep it under about 300 KB (a `.jpg` or `.webp` about 1200 px wide is fine).
2. Put its path in the matching `image` field (or `src` in `about.json`), starting with `/images/...`, and write a short description in `imageAlt` / `alt`.
3. While the path is empty (`""`), the site shows a "Photo coming soon" box.

**Change the phone number, WhatsApp, email or social links**
Edit `contact.json` only. Type each value once. The header, footer, contact page, call buttons, WhatsApp links, FAQ answers and Google data all update by themselves.

| Field | What to write |
|---|---|
| `phone` | The full number with country code, e.g. `"+91 98765 43210"` |
| `whatsapp` | Leave it empty (`""`) if WhatsApp is on the same number. Write a number only if it is different |
| `email` | Your email address |
| `facebook` | The full link to your page, starting with `https://`. Leave it empty (`""`) to hide the icon |
| `instagram` | Same as Facebook |

The email, Facebook and Instagram values there now are only **placeholders**. Replace them before launch.

This file is public, because the website shows these details to everyone. Never put a password in it.

**Change the address or opening hours**
Edit `site.json`. It updates the footer, contact page and Google data everywhere.

**Show the phone number inside an FAQ**
In `faqs.json`, write `{phone}` where the number should appear. The website fills in the number from `contact.json`. `{whatsapp}` and `{email}` work the same way.

## Rules for JSON

- Text goes in double quotes: `"Ludhiana"`. Numbers do not: `310`.
- Put a comma between items, but **not** after the last item in a list or block.
- Do not use the `₹` sign or commas inside numbers: write `4500`, not `"₹4,500"`.

If something is wrong (a typo in a car id, a missing field, a broken comma), the build stops and tells you the file and the exact place to fix, for example:

```
Bad data in content/routes.json
  at routes[0] ("ludhiana-to-chandigarh").fares.inova-hycross: "inova-hycross" is not a vehicle id in fleet.json
```

## Publish

1. Run `npm run build`.
2. Upload everything inside the `out/` folder to `public_html` on Hostinger (replace the old files).
