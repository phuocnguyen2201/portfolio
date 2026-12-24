import { PALETTES, behind, createSheet, legend, raspberry, textWidth, toSvg, wrap } from "./shared.mjs";

// [title, subtitle]
const PHONE_KEY = [["Identity private key", "Phone’s secure storage; opens everything else"]];
const PHONE_REST = [
  ["Conversation keys", "Unlocked again from the database copies"],
  ["Login session", "Stored encrypted; sign in again if lost"],
  ["Chat list cache", "Rebuilt when the app loads"],
  ["Theme, PIN and fingerprint settings", "Set again on a new phone"],
];
const LOST_STEPS = [
  "Sign in on a new phone.",
  "Get the identity key back: pair with another device, or fetch the Pi backup and enter the recovery passphrase.",
  "The identity key unlocks the conversation keys, which open the messages and files.",
];
const STORAGE = {
  essential: [["Chat images", "Encrypted; bucket “photo-box”"], ["Chat files", "Encrypted; bucket “paper-box”"]],
  rest: [["Profile pictures", "Bucket “face-box”"]],
};
const DATABASE = {
  essential: [
    ["Messages", "Encrypted text"],
    ["Locked conversation keys", "Only members can unlock them"],
    ["Accounts and profiles", "Who each user is"],
    ["Conversations and members", "Who is in which chat"],
    ["File records", "Link a message to its file"],
    ["Key backup settings", "Needed to open the Pi backup"],
  ],
  rest: [
    ["Reactions", "Emoji on messages"],
    ["Notification and device list", "Registered again by the app"],
    ["Pairing requests", "Short-lived"],
  ],
};
const FUNCTIONS = [
  ["ring-bell", "Notifies the recipient"],
  ["hand-over", "Passes a sealed key to a new device"],
  ["say-goodbye", "Removes the account"],
];
const PI_STEPS = [
  ["Secure tunnel", "The only way in"],
  ["Gateway", "Filters traffic"],
  ["Vault service", "Checks who is asking"],
  ["Local disk", "Keeps the sealed key"],
];
const PI_KEY = [["Sealed identity key", "The Pi can’t open it"]];
const PI_REST = [["Login check cache", "Refreshed automatically"]];
const LINKS = {
  storage: ["Upload and download", "encrypted files"],
  database: ["Read and write", "encrypted messages, live updates"],
  call: ["Call a function", "pairing, account deletion"],
  push: ["Push notification", "to the phone"],
  pi: ["Back up or recover", "the sealed identity key"],
};
const SERVER_NOTE = "The server never holds an unlocked conversation key or identity key.";
const PI_NOTE = "Users can make a new backup from any phone that still has the key.";
const LEGEND = [
  "Essential: lost for good if this store is lost with no other copy",
  "Non-essential: can be rebuilt, or the app works without it",
];

/** Essential and non-essential groups, side by side when wide. Returns the bottom edge. */
function groups(s, x, y, w, wide, { essential, rest }, file) {
  if (!wide) {
    const bottom = s.group(x, y, w, 1, essential, true, { file });
    return s.group(x, bottom + 14, w, 1, rest, false, { file });
  }
  const tw = (w - 24) / 3; // 10 between essential tiles, 14 before the rest
  const rowHeights = rest.map((t, r) => Math.max(...[t, ...essential.slice(r * 2, r * 2 + 2)].map((i) => s.tileHeight(tw, i))));
  s.group(x, y, tw * 2 + 10, 2, essential, true, { file, rowHeights });
  return s.group(x + tw * 2 + 24, y, tw, 1, rest, false, { file, rowHeights });
}

