// Generates the original SVG logo files and fleet illustrations into /public/images.
// Run: node scripts/generate-svgs.mjs   (re-run only if you change the shapes below)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = (p, s) => {
  const f = join(root, "public", p);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, s.trim() + "\n");
  console.log("wrote", p);
};

const C = {
  asphalt: "#17191E",
  asphalt2: "#23262D",
  sarson: "#F4B400",
  paper: "#F6F0E2",
  milestone: "#FFFDF7",
  glass: "#2F3B48",
  glassHi: "#55687C",
  hub: "#B9BDC6",
};

/* ---------------- Logo ---------------- */
// Milestone stone: rounded top, sarson cap with a road-curve "S", two inscription lines.
const mark = (body = C.asphalt, cap = C.sarson, lines = C.paper) => `
  <path d="M4 54V24a20 20 0 0 1 40 0v30z" fill="${body}"/>
  <path d="M8 32V24a16 16 0 0 1 32 0v8z" fill="${cap}"/>
  <path d="M15.5 31.5C15.5 22 32.5 25 32.5 13.5" fill="none" stroke="${body}" stroke-width="5.2" stroke-linecap="round"/>
  <path d="M15.5 31.5C15.5 22 32.5 25 32.5 13.5" fill="none" stroke="${cap}" stroke-width="1.1" stroke-dasharray="2.2 2.2"/>
  <rect x="12" y="38" width="24" height="3" rx="1.5" fill="${lines}"/>
  <rect x="16" y="45" width="16" height="3" rx="1.5" fill="${lines}"/>`;

out(
  "images/logo/mark.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 56" role="img" aria-label="Sakshi Taxi Service">${mark()}</svg>`,
);

const wordmark = (text, sub) => `
  <text x="58" y="33" font-family="'Anek Gurmukhi','Arial Narrow',Arial,sans-serif" font-stretch="condensed" font-weight="800" font-size="31" letter-spacing="0.5" fill="${text}">SAKSHI</text>
  <text x="59" y="48" font-family="'Figtree',Arial,sans-serif" font-weight="700" font-size="9.6" letter-spacing="2.2" fill="${sub}">TAXI SERVICE · LUDHIANA</text>`;

out(
  "images/logo/logo.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 56" role="img" aria-label="Sakshi Taxi Service">${mark()}${wordmark(C.asphalt, "#555A63")}</svg>`,
);
out(
  "images/logo/logo-dark.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 56" role="img" aria-label="Sakshi Taxi Service">${mark(C.paper, C.sarson, C.asphalt)}${wordmark(C.paper, "#B9BDC6")}</svg>`,
);

/* ---------------- Fleet ---------------- */
const vehicles = {
  hatchback: {
    body: "M62 112V70Q62 50 80 48L170 46Q180 46 188 54L212 76L250 82Q262 84 262 96V112Z",
    windows: "M78 56L166 54Q172 54 178 60L196 76H78Z",
    pillars: [128],
    wheels: [100, 222],
    r: 19,
  },
  sedan: {
    body: "M40 112V90Q40 82 50 80L92 78L120 52Q126 46 136 46H190Q198 46 206 52L234 78L272 82Q286 84 286 96V112Z",
    windows: "M100 76L124 56Q128 52 136 52H186Q192 52 198 58L216 76Z",
    pillars: [160],
    wheels: [85, 240],
    r: 19,
  },
  ertiga: {
    body: "M36 112V64Q36 46 54 46L196 44Q206 44 214 52L240 76L276 82Q290 84 290 96V112Z",
    windows: "M52 54L192 52Q200 52 206 58L222 74H52Z",
    pillars: [100, 152],
    wheels: [82, 244],
    r: 20,
  },
  "kia-carens": {
    body: "M36 112V72Q38 52 58 49L192 44Q204 44 212 52L240 76L278 82Q292 85 292 98V112Z",
    windows: "M56 56L188 52Q198 52 204 58L222 74H52Q52 62 56 56Z",
    pillars: [104, 154],
    wheels: [84, 246],
    r: 20,
  },
  "innova-crysta": {
    body: "M32 112V58Q32 40 52 40L200 38Q212 38 220 48L242 74L280 80Q294 82 294 96V112Z",
    windows: "M50 48L196 46Q204 46 210 54L226 72H50Z",
    pillars: [100, 150],
    wheels: [80, 248],
    r: 21,
  },
  "tempo-traveller": {
    body: "M24 112V40Q24 26 40 26H250Q262 26 266 36L276 64L292 72Q300 76 300 90V112Z",
    windows: "M40 36H238V62H40Z M246 36H262L272 62H246Z",
    pillars: [80, 120, 160, 200],
    wheels: [70, 250],
    r: 22,
  },
  urbania: {
    body: "M24 112V42Q24 26 42 26H238Q258 26 270 44L286 68Q300 74 300 92V112Z",
    windows: "M40 36H232Q248 36 256 50L264 62H40Z",
    pillars: [86, 132, 178, 224],
    wheels: [72, 248],
    r: 22,
  },
};

const wheel = (x, r) => `
  <circle cx="${x}" cy="${128 - r}" r="${r + 4}" fill="${C.paper}"/>
  <circle cx="${x}" cy="${128 - r}" r="${r}" fill="${C.asphalt}"/>
  <circle cx="${x}" cy="${128 - r}" r="${r * 0.45}" fill="${C.hub}"/>
  <circle cx="${x}" cy="${128 - r}" r="${r * 0.15}" fill="${C.asphalt}"/>`;

for (const [id, v] of Object.entries(vehicles)) {
  const pillars = v.pillars
    .map((x) => `<rect x="${x - 2}" y="20" width="4" height="70" fill="${C.milestone}"/>`)
    .join("");
  const dashes = Array.from({ length: 8 }, (_, i) => `<rect x="${8 + i * 40}" y="134" width="22" height="4" rx="2" fill="${C.sarson}"/>`).join("");
  out(
    `images/fleet/${id}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 150" role="img" aria-label="${id.replace(/-/g, " ")} illustration">
  <defs>
    <clipPath id="b"><path d="${v.body}"/></clipPath>
    <clipPath id="w"><path d="${v.windows}"/></clipPath>
  </defs>
  <ellipse cx="160" cy="129" rx="138" ry="5" fill="${C.asphalt}" opacity=".12"/>
  ${dashes}
  <path d="${v.body}" fill="${C.milestone}"/>
  <g clip-path="url(#b)">
    <rect x="0" y="90" width="320" height="7" fill="${C.sarson}"/>
    <rect x="0" y="104" width="320" height="10" fill="${C.asphalt2}" opacity=".08"/>
  </g>
  <path d="${v.windows}" fill="${C.glass}"/>
  <g clip-path="url(#w)">
    ${pillars}
    <path d="M0 80L120 0H150L30 80Z" fill="${C.glassHi}" opacity=".45"/>
  </g>
  <path d="${v.body}" fill="none" stroke="${C.asphalt}" stroke-width="3" stroke-linejoin="round"/>
  ${v.wheels.map((x) => wheel(x, v.r)).join("")}
</svg>`,
  );
}
