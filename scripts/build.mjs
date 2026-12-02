import { cp, mkdir, rm } from "node:fs/promises";
await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
for (const file of [
  "index.html",
  "styles.css",
  "main.js",
  "robots.txt",
  "sitemap.xml",
])
  await cp(file, `dist/${file}`);
await cp("assets", "dist/assets", { recursive: true });
console.log("Built static portfolio in dist/. No runtime dependencies.");
