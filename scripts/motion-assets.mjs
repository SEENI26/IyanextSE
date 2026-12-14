import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Keep playback first-party. Copy only the browser builds, outside the initial React bundle.
mkdirSync("public/motion/vendor", { recursive: true });
for (const [from, to] of [
  ["node_modules/gsap/dist/gsap.min.js", "gsap.min.js"],
  ["node_modules/@hyperframes/player/dist/hyperframe.runtime.iife.js", "hyperframe.runtime.iife.js"],
]) copyFileSync(from, "public/motion/vendor/" + to);

// Static hosting may strip CORS headers, so keep font bytes inside the frame stylesheet.
const font = readFileSync("src/app/fonts/Manrope.ttf").toString("base64");
writeFileSync("public/motion/vendor/font.css",
  `@font-face{font-family:Manrope;src:url(data:font/ttf;base64,${font}) format("truetype")}`);
