# How to edit the website content

All business data for the website lives in this `content/` folder as JSON files.
You do not need to touch any code. Change a file, build, upload. That's it.

## The files

| File | What it controls |
|---|---|
| `contact.json` | **Phone number, WhatsApp number, email, Facebook link, Instagram link.** One small file, used on the whole website |
| `site.json` | Business name, address, opening hours, founding year, founder, map position, cities served, place suggestions in the booking form |
| `more-routes.json` | 230 more routes, **one line each**: from, to, distance, time, towns on the way, fares. Add new routes here |
| `cities.json` | A few lines about each city, used on the pages of `more-routes.json` |
| `routes.json` | The 65 main route pages (`/routes/<slug>/`): from, to, distance, time, fixed fares per car, page text, tips, questions, photo |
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

**Add a new route (one line)**
1. Open `more-routes.json`. Every line is one route.
2. Copy any line, paste it below another line, and change the values:
   ```json
   { "from": "Ludhiana", "to": "Jaipur", "distanceKm": 520, "time": "9 hr", "via": ["Hisar"], "fares": { "sedan": 8000, "ertiga": 10000 } },
   ```
   - `from`, `to`: city names, spelled the way you want them shown. Write `Delhi Airport` for an airport trip.
   - `distanceKm`: a number, without quotes. `time`: text such as `"2 hr 30 min"`.
   - `via` (optional): towns on the way.
   - `fares` (optional): fixed one-way fare per car. Car ids: `sedan`, `ertiga`, `kia-carens`, `innova-crysta`, `innova-hycross`, `hatchback`, `tempo-traveller`. A car you leave out shows "Ask for fare".
3. Commas: every line ends with a comma except the last one.
4. Build (`npm run build`). The page, its text, the search, the fare estimator, the sitemap and all links appear by themselves.

To remove a route, delete its line. To change its fare, distance or time, edit the line.
The return trip is a separate route: add a second line with `from` and `to` swapped.

**Describe a new city (optional)**
In `cities.json`, add the city with `about`, `suits` and `tip`. Its route pages use these lines. Without them the page uses general wording.

**The main routes with their own page text**
The 65 main routes are in `routes.json`. Edit their text, tips, questions, photo and fares there. `related` lists other route slugs to link to.

**Change a price**
- Fixed route fare: edit `fares` on that route's line in `more-routes.json`, or inside that route in `routes.json` for the main routes.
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
