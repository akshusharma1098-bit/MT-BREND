import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const IMAGES_DIR = path.join(ROOT, "public", "images");
const PRODUCTS_DIR = path.join(IMAGES_DIR, "products");

fs.mkdirSync(IMAGES_DIR, { recursive: true });
fs.mkdirSync(PRODUCTS_DIR, { recursive: true });

// Helper to lighten/adjust hex contrast cleanly
function isDarkColor(hex) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return r * 0.299 + g * 0.587 + b * 0.114 < 120;
}

function getSilhouetteMarkup(subcategory, fill, stroke, accent) {
  const sub = subcategory.toLowerCase();
  if (sub.includes("blazer") || sub.includes("jacket") || sub.includes("outerwear")) {
    return `
      <g transform="translate(300, 390)">
        <path d="M-120,-190 L-50,-225 L0,-170 L50,-225 L120,-190 L165,-30 L125,-15 L100,-120 L105,195 L-105,195 L-100,-120 L-125,-15 L-165,-30 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M-50,-225 L-15,-90 L0,-170 L15,-90 L50,-225" fill="none" stroke="${accent}" stroke-width="2"/>
        <line x1="0" y1="-170" x2="0" y2="195" stroke="${stroke}" stroke-width="1.4" opacity="0.6"/>
        <circle cx="-14" cy="-20" r="4.5" fill="${accent}"/>
        <circle cx="-14" cy="35" r="4.5" fill="${accent}"/>
        <rect x="-80" y="55" width="46" height="4" fill="${accent}" opacity="0.7"/>
        <rect x="34" y="55" width="46" height="4" fill="${accent}" opacity="0.7"/>
      </g>`;
  }
  if (sub.includes("dress")) {
    return `
      <g transform="translate(300, 395)">
        <path d="M-45,-210 L-45,-155 M45,-210 L45,-155" stroke="${accent}" stroke-width="2.2"/>
        <path d="M-55,-155 C-25,-120 25,-120 55,-155 L75,-60 C95,60 125,165 135,235 C45,250 -45,250 -135,235 C-125,165 -95,60 -75,-60 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="2"/>
        <path d="M-55,-155 Q0,-105 55,-155" fill="none" stroke="${accent}" stroke-width="1.8"/>
        <path d="M-65,-40 Q0,-20 65,-40" fill="none" stroke="${stroke}" stroke-width="1" opacity="0.45"/>
        <path d="M-88,95 Q0,115 88,95" fill="none" stroke="${accent}" stroke-width="1.2" opacity="0.5"/>
      </g>`;
  }
  if (sub.includes("sets") || sub.includes("co-ord")) {
    return `
      <g transform="translate(300, 395)">
        <path d="M-68,-205 L-25,-220 L0,-185 L25,-220 L68,-205 L78,-45 L-78,-45 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="2"/>
        <path d="M-76,-25 L76,-25 L105,220 L18,220 L0,45 L-18,220 L-105,220 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="2"/>
        <line x1="0" y1="-185" x2="0" y2="-45" stroke="${accent}" stroke-width="1.8"/>
        <circle cx="0" cy="-145" r="3.5" fill="${accent}"/>
        <circle cx="0" cy="-110" r="3.5" fill="${accent}"/>
        <circle cx="0" cy="-75" r="3.5" fill="${accent}"/>
      </g>`;
  }
  if (sub.includes("shirt") || sub.includes("polo") || sub.includes("top")) {
    return `
      <g transform="translate(300, 395)">
        <path d="M-45,-205 L0,-175 L45,-205 L118,-175 L155,-45 L110,-28 L88,-105 L88,185 L-88,185 L-88,-105 L-110,-28 L-155,-45 L-118,-175 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M-45,-205 L-20,-155 L0,-175 L20,-155 L45,-205" fill="none" stroke="${accent}" stroke-width="2"/>
        <line x1="0" y1="-175" x2="0" y2="185" stroke="${stroke}" stroke-width="1.2" opacity="0.45"/>
        <rect x="28" y="-85" width="38" height="44" fill="none" stroke="${accent}" stroke-width="1.4" opacity="0.75"/>
      </g>`;
  }
  if (sub.includes("hoodie") || sub.includes("knit")) {
    return `
      <g transform="translate(300, 395)">
        <path d="M-55,-215 C-35,-248 35,-248 55,-215 L125,-175 L165,-30 L118,-12 L92,-95 L92,185 L-92,185 L-92,-95 L-118,-12 L-165,-30 L-125,-175 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M-55,-215 Q0,-145 55,-215" fill="none" stroke="${accent}" stroke-width="2"/>
        <rect x="-92" y="155" width="184" height="30" fill="none" stroke="${accent}" stroke-width="1.4" opacity="0.65"/>
        <path d="M-65,65 L65,65 L82,140 L-82,140 Z" fill="none" stroke="${stroke}" stroke-width="1.3" opacity="0.5"/>
      </g>`;
  }
  if (sub.includes("trouser")) {
    return `
      <g transform="translate(300, 395)">
        <path d="M-85,-205 L85,-205 L112,225 L22,225 L0,-25 L-22,225 L-112,225 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="-85" y="-205" width="170" height="28" fill="none" stroke="${accent}" stroke-width="1.6"/>
        <line x1="-42" y1="-177" x2="-55" y2="215" stroke="${accent}" stroke-width="1.2" opacity="0.55"/>
        <line x1="42" y1="-177" x2="55" y2="215" stroke="${accent}" stroke-width="1.2" opacity="0.55"/>
      </g>`;
  }
  if (sub.includes("sneaker") || sub.includes("runner") || sub.includes("platform")) {
    return `
      <g transform="translate(300, 420)">
        <path d="M-165,55 L-155,-40 C-110,-35 -85,-95 -45,-105 L20,-45 C75,-20 145,-10 175,30 L175,75 L-165,75 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="-165" y="50" width="340" height="26" rx="4" fill="${accent}" opacity="0.25" stroke="${stroke}" stroke-width="1.8"/>
        <path d="M-25,-75 L35,-25 M-10,-60 L50,-10 M5,-45 L65,5" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M-155,15 C-60,15 30,28 175,30" fill="none" stroke="${accent}" stroke-width="1.5"/>
      </g>`;
  }
  if (sub.includes("boot")) {
    return `
      <g transform="translate(300, 405)">
        <path d="M-105,-155 L20,-155 L40,-15 C85,15 145,25 165,65 L165,98 L-120,98 L-120,75 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="-65" y="-135" width="44" height="105" rx="22" fill="none" stroke="${accent}" stroke-width="2"/>
        <path d="M-120,78 L165,78 L165,102 L-40,102 L-40,92 L-65,92 L-65,102 L-120,102 Z" fill="${accent}" opacity="0.35" stroke="${stroke}" stroke-width="1.8"/>
      </g>`;
  }
  if (sub.includes("loafer") || sub.includes("heel")) {
    return `
      <g transform="translate(300, 420)">
        <path d="M-145,-35 C-115,-35 -95,-75 -55,-75 L15,-35 C75,-15 145,-5 165,35 L165,62 L-145,62 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="2.3" stroke-linejoin="round"/>
        <rect x="-45" y="-32" width="52" height="18" rx="4" fill="none" stroke="${accent}" stroke-width="2"/>
        <line x1="-145" y1="45" x2="165" y2="45" stroke="${accent}" stroke-width="2"/>
      </g>`;
  }
  if (sub.includes("watch")) {
    return `
      <g transform="translate(300, 395)">
        <rect x="-38" y="-215" width="76" height="430" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
        <circle cx="0" cy="0" r="95" fill="${fill}" stroke="${accent}" stroke-width="4"/>
        <circle cx="0" cy="0" r="82" fill="none" stroke="${stroke}" stroke-width="1.2"/>
        <line x1="0" y1="0" x2="0" y2="-52" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
        <line x1="0" y1="0" x2="38" y2="22" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="0" cy="0" r="5" fill="${accent}"/>
      </g>`;
  }
  if (sub.includes("eyewear") || sub.includes("sunglasses")) {
    return `
      <g transform="translate(300, 395)">
        <rect x="-175" y="-58" width="145" height="105" rx="18" fill="${fill}" stroke="${stroke}" stroke-width="4"/>
        <rect x="30" y="-58" width="145" height="105" rx="18" fill="${fill}" stroke="${stroke}" stroke-width="4"/>
        <path d="M-30,-20 Q0,-40 30,-20" fill="none" stroke="${accent}" stroke-width="5"/>
        <line x1="-150" y1="-35" x2="-110" y2="15" stroke="${accent}" stroke-width="2" opacity="0.6"/>
        <line x1="55" y1="-35" x2="95" y2="15" stroke="${accent}" stroke-width="2" opacity="0.6"/>
      </g>`;
  }
  if (sub.includes("belt")) {
    return `
      <g transform="translate(300, 395)">
        <ellipse cx="0" cy="0" rx="155" ry="95" fill="none" stroke="${fill}" stroke-width="34"/>
        <ellipse cx="0" cy="0" rx="172" ry="112" fill="none" stroke="${stroke}" stroke-width="2"/>
        <ellipse cx="0" cy="0" rx="138" ry="78" fill="none" stroke="${stroke}" stroke-width="2"/>
        <rect x="-185" y="-28" width="54" height="56" rx="4" fill="none" stroke="${accent}" stroke-width="6"/>
        <line x1="-155" y1="0" x2="-122" y2="0" stroke="${accent}" stroke-width="4"/>
      </g>`;
  }
  // Bags / Totes
  return `
    <g transform="translate(300, 415)">
      <path d="M-65,-95 C-65,-185 65,-185 65,-95" fill="none" stroke="${stroke}" stroke-width="3.5"/>
      <path d="M-130,-95 L130,-95 L150,155 L-150,155 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>
      <line x1="-136" y1="-15" x2="136" y2="-15" stroke="${accent}" stroke-width="1.8"/>
      <rect x="-22" y="-32" width="44" height="34" rx="2" fill="none" stroke="${accent}" stroke-width="2.4"/>
    </g>`;
}

