import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SHOWCASE_DIR = path.join(ROOT, "public", "images", "showcase");

fs.mkdirSync(SHOWCASE_DIR, { recursive: true });

// Black (#111111) · Ivory (#F8F2E7) · Cream (#EFE4D0) · Gold (#B8893D) · Charcoal (#25221E)

function buildCardSvg({ width = 640, height = 800, bg1, bg2, stroke, accent, label, title, subtitle, artwork }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="bg-${label.replace(/\s+/g, "-")}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
    <radialGradient id="glow-${label.replace(/\s+/g, "-")}" cx="50%" cy="42%" r="55%">
      <stop offset="0%" stop-color="#D8B56A" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#D8B56A" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg-${label.replace(/\s+/g, "-")})"/>
  <rect width="${width}" height="${height}" fill="url(#glow-${label.replace(/\s+/g, "-")})"/>
  <rect x="26" y="26" width="${width - 52}" height="${height - 52}" fill="none" stroke="${stroke}" stroke-opacity="0.14" stroke-width="1"/>
  <text x="48" y="66" font-family="Georgia, serif" font-size="13" letter-spacing="4" fill="${stroke}" opacity="0.78">MT BREND</text>
  <text x="${width - 48}" y="66" text-anchor="end" font-family="sans-serif" font-size="10" letter-spacing="2.5" fill="${accent}">${label}</text>
  ${artwork}
  <line x1="48" y1="${height - 102}" x2="${width - 48}" y2="${height - 102}" stroke="${stroke}" stroke-opacity="0.16" stroke-width="1"/>
  <text x="48" y="${height - 72}" font-family="Georgia, serif" font-size="22" letter-spacing="1.2" fill="${stroke}">${title}</text>
  <text x="48" y="${height - 46}" font-family="sans-serif" font-size="11" letter-spacing="2.5" fill="${accent}">${subtitle}</text>
</svg>`;
}

const SHOWCASE_ITEMS = [
  {
    file: "jewellery-1.svg",
    bg1: "#111111",
    bg2: "#25221E",
    stroke: "#F8F2E7",
    accent: "#D8B56A",
    label: "JEWELLERY · 01",
    title: "Solitaire Signet Ring",
    subtitle: "18K GOLD & IVORY STONE",
    artwork: `
      <g transform="translate(320, 400)">
        <circle cx="0" cy="28" r="108" fill="none" stroke="#B8893D" stroke-width="18"/>
        <circle cx="0" cy="28" r="118" fill="none" stroke="#F8F2E7" stroke-width="1.4" opacity="0.65"/>
        <circle cx="0" cy="28" r="98" fill="none" stroke="#8D642C" stroke-width="1.5"/>
        <path d="M-46,-115 L46,-115 L72,-78 L0,-18 L-72,-78 Z" fill="#F8F2E7" stroke="#B8893D" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M-72,-78 L72,-78 M-46,-115 L-22,-78 L0,-18 L22,-78 L46,-115" fill="none" stroke="#8D642C" stroke-width="1.5"/>
      </g>`,
  },
  {
    file: "jewellery-2.svg",
    bg1: "#F8F2E7",
    bg2: "#EFE4D0",
    stroke: "#111111",
    accent: "#B8893D",
    label: "JEWELLERY · 02",
    title: "Atelier Pendant Necklace",
    subtitle: "OBSIDIAN & BRUSHED GOLD",
    artwork: `
      <g transform="translate(320, 380)">
        <path d="M-135,-185 C-110,15 110,15 135,-185" fill="none" stroke="#B8893D" stroke-width="2.6"/>
        <path d="M-115,-185 C-90,-10 90,-10 115,-185" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="4 4"/>
        <circle cx="0" cy="25" r="54" fill="#111111" stroke="#B8893D" stroke-width="5"/>
        <circle cx="0" cy="25" r="34" fill="#F8F2E7" stroke="#8D642C" stroke-width="1.5"/>
        <circle cx="0" cy="25" r="10" fill="#B8893D"/>
      </g>`,
  },
  {
    file: "jewellery-3.svg",
    bg1: "#EFE4D0",
    bg2: "#D8C8B0",
    stroke: "#111111",
    accent: "#8D642C",
    label: "JEWELLERY · 03",
    title: "Sculpted Open Cuff",
    subtitle: "BRUSHED GOLD FINISH",
    artwork: `
      <g transform="translate(320, 395)">
        <path d="M-125,40 A135,95 0 1,1 125,40" fill="none" stroke="#8D642C" stroke-width="34" stroke-linecap="round"/>
        <path d="M-125,40 A135,95 0 1,1 125,40" fill="none" stroke="#D8B56A" stroke-width="14" stroke-linecap="round"/>
        <circle cx="-125" cy="40" r="12" fill="#F8F2E7" stroke="#111111" stroke-width="2"/>
        <circle cx="125" cy="40" r="12" fill="#F8F2E7" stroke="#111111" stroke-width="2"/>
      </g>`,
  },
  {
    file: "jewellery-4.svg",
    bg1: "#25221E",
    bg2: "#111111",
    stroke: "#F8F2E7",
    accent: "#D8B56A",
    label: "JEWELLERY · 04",
    title: "Architectural Drop Earrings",
    subtitle: "IVORY PEARL & GOLD LINK",
    artwork: `
      <g transform="translate(320, 385)">
        <g transform="translate(-75, 0)">
          <circle cx="0" cy="-95" r="22" fill="none" stroke="#D8B56A" stroke-width="4"/>
          <rect x="-14" y="-65" width="28" height="70" rx="14" fill="none" stroke="#F8F2E7" stroke-width="3"/>
          <circle cx="0" cy="52" r="34" fill="#F8F2E7" stroke="#B8893D" stroke-width="2"/>
        </g>
        <g transform="translate(75, 0)">
          <circle cx="0" cy="-95" r="22" fill="none" stroke="#D8B56A" stroke-width="4"/>
          <rect x="-14" y="-65" width="28" height="70" rx="14" fill="none" stroke="#F8F2E7" stroke-width="3"/>
          <circle cx="0" cy="52" r="34" fill="#F8F2E7" stroke="#B8893D" stroke-width="2"/>
        </g>
      </g>`,
  },
];

for (const item of SHOWCASE_ITEMS) {
  const svg = buildCardSvg(item);
  fs.writeFileSync(path.join(SHOWCASE_DIR, item.file), svg, "utf8");
}

console.log("Updated Jewellery showcase SVGs in Black + Ivory + Gold.");
