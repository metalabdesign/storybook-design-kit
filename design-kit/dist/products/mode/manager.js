// src/products/mode/manager.tsx
import React4, { useState as useState2 } from "react";
import { addons as addons2, useChannel, useGlobals } from "storybook/manager-api";

// src/kit-ui/panel.tsx
import React2, { useLayoutEffect as useLayoutEffect2, useState } from "react";

// src/kit-ui/icons.tsx
import React from "react";
var KIT_ICONS = {
  phone: ["M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-16a2 2 0 0 1 2 -2z", "M12 18h.01"],
  contrast: ["M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0", "M12 18a6 6 0 0 0 0-12v12z"],
  eye: ["M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0", "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"],
  scan: ["M3 7V5a2 2 0 0 1 2-2h2", "M17 3h2a2 2 0 0 1 2 2v2", "M21 17v2a2 2 0 0 1-2 2h-2", "M7 21H5a2 2 0 0 1-2-2v-2"],
  a11y: ["m15 17-3-3", "M8 10s2 1 4 1 4-1 4-1", "m9 17 3-3v-3", "M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0", "M11.5 7a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0"],
  globe: ["M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0", "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", "M2 12h20"],
  list: ["M3 5h.01", "M3 12h.01", "M3 19h.01", "M8 5h13", "M8 12h13", "M8 19h13"],
  type: ["M12 4v16", "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", "M9 20h6"],
  frame: ["M22 6H2", "M22 18H2", "M6 2v20", "M18 2v20"],
  move: ["M12 2v20", "m15 19-3 3-3-3", "m19 9 3 3-3 3", "M2 12h20", "m5 9-3 3 3 3", "m9 5 3-3 3 3"],
  chevDown: ["m6 9 6 6 6-6"],
  chevRight: ["m9 18 6-6-6-6"],
  // toolbar and edit band
  construction: ["M3 6h18a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-18a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1z", "M17 14v7", "M7 14v7", "M17 3v3", "M7 3v3", "M10 14 2.3 6.3", "m14 6 7.7 7.7", "m8 6 8 8"],
  pointer: ["M22 14a8 8 0 0 1-8 8", "M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2", "M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1", "M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10", "M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"],
  qrCode: ["M4 3h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z", "M17 3h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z", "M4 16h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z", "M21 16h-3a2 2 0 0 0-2 2v3", "M21 21v.01", "M12 7v3a2 2 0 0 1-2 2H7", "M3 12h.01", "M12 3h.01", "M12 16v.01", "M16 12h1", "M21 12v.01", "M12 21v-1"],
  undo: ["M9 14 4 9l5-5", "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"],
  redo: ["m15 14 5-5-5-5", "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"],
  // guide page, 3 sizes, placeholders
  book: ["M12 5v16", "M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"],
  map: ["M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z", "M15 5.764v15", "M9 3.236v15"],
  zoomIn: ["M3 11a8 8 0 1 0 16 0a8 8 0 1 0 -16 0", "M21 21l-4.35-4.35", "M11 8v6", "M8 11h6"],
  devices: ["M10 14v4", "M18 5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7", "M7 18h4", "M17 9h3a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-3a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2z"],
  palette: ["M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z", "M13 6.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0", "M17 10.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0", "M6 12.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0", "M8 7.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0"],
  stickyNote: ["M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z", "M15 3v5a1 1 0 0 0 1 1h5"],
  triangleAlert: ["m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3", "M12 9v4", "M12 17h.01"],
  bot: ["M12 8V4H8", "M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z", "M2 14h2", "M20 14h2", "M15 13v2", "M9 13v2"],
  arrowUpRight: ["M7 7h10v10", "M7 17 17 7"],
  check: ["M20 6 9 17l-5-5"],
  pencil: ["M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z", "m15 5 4 4"],
  squarePen: ["M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"],
  // the map's cards
  play: ["M6 3L20 12L6 21L6 3z"],
  flag: ["M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z", "M4 22L4 15"],
  logOut: ["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "M16 17L21 12L16 7", "M21 12L9 12"],
  split: ["M16 3h5v5", "M8 3H3v5", "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3", "m15 9 6-6"],
  imageOff: ["M2 2L22 22", "M10.41 10.41a2 2 0 1 1-2.83-2.83", "M13.5 13.5L6 21", "M18 12L21 15", "M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59", "M21 15V5a2 2 0 0 0-2-2H9"],
  layers: ["m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z", "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65", "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"]
};
var KitIcon = ({ name, size = 16 }) => /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", style: { flex: "none" } }, KIT_ICONS[name].map((d) => /* @__PURE__ */ React.createElement("path", { key: d, d })));

// src/kit-ui/style-tag.ts
import { useLayoutEffect } from "react";
var useStyleTag = (id, text) => useLayoutEffect(() => {
  let tag = document.getElementById(id);
  if (!tag) {
    tag = document.createElement("style");
    tag.id = id;
    document.head.append(tag);
  }
  if (tag.textContent !== text) tag.textContent = text;
}, [id, text]);

// src/kit-ui/contrast.ts
var NAMES = {
  black: "#000000",
  white: "#ffffff",
  gray: "#808080",
  grey: "#808080",
  silver: "#c0c0c0",
  red: "#ff0000",
  maroon: "#800000",
  orange: "#ffa500",
  yellow: "#ffff00",
  olive: "#808000",
  lime: "#00ff00",
  green: "#008000",
  aqua: "#00ffff",
  cyan: "#00ffff",
  teal: "#008080",
  blue: "#0000ff",
  navy: "#000080",
  fuchsia: "#ff00ff",
  magenta: "#ff00ff",
  purple: "#800080"
};
var hslToRgb = (h, s, l) => {
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0) * 255, f(8) * 255, f(4) * 255];
};
var part = (v, whole) => {
  const t = (v ?? "").trim();
  return t.endsWith("%") ? Number(t.slice(0, -1)) / 100 * whole : Number(t);
};
var times = (m, v) => m.map((r) => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
var gamma = (x) => Math.max(0, Math.min(255, 255 * (x <= 31308e-7 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055)));
var OKLAB = [[1, 0.3963377774, 0.2158037573], [1, -0.1055613458, -0.0638541728], [1, -0.0894841775, -1.291485548]];
var LMS = [[4.0767416621, -3.3077115913, 0.2309699292], [-1.2684380046, 2.6097574011, -0.3413193965], [-0.0041960863, -0.7034186147, 1.707614701]];
var XYZ50 = [[3.1338561, -1.6168667, -0.4906146], [-0.9787684, 1.9161415, 0.033454], [0.0719453, -0.2289914, 1.4052427]];
var P3 = [[1.2249402, -0.2249402, 0], [-0.0420569, 1.0420569, 0], [-0.0196376, -0.0786361, 1.0982736]];
var modern = (s) => {
  const m = /^(oklch|oklab|lch|lab|color)\(\s*(?:(srgb|srgb-linear|display-p3)\s+)?([^()]*)\)$/.exec(s);
  if (!m || m[1] === "color" !== Boolean(m[2])) return null;
  const v = (m[3] ?? "").split(/[\s/]+/).filter(Boolean).map((x) => x === "none" ? "0" : x);
  if (v.length < 3) return null;
  const ok = m[1]?.startsWith("ok");
  const alpha = v[3] === void 0 ? 1 : part(v[3], 1);
  let rgb;
  if (m[2]) {
    const c = [part(v[0], 1), part(v[1], 1), part(v[2], 1)];
    rgb = m[2] === "srgb" ? c.map((x) => Math.max(0, Math.min(255, x * 255))) : (m[2] === "display-p3" ? times(P3, c.map((x) => lin(x * 255))) : c).map(gamma);
  } else {
    const L = part(v[0], ok ? 1 : 100);
    let a = part(v[1], ok ? 0.4 : m[1] === "lch" ? 150 : 125);
    let b = part(v[2]?.replace("deg", ""), ok ? 0.4 : 125);
    if (m[1]?.endsWith("lch")) [a, b] = [a * Math.cos(b * Math.PI / 180), a * Math.sin(b * Math.PI / 180)];
    if (ok) rgb = times(LMS, times(OKLAB, [L, a, b]).map((x) => x ** 3)).map(gamma);
    else {
      const y = (L + 16) / 116;
      const f = (t) => t > 6 / 29 ? t ** 3 : (t - 4 / 29) * 3 * (6 / 29) ** 2;
      rgb = times(XYZ50, [0.96422 * f(y + a / 500), f(y), 0.82521 * f(y - b / 200)]).map(gamma);
    }
  }
  return [...rgb, alpha].some(Number.isNaN) ? null : [rgb[0], rgb[1], rgb[2], Math.max(0, Math.min(1, alpha))];
};
var parseRgba = (c) => {
  let s = c.trim().toLowerCase();
  s = NAMES[s] ?? s;
  const hex = /^#([0-9a-f]{3,8})$/.exec(s);
  if (hex) {
    let h = hex[1] ?? "";
    if (h.length === 3 || h.length === 4) h = [...h].map((x) => x + x).join("");
    if (h.length !== 6 && h.length !== 8) return null;
    const n = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    return [n[0] ?? 0, n[1] ?? 0, n[2] ?? 0, h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1];
  }
  const fn = /^(rgba?|hsla?)\(\s*([^)]*)\)$/.exec(s);
  if (!fn) return modern(s);
  const v = (fn[2] ?? "").split(/[\s,/]+/).filter(Boolean);
  if (v.length < 3) return null;
  const alpha = v[3] === void 0 ? 1 : Math.max(0, Math.min(1, part(v[3], 1)));
  let rgb;
  if (fn[1]?.startsWith("rgb")) rgb = [part(v[0], 255), part(v[1], 255), part(v[2], 255)];
  else rgb = hslToRgb((Number((v[0] ?? "").replace("deg", "")) % 360 + 360) % 360, part(v[1], 1), part(v[2], 1));
  if (rgb.some((x) => Number.isNaN(x)) || Number.isNaN(alpha)) return null;
  return [rgb[0], rgb[1], rgb[2], alpha];
};
var parseColor = (c) => {
  const p = parseRgba(c);
  return p ? [p[0], p[1], p[2]] : null;
};
var over = (top, under) => [
  top[0] * top[3] + under[0] * (1 - top[3]),
  top[1] * top[3] + under[1] * (1 - top[3]),
  top[2] * top[3] + under[2] * (1 - top[3])
];
var seenOn = (fg, bg) => over(fg, over(bg, [255, 255, 255]));
var toHex = (c) => `#${c.map(
  (x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")
).join("")}`;
var lin = (x) => {
  const v = x / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
var lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
var contrast = (a, b) => {
  const x = parseRgba(a);
  const y = parseRgba(b);
  if (!x || !y) return 0;
  const [p, q] = [lum(seenOn(x, y)), lum(over(y, [255, 255, 255]))];
  return (Math.max(p, q) + 0.05) / (Math.min(p, q) + 0.05);
};
var mix = (a, b, t) => {
  const x = parseColor(a);
  const y = parseColor(b);
  if (!x || !y) return a;
  return toHex(x.map((v, i) => v + ((y[i] ?? v) - v) * t));
};
var EVEN = Math.sqrt(1.05 * 0.05) - 0.05;
var ensureContrast = (fg, bg, toward, min = 4.5) => {
  const f = parseRgba(fg);
  const b = parseRgba(bg);
  if (!f || !b) return fg;
  if (contrast(fg, bg) >= min) return fg;
  const solid = toHex(seenOn(f, b));
  const card = over(b, [255, 255, 255]);
  const end = parseColor(toward) ? toward : lum(card) < EVEN ? "#ffffff" : "#000000";
  for (let t = 0.02; t <= 1.0001; t += 0.02) {
    const c = mix(solid, end, t);
    if (contrast(c, bg) >= min) return c;
  }
  const [bw, ww] = [contrast("#000000", bg), contrast("#ffffff", bg)];
  const best = bw >= ww ? "#000000" : "#ffffff";
  return contrast(best, bg) > contrast(end, bg) ? best : end;
};

// src/kit-ui/ui.ts
import { AddonPanel, Badge, Popover, PopoverProvider, TooltipNote, TooltipProvider } from "storybook/internal/components";
import { useTheme } from "storybook/theming";

// src/kit-ui/theme.ts
var FALLBACK = {
  app: "#F6F9FC",
  content: "#FFFFFF",
  text: "#2E3438",
  muted: "#73828C",
  border: "hsla(203, 50%, 30%, 0.15)",
  accent: "#029CFD",
  warning: "#E69D00",
  warningText: "#A15C20",
  white: "#FFFFFF",
  font: '"Nunito Sans", system-ui, sans-serif',
  mono: "ui-monospace, Menlo, Consolas, monospace"
};
var HOST_FONT = FALLBACK.font;
var panelLook = (t) => {
  const app = t?.background?.app ?? FALLBACK.app;
  const card = t?.background?.content ?? FALLBACK.content;
  const line = t?.appBorderColor ?? FALLBACK.border;
  const accent = t?.color?.secondary ?? FALLBACK.accent;
  const text = t?.color?.defaultText ?? FALLBACK.text;
  const light = contrast(app, FALLBACK.white) < 3;
  const well = light ? app : mix(app, "black", 0.2);
  const muted = ensureContrast(ensureContrast(t?.textMutedColor ?? FALLBACK.muted, card, text, 4.5), well, text, 4.5);
  const warn = t?.color?.warning ?? FALLBACK.warning;
  const warnBg = mix(card, warn, 0.1);
  const warnInk = t?.color?.warningText ?? FALLBACK.warningText;
  return {
    card,
    line,
    rowLine: `color-mix(in srgb, ${line} 60%, transparent)`,
    well,
    field: light ? card : well,
    segOff: light ? text : muted,
    text,
    muted,
    accent,
    accentText: ensureContrast(accent, card, text, 4.5),
    onAccent: FALLBACK.white,
    warn,
    warnBg,
    // the darker warning colour on a light card, the bright one on a dark card
    warnText: ensureContrast(contrast(warn, warnBg) > contrast(warnInk, warnBg) ? warn : warnInk, warnBg, text, 4.5),
    font: t?.typography?.fonts?.base ?? FALLBACK.font,
    mono: t?.typography?.fonts?.mono ?? FALLBACK.mono
  };
};
var usePanel = () => panelLook(useTheme());

// src/kit-ui/sizes.ts
var TEXT = { tiny: 11, small: 12, body: 13, title: 14, map: 18, page: 22, board: 28 };
var CORNER = { small: 4, medium: 6, card: 10, frame: 14, pill: 999 };
var SPACE = { hair: 2, tiny: 4, small: 6, medium: 8, row: 10, card: 12, large: 16, section: 24, page: 48 };

// src/kit-ui/panel.tsx
var CSS_ID = "design-kit-panel-css";
var Css = ({ P }) => {
  const text = `
.dk-card button:focus-visible, .dk-card select:focus-visible, .dk-card input:focus-visible, .dk-card textarea:focus-visible { outline: 2px solid ${P.accentText}; outline-offset: 1px; }
.dk-card [data-dk-pick]:hover { background: ${P.well}; }
.dk-btn:hover:not(:disabled):not([aria-pressed="true"]) { color: ${P.accentText} !important; background: color-mix(in srgb, ${P.accent} 7%, transparent) !important; }
.dk-card select:hover:not(:disabled), .dk-card input:hover, .dk-card textarea:hover:not(:disabled) { border-color: ${P.accent} !important; }
`;
  useStyleTag(CSS_ID, text);
  return null;
};
var PAGE_MAX = 2e3;
var Page = ({ children }) => {
  const ref = React2.useRef(null);
  const [cards, setCards] = useState(1);
  useLayoutEffect2(() => {
    const el = ref.current;
    if (!el) return;
    const count = () => setCards(Math.max(1, el.querySelectorAll(":scope > .dk-card").length));
    count();
    const watch = new MutationObserver(count);
    watch.observe(el, { childList: true });
    return () => watch.disconnect();
  }, []);
  return /* @__PURE__ */ React2.createElement("div", { ref, style: { columnWidth: 360, columnCount: cards, columnGap: SPACE.card, padding: SPACE.card, maxWidth: PAGE_MAX, boxSizing: "border-box" } }, children);
};
var Section = ({
  title,
  icon,
  count,
  soon,
  children
}) => {
  const P = usePanel();
  const [folded, setFolded] = useState(false);
  const bodyId = React2.useId();
  const open = !soon && !folded;
  const quiet = { color: P.muted, fontWeight: 400 };
  return /* @__PURE__ */ React2.createElement(
    "section",
    {
      className: "dk-card",
      "aria-label": title,
      style: { margin: `0 0 ${SPACE.medium}px`, breakInside: "avoid", paddingBottom: open ? SPACE.tiny : 0, borderRadius: CORNER.card, background: P.card, overflow: "clip", color: P.text, fontFamily: P.font, opacity: soon ? 0.5 : 1 }
    },
    /* @__PURE__ */ React2.createElement(Css, { P }),
    /* @__PURE__ */ React2.createElement("div", { style: { display: "flex", alignItems: "center", gap: SPACE.medium, padding: open ? `${SPACE.row}px ${SPACE.card}px ${SPACE.small}px` : `${SPACE.row}px ${SPACE.card}px` } }, /* @__PURE__ */ React2.createElement(
      "button",
      {
        type: "button",
        disabled: soon,
        "aria-expanded": soon ? void 0 : open,
        "aria-controls": soon ? void 0 : bodyId,
        onClick: () => setFolded(!folded),
        style: { all: "unset", boxSizing: "border-box", flex: "1 1 auto", minWidth: 0, display: "flex", alignItems: "center", gap: SPACE.medium, minHeight: 24, cursor: soon ? "default" : "pointer", fontFamily: P.font, fontSize: TEXT.title, fontWeight: 500 }
      },
      /* @__PURE__ */ React2.createElement(KitIcon, { name: icon }),
      /* @__PURE__ */ React2.createElement("span", { style: { whiteSpace: "nowrap" } }, title),
      count !== void 0 ? /* @__PURE__ */ React2.createElement("span", { style: { ...quiet, whiteSpace: "nowrap" } }, "\xB7 ", count) : null,
      soon ? /* @__PURE__ */ React2.createElement("span", { style: { marginLeft: "auto", fontSize: TEXT.tiny, fontWeight: 700, lineHeight: "18px", padding: `0 ${SPACE.small}px`, borderRadius: CORNER.pill, border: `1px solid ${P.line}`, color: P.muted } }, "coming soon") : /* @__PURE__ */ React2.createElement("span", { style: { marginLeft: "auto", display: "inline-flex", color: P.muted, transform: open ? "rotate(90deg)" : "none" } }, /* @__PURE__ */ React2.createElement(KitIcon, { name: "chevRight" }))
    )),
    open ? /* @__PURE__ */ React2.createElement("div", { id: bodyId }, children) : null
  );
};
var Row = ({ label, hint, labelFor, note, stack, children }) => {
  const Name = labelFor ? "label" : "span";
  const P = usePanel();
  return /* @__PURE__ */ React2.createElement("div", { style: { padding: `${SPACE.row}px ${SPACE.card}px`, fontSize: TEXT.body } }, /* @__PURE__ */ React2.createElement("div", { style: { display: "flex", flexDirection: stack ? "column" : "row", alignItems: stack ? "stretch" : "center", gap: SPACE.medium } }, /* @__PURE__ */ React2.createElement("span", { style: { flex: "1 1 auto", minWidth: 0 } }, /* @__PURE__ */ React2.createElement(Name, { ...labelFor ? { htmlFor: labelFor } : {}, style: { cursor: labelFor ? "pointer" : void 0 } }, label), hint ? /* @__PURE__ */ React2.createElement("span", { style: { display: "block", fontSize: TEXT.small, lineHeight: "16px", color: P.muted } }, hint) : null), /* @__PURE__ */ React2.createElement("span", { style: { display: "flex", justifyContent: stack ? "flex-start" : "flex-end", flexWrap: "wrap", gap: SPACE.small, minWidth: 0 } }, children)), note ? /* @__PURE__ */ React2.createElement("span", { style: { display: "block", fontSize: TEXT.small, lineHeight: "16px", color: P.muted, marginTop: SPACE.tiny } }, note) : null);
};
var Segmented = ({
  items,
  current,
  pick,
  label,
  disabled,
  off
}) => {
  const P = usePanel();
  return /* @__PURE__ */ React2.createElement("div", { role: "group", "aria-label": label, "aria-disabled": disabled || void 0, style: { display: "inline-flex", background: P.well, border: `1px solid ${P.line}`, borderRadius: CORNER.pill, padding: SPACE.hair, opacity: disabled ? 0.5 : 1 } }, items.map(([key, title]) => {
    const on = current === key;
    const itemOff = disabled || Boolean(off?.includes(key));
    return /* @__PURE__ */ React2.createElement(
      "button",
      {
        key,
        type: "button",
        className: "dk-btn",
        "aria-pressed": on,
        disabled: itemOff,
        onClick: () => pick(key),
        style: {
          font: "inherit",
          fontSize: TEXT.body,
          fontWeight: 700,
          lineHeight: "20px",
          padding: `${SPACE.hair}px ${SPACE.medium}px`,
          borderRadius: CORNER.frame,
          border: "none",
          whiteSpace: "nowrap",
          cursor: itemOff ? "not-allowed" : "pointer",
          opacity: itemOff && !disabled ? 0.45 : 1,
          color: on ? P.text : P.segOff,
          background: on ? P.card : "transparent",
          boxShadow: on ? `0 0 0 1px ${P.accent} inset` : "none"
        }
      },
      title
    );
  }));
};
var INSET = SPACE.card;
var SELECT_WIDTH = 168;
var SelectBox = ({
  items,
  current,
  pick,
  label,
  id,
  disabled
}) => {
  const P = usePanel();
  return /* @__PURE__ */ React2.createElement("span", { style: { position: "relative", display: "inline-flex", flex: "0 1 auto", width: SELECT_WIDTH, minWidth: 0, maxWidth: "100%" } }, /* @__PURE__ */ React2.createElement(
    "select",
    {
      id,
      "aria-label": label,
      value: current,
      disabled,
      onChange: (e) => pick(e.target.value),
      style: {
        font: "inherit",
        fontSize: TEXT.body,
        fontWeight: 700,
        lineHeight: "20px",
        opacity: disabled ? 0.5 : 1,
        height: 32,
        padding: `0 ${INSET + 10 + INSET}px 0 ${INSET}px`,
        borderRadius: CORNER.small,
        border: `1px solid ${P.line}`,
        appearance: "none",
        WebkitAppearance: "none",
        backgroundColor: P.field,
        color: P.text,
        width: "100%",
        minWidth: 0,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        cursor: disabled ? "not-allowed" : "pointer"
      }
    },
    items.map(([key, title]) => /* @__PURE__ */ React2.createElement("option", { key, value: key }, title))
  ), /* @__PURE__ */ React2.createElement("span", { style: { position: "absolute", insetInlineEnd: SPACE.medium, top: "50%", marginTop: -7, display: "inline-flex", color: P.muted, pointerEvents: "none" } }, /* @__PURE__ */ React2.createElement(KitIcon, { name: "chevDown", size: 14 })));
};

// src/kit-ui/tabs.tsx
import React3, { useSyncExternalStore } from "react";
import { addons, types, useStorybookState } from "storybook/manager-api";
var TITLES = { kit: "Design kit", content: "Content", edit: "Edit" };
var tabId = (tab) => `${"storybook-design-kit"}/tab/${tab}`;
var store = globalThis.__designKitTabs ??= {
  parts: { kit: [], content: [], edit: [] },
  listeners: /* @__PURE__ */ new Set(),
  added: false
};
if (!store.registered) {
  store.registered = true;
  addons.register(`${"storybook-design-kit"}/tabs`, (api) => {
    store.api = api;
  });
}
var subscribe = (f) => {
  store.listeners.add(f);
  return () => void store.listeners.delete(f);
};
var useOnMap = () => {
  const { storyId = "", index } = useStorybookState();
  return Boolean(index?.[storyId]?.tags?.includes("kind:map"));
};
var Body = ({ tab, active }) => {
  const place = useOnMap() ? "map" : "screen";
  const parts = useSyncExternalStore(subscribe, () => store.parts[tab]).filter((p) => (p.on ?? place) === place);
  return /* @__PURE__ */ React3.createElement(Page, null, parts.map((p) => /* @__PURE__ */ React3.createElement(React3.Fragment, { key: p.id }, p.render(active))));
};
var Title = ({ tab }) => {
  const all = useSyncExternalStore(subscribe, () => store.counts);
  const selected = useStorybookState().selectedPanel === tabId(tab);
  const n = Object.entries(all ?? {}).reduce((sum, [k, v]) => k.startsWith(`${tab}|`) ? sum + v : sum, 0);
  return /* @__PURE__ */ React3.createElement("div", { style: { display: "flex", alignItems: "center", gap: SPACE.small } }, /* @__PURE__ */ React3.createElement("span", null, TITLES[tab]), n ? /* @__PURE__ */ React3.createElement(Badge, { compact: true, status: selected ? "active" : "neutral" }, n) : null);
};
var addToTab = (tab, part2) => {
  store.parts[tab] = [...store.parts[tab].filter((p) => p.id !== part2.id), part2].sort((a, b) => a.order - b.order);
  store.listeners.forEach((f) => f());
  if (store.added) return;
  store.added = true;
  for (const t of Object.keys(TITLES)) {
    addons.add(tabId(t), {
      type: types.PANEL,
      title: () => /* @__PURE__ */ React3.createElement(Title, { tab: t }),
      // hidden when none of its cards is for this page (Edit layout is only on a journey map)
      disabled: () => {
        const place = store.api?.getCurrentStoryData()?.tags?.includes("kind:map") ? "map" : "screen";
        return !store.parts[t].some((p) => (p.on ?? place) === place);
      },
      render: ({ active }) => /* @__PURE__ */ React3.createElement(AddonPanel, { active: Boolean(active) }, /* @__PURE__ */ React3.createElement(Body, { tab: t, active: Boolean(active) }))
    });
  }
  const ours = new Set(Object.keys(TITLES).map(tabId));
  const panels = addons.getElements(types.PANEL);
  for (const id of Object.keys(panels).filter((id2) => !ours.has(id2))) {
    const entry = panels[id];
    delete panels[id];
    panels[id] = entry;
  }
};

// src/products/mode/shared.ts
var G_THEME = "modeTheme";
var G_CONTRAST = "modeContrast";
var EVT_HOST = `${"storybook-design-kit"}/mode/host`;

// src/products/mode/manager.tsx
var ADDON_ID = `${"storybook-design-kit"}/mode`;
var THEMES = [
  ["light", "Light"],
  ["dark", "Dark"],
  ["dim", "Dark dimmed"]
];
var CONTRASTS = [
  ["normal", "Normal"],
  ["high", "High"]
];
var FROM_APP = "From the app";
var FROM_KIT = "Made by the kit, not in the app";
var Card = () => {
  const [globals, updateGlobals] = useGlobals();
  const [info, setInfo] = useState2({ host: null, rough: true });
  useChannel({ [EVT_HOST]: (d) => setInfo(d) });
  const { host, rough, system } = info;
  const ownGlobal = host?.via === "global" ? host : null;
  const picked = String(globals[G_THEME] ?? "app");
  const theme = ownGlobal ? globals[ownGlobal.global] === ownGlobal.values.dark ? "dark" : "light" : picked !== "app" ? picked : info.dark ? "dark" : "light";
  const ownContrast = ownGlobal?.contrast;
  const contrast2 = ownContrast ? globals[ownContrast.global] === ownContrast.values.high ? "high" : "normal" : String(globals[G_CONTRAST] ?? "normal");
  const contrastOff = !ownContrast && (host !== null && theme === "dark" || !host && !rough);
  const pickTheme = (v) => {
    if (ownGlobal) updateGlobals({ [ownGlobal.global]: v === "dark" ? ownGlobal.values.dark : ownGlobal.values.light, ...v === "dark" && !ownContrast ? { [G_CONTRAST]: "normal" } : {} });
    else updateGlobals({ [G_THEME]: v, ...host && v === "dark" ? { [G_CONTRAST]: "normal" } : {} });
  };
  const pickContrast = (v) => {
    if (ownContrast) updateGlobals({ [ownContrast.global]: ownContrast.values[v === "high" ? "high" : "normal"] });
    else updateGlobals({ [G_CONTRAST]: v });
  };
  return /* @__PURE__ */ React4.createElement(Section, { title: "Mode", icon: "contrast" }, system ? /* @__PURE__ */ React4.createElement(Row, { label: "Design system", hint: FROM_APP, labelFor: "kit-mode-system" }, /* @__PURE__ */ React4.createElement(
    SelectBox,
    {
      id: "kit-mode-system",
      label: "Design system",
      items: system.options.map((o) => [o.value, o.title]),
      current: String(globals[system.global] ?? system.options[0]?.value ?? ""),
      pick: (v) => updateGlobals({ [system.global]: v })
    }
  )) : null, /* @__PURE__ */ React4.createElement(Row, { label: "Theme", hint: host ? FROM_APP : rough ? FROM_KIT : void 0, note: !host && !rough ? "No colours to swap on this screen" : void 0 }, /* @__PURE__ */ React4.createElement(Segmented, { label: "Theme", items: host ? THEMES.slice(0, 2) : THEMES, current: theme, pick: pickTheme, disabled: !host && !rough })), /* @__PURE__ */ React4.createElement(Row, { label: "Contrast", hint: ownContrast ? FROM_APP : contrastOff ? void 0 : FROM_KIT, note: host && !ownContrast && theme === "dark" ? "Works on the app's light theme" : void 0 }, /* @__PURE__ */ React4.createElement(Segmented, { label: "Contrast", items: CONTRASTS, current: contrast2, pick: pickContrast, disabled: contrastOff })));
};
addons2.register(ADDON_ID, () => {
  addToTab("kit", { id: "mode", order: 20, render: () => /* @__PURE__ */ React4.createElement(Card, null) });
});