function createProductSvg({ id, name, category, subcategory, hex, variant }) {
  const dark = isDarkColor(hex);
  const bgTop = variant === 2 ? "#EAE3D5" : variant === 3 ? "#E2DACB" : "#F3EFE7";
  const bgBottom = variant === 2 ? "#DDD4C3" : variant === 3 ? "#D5CBB7" : "#E7E0D3";
  const stroke = dark ? "#2A2927" : "#111111";
  const accent = "#B08D57";
  const scale = variant === 2 ? "scale(1.14) translate(-38, -45)" : variant === 3 ? "scale(0.92) translate(26, 28)" : "";
  const angleNote = variant === 1 ? "FRONT STUDIO" : variant === 2 ? "DETAIL STUDY" : "ATELIER PROFILE";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 780" width="600" height="780">
  <defs>
    <linearGradient id="bg-${id}-${variant}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bgTop}"/>
      <stop offset="100%" stop-color="${bgBottom}"/>
    </linearGradient>
    <radialGradient id="glow-${id}-${variant}" cx="50%" cy="44%" r="55%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.65"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="600" height="780" fill="url(#bg-${id}-${variant})"/>
  <rect width="600" height="780" fill="url(#glow-${id}-${variant})"/>
  <rect x="24" y="24" width="552" height="732" fill="none" stroke="#111111" stroke-opacity="0.09" stroke-width="1"/>
  <line x1="24" y1="92" x2="576" y2="92" stroke="#111111" stroke-opacity="0.07" stroke-width="1"/>
  <line x1="24" y1="688" x2="576" y2="688" stroke="#111111" stroke-opacity="0.07" stroke-width="1"/>
  <text x="44" y="64" font-family="Georgia, serif" font-size="13" letter-spacing="4" fill="#111111" opacity="0.72">MT BREND</text>
  <text x="556" y="64" text-anchor="end" font-family="sans-serif" font-size="10" letter-spacing="2.5" fill="#B08D57">${angleNote}</text>
  <g transform="${scale}">
    ${getSilhouetteMarkup(subcategory, hex, stroke, accent)}
  </g>
  <text x="44" y="724" font-family="sans-serif" font-size="10" letter-spacing="2.5" fill="#2A2927" opacity="0.65">${category.toUpperCase()} / ${subcategory.toUpperCase()}</text>
  <text x="556" y="724" text-anchor="end" font-family="Georgia, serif" font-size="12" letter-spacing="1.5" fill="#111111" opacity="0.75">${name.slice(0, 28)}</text>
</svg>`;
}

const PRODUCT_SPECS = [
  { id: "w-oversized-blazer", name: "Atelier Oversized Wool Blazer", category: "Women", subcategory: "Outerwear", colors: ["#111111", "#B7AA98", "#F7F4EE"], views: 3 },
  { id: "w-satin-evening-dress", name: "Nocturne Bias-Cut Satin Dress", category: "Women", subcategory: "Dresses", colors: ["#111111", "#B08D57", "#F7F4EE"], views: 3 },
  { id: "w-linen-coord", name: "Solstice Pure Linen Co-Ord Set", category: "Women", subcategory: "Sets", colors: ["#F7F4EE", "#B7AA98"], views: 2 },
  { id: "w-structured-shirt", name: "Poplin Architectural Shirt", category: "Women", subcategory: "Shirts", colors: ["#FFFFFF", "#2A2927", "#F7F4EE"], views: 3 },
  { id: "w-wide-leg-trousers", name: "Draped Double-Pleat Trousers", category: "Women", subcategory: "Trousers", colors: ["#2A2927", "#111111"], views: 2 },
  { id: "w-minimal-top", name: "Sculpted Ribbed Knit Top", category: "Women", subcategory: "Tops", colors: ["#111111", "#F7F4EE"], views: 2 },
  { id: "m-oversized-shirt", name: "Signature Heavyweight Overshirt", category: "Men", subcategory: "Shirts", colors: ["#111111", "#B7AA98", "#F7F4EE"], views: 3 },
  { id: "m-relaxed-trousers", name: "Monolith Pleated Relaxed Trousers", category: "Men", subcategory: "Trousers", colors: ["#2A2927", "#111111"], views: 2 },
  { id: "m-premium-hoodie", name: "Apex 480gsm Boxy Hoodie", category: "Men", subcategory: "Knitwear", colors: ["#2A2927", "#111111"], views: 2 },
  { id: "m-linen-shirt", name: "Riviera Cuban-Collar Linen Shirt", category: "Men", subcategory: "Shirts", colors: ["#F7F4EE", "#B7AA98"], views: 2 },
  { id: "m-structured-jacket", name: "Vanguard Cropped Wool Jacket", category: "Men", subcategory: "Outerwear", colors: ["#111111", "#2A2927"], views: 2 },
  { id: "m-essential-polo", name: "Merino Knit Essential Polo", category: "Men", subcategory: "Polos", colors: ["#2A2927", "#F7F4EE"], views: 2 },
  { id: "s-minimal-sneakers", name: "Kinetix Minimal Leather Sneakers", category: "Shoes", subcategory: "Sneakers", colors: ["#FFFFFF", "#111111", "#B7AA98"], views: 3 },
  { id: "s-chelsea-boots", name: "Sovereign Suede Chelsea Boots", category: "Shoes", subcategory: "Boots", colors: ["#111111", "#B7AA98"], views: 2 },
  { id: "s-classic-loafers", name: "Atelier Penny Leather Loafers", category: "Shoes", subcategory: "Loafers", colors: ["#111111", "#B08D57"], views: 2 },
  { id: "s-street-runner", name: "Strata Technical Street Runner", category: "Shoes", subcategory: "Sneakers", colors: ["#F7F4EE", "#2A2927"], views: 2 },
  { id: "s-platform-sneakers", name: "Elevation Platform Sneakers", category: "Shoes", subcategory: "Sneakers", colors: ["#F7F4EE", "#111111"], views: 2 },
  { id: "s-leather-heels", name: "Aurelia Sculpted Leather Heels", category: "Shoes", subcategory: "Heels", colors: ["#111111", "#B08D57"], views: 2 },
  { id: "a-shoulder-bag", name: "Avenue Structured Shoulder Bag", category: "Accessories", subcategory: "Bags", colors: ["#111111", "#B08D57", "#B7AA98"], views: 3 },
  { id: "a-leather-crossbody", name: "Nomad Minimal Leather Crossbody", category: "Accessories", subcategory: "Bags", colors: ["#111111", "#2A2927"], views: 2 },
  { id: "a-minimal-watch", name: "Chrono 01 Minimal Dress Watch", category: "Accessories", subcategory: "Watches", colors: ["#B08D57", "#111111"], views: 2 },
  { id: "a-statement-sunglasses", name: "Solstice Acetate Sunglasses", category: "Accessories", subcategory: "Eyewear", colors: ["#111111", "#B7AA98"], views: 2 },
  { id: "a-leather-belt", name: "Atelier Bronze-Buckle Leather Belt", category: "Accessories", subcategory: "Belts", colors: ["#111111", "#2A2927"], views: 2 },
  { id: "a-signature-tote", name: "Archive Oversized Leather Tote", category: "Accessories", subcategory: "Bags", colors: ["#111111", "#B7AA98"], views: 2 },
];

for (const spec of PRODUCT_SPECS) {
  for (let v = 1; v <= spec.views; v++) {
    const hex = spec.colors[(v - 1) % spec.colors.length];
    const svg = createProductSvg({
      id: spec.id,
      name: spec.name,
      category: spec.category,
      subcategory: spec.subcategory,
      hex,
      variant: v,
    });
    fs.writeFileSync(path.join(PRODUCTS_DIR, `${spec.id}-${v}.svg`), svg, "utf8");
  }
}

// Editorial & Collection visuals
function createEditorialScene(filename, { width, height, bg1, bg2, accent, title, subtitle, motif }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="g-${filename}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
    <radialGradient id="spot-${filename}" cx="55%" cy="35%" r="60%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#g-${filename})"/>
  <rect width="${width}" height="${height}" fill="url(#spot-${filename})"/>
  <g opacity="0.14" stroke="${accent}" stroke-width="1" fill="none">
    <line x1="${width * 0.12}" y1="0" x2="${width * 0.12}" y2="${height}"/>
    <line x1="${width * 0.88}" y1="0" x2="${width * 0.88}" y2="${height}"/>
    <circle cx="${width * 0.5}" cy="${height * 0.45}" r="${Math.min(width, height) * 0.28}"/>
  </g>
  ${motif}
  <text x="${width * 0.08}" y="${height * 0.9}" font-family="sans-serif" font-size="13" letter-spacing="4" fill="${accent}" opacity="0.8">${subtitle}</text>
  <text x="${width * 0.92}" y="${height * 0.9}" text-anchor="end" font-family="Georgia, serif" font-size="16" letter-spacing="3" fill="${accent}" opacity="0.65">${title}</text>
</svg>`;
  fs.writeFileSync(path.join(IMAGES_DIR, filename), svg, "utf8");
}

