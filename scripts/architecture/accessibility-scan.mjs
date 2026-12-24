import { PALETTES, behind, createSheet, legend, raspberry, textWidth, toSvg, wrap } from "./shared.mjs";

const EXTRA = {
  light: {
    solid: "#1d4ed8", frame: "#1e293b", pill: "#f1f4f9", pillInk: "#0f172a", panel: "#f8fafc", panelLine: "#cbd5e1",
    bar: "#dbe3ee", barOn: "#64748b", progress: "#fffbeb", progressLine: "#d97706",
    netlify: "#e6f4f4", netlifyLine: "#0f9a94", hex: "#0f766e", supabase: "#e8f9f0", folder: "#fde7b0", folderLine: "#b7791f",
  },
  dark: {
    solid: "#1d4ed8", frame: "#334155", pill: "#0f172a", pillInk: "#e6eeff", panel: "#141f33", panelLine: "#475569",
    bar: "#2b3a55", barOn: "#94a3b8", progress: "#33260a", progressLine: "#f59e0b",
    netlify: "#0c2f33", netlifyLine: "#2dd4bf", hex: "#0f766e", supabase: "#0c3326", folder: "#3d2f10", folderLine: "#d6a23c",
  },
};

const LEGEND = [
  "Essential: lost for good if this copy is lost",
  "Non-essential: can be rebuilt, or the app works without it",
];
// [title, subtitle, essential]
const KEPT = [
  ["Guest mode", "Results can only be reopened in this browser", true],
  ["Member sign-in", "Replaced by signing in again"],
  ["Preferences", "Colour theme and email choice"],
];
const COPIES = [
  ["Downloads folder", "Excel, CSV and Markdown reports"],
  ["Email inbox", "PDF, Excel and Markdown reports"],
];
const OWNER = ["Owner sign-in", "Replaced by signing in again"];
const FUNCTIONS = [
  ["log-in", "Signs people in and out"],
  ["start-check", "Adds a check to the queue"],
  ["make-report", "Builds report downloads"],
];
const APP_SETTINGS = ["App settings", "Limits and connections; re-enter"];
// [title, subtitle, link label to the browser]
const SERVICES = [
  ["Results access", "Shows people only their own results", "Own results"],
  ["Live updates", "Announces progress as it happens", "Live progress updates"],
  ["Sign-in service", "Checks logins and sends account emails", "Confirm-address and password-reset emails"],
];
const DATABASE = [
  ["Member accounts", "Email and sign-in details", true],
  ["Premium list", "Who has premium, granted by hand", true],
  ["Check history", "Websites added and every past check", true],
  ["Detailed findings", "Issues, scores and audits", true],
  ["Personal markings", "False alarms, exclusions and notes", true],
  ["Job queue", "Waiting and running checks"],
  ["Score totals", "Can be added up again from findings"],
  ["Guest limiter", "Spaces out checks by guests"],
];
const CHECKERS = ["Page checkers", "Test public websites, make reports"];
const DASHBOARD = ["Usage dashboard", "Shows totals, for the owner only"];
const FILES = [
  ["Owner login", "Made again with one command"],
  ["Pi settings", "Limits and connections; re-enter"],
  ["Activity log", "Old entries are cleared by themselves"],
];
const EMAIL = ["Email service", "Delivers finished reports"];
const LINKS = {
  web: "Page views, sign-ins, new checks and downloads",
  netlify: "Sign-ins, new checks and markings go down; accounts and results come back",
  pi: "Jobs, markings and usage totals go down; findings, scores and progress come back",
  email: "Finished-report email",
  owner: "Owner sign-in, usage totals and usage downloads",
};
const GAP = 64; // room between boxes for a vertical arrow and its label
const DASH = { dash: "6 5" };

/** Data tile: solid blue when essential, dashed when not. */
function tile(s, c, x, y, w, h, [title, sub, essential], file = false) {
  if (file) {
    s.path(`M${x},${y}H${x + w - 14}L${x + w},${y + 14}V${y + h}H${x}z`, c.bg, c.dash, 1.5, "5 4");
    s.path(`M${x + w - 14},${y}V${y + 14}H${x + w}z`, c.note, c.dash);
  } else if (essential) s.rect(x, y, w, h, 7, c.solid, c.blue);
  else s.rect(x, y, w, h, 7, c.bg, c.dash, 1.5, "5 4");
  const next = s.para(x + 10, y + 21, title, 14, w - 20, essential ? "#ffffff" : c.ink, 600, "start", 17);
  s.para(x + 10, next, sub, 12.5, w - 20, essential ? "#ffffff" : c.muted, 400, "start", 16);
}

