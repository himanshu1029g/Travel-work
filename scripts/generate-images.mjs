// Builds favicon.ico, apple-touch-icon.png, PWA icons and og-image.png from SVG.
// Run: node scripts/generate-images.mjs   (needs the `sharp` package, installed with Next.js)
import { writeFileSync, copyFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = (p) => join(root, "public", p);

// New brand mark (yellow speed-"S" circle) and wordmark, maintained in public/images/logo.
const markSvg = readFileSync(pub("images/logo/sakshi-mark.svg"), "utf8");
// Inner content of the mark (drawn in a 120x120 box starting at 10,10)
const markInner = markSvg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
const logoDarkInner = readFileSync(pub("images/logo/sakshi-logo-dark.svg"), "utf8")
  .replace(/^<svg[^>]*>/, "")
  .replace(/<\/svg>\s*$/, "");

// Square icon: the circle mark centred on an asphalt rounded tile
const square = (size, pad = 0.1, bg = "#17191E") => {
  const inner = 64 * (1 - pad * 2);
  const k = inner / 120;
  const off = (64 - inner) / 2;
  const tile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">
  <rect width="64" height="64" rx="${bg === "none" ? 0 : 14}" fill="${bg}"/>
  <g transform="translate(${off} ${off}) scale(${k}) translate(-10 -10)">${markInner}</g>
</svg>`;
  return Buffer.from(tile);
};

// Favicon SVG (served as /icon.svg): the mark itself, transparent background
copyFileSync(pub("images/logo/sakshi-mark.svg"), pub("icon.svg"));

const png = (svg, size) => sharp(svg, { density: 384 }).resize(size, size).png().toBuffer();

const icon16 = await png(square(16, 0.02, "none"), 16);
const icon32 = await png(square(32, 0.02, "none"), 32);
const icon48 = await png(square(48, 0.03, "none"), 48);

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

writeFileSync(pub("apple-touch-icon.png"), await png(square(180, 0.12), 180));
writeFileSync(pub("icon-192.png"), await png(square(192, 0.14), 192));
writeFileSync(pub("icon-512.png"), await png(square(512, 0.14), 512));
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
  <g transform="translate(74 92) scale(1.55) translate(-10 -10)">${logoDarkInner}</g>
  <text x="82" y="400" font-family="Arial, sans-serif" font-weight="700" font-size="36" fill="#F4B400">Ludhiana · Outstation · Airport transfers</text>
  <text x="82" y="456" font-family="Arial, sans-serif" font-weight="400" font-size="28" fill="#B9BDC6">One-way &amp; round trips · Clean AC cabs · 24x7 on WhatsApp</text>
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
