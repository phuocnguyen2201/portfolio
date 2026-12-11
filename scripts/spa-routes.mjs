// Postbuild: give every SPA route a real HTML file so GitHub Pages serves it with 200, not the 404.html fallback.
// <route>.html, not <route>/index.html: Pages serves /projects from projects.html directly, but 301s a folder to /projects/.
import fs from "node:fs";
import path from "node:path";
import { projects } from "../src/data/projects.ts"; // Node >= 22.18 strips TS types natively

const SITE = "https://brucengthebuilder.one/";
const routes = ["projects", "skills", "accessibility", ...projects.map((p) => `project/${p.slug}`)];

const html = fs.readFileSync("dist/index.html", "utf8");
const canonical = `<link rel="canonical" href="${SITE}" />`;
if (!html.includes(canonical)) throw new Error("spa-routes: canonical link not found in dist/index.html");

for (const route of routes) {
  fs.mkdirSync(path.dirname(`dist/${route}`), { recursive: true });
  // Each copy needs its own canonical, or Google treats every route as a duplicate of the home page.
  fs.writeFileSync(`dist/${route}.html`, html.replace(canonical, `<link rel="canonical" href="${SITE}${route}" />`));
}

const urls = ["", ...routes].map((r) => `  <url><loc>${SITE}${r}</loc></url>`).join("\n");
fs.writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

console.log(`spa-routes: wrote ${routes.length} route pages + sitemap.xml`);