/** Grid of data tiles with equal row heights. Returns the bottom edge. */
function tiles(s, c, x, y, w, cols, items, file) {
  const tw = (w - (cols - 1) * 10) / cols;
  for (let i = 0; i < items.length; i += cols) {
    const row = items.slice(i, i + cols);
    const h = Math.max(...row.map((t) => s.tileHeight(tw, t)));
    row.forEach((t, k) => tile(s, c, x + k * (tw + 10), y, tw, h, t, file));
    y += h + 10;
  }
  return y - 10;
}

const serviceHeight = (w, [title, sub]) => 22 + wrap(title, 14, w - 16, true).length * 17 + wrap(sub, 12.5, w - 16).length * 16;

/** Box for something that works on data but doesn't keep it: centred text. */
function service(s, c, x, y, w, h, [title, sub], line, fill = c.bg) {
  s.rect(x, y, w, h, 10, fill, line);
  const top = y + (h - serviceHeight(w, [title, sub])) / 2;
  const next = s.para(x + w / 2, top + 24, title, 14, w - 16, c.ink, 600, "middle", 17);
  s.para(x + w / 2, next, sub, 12.5, w - 16, c.muted, 400, "middle", 16);
}

/** Browser window frame around `contents(top)`, which returns its bottom edge. */
function browser(s, c, x, y, w, title, contents, fixedHeight) {
  const lines = wrap(title, 12.5, w - 84, true);
  const bar = 20 + lines.length * 16;
  return behind(s, c, () => {
    ["#f87171", "#fbbf24", "#4ade80"].forEach((dot, i) => s.add(`<circle cx="${x + 15 + i * 14}" cy="${y + bar / 2}" r="4.5" fill="${dot}"/>`));
    s.rect(x + 58, y + 7, w - 68, bar - 14, 11, c.pill);
    lines.forEach((line, i) => s.text(x + 68, y + 22.5 + i * 16, line, 12.5, c.pillInk, 700));
    const bottom = contents(y + bar) + 14;
    if (fixedHeight && bottom > y + fixedHeight) throw new Error(`${title} is ${bottom - y - fixedHeight}px too short`);
    return fixedHeight ? y + fixedHeight : bottom;
  }, (k, bottom) => {
    k.rect(x + 1, y + 1, w - 2, bottom - y - 2, 12, c.bg, c.frame, 2.5);
    k.path(`M${x + 1},${y + bar}V${y + 13}q0,-12 12,-12H${x + w - 13}q12,0 12,12V${y + bar}z`, c.frame, c.frame, 2.5);
  });
}

/** The web app's window. `spare` is extra height to share between its parts. */
function userBrowser(s, c, x, y, w, ports, fixedHeight) {
  const ix = x + 14;
  const iw = w - 28;
  const contents = (sheet, spare) => (top) => {
    const gap = spare / 3;
    let t = top + 14;
    // Mock-up of the check form
    sheet.rect(ix, t, iw, 152, 8, c.panel, c.panelLine);
    sheet.text(ix + 12, t + 24, "Check a website", 14, c.ink, 600);
    sheet.rect(ix + 12, t + 35, iw - 88, 28, 5, c.bg, c.dash);
    sheet.text(ix + 22, t + 53.5, "Website address", 12.5, c.muted);
    sheet.rect(ix + iw - 68, t + 35, 56, 28, 5, c.frame);
    sheet.text(ix + iw - 40, t + 53.5, "Start", 13, "#ffffff", 700, "middle");
    const mw = (iw - 24 - 20) / 3;
    [["Access", 0.86], ["Search", 0.7], ["Speed", 0.55]].forEach(([name, part], i) => {
      const mx = ix + 12 + i * (mw + 10);
      sheet.text(mx, t + 84, name, 12.5, c.muted, 600);
      sheet.rect(mx, t + 91, mw, 6, 3, c.bar);
      sheet.rect(mx, t + 91, mw * part, 6, 3, c.barOn);
    });
    sheet.para(ix + 12, t + 119, "Results are loaded when viewed, not saved here", 12.5, iw - 24, c.muted, 400, "start", 16);
    t += 152 + 26 + gap;

    sheet.text(ix, t, "Kept in the browser", 14, c.muted, 700);
    t = tiles(sheet, c, ix, t + 10, iw, 1, KEPT) + 18 + gap;

    const lines = wrap("Progress running in the background", 14, iw - 24, true);
    const ph = 28 + lines.length * 18;
    sheet.rect(ix, t, iw, ph, 10, c.progress, c.progressLine);
    lines.forEach((line, i) => sheet.text(ix + iw / 2, t + 28 + i * 18, line, 14, c.ink, 700, "middle"));
    t += ph + 26 + gap;

    sheet.text(ix, t, "Report copies", 14, c.muted, 700);
    t = tiles(sheet, c, ix, t + 10, iw, 1, COPIES);
    ports.inbox = t - sheet.tileHeight(iw, COPIES[1]) / 2;
    return t;
  };
  const title = "User’s browser: web app";
  const natural = browser(createSheet(c), c, x, y, w, title, contents(createSheet(c), 0));
  const spare = fixedHeight ? y + fixedHeight - natural : 0;
  return browser(s, c, x, y, w, title, contents(s, spare), fixedHeight);
}