/** Contents of the phone, measured from the top of the screen. Returns the bottom edge. */
function phone(s, c, x, y, w, fixedHeight) {
  const at = s.out.length;
  const ix = x + 20;
  const iw = w - 40;
  s.text(x + 34, y + 36, "9:41", 13, c.ink, 700);
  s.rect(x + w / 2 - 36, y + 20, 72, 22, 11, c.device);
  [4, 7, 10, 13].forEach((h, i) => s.rect(x + w - 74 + i * 5, y + 36 - h, 3, h, 1, c.ink));
  s.rect(x + w - 50, y + 25, 20, 11, 3, "none", c.ink);
  s.rect(x + w - 47.5, y + 27.5, 13, 6, 1, c.ink);
  s.text(ix, y + 78, "App", 22, c.ink, 700);
  s.text(ix, y + 98, "React Native + Expo, on the phone", 12.5, c.muted);
  let b = s.group(ix, y + 116, iw, 1, PHONE_KEY, true);
  b = s.group(ix, b + 16, iw, 1, PHONE_REST, false);

  // Recovery note: measured first so it can sit at the bottom of a fixed-height phone.
  const stepLines = LOST_STEPS.map((t) => wrap(t, 13, iw - 32));
  const noteH = 48 + stepLines.flat().length * 18;
  const height = fixedHeight ?? b - y + 18 + noteH + 34;
  let ny = y + height - 34 - noteH;
  if (ny < b + 12) throw new Error(`Phone is ${b + 12 - ny}px too short`);
  s.rect(x + 14, ny, w - 28, noteH, 16, c.note);
  s.text(ix + 6, ny + 25, "If the phone is lost", 14, c.ink, 700);
  ny += 47;
  stepLines.forEach((lines, i) => {
    s.text(ix + 6, ny, `${i + 1}.`, 13);
    for (const line of lines) {
      s.text(ix + 22, ny, line, 13);
      ny += 18;
    }
  });
  s.rect(x + w / 2 - 48, y + height - 19, 96, 4, 2, c.ink);

  // Device frame, painted behind the contents.
  const frame = createSheet(c);
  [[90, 34], [140, 58], [208, 58]].forEach(([dy, h]) => frame.rect(x - 2, y + dy, 6, h, 2, c.bezel));
  frame.rect(x + w - 4, y + 160, 6, 88, 2, c.bezel);
  frame.rect(x + 1, y, w - 2, height, 42, c.device, c.bezel, 2);
  frame.rect(x + 9, y + 8, w - 18, height - 16, 34, c.bg);
  s.out.splice(at, 0, ...frame.out);
  return y + height;
}

/**
 * Supabase and the Raspberry Pi. `gap` is the space kept above each store for a
 * link label in the stacked layout (0 when labels sit beside the boxes).
 */
