import { mkdirSync, writeFileSync } from "fs";

const outDir = new URL("../public/images/", import.meta.url);
mkdirSync(outDir, { recursive: true });

// Earthy "ecological luxury" duotone pairs
const palettes = {
  hero: ["#A8694A", "#5B6149"],
  about: ["#7C805F", "#C9BBA4"],
  look1: ["#B5764E", "#4A4133"],
  look2: ["#C9BBA4", "#7C805F"],
  look3: ["#5B6149", "#2A2620"],
  look4: ["#A8694A", "#E7DECC"],
  look5: ["#7C805F", "#A8694A"],
  look6: ["#4A4133", "#B5764E"],
};

function svg(name, [c1, c2], w, h, label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.06"/></feComponentTransfer>
      <feComposite operator="over" in2="SourceGraphic"/>
    </filter>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.5"/>
  <text x="50%" y="50%" fill="#F3EEE3" fill-opacity="0.45" font-family="Georgia, serif"
        font-size="${Math.round(w * 0.06)}" font-style="italic" text-anchor="middle">${label}</text>
  <text x="50%" y="${h - h * 0.06}" fill="#F3EEE3" fill-opacity="0.6" font-family="system-ui, sans-serif"
        font-size="${Math.round(w * 0.022)}" letter-spacing="3" text-anchor="middle">REPLACE WITH PHOTO</text>
</svg>`;
}

const tall = { w: 1200, h: 1600 };
const grid = { w: 800, h: 1000 };

writeFileSync(new URL("hero.svg", outDir), svg("hero", palettes.hero, tall.w, tall.h, "River"));
writeFileSync(new URL("about.svg", outDir), svg("about", palettes.about, grid.w, grid.h, "Portrait"));
for (let i = 1; i <= 6; i++) {
  const key = `look${i}`;
  writeFileSync(new URL(`${key}.svg`, outDir), svg(key, palettes[key], grid.w, grid.h, `Look 0${i}`));
}

console.log("Generated placeholders in public/images/");