function ownerBrowser(s, c, x, y, w) {
  return browser(s, c, x, y, w, "Owner’s browser: usage dashboard", (top) => tiles(s, c, x + 14, top + 14, w - 28, 1, [OWNER]));
}

/** Vertical two-way arrow across a gap, labelled on its right. */
function between(s, c, x, y, width, label) {
  s.arrow([[x, y + 3], [x, y + GAP - 3]], { start: true });
  const lines = wrap(label, 12.5, width, true);
  lines.forEach((line, i) => s.text(x + 14, y + GAP / 2 + 4.5 + (i - (lines.length - 1) / 2) * 16, line, 12.5, c.ink, 600));
  return y + GAP;
}

/** Heading with a grey remark, beside it when there's room. Returns the baseline used last. */
function heading(s, c, x, y, title, sub, wide) {
  s.text(x, y, title, 18, c.ink, 700);
  if (!wide) return s.text(x, y + 19, sub, 12.5, c.muted), y + 19;
  s.text(x + textWidth(title, 18, true) + 10, y, sub, 13, c.muted);
  return y;
}

function netlify(s, c, x, y, w, wide) {
  const ix = x + 14;
  const iw = w - 28;
  return behind(s, c, () => {
    s.path(`M${ix + 11},${y + 14}l11,11l-11,11l-11,-11z`, "none", c.netlifyLine, 2.2);
    s.add(`<circle cx="${ix + 11}" cy="${y + 25}" r="3.2" fill="${c.netlifyLine}"/>`);
    const t = heading(s, c, ix + 32, y + 31, "Netlify", "runs the web app; keeps no user data", wide) + 16;
    const hexagon = (cx, cy) => {
      s.path(`M${cx},${cy - 22}l19,11v22l-19,11l-19,-11v-22z`, c.hex, c.hex);
      s.add(`<path transform="translate(${cx - 7.5} ${cy - 12})" d="M9 0L0 13H7L4 24L15 9H8L12 0z" fill="#ffffff"/>`);
    };
    if (!wide) {
      FUNCTIONS.forEach(([title, sub], i) => {
        const fy = t + i * 54;
        hexagon(ix + 20, fy + 22);
        s.text(ix + 52, fy + 19, title, 14, c.ink, 600);
        s.text(ix + 52, fy + 36, sub, 12.5, c.muted);
      });
      return tiles(s, c, ix, t + 3 * 54 + 4, iw, 1, [APP_SETTINGS]) + 14;
    }
    const cw = 138;
    FUNCTIONS.forEach(([title, sub], i) => {
      const cx = ix + cw * i + cw / 2;
      hexagon(cx, t + 24);
      s.text(cx, t + 64, title, 14, c.ink, 600, "middle");
      s.para(cx, t + 81, sub, 12.5, cw - 10, c.muted, 400, "middle", 16);
    });
    const tx = ix + cw * 3 + 6;
    tiles(s, c, tx, t + 16, x + w - 14 - tx, 1, [APP_SETTINGS]);
    return t + 112;
  }, (k, bottom) => k.rect(x + 1, y + 1, w - 2, bottom - y - 2, 14, c.netlify, c.netlifyLine, 2));
}

