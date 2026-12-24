/** Drawing helpers shared by the architecture diagrams. */

export const PALETTES = {
  light: {
    ink: "#1b2430", muted: "#4f5a68", bg: "#ffffff", device: "#161b22", bezel: "#3a434f", note: "#f1f4f7",
    blue: "#1d4ed8", blueBg: "#e3ecff", dash: "#768291",
    cloud: "#c9f2dc", cloudLine: "#3ecf8e", cloudInk: "#0c5a39", green: "#24a56c", lid: "#e6f9ef",
    fn: "#eef1f5", fnLine: "#8d98a6", pi: "#e9ebee", piLine: "#8d98a6",
  },
  dark: {
    ink: "#e6eeff", muted: "#a9bbd8", bg: "#0b1220", device: "#2b3648", bezel: "#64748b", note: "#18233a",
    blue: "#93c5fd", blueBg: "#152a52", dash: "#7f90ad",
    cloud: "#0c3326", cloudLine: "#3ecf8e", cloudInk: "#a7f3d0", green: "#34b67a", lid: "#14432f",
    fn: "#18233a", fnLine: "#7f90ad", pi: "#1b2536", piLine: "#7f90ad",
  },
};

export const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Rough Helvetica text width, slightly generous so wrapped lines always fit. */
export function textWidth(s, size, bold) {
  let em = 0;
  for (const ch of s) {
    if (/[ijl.,;:’'|!]/.test(ch)) em += 0.26;
    else if (/[ftr\- “”()]/.test(ch)) em += 0.33;
    else if (/[mwMW]/.test(ch)) em += 0.82;
    else if (/[A-Z]/.test(ch)) em += 0.69;
    else em += 0.55;
  }
  return em * size * (bold ? 1.06 : 1);
}

export function wrap(s, size, width, bold = false) {
  const lines = [];
  for (const word of s.split(" ")) {
    const last = lines.at(-1);
    if (last !== undefined && textWidth(`${last} ${word}`, size, bold) <= width) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

export function createSheet(c) {
  const out = [];
  const add = (s) => out.push(s);
  const s = {
    out,
    add,
    rect(x, y, w, h, r, fill, stroke = "none", sw = 1.5, dash = "") {
      add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash && ` stroke-dasharray="${dash}"`}/>`);
    },
    path(d, fill, stroke, sw = 1.5, dash = "") {
      add(`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash && ` stroke-dasharray="${dash}"`}/>`);
    },
    text(x, y, str, size, fill = c.ink, weight = 400, anchor = "start") {
      add(`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(str)}</text>`);
    },
    /** Wrapped text; returns the baseline of the line after the last one. */
    para(x, y, str, size, width, fill = c.ink, weight = 400, anchor = "start", lead = size * 1.32) {
      for (const line of wrap(str, size, width, weight >= 600)) {
        s.text(x, y, line, size, fill, weight, anchor);
        y += lead;
      }
      return y;
    },
    /** Arrow through [x, y] points. */
    arrow(points, { start = false, end = true, dash = "" } = {}) {
      add(`<polyline points="${points.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${c.ink}" stroke-width="1.8"${dash && ` stroke-dasharray="${dash}"`}${start ? ' marker-start="url(#a)"' : ""}${end ? ' marker-end="url(#a)"' : ""}/>`);
    },
    bolt(x, y, k) {
      add(`<path transform="translate(${x} ${y}) scale(${k})" d="M9 0L0 13H7L4 24L15 9H8L12 0z" fill="#f5b301" stroke="#b27f00"/>`);
    },
    tileHeight(w, [title, sub]) {
      return 19 + wrap(title, 14, w - 20, true).length * 17 + wrap(sub, 12.5, w - 20).length * 16 - 2;
    },
    tile(x, y, w, h, [title, sub], essential, file) {
      const fill = essential ? c.blueBg : c.bg;
      const line = essential ? c.blue : c.dash;
      const dash = essential ? "" : "5 4";
      if (file) {
        s.path(`M${x},${y}H${x + w - 14}L${x + w},${y + 14}V${y + h}H${x}z`, fill, line, 1.5, dash);
        s.path(`M${x + w - 14},${y}V${y + 14}H${x + w}z`, c.bg, line);
      } else s.rect(x, y, w, h, 7, fill, line, 1.5, dash);
      const next = s.para(x + 10, y + 21, title, 14, w - 20, essential ? c.blue : c.ink, 600, "start", 17);
      s.para(x + 10, next, sub, 12.5, w - 20, essential ? c.ink : c.muted, 400, "start", 16);
    },
    /** Heading plus tiles in `cols` columns with equal row heights. Returns the bottom edge. */
    group(x, y, w, cols, items, essential, { file = false, rowHeights } = {}) {
      s.text(x, y + 12, essential ? "Essential" : "Non-essential", 13, essential ? c.blue : c.muted, 700);
      y += 21;
      const tw = (w - (cols - 1) * 10) / cols;
      for (let i = 0, r = 0; i < items.length; i += cols, r++) {
        const row = items.slice(i, i + cols);
        const h = rowHeights?.[r] ?? Math.max(...row.map((t) => s.tileHeight(tw, t)));
        row.forEach((t, k) => s.tile(x + k * (tw + 10), y, tw, h, t, essential, file));
        y += h + 10;
      }
      return y - 10;
    },
  };
  return s;
}

export function raspberry(s, x, y) {
  s.path(`M${x},${y - 9}C${x - 3},${y - 18} ${x - 13},${y - 19} ${x - 17},${y - 15}C${x - 14},${y - 8} ${x - 7},${y - 6} ${x},${y - 7}C${x + 7},${y - 6} ${x + 14},${y - 8} ${x + 17},${y - 15}C${x + 13},${y - 19} ${x + 3},${y - 18} ${x},${y - 9}z`, "#4c9a2a", "#2f6b17", 1);
  for (const [dx, dy] of [[-9, -2], [0, -3], [9, -2], [-11, 5], [-4, 5], [4, 5], [11, 5], [-7, 12], [0, 12], [7, 12], [0, 18]])
    s.add(`<circle cx="${x + dx}" cy="${y + dy}" r="5.3" fill="#c51a4a" stroke="#8f0f33"/>`);
}

/** Paint `draw` over a background that needs the drawn height first. */
export function behind(s, c, draw, paint) {
  const at = s.out.length;
  const bottom = draw();
  const back = createSheet(c);
  paint(back, bottom);
  s.out.splice(at, 0, ...back.out);
  return bottom;
}

/** Colour key at the top. Returns where the drawing below it starts. */
export function legend(s, c, w, wide, labels, solid = false) {
  let y = 4;
  labels.forEach((label, i) => {
    const x = wide ? i * 500 : 0;
    s.rect(x + 1, y, 24, 18, 5, i ? c.bg : solid ? c.solid : c.blueBg, i ? c.dash : c.blue, 1.5, i ? "5 4" : "");
    const next = s.para(x + 34, y + 14, label, 13, wide ? 460 : w - 34);
    if (!wide) y = next - 4;
  });
  return wide ? 40 : y + 6;
}

/** Wrap a drawing in a complete SVG document. */
export function toSvg(s, c, title, w, h) {
  const height = Math.ceil(h);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${height}" width="${w}" height="${height}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif"><title>${title}</title><defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${c.ink}"/></marker></defs><rect width="${w}" height="${height}" fill="${c.bg}"/>\n${s.out.join("\n")}\n</svg>\n`
    .replace(/\d+\.\d{3,}/g, (n) => String(+(+n).toFixed(2)));
}