function servers(s, c, x, y, w, wide) {
  const ports = {};
  const gap = wide ? 0 : 44;
  const px = wide ? 14 : 10;
  const bx = x + px;
  const bw = w - px * 2;
  const tx = bx + (wide ? 14 : 12);
  const tw = bw - (wide ? 28 : 24);
  const head = (hx, hy, title, sub, size = 17) => {
    s.text(hx, hy, title, size, c.ink, 700);
    if (wide) s.text(hx + textWidth(title, size, true) + 10, hy, sub, 13, c.muted);
    else return s.para(hx, hy + 18, sub, 12.5, tw, c.muted) - 10;
    return hy + 8;
  };
  /** Stacked layout: label sits on the cloud, just above its box. */
  const linkLabel = (ly, [title, sub]) => {
    s.text(bx, ly + 14, title, 13, c.ink, 600);
    s.text(bx, ly + 30, sub, 12.5, c.ink);
  };

  let end = behind(s, c, () => {
    s.text(bx, y + 32, "Supabase", 22, c.cloudInk, 700);
    s.text(bx + 112, y + 32, "cloud", 13, c.cloudInk);
    let t = y + 46;

    // Storage: a folder
    if (!wide) linkLabel(t, LINKS.storage);
    t += gap;
    const folder = t;
    let b = behind(s, c, () => {
      const g = head(tx, folder + (wide ? 44 : 30), "Storage", "Images and files");
      return groups(s, tx, g + 10, tw, wide, STORAGE, true) + 16;
    }, (k, bottom) => k.path(`M${bx},${folder + 10}q0,-10 10,-10H${bx + 126}q8,0 12,6l10,14H${bx + bw - 10}q10,0 10,10V${bottom - 10}q0,10 -10,10H${bx + 10}q-10,0 -10,-10z`, c.bg, c.green, 2));
    ports.storage = wide ? (folder + b) / 2 : folder + 34;

    // Database: a cylinder
    t = b + (wide ? 16 : 12);
    if (!wide) linkLabel(t, LINKS.database);
    t += gap;
    const cyl = t;
    const ry = wide ? 18 : 12;
    b = behind(s, c, () => {
      const g = head(tx, cyl + ry * 2 + 22, "Database", "Each user can reach only their own chats");
      const tiles = groups(s, tx, g + 10, tw, wide, DATABASE, false);
      const n = wide
        ? s.para(bx + bw / 2, tiles + 26, SERVER_NOTE, 13, tw, c.muted, 400, "middle")
        : s.para(tx, tiles + 24, SERVER_NOTE, 12.5, tw, c.muted);
      return n + ry - 2;
    }, (k, bottom) => {
      k.path(`M${bx},${cyl + ry}V${bottom - ry}A${bw / 2},${ry} 0 0 0 ${bx + bw},${bottom - ry}V${cyl + ry}`, c.bg, c.green, 2);
      k.add(`<ellipse cx="${bx + bw / 2}" cy="${cyl + ry}" rx="${bw / 2}" ry="${ry}" fill="${c.lid}" stroke="${c.green}" stroke-width="2"/>`);
    });
    ports.database = wide ? (cyl + b) / 2 : cyl + ry * 2 + 24;

    // The database triggers a function
    const ax = wide ? bx + bw / 2 : bx + 22;
    s.arrow([[ax, b + 1], [ax, b + 36]]);
    s.text(ax + 12, b + 23, "new message triggers a notification", 13, c.ink);
    t = b + 38;

    // Edge Functions: a hexagon when wide, a clipped box when stacked
    const fns = t;
    const cut = wide ? 26 : 12;
    b = behind(s, c, () => {
      const hx = wide ? bx + 34 : tx;
      s.bolt(hx, fns + 13, 0.85);
      let g = fns + 30;
      s.text(hx + 20, g, "Edge Functions", 17, c.ink, 700);
      if (wide) s.text(hx + 152, g, "Serverless code; stores nothing itself", 13, c.muted);
      else s.text(hx, (g += 20), "Serverless code; stores nothing itself", 12.5, c.muted);
      if (!wide) {
        // Both directions are labelled here, next to the arrows on the left edge.
        g += 24;
        ports.call = g + 4;
        s.text(hx, g, LINKS.call[0], 13, c.ink, 600);
        s.text(hx, g + 16, LINKS.call[1], 12.5, c.muted);
        g += 42;
        ports.push = g + 4;
        s.text(hx, g, LINKS.push[0], 13, c.ink, 600);
        s.text(hx, g + 16, LINKS.push[1], 12.5, c.muted);
        g += 18;
      }
      g += 13;
      const cols = wide ? 3 : 1;
      const area = wide ? bw - 60 : tw;
      const fw = (area - (cols - 1) * 8) / cols;
      const fh = Math.max(...FUNCTIONS.map((f) => 36 + wrap(f[1], 12.5, fw - 34).length * 16));
      FUNCTIONS.forEach((f, i) => {
        const fx = (wide ? bx + 30 : tx) + (wide ? i * (fw + 8) : 0);
        const fy = g + (wide ? 0 : i * (fh + 8));
        s.path(`M${fx},${fy + fh / 2}L${fx + 12},${fy}H${fx + fw - 12}L${fx + fw},${fy + fh / 2}L${fx + fw - 12},${fy + fh}H${fx + 12}z`, c.fn, c.fnLine);
        s.bolt(fx + 17, fy + 10, 0.62);
        s.text(fx + 32, fy + 22, f[0], 14, c.ink, 600);
        s.para(fx + 17, fy + 40, f[1], 12.5, fw - 34, c.muted, 400, "start", 16);
      });
      return g + (wide ? fh : 3 * fh + 16) + 16;
    }, (k, bottom) => {
      const m = (fns + bottom) / 2;
      k.path(wide
        ? `M${bx},${m}L${bx + cut},${fns}H${bx + bw - cut}L${bx + bw},${m}L${bx + bw - cut},${bottom}H${bx + cut}z`
        : `M${bx},${fns + cut}l${cut},${-cut}H${bx + bw - cut}l${cut},${cut}V${bottom - cut}l${-cut},${cut}H${bx + cut}l${-cut},${-cut}z`, c.bg, c.green, 2);
      if (wide) {
        ports.call = m - 18;
        ports.push = m + 18;
        ports.fnInset = (18 / ((bottom - fns) / 2)) * cut;
      }
    });
    return b + 14;
  }, (k, bottom) => k.rect(x + 1, y + 1, w - 2, bottom - y - 2, 14, c.cloud, c.cloudLine, 2));

  // Raspberry Pi
  const top = end + 24;
  end = behind(s, c, () => {
    raspberry(s, bx + 18, top + 29);
    s.text(bx + 46, top + 37, "Raspberry Pi", 22, c.ink, 700);
    let t = top + 58;
    const sub = "On-premise key vault, optional for each user";
    if (wide) s.text(bx + 192, top + 37, sub, 13, c.muted);
    else {
      t = s.para(bx, top + 66, sub, 12.5, bw, c.muted) - 8;
      linkLabel(t, LINKS.pi);
      t += gap;
    }
    if (wide) {
      const sw = (bw - 3 * 28) / 4;
      PI_STEPS.forEach(([a, b], i) => {
        const sx = bx + i * (sw + 28);
        s.rect(sx, t, sw, 50, 7, c.bg, c.piLine);
        s.text(sx + sw / 2, t + 21, a, 14, c.ink, 600, "middle");
        s.text(sx + sw / 2, t + 39, b, 12.5, c.muted, 400, "middle");
        if (i) s.arrow([[sx - 27, t + 25], [sx - 2, t + 25]]);
      });
      ports.pi = t + 25;
      t += 50;
      const half = (bw - 14) / 2;
      s.group(bx, t + 14, half, 1, PI_KEY, true);
      t = s.group(bx + half + 14, t + 14, half, 1, PI_REST, false);
    } else {
      ports.pi = t + 24;
      PI_STEPS.forEach(([a, b], i) => {
        s.rect(bx, t, bw, 48, 7, c.bg, c.piLine);
        s.text(bx + bw / 2, t + 20, a, 14, c.ink, 600, "middle");
        s.text(bx + bw / 2, t + 37, b, 12.5, c.muted, 400, "middle");
        t += 48;
        if (i < 3) s.arrow([[bx + bw / 2, t + 1], [bx + bw / 2, t + 20]]);
        t += i < 3 ? 22 : 0;
      });
      t = s.group(bx, t + 14, bw, 1, PI_KEY, true);
      t = s.group(bx, t + 14, bw, 1, PI_REST, false);
    }
    return s.para(bx, t + 22, PI_NOTE, wide ? 13 : 12.5, bw, c.muted) - 2;
  }, (k, bottom) => k.rect(x + 1, top + 1, w - 2, bottom - top - 2, 14, c.pi, c.piLine, 2));

  return { bottom: end, ports };
}