function database(s, c, x, y, w, cols) {
  const ry = cols > 1 ? 17 : 15;
  return behind(s, c, () => {
    s.text(x + w / 2, y + ry + 5, "Database", 15, c.ink, 700, "middle");
    return tiles(s, c, x + 14, y + ry * 2 + 12, w - 28, cols, DATABASE) + ry + 14;
  }, (k, bottom) => {
    k.path(`M${x},${y + ry}V${bottom - ry}A${w / 2},${ry} 0 0 0 ${x + w},${bottom - ry}V${y + ry}`, c.bg, c.green, 2);
    k.add(`<ellipse cx="${x + w / 2}" cy="${y + ry}" rx="${w / 2}" ry="${ry}" fill="${c.lid}" stroke="${c.green}" stroke-width="2"/>`);
  });
}

function supabase(s, c, x, y, w, wide, ports) {
  const ix = x + 14;
  return behind(s, c, () => {
    s.path(`M${ix + 2},${y + 18}v14a8,3.5 0 0 0 16,0v-14M${ix + 2},${y + 25}a8,3.5 0 0 0 16,0`, "none", c.green, 2);
    s.add(`<ellipse cx="${ix + 10}" cy="${y + 18}" rx="8" ry="3.5" fill="none" stroke="${c.green}" stroke-width="2"/>`);
    heading(s, c, ix + 32, y + 31, "Supabase", "the main store", true);
    let t = y + 46;
    ports.services = [];
    if (wide) {
      const sw = 134;
      const bottom = database(s, c, ix + sw + 14, t, w - 42 - sw, 2);
      const h = 88;
      const step = (bottom - t - 24 - h) / 2;
      SERVICES.forEach((item, i) => {
        const sy = t + 12 + i * step;
        service(s, c, ix, sy, sw, h, item, c.green);
        ports.services.push(sy + h / 2);
      });
      return bottom + 14;
    }
    for (const item of SERVICES) {
      // What this service sends to the browser, above its box
      const next = s.para(ix, t + 14, item[2], 13, w - 28, c.ink, 600, "start", 16);
      const h = serviceHeight(w - 28, item);
      service(s, c, ix, next - 8, w - 28, h, item, c.green);
      ports.services.push(next - 8 + h / 2);
      t = next - 8 + h + 10;
    }
    return database(s, c, ix, t + 6, w - 28, 1) + 14;
  }, (k, bottom) => k.rect(x + 1, y + 1, w - 2, bottom - y - 2, 14, c.supabase, c.cloudLine, 2));
}

function localFiles(s, c, x, y, w) {
  return behind(s, c, () => {
    s.text(x + 12, y + 18, "Local files", 13.5, c.ink, 700);
    return tiles(s, c, x + 12, y + 32, w - 24, 1, FILES, true) + 12;
  }, (k, bottom) => k.path(`M${x},${y + 8}q0,-8 8,-8H${x + 92}l14,18H${x + w - 8}q8,0 8,8V${bottom - 8}q0,8 -8,8H${x + 8}q-8,0 -8,-8z`, c.folder, c.folderLine));
}

function pi(s, c, x, y, w, wide, ports) {
  const ix = x + 14;
  const iw = w - 28;
  return behind(s, c, () => {
    raspberry(s, ix + 17, y + 27);
    const t = heading(s, c, ix + 44, y + 31, "Raspberry Pi", wide ? "does the checking; keeps nothing essential" : "", wide) + 24;
    if (wide) {
      const sw = 172;
      const bottom = localFiles(s, c, ix + sw + 14, t, iw - sw - 14);
      const h = 76;
      service(s, c, ix, t, sw, h, CHECKERS, c.piLine);
      service(s, c, ix, bottom - h, sw, h, DASHBOARD, c.piLine);
      ports.checkers = t + h / 2;
      ports.dashboard = bottom - h / 2;
      return bottom + 14;
    }
    s.text(ix, t + 1, "Does the checking; keeps nothing essential", 12.5, c.muted);
    const h = serviceHeight(iw, CHECKERS);
    service(s, c, ix, t + 12, iw, h, CHECKERS, c.piLine);
    service(s, c, ix, t + 22 + h, iw, h, DASHBOARD, c.piLine);
    return localFiles(s, c, ix, t + 34 + h * 2, iw) + 14;
  }, (k, bottom) => k.rect(x + 1, y + 1, w - 2, bottom - y - 2, 14, c.pi, c.piLine, 2));
}