// Hero editorial (1600x1000)
createEditorialScene("hero-editorial.svg", {
  width: 1600,
  height: 1000,
  bg1: "#111111",
  bg2: "#2A2927",
  accent: "#B08D57",
  title: "AUTUMN / WINTER",
  subtitle: "MT BREND ATELIER — ARCHIVE 01",
  motif: `
    <g transform="translate(800, 490)" fill="none" stroke="#F7F4EE" stroke-opacity="0.24" stroke-width="1.6">
      <path d="M-240,-310 L-130,-355 L-75,-280 L-20,-355 L90,-310 L140,-40 L85,-20 L50,-160 L58,340 L-198,340 L-190,-160 L-225,-20 L-280,-40 Z" fill="#181715" fill-opacity="0.65"/>
      <path d="M40,-275 L120,-310 L165,-245 L210,-310 L290,-275 L335,-15 L285,5 L258,-120 L265,340 L65,340 L72,-120 L45,5 L-5,-15 Z" fill="#22201D" fill-opacity="0.55"/>
      <line x1="-75" y1="-280" x2="-75" y2="340" stroke="#B08D57" stroke-opacity="0.5"/>
      <line x1="165" y1="-245" x2="165" y2="340" stroke="#B08D57" stroke-opacity="0.4"/>
    </g>
  `,
});

