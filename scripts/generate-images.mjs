// Builds favicon.ico, apple-touch-icon.png, PWA icons and og-image.png from SVG.
// Run: node scripts/generate-images.mjs   (needs the `sharp` package, installed with Next.js)
import { writeFileSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = (p) => join(root, "public", p);

// Same geometry as scripts/generate-svgs.mjs, with explicit colours per use.
const mark = (body, cap, lines) => `
  <path d="M4 54V24a20 20 0 0 1 40 0v30z" fill="${body}"/>
  <path d="M8 32V24a16 16 0 0 1 32 0v8z" fill="${cap}"/>
  <path d="M15.5 31.5C15.5 22 32.5 25 32.5 13.5" fill="none" stroke="${body}" stroke-width="5.2" stroke-linecap="round"/>
  <path d="M15.5 31.5C15.5 22 32.5 25 32.5 13.5" fill="none" stroke="${cap}" stroke-width="1.1" stroke-dasharray="2.2 2.2"/>
  <rect x="12" y="38" width="24" height="3" rx="1.5" fill="${lines}"/>
  <rect x="16" y="45" width="16" height="3" rx="1.5" fill="${lines}"/>`;
const lightMark = mark("#F6F0E2", "#F4B400", "#17191E");

// Square icon: mark centred on an asphalt tile with the stone in paper colours
const square = (size, pad = 0.16, bg = "#17191E") => {
  const tile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">
  <rect width="64" height="64" rx="${bg === "none" ? 0 : 14}" fill="${bg}"/>
  <g transform="translate(${32 - 24 * (1 - pad * 2) * 1.14} ${32 - 28 * (1 - pad * 2) * 1.14}) scale(${(1 - pad * 2) * 1.14})">
    ${lightMark}
  </g>
</svg>`;
  return Buffer.from(tile);
};

// Favicon SVG (served as /icon.svg): the mark itself, transparent background
copyFileSync(pub("images/logo/mark.svg"), pub("icon.svg"));

const png = (svg, size) => sharp(svg, { density: 384 }).resize(size, size).png().toBuffer();

const icon16 = await png(square(16, 0.08), 16);
const icon32 = await png(square(32, 0.1), 32);
const icon48 = await png(square(48, 0.12), 48);

// Minimal ICO container with embedded PNGs
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + 16 * images.length;
  for (const { size, data } of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}
writeFileSync(
  pub("favicon.ico"),
  ico([
    { size: 16, data: icon16 },
    { size: 32, data: icon32 },
    { size: 48, data: icon48 },
  ]),
);
console.log("wrote favicon.ico");

writeFileSync(pub("apple-touch-icon.png"), await png(square(180, 0.14), 180));
writeFileSync(pub("icon-192.png"), await png(square(192, 0.16), 192));
writeFileSync(pub("icon-512.png"), await png(square(512, 0.16), 512));
console.log("wrote apple-touch-icon.png, icon-192.png, icon-512.png");

// Open Graph image 1200×630
const dashes = Array.from({ length: 24 }, (_, i) => `<rect x="${i * 52}" y="600" width="28" height="8" rx="4" fill="#F4B400"/>`).join("");
const og = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <rect width="1200" height="630" fill="#17191E"/>
  <rect x="0" y="0" width="1200" height="630" fill="url(#g)"/>
  <defs>
    <radialGradient id="g" cx="0.85" cy="0.2" r="0.7">
      <stop offset="0" stop-color="#F4B400" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#17191E" stop-opacity="0"/>
    </radialGradient>
  </defs>
  ${dashes}
  <g transform="translate(80 70) scale(2)">${lightMark}</g>
  <text x="76" y="300" font-family="Arial, sans-serif" font-weight="800" font-size="112" fill="#F6F0E2">SAKSHI</text>
  <text x="80" y="372" font-family="Arial, sans-serif" font-weight="800" font-size="60" letter-spacing="6" fill="#F6F0E2">TAXI SERVICE</text>
  <text x="82" y="446" font-family="Arial, sans-serif" font-weight="700" font-size="34" fill="#F4B400">Ludhiana · Local · Outstation · Airport</text>
  <text x="82" y="500" font-family="Arial, sans-serif" font-weight="400" font-size="28" fill="#B9BDC6">Clean AC cabs · Polite local drivers · 24x7 on WhatsApp</text>
  <g transform="translate(940 150)">
    <path d="M0 340V100A100 100 0 0 1 200 100V340Z" fill="#FFFDF7"/>
    <path d="M10 120V100a90 90 0 0 1 180 0v20Z" fill="#F4B400"/>
    <text x="100" y="100" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-weight="800" font-size="28" fill="#17191E">CHANDIGARH</text>
    <text x="100" y="245" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-weight="800" font-size="108" fill="#17191E">100</text>
    <text x="100" y="292" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="30" fill="#555A63">km</text>
  </g>
</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(pub("og-image.png"));
console.log("wrote og-image.png");
