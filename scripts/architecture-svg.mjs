/**
 * Draws the project architecture diagrams into public/architecture. Each one gets
 * a wide layout (desktop) and a stacked one (phones), both in light and dark.
 * They are drawn near the size they are shown at, so the text stays readable.
 *
 * Run after changing a diagram: node scripts/architecture-svg.mjs
 * If a printed size changes, update that project's entry in src/data/projects.ts.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { drawAccessibilityScan } from "./architecture/accessibility-scan.mjs";
import { drawSdChat } from "./architecture/sd-chat.mjs";

const OUT = new URL("../public/architecture/", import.meta.url);
const DIAGRAMS = { "sd-chat": drawSdChat, "accessibility-scan": drawAccessibilityScan };

mkdirSync(OUT, { recursive: true });
for (const [name, draw] of Object.entries(DIAGRAMS))
  for (const layout of ["wide", "stacked"])
    for (const theme of ["light", "dark"]) {
      const svg = draw(layout, theme);
      writeFileSync(new URL(`${name}-${layout}-${theme}.svg`, OUT), svg);
      console.log(name, layout, theme, svg.match(/viewBox="0 0 ([^"]+)"/)[1]);
    }