const collections = [
  ["collection-new-arrivals.svg", "#1A1917", "#2A2927", "#B08D57", "SEASON 04", "NEW ARRIVALS", "Outerwear"],
  ["collection-women.svg", "#E8E1D4", "#D5C9B6", "#111111", "WOMENSWEAR", "SILHOUETTES", "Dresses"],
  ["collection-men.svg", "#2A2927", "#111111", "#B7AA98", "MENSWEAR", "TAILORING", "Shirts"],
  ["collection-shoes.svg", "#EFE9DD", "#DFD6C5", "#B08D57", "FOOTWEAR", "CRAFTED", "Sneakers"],
  ["collection-accessories.svg", "#1E1D1B", "#111111", "#B08D57", "OBJECTS", "ESSENTIALS", "Bags"],
  ["collection-weekend.svg", "#D9D0C1", "#C5B8A3", "#2A2927", "CAPSULE", "WEEKEND EDIT", "Knitwear"],
];

for (const [file, bg1, bg2, accent, title, subtitle, subcat] of collections) {
  createEditorialScene(file, {
    width: 720,
    height: 920,
    bg1,
    bg2,
    accent,
    title,
    subtitle,
    motif: `<g transform="translate(60, 45) scale(1)">${getSilhouetteMarkup(subcat, "none", accent, "#B08D57")}</g>`,
  });
}