export function drawSdChat(layout, theme) {
  const c = PALETTES[theme];
  const s = createSheet(c);
  const wide = layout === "wide";
  const w = wide ? 1032 : 320;
  const top = legend(s, c, w, wide, LEGEND);
  let height;

  if (wide) {
    const pw = 262;
    const sx = 410;
    const { bottom, ports } = servers(s, c, sx, top, w - sx, true);
    phone(s, c, 2, top, pw, bottom - top);
    const from = pw + 8;
    const to = sx + 12;
    const mid = (pw + 2 + sx) / 2;
    const label = ([title, sub], y, below) => {
      const lines = wrap(sub, 12.5, 126);
      let ly = below ? y + 18 : y - 10 - lines.length * 16;
      s.text(mid, ly, title, 13, c.ink, 600, "middle");
      for (const line of lines) s.text(mid, (ly += 16), line, 12.5, c.muted, 400, "middle");
    };
    for (const k of ["storage", "database", "pi"]) {
      s.arrow([[from, ports[k]], [to, ports[k]]], { start: true });
      label(LINKS[k], ports[k]);
    }
    s.arrow([[from, ports.call], [to + ports.fnInset, ports.call]]);
    label(LINKS.call, ports.call);
    s.arrow([[to + ports.fnInset, ports.push], [from, ports.push]], { dash: "6 5" });
    label(LINKS.push, ports.push, true);
    height = bottom + 2;
  } else {
    // Two lines run down the left edge from the phone: solid for requests, dashed for push.
    const sx = 32;
    const phoneBottom = phone(s, c, 10, top, 300);
    const { bottom, ports } = servers(s, c, sx, phoneBottom + 44, w - sx, false);
    const solid = 20;
    const dashed = 6;
    const box = sx + 9;
    // The phone's corner is rounded, so both lines step in under its flat edge.
    s.arrow([[solid, ports.pi], [solid, phoneBottom + 32], [84, phoneBottom + 32], [84, phoneBottom + 3]]);
    s.arrow([[box, ports.push], [dashed, ports.push], [dashed, phoneBottom + 20], [62, phoneBottom + 20], [62, phoneBottom + 3]], { dash: "6 5" });
    for (const k of ["storage", "database", "call", "pi"]) s.arrow([[solid, ports[k]], [box, ports[k]]]);
    height = bottom + 2;
  }

  return toSvg(s, c, "SD Chat: where data lives", w, height);
}
