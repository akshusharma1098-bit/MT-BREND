import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SHOWCASE_DIR = path.join(ROOT, "public", "images", "showcase");

fs.mkdirSync(SHOWCASE_DIR, { recursive: true });

// Exact 6-tone Mauve Purple Palette + Rose Alabaster:
// Deep Eggplant #0C0420 | Dusky Plum #5D3C64 | Vintage Purple #7B466A
// Soft Lavender #9F6496 | Dusty Rose #D391B0 | Mauve Blush #BA6E8F | Rose Tint #FAF4F7

function buildCardSvg({ width = 640, height = 800, bg1, bg2, stroke, accent, label, title, subtitle, artwork }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="bg-${label.replace(/\s+/g, "-")}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
    <radialGradient id="glow-${label.replace(/\s+/g, "-")}" cx="50%" cy="42%" r="55%">
      <stop offset="0%" stop-color="#FAF4F7" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FAF4F7" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg-${label.replace(/\s+/g, "-")})"/>
  <rect width="${width}" height="${height}" fill="url(#glow-${label.replace(/\s+/g, "-")})"/>
  <rect x="26" y="26" width="${width - 52}" height="${height - 52}" fill="none" stroke="${stroke}" stroke-opacity="0.18" stroke-width="1"/>
  <text x="48" y="66" font-family="Georgia, serif" font-size="13" letter-spacing="4" fill="${stroke}" opacity="0.78">MT BREND</text>
  <text x="${width - 48}" y="66" text-anchor="end" font-family="sans-serif" font-size="10" letter-spacing="2.5" fill="${accent}">${label}</text>
  ${artwork}
  <line x1="48" y1="${height - 102}" x2="${width - 48}" y2="${height - 102}" stroke="${stroke}" stroke-opacity="0.18" stroke-width="1"/>
  <text x="48" y="${height - 72}" font-family="Georgia, serif" font-size="22" letter-spacing="1.2" fill="${stroke}">${title}</text>
  <text x="48" y="${height - 46}" font-family="sans-serif" font-size="11" letter-spacing="2.5" fill="${accent}">${subtitle}</text>
</svg>`;
}

const SHOWCASE_ITEMS = [
  // ================= CLOTHES (4 Reference Cards) =================
  {
    file: "clothes-1.svg",
    bg1: "#FAF4F7",
    bg2: "#D391B0",
    stroke: "#0C0420",
    accent: "#5D3C64",
    label: "CLOTHES · 01",
    title: "Tailored Wool Coat",
    subtitle: "DUSKY PLUM & EGGPLANT",
    artwork: `
      <g transform="translate(320, 390)">
        <path d="M-115,-185 L-45,-220 L0,-165 L45,-220 L115,-185 L155,-30 L115,-15 L92,-115 L98,195 L-98,195 L-92,-115 L-115,-15 L-155,-30 Z"
          fill="#5D3C64" stroke="#0C0420" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M-45,-220 L-15,-85 L0,-165 L15,-85 L45,-220" fill="none" stroke="#D391B0" stroke-width="2"/>
        <line x1="0" y1="-165" x2="0" y2="195" stroke="#0C0420" stroke-width="1.5"/>
        <circle cx="-14" cy="-20" r="4.5" fill="#FAF4F7"/>
        <circle cx="-14" cy="35" r="4.5" fill="#FAF4F7"/>
      </g>`,
  },
  {
    file: "clothes-2.svg",
    bg1: "#5D3C64",
    bg2: "#0C0420",
    stroke: "#FAF4F7",
    accent: "#D391B0",
    label: "CLOTHES · 02",
    title: "Bias Satin Silhouette",
    subtitle: "DUSTY ROSE & MAUVE BLUSH",
    artwork: `
      <g transform="translate(320, 390)">
        <path d="M-45,-200 L-45,-150 M45,-200 L45,-150" stroke="#D391B0" stroke-width="2.2"/>
        <path d="M-55,-150 C-22,-115 22,-115 55,-150 L74,-55 C95,65 120,165 130,220 C45,235 -45,235 -130,220 C-120,165 -95,65 -74,-55 Z"
          fill="#BA6E8F" stroke="#FAF4F7" stroke-width="2"/>
        <path d="M-55,-150 Q0,-102 55,-150" fill="none" stroke="#0C0420" stroke-width="2"/>
        <path d="M-75,65 Q0,85 75,65" fill="none" stroke="#D391B0" stroke-width="1.4"/>
      </g>`,
  },
  {
    file: "clothes-3.svg",
    bg1: "#F3E5ED",
    bg2: "#BA6E8F",
    stroke: "#0C0420",
    accent: "#5D3C64",
    label: "CLOTHES · 03",
    title: "Relaxed Linen Co-Ord",
    subtitle: "SOFT LAVENDER & BLUSH",
    artwork: `
      <g transform="translate(320, 385)">
        <path d="M-68,-195 L-24,-210 L0,-175 L24,-210 L68,-195 L78,-42 L-78,-42 Z"
          fill="#FAF4F7" stroke="#0C0420" stroke-width="2"/>
        <path d="M-76,-22 L76,-22 L102,210 L18,210 L0,45 L-18,210 L-102,210 Z"
          fill="#9F6496" stroke="#0C0420" stroke-width="2"/>
        <line x1="0" y1="-175" x2="0" y2="-42" stroke="#7B466A" stroke-width="1.8"/>
        <circle cx="0" cy="-135" r="3.5" fill="#7B466A"/>
        <circle cx="0" cy="-95" r="3.5" fill="#7B466A"/>
      </g>`,
  },
  {
    file: "clothes-4.svg",
    bg1: "#7B466A",
    bg2: "#0C0420",
    stroke: "#FAF4F7",
    accent: "#D391B0",
    label: "CLOTHES · 04",
    title: "Brushed Twill Overshirt",
    subtitle: "VINTAGE PURPLE & PLUM",
    artwork: `
      <g transform="translate(320, 390)">
        <path d="M-45,-195 L0,-165 L45,-195 L118,-165 L152,-42 L108,-25 L86,-98 L86,180 L-86,180 L-86,-98 L-108,-25 L-152,-42 L-118,-165 Z"
          fill="#D391B0" stroke="#FAF4F7" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M-45,-195 L-20,-145 L0,-165 L20,-145 L45,-195" fill="none" stroke="#0C0420" stroke-width="2"/>
        <rect x="26" y="-82" width="38" height="44" fill="none" stroke="#5D3C64" stroke-width="1.8"/>
        <rect x="-64" y="-82" width="38" height="44" fill="none" stroke="#5D3C64" stroke-width="1.8"/>
      </g>`,
  },

  // ================= SHOES (4 Reference Cards) =================
  {
    file: "shoes-1.svg",
    bg1: "#FAF4F7",
    bg2: "#D391B0",
    stroke: "#0C0420",
    accent: "#5D3C64",
    label: "SHOES · 01",
    title: "Kinetix Calfskin Sneaker",
    subtitle: "LAVENDER SOLE & ROSE UPPER",
    artwork: `
      <g transform="translate(320, 415)">
        <path d="M-165,55 L-155,-40 C-110,-35 -85,-95 -45,-105 L20,-45 C75,-20 145,-10 175,30 L175,75 L-165,75 Z"
          fill="#FAF4F7" stroke="#0C0420" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="-165" y="50" width="340" height="26" rx="4" fill="#9F6496" stroke="#0C0420" stroke-width="1.8"/>
        <path d="M-25,-75 L35,-25 M-10,-60 L50,-10 M5,-45 L65,5" stroke="#7B466A" stroke-width="2.4" stroke-linecap="round"/>
      </g>`,
  },
  {
    file: "shoes-2.svg",
    bg1: "#0C0420",
    bg2: "#5D3C64",
    stroke: "#FAF4F7",
    accent: "#D391B0",
    label: "SHOES · 02",
    title: "Sovereign Suede Chelsea",
    subtitle: "EGGPLANT NUBUCK & PLUM WELT",
    artwork: `
      <g transform="translate(320, 405)">
        <path d="M-105,-155 L20,-155 L40,-15 C85,15 145,25 165,65 L165,98 L-120,98 L-120,75 Z"
          fill="#7B466A" stroke="#FAF4F7" stroke-width="2.3" stroke-linejoin="round"/>
        <rect x="-65" y="-135" width="44" height="105" rx="22" fill="#0C0420" stroke="#D391B0" stroke-width="2"/>
        <path d="M-120,78 L165,78 L165,102 L-40,102 L-40,92 L-65,92 L-65,102 L-120,102 Z" fill="#D391B0" stroke="#FAF4F7" stroke-width="1.6"/>
      </g>`,
  },
  {
    file: "shoes-3.svg",
    bg1: "#9F6496",
    bg2: "#5D3C64",
    stroke: "#FAF4F7",
    accent: "#D391B0",
    label: "SHOES · 03",
    title: "Atelier Penny Loafer",
    subtitle: "DUSKY PLUM BOX CALF",
    artwork: `
      <g transform="translate(320, 420)">
        <path d="M-145,-35 C-115,-35 -95,-75 -55,-75 L15,-35 C75,-15 145,-5 165,35 L165,62 L-145,62 Z"
          fill="#0C0420" stroke="#FAF4F7" stroke-width="2.3" stroke-linejoin="round"/>
        <rect x="-45" y="-32" width="52" height="18" rx="4" fill="none" stroke="#D391B0" stroke-width="2"/>
        <line x1="-145" y1="45" x2="165" y2="45" stroke="#BA6E8F" stroke-width="2"/>
      </g>`,
  },
  {
    file: "shoes-4.svg",
    bg1: "#BA6E8F",
    bg2: "#7B466A",
    stroke: "#FAF4F7",
    accent: "#0C0420",
    label: "SHOES · 04",
    title: "Aurelia Sculpted Mule",
    subtitle: "DUSTY ROSE BLOCK HEEL",
    artwork: `
      <g transform="translate(320, 410)">
        <path d="M-135,55 L-125,-65 L-70,-65 L-65,25 C-10,35 70,40 145,55 L145,75 L-135,75 Z"
          fill="#FAF4F7" stroke="#0C0420" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="-125" y="5" width="46" height="70" fill="#D391B0" stroke="#0C0420" stroke-width="1.8"/>
        <path d="M-10,20 Q45,-15 95,38" fill="none" stroke="#5D3C64" stroke-width="3"/>
      </g>`,
  },

  // ================= JEWELLERY (4 Reference Cards) =================
  {
    file: "jewellery-1.svg",
    bg1: "#0C0420",
    bg2: "#5D3C64",
    stroke: "#FAF4F7",
    accent: "#D391B0",
    label: "JEWELLERY · 01",
    title: "Solitaire Signet Ring",
    subtitle: "AMETHYST & ROSE GOLD",
    artwork: `
      <g transform="translate(320, 400)">
        <circle cx="0" cy="28" r="108" fill="none" stroke="#D391B0" stroke-width="18"/>
        <circle cx="0" cy="28" r="118" fill="none" stroke="#FAF4F7" stroke-width="1.5" opacity="0.65"/>
        <circle cx="0" cy="28" r="98" fill="none" stroke="#9F6496" stroke-width="1.5"/>
        <path d="M-46,-115 L46,-115 L72,-78 L0,-18 L-72,-78 Z" fill="#FAF4F7" stroke="#D391B0" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M-72,-78 L72,-78 M-46,-115 L-22,-78 L0,-18 L22,-78 L46,-115" fill="none" stroke="#7B466A" stroke-width="1.5"/>
      </g>`,
  },
  {
    file: "jewellery-2.svg",
    bg1: "#FAF4F7",
    bg2: "#D391B0",
    stroke: "#0C0420",
    accent: "#7B466A",
    label: "JEWELLERY · 02",
    title: "Atelier Pendant Necklace",
    subtitle: "PLUM ENAMEL & MAUVE CHAIN",
    artwork: `
      <g transform="translate(320, 380)">
        <path d="M-135,-185 C-110,15 110,15 135,-185" fill="none" stroke="#7B466A" stroke-width="2.6"/>
        <path d="M-115,-185 C-90,-10 90,-10 115,-185" fill="none" stroke="#0C0420" stroke-width="1.4" stroke-dasharray="4 4"/>
        <circle cx="0" cy="25" r="54" fill="#5D3C64" stroke="#D391B0" stroke-width="5"/>
        <circle cx="0" cy="25" r="34" fill="#FAF4F7" stroke="#7B466A" stroke-width="1.5"/>
        <circle cx="0" cy="25" r="10" fill="#BA6E8F"/>
      </g>`,
  },
  {
    file: "jewellery-3.svg",
    bg1: "#F3E5ED",
    bg2: "#9F6496",
    stroke: "#0C0420",
    accent: "#5D3C64",
    label: "JEWELLERY · 03",
    title: "Sculpted Open Cuff",
    subtitle: "MAUVE BLUSH & PLUM FINISH",
    artwork: `
      <g transform="translate(320, 395)">
        <path d="M-125,40 A135,95 0 1,1 125,40" fill="none" stroke="#7B466A" stroke-width="34" stroke-linecap="round"/>
        <path d="M-125,40 A135,95 0 1,1 125,40" fill="none" stroke="#D391B0" stroke-width="14" stroke-linecap="round"/>
        <circle cx="-125" cy="40" r="12" fill="#FAF4F7" stroke="#0C0420" stroke-width="2"/>
        <circle cx="125" cy="40" r="12" fill="#FAF4F7" stroke="#0C0420" stroke-width="2"/>
      </g>`,
  },
  {
    file: "jewellery-4.svg",
    bg1: "#5D3C64",
    bg2: "#0C0420",
    stroke: "#FAF4F7",
    accent: "#D391B0",
    label: "JEWELLERY · 04",
    title: "Architectural Drop Earrings",
    subtitle: "ROSE PEARL & VINTAGE LINK",
    artwork: `
      <g transform="translate(320, 385)">
        <g transform="translate(-75, 0)">
          <circle cx="0" cy="-95" r="22" fill="none" stroke="#D391B0" stroke-width="4"/>
          <rect x="-14" y="-65" width="28" height="70" rx="14" fill="none" stroke="#FAF4F7" stroke-width="3"/>
          <circle cx="0" cy="52" r="34" fill="#D391B0" stroke="#FAF4F7" stroke-width="2"/>
        </g>
        <g transform="translate(75, 0)">
          <circle cx="0" cy="-95" r="22" fill="none" stroke="#D391B0" stroke-width="4"/>
          <rect x="-14" y="-65" width="28" height="70" rx="14" fill="none" stroke="#FAF4F7" stroke-width="3"/>
          <circle cx="0" cy="52" r="34" fill="#D391B0" stroke="#FAF4F7" stroke-width="2"/>
        </g>
      </g>`,
  },
];

for (const item of SHOWCASE_ITEMS) {
  const svg = buildCardSvg(item);
  fs.writeFileSync(path.join(SHOWCASE_DIR, item.file), svg, "utf8");
}

console.log("Regenerated 12 Mauve Purple Clothes, Shoes, and Jewellery showcase visuals.");