createEditorialScene("editorial-everyday.svg", {
  width: 1200,
  height: 1400,
  bg1: "#2A2927",
  bg2: "#111111",
  accent: "#B08D57",
  title: "EDITORIAL STUDY",
  subtitle: "THE NEW STANDARD",
  motif: `<g transform="translate(300, 320) scale(1.1)">${getSilhouetteMarkup("Outerwear", "#191816", "#F7F4EE", "#B08D57")}</g>`,
});

createEditorialScene("editorial-statement.svg", {
  width: 1600,
  height: 900,
  bg1: "#111111",
  bg2: "#262422",
  accent: "#B08D57",
  title: "SIGNATURE EDIT",
  subtitle: "WEAR YOUR IDENTITY",
  motif: `<g transform="translate(500, 60)">${getSilhouetteMarkup("Dresses", "#1B1A18", "#B7AA98", "#B08D57")}</g>`,
});

createEditorialScene("lookbook-main.svg", {
  width: 1000,
  height: 1300,
  bg1: "#181715",
  bg2: "#2A2927",
  accent: "#F7F4EE",
  title: "LOOK 01",
  subtitle: "CITY / AFTER DARK",
  motif: `<g transform="translate(200, 250) scale(1.1)">${getSilhouetteMarkup("Outerwear", "#111111", "#B7AA98", "#B08D57")}</g>`,
});

