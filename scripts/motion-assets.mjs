import { copyFileSync, mkdirSync } from "node:fs";

// Keep playback first-party. Copy only the browser builds, outside the initial React bundle.
mkdirSync("public/motion/vendor", { recursive: true });
for (const [from, to] of [
  ["node_modules/gsap/dist/gsap.min.js", "gsap.min.js"],
  ["node_modules/@hyperframes/player/dist/hyperframe.runtime.iife.js", "hyperframe.runtime.iife.js"],
  ["src/app/fonts/Manrope.ttf", "Manrope.ttf"],
]) copyFileSync(from, "public/motion/vendor/" + to);