export function drawAccessibilityScan(layout, theme) {
  const c = { ...PALETTES[theme], ...EXTRA[theme] };
  const s = createSheet(c);
  const wide = layout === "wide";
  const w = wide ? 1032 : 320;
  const top = legend(s, c, w, wide, LEGEND, true);
  const ports = {};
  let bottom;

  if (wide) {
    const bw = 270;
    const x = 410;
    const rw = w - x;
    const px = 588; // the Pi leaves room for the email service on its left
    const net = netlify(s, c, x, top, rw, true);
    const middle = x + rw / 2;
    const db = supabase(s, c, x, between(s, c, middle, net, 300, LINKS.netlify), rw, true, ports);
    bottom = pi(s, c, px, between(s, c, middle, db, 300, LINKS.pi), w - px, true, ports);

    const ownerHeight = ownerBrowser(createSheet(c), c, 0, 0, bw);
    ownerBrowser(s, c, 0, bottom - ownerHeight, bw);
    userBrowser(s, c, 0, top, bw, ports, bottom - ownerHeight - 16 - top);

    const from = bw + 6;
    const label = (text, cx, y, width) => {
      const lines = wrap(text, 12.5, width, true);
      lines.forEach((line, i) => s.text(cx, y - 10 - (lines.length - 1 - i) * 16, line, 12.5, c.ink, 600, "middle"));
    };
    const mid = (bw + x) / 2;
    const web = (top + net) / 2;
    s.arrow([[from, web], [x - 4, web]], { start: true });
    label(LINKS.web, mid, web, 128);
    ports.services.forEach((y, i) => {
      s.arrow([[x + 13, y], [from, y]], i ? DASH : {});
      label(SERVICES[i][2], mid, y, 128);
    });

    const ew = 112;
    const eh = 78;
    const ey = ports.inbox;
    service(s, c, x, ey - eh / 2, ew, eh, EMAIL, c.piLine, c.panel);
    s.arrow([[x - 2, ey], [from, ey]], DASH);
    label(LINKS.email, mid, ey, 128);
    s.arrow([[px - 2, ey], [x + ew + 4, ey]], DASH);
    label("Reports", (x + ew + px) / 2, ey, 70);
    s.arrow([[from, ports.dashboard], [px + 11, ports.dashboard]], { start: true });
    label(LINKS.owner, (from + px) / 2, ports.dashboard, 200);
  } else {
    // Messages to the user's browser run up the left edge: solid for data, dashed for notifications.
    const x = 32;
    const rw = w - x;
    const solid = 20;
    const dashed = 7;
    const user = userBrowser(s, c, 0, top, w, ports);
    const net = netlify(s, c, x, between(s, c, x + 40, user, 200, LINKS.web), rw, false);
    const db = supabase(s, c, x, between(s, c, x + 20, net, 236, LINKS.netlify), rw, false, ports);
    const vault = pi(s, c, x, between(s, c, x + 20, db, 236, LINKS.pi), rw, false, ports);

    // The Pi's two outputs sit side by side below it.
    const ew = 108;
    const ox = x + ew + 12;
    const row = vault + 74;
    const eh = 78;
    s.arrow([[x + 20, vault + 1], [x + 20, row - 3]], DASH);
    s.text(x + 32, vault + 41, "Reports", 12.5, c.ink, 600);
    service(s, c, x, row, ew, eh, EMAIL, c.piLine, c.panel);
    s.arrow([[ox + 18, vault + 3], [ox + 18, row - 3]], { start: true });
    wrap(LINKS.owner, 12.5, w - ox - 30, true).forEach((line, i) => s.text(ox + 30, vault + 24 + i * 16, line, 12.5, c.ink, 600));
    const owner = ownerBrowser(s, c, ox, row, w - ox);
    s.para(x, row + eh + 20, LINKS.email, 12.5, ew, c.ink, 600, "start", 16);
    bottom = Math.max(owner, row + eh + 44);

    const box = x + 13;
    const [results, ...notices] = ports.services;
    s.arrow([[box, results], [solid, results], [solid, user + 3]]);
    s.arrow([[x - 1, row + eh / 2], [dashed, row + eh / 2], [dashed, user + 3]], DASH);
    for (const y of notices) s.arrow([[box, y], [dashed, y]], { ...DASH, end: false });
  }

  return toSvg(s, c, "A11y Site Scanner: where data lives", w, bottom + 2);
}