createEditorialScene("lookbook-detail.svg", {
  width: 640,
  height: 820,
  bg1: "#EAE3D5",
  bg2: "#D8CEBC",
  accent: "#111111",
  title: "ACCESSORY STUDY",
  subtitle: "AVENUE SHOULDER BAG",
  motif: `<g transform="translate(20, 40)">${getSilhouetteMarkup("Bags", "#111111", "#2A2927", "#B08D57")}</g>`,
});

const catFeatures = [
  ["cat-women.svg", "#EFEAE0", "#DFD6C7", "#111111", "01 / WOMEN", "MODERN SILHOUETTES", "Dresses"],
  ["cat-men.svg", "#1A1918", "#111111", "#B7AA98", "02 / MEN", "MODERN WARDROBE", "Outerwear"],
  ["cat-shoes.svg", "#2A2927", "#1B1A18", "#B08D57", "03 / SHOES", "STEP BEYOND", "Boots"],
  ["cat-accessories.svg", "#E8E1D3", "#D2C6B2", "#111111", "04 / ACCESSORIES", "DETAILS MATTER", "Watches"],
];

for (const [file, bg1, bg2, accent, title, subtitle, subcat] of catFeatures) {
  createEditorialScene(file, {
    width: 800,
    height: 1000,
    bg1,
    bg2,
    accent,
    title,
    subtitle,
    motif: `<g transform="translate(100, 120)">${getSilhouetteMarkup(subcat, "none", accent, "#B08D57")}</g>`,
  });
}

console.log("Generated all editorial and product SVG visuals in public/images/");
