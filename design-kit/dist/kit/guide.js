// src/kit/guide.tsx
import React6, { useEffect, useState as useState2 } from "react";
import { addons as addons3, types as types3, useStorybookApi, useStorybookState as useStorybookState2 } from "storybook/manager-api";
import { Route } from "storybook/internal/router";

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
var Muted = ({ children, small }) => {
  const P = usePanel();
  return /* @__PURE__ */ React2.createElement("span", { style: { fontSize: small ? TEXT.small : TEXT.body, lineHeight: small ? "16px" : "18px", color: P.muted, overflowWrap: "anywhere" } }, children);
};
var INSET = SPACE.card;

// src/kit-ui/toolbar.tsx
import React4 from "react";
import { addons, types } from "storybook/manager-api";

// src/kit-ui/tip.tsx
import React3 from "react";
var Tip = ({ text, children }) => /* @__PURE__ */ React3.createElement(TooltipProvider, { tooltip: /* @__PURE__ */ React3.createElement(TooltipNote, { note: text }) }, children);

// src/kit-ui/toolbar.tsx
var CLUSTER_BASE = { start: 100, view: 200, check: 300, try: 400, right: 500 };
var TOOLBAR_ATTR = "data-dk-tb";
var CSS_ID = "design-kit-toolbar-css";
var Css = ({ P }) => {
  const text = `
[${TOOLBAR_ATTR}] { display: inline-flex; align-items: center; align-self: center; height: 28px; }
[${TOOLBAR_ATTR}]:empty { display: none; }
[${TOOLBAR_ATTR}="start"]::before, [${TOOLBAR_ATTR}="right"][data-dk-first]::before { content: ''; display: inline-block; width: 1px; height: 20px; margin: 0 ${SPACE.small}px 0 ${SPACE.hair}px; background: ${P.line}; }
.dk-tb-btn:hover:not(:disabled) { color: ${P.accentText}; background: color-mix(in srgb, ${P.accent} 7%, transparent); }
.dk-tb-btn:focus-visible { outline: 2px solid ${P.accentText}; outline-offset: -2px; }
`;
  useStyleTag(CSS_ID, text);
  return null;
};
var ToolbarButton = ({
  label,
  pressed,
  disabled,
  onClick,
  children
}) => {
  const P = usePanel();
  return /* @__PURE__ */ React4.createElement(Tip, { text: label }, /* @__PURE__ */ React4.createElement(
    "button",
    {
      type: "button",
      className: "dk-tb-btn",
      "aria-label": label,
      "aria-pressed": pressed,
      disabled,
      onClick,
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        height: 28,
        minWidth: 28,
        padding: `0 ${SPACE.small}px`,
        border: 0,
        borderRadius: CORNER.small,
        background: pressed ? `color-mix(in srgb, ${P.accent} 7%, transparent)` : "transparent",
        color: pressed ? P.accentText : P.muted,
        opacity: disabled ? 0.45 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
        fontFamily: P.font
      }
    },
    children
  ));
};
var ToolbarIcon = ({ paths }) => /* @__PURE__ */ React4.createElement("svg", { viewBox: "0 0 24 24", width: 14, height: 14, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false" }, paths.map((d) => /* @__PURE__ */ React4.createElement("path", { key: d, d })));
var rightPlaces = () => {
  const g = globalThis;
  return g.__designKitRightPlaces ??= /* @__PURE__ */ new Set();
};
var addKitTool = (id, item) => {
  if (item.cluster === "right") rightPlaces().add(item.place ?? 0);
  addons.add(id, {
    type: item.cluster === "right" ? types.TOOLEXTRA : types.TOOL,
    title: item.title,
    match: item.match ?? (({ viewMode }) => viewMode === "story"),
    render: () => /* @__PURE__ */ React4.createElement(ToolbarItem, { cluster: item.cluster, place: item.place }, item.render())
  });
};
var ToolbarItem = ({ cluster, place = 0, children }) => {
  const P = usePanel();
  return /* @__PURE__ */ React4.createElement(
    "span",
    {
      ...{ [TOOLBAR_ATTR]: cluster },
      ...cluster === "right" && place === Math.min(...rightPlaces()) ? { "data-dk-first": "" } : {},
      style: { order: CLUSTER_BASE[cluster] + place }
    },
    /* @__PURE__ */ React4.createElement(Css, { P }),
    children
  );
};

// src/kit-ui/tabs.tsx
import React5, { useSyncExternalStore } from "react";
import { addons as addons2, types as types2, useStorybookState } from "storybook/manager-api";
var tabId = (tab) => `${"storybook-design-kit"}/tab/${tab}`;
var store = globalThis.__designKitTabs ??= {
  parts: { kit: [], content: [], edit: [] },
  listeners: /* @__PURE__ */ new Set(),
  added: false
};
if (!store.registered) {
  store.registered = true;
  addons2.register(`${"storybook-design-kit"}/tabs`, (api) => {
    store.api = api;
  });
}

// src/kit/guide.tsx
var PAGE_ID = `${"storybook-design-kit"}/guide`;
var PAGE_URL = "/design-kit/guide";
var DEV = globalThis.CONFIG_TYPE !== "PRODUCTION";
var on = () => new Set((globalThis.__designKitOn ?? []).map(String));
var PLACES = [
  {
    label: "Top bar",
    rows: [
      { product: "screenSizes", icon: "devices", title: "3 sizes", text: "Phone, tablet and desktop side by side.", globals: "screenThree:on" },
      { product: "screenSizes", icon: "zoomIn", title: "Zoom", text: "Zoom in and out on a sized screen: Cmd + scroll, or the zoom box in the top bar.", globals: "screenSize:phone" },
      { product: "layoutGuides", icon: "frame", title: "Layout guides", text: "The screen's margins, top and bottom padding and content column, read from the app's CSS.", globals: "layoutGuides:on" },
      { product: "reviewMode", icon: "construction", title: "Hide work in progress", text: "Shows only finished screens. One click shows the rest again.", globals: "reviewMode:on" },
      { product: "journey", icon: "pointer", title: "Click-through", text: "Buttons and links on a screen open the screen they lead to, like the real app. \u2039 Back goes back.", globals: "clickThrough:on" },
      { product: "share", icon: "qrCode", title: "Share (QR code, Embed link)", text: "Open this screen on your phone, or put it inside another page." }
    ]
  },
  {
    label: "Add-ons panel: Design kit tab",
    rows: [
      { product: "screenSizes", icon: "phone", title: "Screen size", text: "Native app or web, phone, tablet or desktop, portrait or landscape, frame on or off.", globals: "screenSize:phone;screenFrame:on", panel: "kit" },
      { product: "accessibility", icon: "eye", title: "Simulate", text: "See the screen as others do: colour blindness, bigger text, the smallest screen, inverted or forced colours, text spacing, reduced motion.", globals: "vision:deuteranopia", panel: "kit" },
      { product: "accessibility", icon: "scan", title: "Highlight on the screen", text: "Marks on the screen: tap targets under 44 px, the keyboard order, and what shows no focus ring.", globals: "focusOrder:on", panel: "kit" },
      { product: "accessibility", icon: "a11y", title: "Accessibility issues", text: "The kit's own accessibility checks on this screen, numbered on a list and on the screen.", panel: "kit" },
      { product: "mode", icon: "contrast", title: "Mode", text: "Light, dark and high contrast: the app's own when it has them, else a rough look from its own colours.", globals: "modeTheme:dark", panel: "kit" },
      { product: "designCheck", icon: "palette", title: "Off the design system", text: "What on the screen isn't from the app's design system (a tokens file, Tailwind, CSS variables).", panel: "kit" }
    ]
  },
  {
    label: "Add-ons panel: Content tab",
    rows: [
      { product: "content", icon: "globe", title: "Test the text", text: "Longer text, pretend scripts (not real languages) and Eastern digits, to see what breaks.", globals: "pretendLength:long", panel: "content" }
    ]
  },
  {
    label: "Side menu: journey maps",
    rows: [
      { product: "journey", icon: "map", title: "Journey maps", text: "The app's journeys drawn as a map of its screens and the links between them, read from the code. A map is a story tagged kind:map.", map: true }
    ]
  },
  {
    label: "Add-ons panel: Edit tab",
    rows: [
      { product: "edit", icon: "squarePen", title: "Edit mode", text: "Double-click a text on the screen and type. Also text sizes, colours, spacing and notes. Saved into the code.", panel: "edit" },
      { product: "journey", icon: "move", title: "Edit journeys layout", text: "On a journey map: move screens and lines. Saved into the project's files.", map: true, panel: "edit" }
    ]
  }
];
var Guide = () => {
  const P = usePanel();
  const state = useStorybookState2();
  const entries = Object.values(state.index ?? {}).filter((e) => e.type === "story");
  const review = globalThis.__designKitReviewMode;
  const wip = (e) => (review?.tags ?? ["wip"]).some((t) => e.tags?.includes(t)) && !(review?.keepTags ?? []).some((t) => e.tags?.includes(t));
  const screen = entries.find((e) => !e.tags?.includes("kind:map") && !wip(e))?.id;
  const map = entries.find((e) => e.tags?.includes("kind:map") && e.tags?.some((t) => t.startsWith("journey:")))?.id ?? entries.find((e) => e.tags?.includes("kind:map"))?.id;
  const live = on();
  const tryIt = (r) => {
    const id = r.map ? map : screen;
    if (!id) return;
    const g = r.globals ? `&globals=${r.globals}` : "";
    const panel = r.panel ? `&addonPanel=${encodeURIComponent(tabId(r.panel))}` : "";
    window.location.assign(`${window.location.pathname}?path=/story/${id}${g}${panel}`);
  };
  const places = PLACES.map((p) => ({ ...p, rows: p.rows.filter((r) => live.has(r.product)) })).filter((p) => p.rows.length);
  const link = { all: "unset", cursor: "pointer", color: P.accentText, fontWeight: 600, fontSize: TEXT.body, whiteSpace: "nowrap" };
  return /* @__PURE__ */ React6.createElement("main", { "aria-label": "Design kit guide", style: { height: "100%", overflow: "auto", background: P.well, color: P.text, fontFamily: P.font } }, /* @__PURE__ */ React6.createElement("div", { style: { maxWidth: 760, margin: "0 auto", padding: `${SPACE.section}px ${SPACE.section}px ${SPACE.page}px` } }, /* @__PURE__ */ React6.createElement("h1", { style: { margin: `0 0 ${SPACE.small}px`, fontSize: TEXT.page, fontWeight: 700 } }, "Design kit"), /* @__PURE__ */ React6.createElement("p", { style: { margin: `0 0 ${SPACE.section}px`, color: P.muted, fontSize: TEXT.title, lineHeight: 1.5 } }, "The design kit adds design tools to this Storybook. Storybook's own parts stay as they are. Only the tools switched on in this project are listed."), places.length === 0 ? /* @__PURE__ */ React6.createElement(Muted, null, "No design kit tools are switched on in this project.") : null, places.map((p) => /* @__PURE__ */ React6.createElement("section", { key: p.label, "aria-label": p.label, style: { margin: `0 0 ${SPACE.large}px`, borderRadius: CORNER.card, background: P.card, overflow: "clip" } }, /* @__PURE__ */ React6.createElement("h2", { style: { margin: 0, padding: `${SPACE.card}px ${SPACE.large}px ${SPACE.medium}px`, fontSize: TEXT.body, fontWeight: 600, color: P.muted } }, p.label), /* @__PURE__ */ React6.createElement("ul", { role: "list", style: { listStyle: "none", margin: 0, padding: 0 } }, p.rows.map((r, i) => {
    const canTry = Boolean(r.globals || r.panel || r.map) && Boolean(r.map ? map : screen) && (r.panel !== "edit" || DEV);
    return /* @__PURE__ */ React6.createElement("li", { key: r.title, style: { display: "grid", gridTemplateColumns: "1fr auto", gap: SPACE.card, alignItems: "center", padding: `${SPACE.row}px ${SPACE.large}px`, borderTop: i ? `1px solid ${P.rowLine}` : "none" } }, /* @__PURE__ */ React6.createElement("div", null, /* @__PURE__ */ React6.createElement("h3", { style: { display: "flex", alignItems: "center", gap: SPACE.medium, margin: `0 0 ${SPACE.hair}px`, fontSize: TEXT.title, fontWeight: 500 } }, /* @__PURE__ */ React6.createElement(KitIcon, { name: r.icon }), r.title), /* @__PURE__ */ React6.createElement("p", { style: { margin: 0, paddingLeft: SPACE.section, color: P.muted, fontSize: TEXT.body, lineHeight: 1.45 } }, r.text)), canTry ? /* @__PURE__ */ React6.createElement("button", { type: "button", style: link, onClick: () => tryIt(r) }, "Try it \u203A") : /* @__PURE__ */ React6.createElement("span", null));
  }))))));
};
addons3.register(PAGE_ID, () => {
  addons3.add(PAGE_ID, {
    type: types3.experimental_PAGE,
    url: PAGE_URL,
    title: "Design kit guide",
    render: () => /* @__PURE__ */ React6.createElement(Route, { path: PAGE_URL, startsWith: true }, /* @__PURE__ */ React6.createElement(Guide, null))
  });
});
var GuideButton = () => {
  const api = useStorybookApi();
  const [here, setHere] = useState2(false);
  const state = useStorybookState2();
  useEffect(() => setHere(Boolean(state.path?.startsWith(PAGE_URL))), [state.path]);
  return /* @__PURE__ */ React6.createElement(ToolbarButton, { label: "Design kit guide", pressed: here, onClick: () => api.navigate(PAGE_URL) }, /* @__PURE__ */ React6.createElement(ToolbarIcon, { paths: KIT_ICONS.book }));
};
addKitTool(`${"storybook-design-kit"}/guide-button`, { title: "Design kit guide", cluster: "right", place: 9, render: () => /* @__PURE__ */ React6.createElement(GuideButton, null), match: () => true });
