// src/products/journey/manager.tsx
import React11, { useCallback as useCallback2, useEffect as useEffect5, useLayoutEffect as useLayoutEffect4, useMemo, useRef as useRef3, useState as useState7 } from "react";
import { addons as addons4, types as types3, useChannel as useChannel3, useGlobals as useGlobals3, useParameter as useParameter2, useStorybookApi as useStorybookApi2, useStorybookState as useStorybookState2 } from "storybook/manager-api";
import { FORCE_REMOUNT as FORCE_REMOUNT2 } from "storybook/internal/core-events";

// src/kit-ui/colours.ts
var KIT = {
  /** Storybook's own Background choices, when the project sets none. Light is the canvas until another is picked. */
  backgrounds: { light: { value: "#F8F8F8" }, dark: { value: "#333333" } },
  /** Text and marks drawn on the light canvas (breakpoint numbers, 3 sizes names). */
  inkLight: "#2E3438",
  /** The drag grips on a custom size's screen edges, in a light host. */
  gripLight: "#4A5560",
  /** Journeys map on a light canvas. On a dark one it takes the theme's colours. */
  map: {
    frame: "#FFFFFF",
    ink: "#2B2622",
    main: "#8A8580",
    back: "#B9B3AC",
    card: "#2B2622",
    cardSub: "#E8E2DB",
    shadow: "0 0 0 3px #FFFFFF, 0 6px 22px rgba(43, 38, 34, 0.18)",
    shadowDark: "0 2px 8px rgba(0, 0, 0, 0.45)",
    lift: "0 1px 3px rgba(43, 38, 34, 0.25)",
    /** Lines from a state, one colour each. */
    paths: ["#12675F", "#A84B0F", "#7A5600"],
    /** "Updating…" on an older picture. */
    updatingBg: "#FFF3E0",
    updatingInk: "#6B3D00"
  },
  /** The journey map's cards that are no screen: one colour for each kind. */
  cards: { start: "#7FD1AE", end: "#B9B3AC", outside: "#9CC3E6", decision: "#F2C261", none: "#C9C4BE", note: "#F4D94F", problem: "#F29A8E", other: "#C3A9F0" },
  /** Click-through: the short note over a screen (light or dark, the opposite of the screen behind it) and the Back chip. */
  click: { toastDark: "#1A1A1A", toastLight: "#F2F2F2", chipBg: "#FFFFFF", chipLine: "#767676", chipInk: "#1A1A1A", shadow: "rgba(0, 0, 0, 0.3)" },
  /** Layout guides over a screen: margins and padding (pink), the space outside a capped content column (blue), the label. */
  guides: { line: "#D6007A", tint: "rgba(214, 0, 122, 0.13)", cap: "#1F6FEB", capTint: "rgba(31, 111, 235, 0.08)", labelBg: "rgba(26, 26, 26, 0.9)", labelInk: "#FFFFFF" },
  /** Edit mode's notes: the numbered pins on a screen. */
  note: { pin: "#B45309", done: "#6B7280", text: "#FFFFFF", ring: "#FFFFFF" },
  /** Storybook's own outline blue, round the component under the pointer in Edit mode. */
  outline: "#2980B9",
  /** The edit band across the top while editing. */
  band: { bg: "#16213E", text: "#F2F5FB", quiet: "#B9C4DC", line: "#34446E", accent: "#8FB4FF", focus: "#FFFFFF" },
  /** Screen sizes: the drawn device round a sized screen (shell, bars, browser, keyboard). */
  device: {
    shell: "#1A1A1A",
    camera: "#000000",
    screen: "#FFFFFF",
    windowDot: "rgba(128, 128, 128, 0.55)",
    light: {
      ink: "#1A1A1A",
      bar: "#FFFFFF",
      browser: { bg: "#F1F3F4", pill: "#E3E6E9", ink: "#5F6368", text: "#3C3B3A", line: "#D6D4D2", strip: "#E3E6E9", tab: "#FFFFFF" },
      window: { bg: "#DEE1E6", edge: "#C8CBD0", pill: "#FFFFFF", text: "#3C4043" },
      keys: { bg: "#D3D6DC", key: "#FFFFFF", fn: "#AEB3BC", text: "#1A1A1A" },
      unframed: "0 0 0 1px rgba(0, 0, 0, 0.14), 0 8px 28px rgba(0, 0, 0, 0.18)",
      desktop: "0 0 0 1px #B8BCC2, 0 14px 44px rgba(0, 0, 0, 0.28)",
      phone: "0 14px 44px rgba(0, 0, 0, 0.35)"
    },
    dark: {
      ink: "#F2F2F2",
      bar: "#121214",
      browser: { bg: "#1F1F22", pill: "rgba(255, 255, 255, 0.16)", ink: "#E8EAED", text: "#E8EAED", line: "rgba(255, 255, 255, 0.12)", strip: "rgba(0, 0, 0, 0.28)", tab: "rgba(255, 255, 255, 0.16)" },
      window: { bg: "#1C1C1E", edge: "#000000", pill: "#2B2B2E", text: "#C8CBD0" },
      keys: { bg: "#2A2A2C", key: "#5B5B5F", fn: "#3D3D40", text: "#F2F2F2" },
      unframed: "0 0 0 1px rgba(255, 255, 255, 0.18), 0 8px 28px rgba(0, 0, 0, 0.18)",
      desktop: "0 0 0 1px #000000, 0 14px 44px rgba(0, 0, 0, 0.28)",
      phone: "0 0 0 1px rgba(255, 255, 255, 0.16), 0 14px 44px rgba(0, 0, 0, 0.35)"
    }
  },
  /** A small menu floating over the board. */
  menuShadow: "0 4px 16px rgba(0, 0, 0, 0.35)",
  /** Accessibility: the marks drawn on the screen. */
  a11y: {
    /** A problem outlined on the screen (tap target too small, no focus ring, can't reach), with white words on its label. */
    problem: "#BD0032",
    problemText: "#FFFFFF",
    /** Focus order: the dashed line and the numbered badge's ring and number; the badge is white. */
    focusInk: "#1F2937",
    focusBadge: "#FFFFFF",
    /** Forced colours (an approximation of a high-contrast palette): page, text, links, disabled, focus. */
    forced: { bg: "#000000", text: "#FFFFFF", link: "#FFFF00", disabled: "#3FF23F", focus: "#1AEBFF" }
  },
  /** Design check: an issue outlined on the screen, with white words on its tag (violet: apart from Accessibility's red). */
  design: { issue: "#6D28D9", issueText: "#FFFFFF" },
  /** Review mode: the note shown in place of a story. */
  noteBg: "#FFFFFF",
  noteInk: "#1A1A1A"
};

// src/kit-ui/background.ts
import { useGlobals, useParameter } from "storybook/manager-api";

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
var part = (v, whole2) => {
  const t = (v ?? "").trim();
  return t.endsWith("%") ? Number(t.slice(0, -1)) / 100 * whole2 : Number(t);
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
var panelOn = (P, canvas) => {
  const dark = contrast(canvas, FALLBACK.white) >= 3;
  const look = panelLook({
    background: { app: canvas, content: dark ? mix(canvas, "white", 0.08) : FALLBACK.white },
    color: { defaultText: dark ? FALLBACK.white : FALLBACK.text, secondary: P.accent },
    appBorderColor: dark ? mix(canvas, "white", 0.25) : FALLBACK.border
  });
  return { ...look, well: canvas, font: P.font, mono: P.mono };
};
var usePanel = () => panelLook(useTheme());

// src/kit-ui/background.ts
var useBackground = () => {
  const [globals] = useGlobals();
  const options = useParameter("backgrounds", void 0)?.options ?? KIT.backgrounds;
  const picked = globals.backgrounds;
  return (options[(typeof picked === "string" ? picked : picked?.value) ?? ""] ?? options.light ?? KIT.backgrounds.light).value;
};
var useCanvasPanel = () => {
  return panelOn(usePanel(), useBackground());
};

// src/kit-ui/look.ts
var dotOn = (ink, dark) => `color-mix(in srgb, ${ink} ${dark ? 18 : 12}%, transparent)`;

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

// src/kit-ui/sizes.ts
var TEXT = { tiny: 11, small: 12, body: 13, title: 14, map: 18, page: 22, board: 28 };
var CORNER = { small: 4, medium: 6, card: 10, frame: 14, pill: 999 };
var SPACE = { hair: 2, tiny: 4, small: 6, medium: 8, row: 10, card: 12, large: 16, section: 24, page: 48 };
var DOT_GAP = 24;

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
var Muted = ({ children, small }) => {
  const P = usePanel();
  return /* @__PURE__ */ React2.createElement("span", { style: { fontSize: small ? TEXT.small : TEXT.body, lineHeight: small ? "16px" : "18px", color: P.muted, overflowWrap: "anywhere" } }, children);
};
var Row = ({ label, hint, labelFor, note, stack, children }) => {
  const Name = labelFor ? "label" : "span";
  const P = usePanel();
  return /* @__PURE__ */ React2.createElement("div", { style: { padding: `${SPACE.row}px ${SPACE.card}px`, fontSize: TEXT.body } }, /* @__PURE__ */ React2.createElement("div", { style: { display: "flex", flexDirection: stack ? "column" : "row", alignItems: stack ? "stretch" : "center", gap: SPACE.medium } }, /* @__PURE__ */ React2.createElement("span", { style: { flex: "1 1 auto", minWidth: 0 } }, /* @__PURE__ */ React2.createElement(Name, { ...labelFor ? { htmlFor: labelFor } : {}, style: { cursor: labelFor ? "pointer" : void 0 } }, label), hint ? /* @__PURE__ */ React2.createElement("span", { style: { display: "block", fontSize: TEXT.small, lineHeight: "16px", color: P.muted } }, hint) : null), /* @__PURE__ */ React2.createElement("span", { style: { display: "flex", justifyContent: stack ? "flex-start" : "flex-end", flexWrap: "wrap", gap: SPACE.small, minWidth: 0 } }, children)), note ? /* @__PURE__ */ React2.createElement("span", { style: { display: "block", fontSize: TEXT.small, lineHeight: "16px", color: P.muted, marginTop: SPACE.tiny } }, note) : null);
};
var INSET = SPACE.card;
var Switch = ({ label, on, set, id, disabled }) => {
  const P = usePanel();
  return /* @__PURE__ */ React2.createElement(
    "button",
    {
      id,
      type: "button",
      role: "switch",
      "aria-checked": on,
      "aria-label": label,
      disabled,
      onClick: () => set(!on),
      style: { position: "relative", width: 34, height: 18, borderRadius: CORNER.pill, border: "none", background: on ? P.accent : P.line, cursor: disabled ? "not-allowed" : "pointer", padding: 0, flex: "none", opacity: disabled ? 0.5 : 1 }
    },
    /* @__PURE__ */ React2.createElement("span", { style: { position: "absolute", top: 2, left: on ? 18 : 2, width: 14, height: 14, borderRadius: CORNER.pill, background: on ? P.onAccent : P.muted } })
  );
};
var SwitchRow = ({
  label,
  hint,
  note,
  on,
  set,
  disabled
}) => {
  const id = React2.useId();
  return /* @__PURE__ */ React2.createElement(Row, { label, hint, note, labelFor: disabled ? void 0 : id }, /* @__PURE__ */ React2.createElement(Switch, { id, label, on, set, disabled }));
};
var MenuButton = ({ text, label, children }) => {
  const P = usePanel();
  return /* @__PURE__ */ React2.createElement(PopoverProvider, { ariaLabel: label, placement: "bottom-end", padding: SPACE.large, popover: /* @__PURE__ */ React2.createElement(React2.Fragment, null, children) }, /* @__PURE__ */ React2.createElement(
    "button",
    {
      type: "button",
      className: "dk-btn",
      style: { display: "inline-flex", gap: SPACE.small, alignItems: "center", font: "inherit", fontFamily: P.font, fontSize: TEXT.body, fontWeight: 700, lineHeight: "20px", padding: `${SPACE.small}px ${SPACE.card}px`, color: P.text, background: P.card, border: `1px solid ${P.line}`, borderRadius: CORNER.pill, cursor: "pointer" }
    },
    text,
    /* @__PURE__ */ React2.createElement(KitIcon, { name: "chevDown", size: 14 })
  ));
};
var CheckRow = ({ label, on, set }) => {
  const P = usePanel();
  return /* @__PURE__ */ React2.createElement("label", { style: { display: "flex", gap: SPACE.medium, alignItems: "center", padding: `${SPACE.tiny}px 0`, color: P.text, fontSize: TEXT.body, lineHeight: "20px", cursor: "pointer" } }, /* @__PURE__ */ React2.createElement("input", { type: "checkbox", checked: on, onChange: (e) => set(e.target.checked), style: { flex: "none", width: 16, height: 16, margin: 0, accentColor: P.accent } }), label);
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

// src/products/journey/shared.ts
var EVT_REQUEST = "design-kit/journey/request";
var EVT_MODEL = "design-kit/journey/model";
var EVT_PIC_ASK = "design-kit/journey/pictures/ask";
var EVT_PIC = "design-kit/journey/pictures/one";
var picKey = (s) => `${s.id}|${s.w}x${s.h}|${s.globals}`;
var EVT_LAYOUT_GET = "design-kit/journey/layout/get";
var EVT_LAYOUT_SAVE = "design-kit/journey/layout/save";
var EVT_LAYOUT = "design-kit/journey/layout/answer";
var EVT_CLICK_ASK = "design-kit/journey/click/ask";
var EVT_CLICK_DATA = "design-kit/journey/click/data";
var EVT_CLICK_TRAIL = "design-kit/journey/click/trail";
var G_CLICK = "clickThrough";
var PUBLISHED_DIR = "design-kit-journeys";

// src/products/journey/map/index-entries.ts
var MAP_TAG = "kind:map";
var indexOf = (index) => Object.values(index ?? {}).flatMap((e) => {
  const x = e;
  return x.type === "story" && !x.refId && x.importPath && x.exportName && !x.tags?.includes(MAP_TAG) ? [{ type: "story", id: x.id, title: x.title, name: x.name, exportName: x.exportName, importPath: x.importPath }] : [];
});

// src/products/journey/click/manager.tsx
import React6 from "react";
import { addons as addons3, useGlobals as useGlobals2, useStorybookApi } from "storybook/manager-api";

// src/kit-ui/toolbar.tsx
import React5 from "react";
import { addons as addons2, types as types2 } from "storybook/manager-api";

// src/kit-ui/tip.tsx
import React4 from "react";
var Tip = ({ text, children }) => /* @__PURE__ */ React4.createElement(TooltipProvider, { tooltip: /* @__PURE__ */ React4.createElement(TooltipNote, { note: text }) }, children);
var PointerTip = ({ show }) => {
  const [tip, setTip] = React4.useState(null);
  show.current = (text, at2) => setTip(text && at2 ? { text, x: at2.clientX, y: at2.clientY } : null);
  if (!tip) return null;
  const left = tip.x > window.innerWidth / 2;
  return /* @__PURE__ */ React4.createElement("div", { role: "tooltip", style: { position: "fixed", zIndex: 20, pointerEvents: "none", top: tip.y + SPACE.large, ...left ? { right: window.innerWidth - tip.x } : { left: tip.x + SPACE.small } } }, /* @__PURE__ */ React4.createElement(TooltipNote, { note: tip.text }));
};
var ListTip = ({ lines: lines2, children }) => {
  const [hover, setHover] = React4.useState(false);
  const [kept, setKept] = React4.useState(false);
  React4.useEffect(() => {
    if (!kept) return;
    const close = (e) => {
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        e.stopPropagation();
      }
      setKept(false);
    };
    window.addEventListener("pointerdown", close, true);
    window.addEventListener("keydown", close, true);
    return () => {
      window.removeEventListener("pointerdown", close, true);
      window.removeEventListener("keydown", close, true);
    };
  }, [kept]);
  return /* @__PURE__ */ React4.createElement(TooltipProvider, { visible: hover || kept, onVisibleChange: setHover, tooltip: /* @__PURE__ */ React4.createElement(Popover, { hasChrome: true, padding: SPACE.large }, /* @__PURE__ */ React4.createElement("div", { style: { display: "grid", gap: SPACE.small, maxWidth: 320, fontSize: TEXT.body, lineHeight: "20px", whiteSpace: "pre-line" } }, lines2.map((l) => {
    const [text, n] = typeof l === "string" ? [l] : l;
    return /* @__PURE__ */ React4.createElement("div", { key: text, style: { display: "flex", justifyContent: "space-between", gap: SPACE.large } }, /* @__PURE__ */ React4.createElement("span", null, text), n === void 0 ? null : /* @__PURE__ */ React4.createElement("b", null, n));
  }))) }, React4.cloneElement(children, { onClick: () => setKept(true) }));
};

// src/kit-ui/toolbar.tsx
var CLUSTER_BASE = { start: 100, view: 200, check: 300, try: 400, right: 500 };
var PLACE = {
  threeSizes: 1,
  zoom: 2,
  layoutGuides: 1,
  checkKey: 2,
  hideWip: 3,
  clickThrough: 1,
  editMode: 1,
  share: 2
};
var TOOLBAR_ATTR = "data-dk-tb";
var CSS_ID2 = "design-kit-toolbar-css";
var Css2 = ({ P }) => {
  const text = `
[${TOOLBAR_ATTR}] { display: inline-flex; align-items: center; align-self: center; height: 28px; }
[${TOOLBAR_ATTR}]:empty { display: none; }
[${TOOLBAR_ATTR}="start"]::before, [${TOOLBAR_ATTR}="right"][data-dk-first]::before { content: ''; display: inline-block; width: 1px; height: 20px; margin: 0 ${SPACE.small}px 0 ${SPACE.hair}px; background: ${P.line}; }
.dk-tb-btn:hover:not(:disabled) { color: ${P.accentText}; background: color-mix(in srgb, ${P.accent} 7%, transparent); }
.dk-tb-btn:focus-visible { outline: 2px solid ${P.accentText}; outline-offset: -2px; }
`;
  useStyleTag(CSS_ID2, text);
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
  return /* @__PURE__ */ React5.createElement(Tip, { text: label }, /* @__PURE__ */ React5.createElement(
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
var ToolbarIcon = ({ paths }) => /* @__PURE__ */ React5.createElement("svg", { viewBox: "0 0 24 24", width: 14, height: 14, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false" }, paths.map((d) => /* @__PURE__ */ React5.createElement("path", { key: d, d })));
var rightPlaces = () => {
  const g2 = globalThis;
  return g2.__designKitRightPlaces ??= /* @__PURE__ */ new Set();
};
var addKitTool = (id, item) => {
  if (item.cluster === "right") rightPlaces().add(item.place ?? 0);
  addons2.add(id, {
    type: item.cluster === "right" ? types2.TOOLEXTRA : types2.TOOL,
    title: item.title,
    match: item.match ?? (({ viewMode }) => viewMode === "story"),
    render: () => /* @__PURE__ */ React5.createElement(ToolbarItem, { cluster: item.cluster, place: item.place }, item.render())
  });
};
var ToolbarItem = ({ cluster, place = 0, children }) => {
  const P = usePanel();
  return /* @__PURE__ */ React5.createElement(
    "span",
    {
      ...{ [TOOLBAR_ATTR]: cluster },
      ...cluster === "right" && place === Math.min(...rightPlaces()) ? { "data-dk-first": "" } : {},
      style: { order: CLUSTER_BASE[cluster] + place }
    },
    /* @__PURE__ */ React5.createElement(Css2, { P }),
    children
  );
};

// src/products/journey/click/match.ts
var norm = (s) => s.replace(/\s+/g, " ").trim().toLowerCase();
var clickData = (model, story) => {
  const storyOf = (id, seen = []) => {
    const p = model.pages[id];
    if (!p || p.story) return p?.story ?? id;
    const on = model.links.find((l) => l.from === id && !seen.includes(l.to));
    return on ? storyOf(on.to, [...seen, id]) : p.patterns ? id : void 0;
  };
  const startsOn = (l) => l.from === story || model.pages[l.from]?.story === story;
  const links = [];
  const states = Object.values(model.pages).filter((p) => p.states?.some((s) => s === story || model.pages[s]?.story === story));
  const ofPage = new Set(states.flatMap((p) => [p.id, p.story]));
  for (const l of [...model.links.filter(startsOn), ...model.links.filter((x) => ofPage.has(x.from))]) {
    const words = l.button ?? l.words;
    if (!words) continue;
    const to = l.kind === "back" || l.to === "(previous)" ? "back" : storyOf(l.to);
    if (to && !links.some((x) => norm(x.words) === norm(words))) links.push({ words, to });
  }
  const routes = Object.values(model.pages).flatMap((p) => p.story ? (p.patterns ?? []).map((pattern) => ({ pattern, story: p.story })) : []);
  return { story, known: states.length > 0 || Object.values(model.pages).some((p) => p.story === story), links, routes };
};
var routeFor = (routes, address) => {
  const parts = address.split(/[?#]/)[0].split("/").filter(Boolean);
  let best;
  for (const r of routes) {
    const ps = r.pattern.split("/").filter(Boolean);
    let score = 0;
    let ok = true;
    for (let i = 0; i < Math.max(ps.length, parts.length); i++) {
      const p = ps[i];
      if (p === "*" || p === "**") {
        score += 0;
        break;
      }
      if (p === void 0 || parts[i] === void 0) {
        ok = false;
        break;
      }
      if (p.startsWith(":") || p.startsWith("[") && p.endsWith("]")) score += 1;
      else if (p === parts[i]) score += 2;
      else {
        ok = false;
        break;
      }
    }
    if (ok && (!best || score > best.score)) best = { story: r.story, score };
  }
  return best?.story;
};

// src/products/journey/map/published.ts
import { useEffect, useState as useState2 } from "react";
var PUBLISHED = globalThis.CONFIG_TYPE === "PRODUCTION";
var loading;
var loaded;
var loadPublished = () => loading ??= fetch(`${PUBLISHED_DIR}/journeys.json`).then((r) => r.ok ? r.json() : null).catch(() => null).then((p) => loaded = p);
var publishedNow = () => loaded;
var usePublished = () => {
  const [p, setP] = useState2(loaded);
  useEffect(() => {
    if (PUBLISHED && p === void 0) void loadPublished().then(setP);
  }, []);
  return p;
};
var publishedImg = (file) => `${PUBLISHED_DIR}/${file}`;

// src/products/journey/click/manager.tsx
var ID = `${"storybook-design-kit"}/click-through`;
var C = KIT.click;
var Button = () => {
  const api = useStorybookApi();
  const [globals, updateGlobals] = useGlobals2();
  if (api.getCurrentStoryData()?.tags?.includes("kind:map")) return null;
  const on = globals[G_CLICK] === "on";
  return /* @__PURE__ */ React6.createElement(ToolbarButton, { label: "Click-through", pressed: on, onClick: () => updateGlobals({ [G_CLICK]: on ? "off" : "on" }) }, /* @__PURE__ */ React6.createElement(ToolbarIcon, { paths: KIT_ICONS.pointer }));
};
var backChip = (api) => {
  let chip = null;
  let timer;
  const place = () => {
    const box = document.getElementById("storybook-preview-wrapper")?.getBoundingClientRect();
    if (!chip || !box) return;
    chip.style.left = `${Math.round(box.left + 12)}px`;
    chip.style.top = `${Math.round(box.top + 12)}px`;
  };
  api.on(EVT_CLICK_TRAIL, (n) => {
    if (!n) {
      clearInterval(timer);
      timer = void 0;
      chip?.remove();
      chip = null;
      return;
    }
    if (!chip) {
      chip = document.createElement("button");
      chip.type = "button";
      chip.textContent = "\u2039 Back";
      chip.setAttribute("aria-label", "Back to the previous screen");
      chip.style.cssText = `position:fixed;z-index:20;padding:${SPACE.tiny}px ${SPACE.card}px;border-radius:${CORNER.pill}px;border:1px solid ${C.chipLine};background:${C.chipBg};color:${C.chipInk};font:${TEXT.body}px/18px ${HOST_FONT};cursor:pointer`;
      chip.addEventListener("click", () => window.history.back());
      document.body.append(chip);
    }
    place();
    timer ??= setInterval(place, 400);
  });
};
var lines = (api) => {
  let model;
  const waiting = /* @__PURE__ */ new Set();
  const send = (story) => model && api.emit(EVT_CLICK_DATA, clickData(model, story));
  api.on(EVT_MODEL, (r) => {
    if (!r?.ok) return;
    model = r.model;
    for (const s of waiting) send(s);
    waiting.clear();
  });
  api.on(EVT_CLICK_ASK, async (story) => {
    if (model) return send(story);
    waiting.add(story);
    if (PUBLISHED) {
      const p = await loadPublished();
      if (p?.result.ok) model = p.result.model;
      for (const s of waiting) send(s);
      waiting.clear();
      return;
    }
    try {
      const index = await (await fetch("index.json")).json();
      api.emit(EVT_REQUEST, { index: indexOf(index.entries) });
    } catch {
    }
  });
};
addons3.register(ID, (api) => {
  backChip(api);
  lines(api);
  addKitTool(`${ID}/button`, { title: "Click-through", cluster: "try", place: PLACE.clickThrough, render: () => /* @__PURE__ */ React6.createElement(Button, null) });
});

// src/products/journey/map/model.ts
var isObj = (x) => !!x && typeof x === "object" && !Array.isArray(x);
var extraOf = (x) => ({
  ...Object.fromEntries(["card", "tag", "note", "kind", "opens"].flatMap((k) => x[k] ? [[k, String(x[k])]] : [])),
  ...Array.isArray(x.situations) && x.situations.length ? { situations: x.situations.map(String) } : {}
});
var normModel = (raw) => {
  const problems = [];
  if (!isObj(raw)) return { model: null, problems: ["there is no model"] };
  const m = { ...raw };
  const list = (x, name) => {
    if (x == null) return [];
    if (Array.isArray(x)) return x;
    problems.push(`${name} is not a list`);
    return [];
  };
  const journeys = list(m.journeys, "journeys").filter((j) => isObj(j) && j.id != null);
  if (!isObj(m.pages)) {
    if (m.pages != null) problems.push("pages is not a table");
    m.pages = {};
  }
  const out = {
    readiness: { level: null, items: [] },
    groups: list(m.groups, "groups").filter(isObj).map((g2) => ({ ...g2, id: g2.id == null ? void 0 : String(g2.id), title: String(g2.title ?? g2.id ?? ""), journeys: list(g2.journeys, "a group's journeys").map(String) })),
    journeys: [],
    pages: m.pages,
    links: list(m.links, "links"),
    otherStories: list(m.otherStories, "otherStories").map(String),
    notFound: list(m.notFound, "notFound").filter(isObj),
    notReached: list(m.notReached, "notReached").map(String),
    reasons: list(m.reasons, "reasons").filter(isObj)
  };
  if (isObj(m.readiness)) {
    const lv = m.readiness.level;
    out.readiness = { level: lv === "ready" || lv === "partly" || lv === "not-ready" ? lv : null, items: list(m.readiness.items, "readiness items").filter(isObj) };
  }
  for (const j of journeys) {
    const title = String(j.title ?? j.id);
    const pages = list(j.pages, `pages of ${title}`).filter((p) => isObj(p) && p.id != null);
    let badCol = false;
    const ps = pages.map((p, i) => {
      const col = Number.isFinite(p.col) ? p.col : (badCol = true, i);
      return {
        id: String(p.id),
        ...extraOf(p),
        story: p.story == null ? void 0 : String(p.story),
        col,
        row: Number.isFinite(p.row) ? p.row : void 0,
        states: list(p.states, `states of ${p.id}`).filter((x) => isObj(x) && x.id != null).map((x) => ({ id: String(x.id), ...extraOf(x), story: x.card ? void 0 : String(x.story ?? x.id) })),
        marks: list(p.marks, `marks of ${p.id}`).filter(isObj)
      };
    });
    const shown = /* @__PURE__ */ new Map();
    for (const x of ps.flatMap((p) => [p, ...p.states])) {
      const n = (shown.get(x.story ?? x.id) ?? 0) + 1;
      shown.set(x.story ?? x.id, n);
      if (n > 1) x.nth = n;
    }
    if (badCol) problems.push(`${title}: a page without a column number (placed in walk order)`);
    const cols = [...new Set(ps.map((p) => p.col))].sort((a, b) => a - b);
    for (const p of ps) p.col = cols.indexOf(p.col);
    out.journeys.push({
      ...j,
      id: String(j.id),
      title,
      start: String(j.start ?? ps[0]?.id ?? ""),
      goal: j.goal == null ? null : String(j.goal),
      goalOrigin: j.goalOrigin ?? null,
      pages: ps,
      links: list(j.links, `lines of ${title}`).filter((l) => isObj(l) && l.from != null && l.to != null).map((l, i) => ({ ...l, id: String(l.id ?? `line-${i}`), from: String(l.from), to: String(l.to), sources: Array.isArray(l.sources) ? l.sources.map(String) : [] })),
      jumps: list(j.jumps, `other journeys of ${title}`).filter((x) => isObj(x) && x.to != null).map((x) => ({ to: String(x.to), via: Array.isArray(x.via) ? x.via.map(String) : [] }))
    });
  }
  return { model: out, problems };
};

// src/products/journey/map/stages.ts
var folders = (title) => String(title ?? "").split("/").map((x) => x.trim()).filter(Boolean).slice(0, -1);
var stageFolder = (paths) => {
  let best = null;
  const tried = /* @__PURE__ */ new Set();
  for (const p of paths)
    for (let d = 0; d < p.length; d++) {
      const at2 = p.slice(0, d), key = at2.join("/");
      if (tried.has(key)) continue;
      tried.add(key);
      const size = /* @__PURE__ */ new Map();
      for (const q of paths) if (q.length > d && at2.every((x, i) => q[i] === x)) size.set(q[d], (size.get(q[d]) ?? 0) + 1);
      const real = [...size.values()].filter((n2) => n2 > 1);
      const n = [...size.values()].reduce((a, b) => a + b, 0);
      if (real.length > 1 && (!best || n > best.n || n === best.n && d > best.at.length)) best = { at: at2, n };
    }
  return best && best.n * 2 >= paths.length ? best.at : null;
};
var stepsOf = (J) => J.links.filter((l) => l.level !== "everywhere" && l.from !== l.to && !l.jump);
var withStages = (J, stories) => {
  const pathOf = (id) => folders(id ? stories[id]?.title : void 0);
  if (J.stages) return inStages(J, J.stages);
  const at2 = stageFolder(J.pages.map((p) => pathOf(p.story)));
  const plain = () => J.written ? { ...inStages(J, [{ title: "", pages: J.pages.map((p) => p.id) }]), stages: void 0 } : J;
  if (!at2) return plain();
  const stageAt = (id) => {
    const p = pathOf(id);
    return at2.every((x, i) => p[i] === x) ? p[at2.length] : void 0;
  };
  const steps = stepsOf(J);
  const stage = /* @__PURE__ */ new Map();
  for (const p of J.pages) {
    const own = stageAt(p.story) ?? p.states.map((s) => stageAt(s.story)).find(Boolean);
    if (own) stage.set(p.id, own);
  }
  for (let changed = true; changed; ) {
    changed = false;
    for (const p of J.pages) {
      if (stage.has(p.id)) continue;
      const near = steps.filter((l) => l.from === p.id).map((l) => stage.get(l.to)).find(Boolean) ?? steps.filter((l) => l.to === p.id).map((l) => stage.get(l.from)).find(Boolean);
      if (near) {
        stage.set(p.id, near);
        changed = true;
      }
    }
  }
  const first = stage.get(J.start) ?? stageAt(J.start);
  for (const p of J.pages) if (!stage.has(p.id) && first) stage.set(p.id, first);
  const menu = [...new Set(Object.keys(stories).map((id) => stageAt(id)).filter((x) => !!x))];
  const order = [...new Set(stage.values())].sort((a, b) => Number(b === first) - Number(a === first) || menu.indexOf(a) - menu.indexOf(b));
  if (order.length < 2) return plain();
  return inStages(J, order.map((title) => ({ title, pages: J.pages.filter((p) => stage.get(p.id) === title).map((p) => p.id) })));
};
var inStages = (J, given) => {
  const placed = new Set(given.flatMap((s) => s.pages));
  const loose = J.pages.map((p) => p.id).filter((id) => !placed.has(id));
  const order = given.map((s, i) => ({ ...s, pages: [...i === 0 ? loose.filter((id) => id === J.start) : [], ...s.pages, ...i === given.length - 1 ? loose.filter((id) => id !== J.start) : []] }));
  const steps = stepsOf(J);
  const main = new Set(steps.filter((l) => l.level === "main").flatMap((l) => [l.from, l.to]));
  const pages = [];
  const stages = [];
  let col = 0;
  for (const [i, { title, pages: members }] of order.entries()) {
    const ids = new Set(members);
    const own = J.pages.filter((p) => ids.has(p.id));
    if (!own.length) continue;
    const inside = steps.filter((l) => ids.has(l.from) && ids.has(l.to));
    const depth = /* @__PURE__ */ new Map();
    const walk = (start) => {
      if (depth.has(start.id)) return;
      depth.set(start.id, 0);
      const queue = [start.id];
      for (let id = queue.shift(); id; id = queue.shift())
        for (const l of inside) if (l.from === id && !depth.has(l.to)) {
          depth.set(l.to, depth.get(id) + 1);
          queue.push(l.to);
        }
    };
    own.filter((p) => !inside.some((l) => l.to === p.id)).forEach(walk);
    own.forEach(walk);
    const sorted = [...own].sort((a, b) => Number(main.has(b.id)) - Number(main.has(a.id)));
    const rows = /* @__PURE__ */ new Map();
    for (const p of sorted) {
      const d = depth.get(p.id);
      rows.set(d, (rows.get(d) ?? -1) + 1);
      pages.push({ ...p, col: col + d, row: rows.get(d) });
    }
    col += Math.max(...depth.values()) + 1;
    stages.push({ title, no: i + 1, pages: own.map((p) => p.id) });
  }
  return { ...J, pages, stages };
};

// src/products/journey/map/kinds.ts
var OTHER = "Other states";
var ENDS = ["Start", "End"];
var KINDS = [
  ["Error", /\b(errors?|fail(s|ed|ure)?|invalid|wrong|incorrect|expired|denied|declined|offline|no (connection|internet)|not (found|sent|saved|available)|unavailable|went wrong)\b/i],
  ["Empty", /\b(empty|nothing|none|no \w+ yet|no (results?|items?|data|tasks?|messages?))\b/i],
  ["Loading", /\b(loading|skeleton|syncing|in progress)\b/i]
];
var kindText = (x) => (x.kind ?? x.card)?.split(" \xB7 ")[0];
var stateKind = (s, names) => kindText(s) ?? KINDS.find(([, words]) => words.test(names.state(s.id)))?.[0] ?? OTHER;
var menuOf = (J, names) => {
  const found = new Set([...J.pages.map(kindText), ...J.pages.flatMap((p) => p.states.map((s) => stateKind(s, names)))].filter((k) => !!k && !ENDS.includes(k)));
  const usual = KINDS.map(([k]) => k).filter((k) => found.has(k));
  const rest = [...found].filter((k) => !usual.includes(k) && k !== OTHER);
  const all = J.pages.flatMap((p) => [p, ...p.states]).flatMap((x) => x.situations ?? []);
  return { kinds: [...usual, ...rest, ...found.has(OTHER) ? [OTHER] : []], situations: [...new Set(all)] };
};
var without = (J, names, hidden) => {
  if (!hidden.size) return J;
  const off = (x, kind) => !!kind && !ENDS.includes(kind) && hidden.has(kind) || !!x.situations?.length && x.situations.every((s) => hidden.has(s));
  const gone = /* @__PURE__ */ new Map();
  const pages = J.pages.filter((p) => !off(p, kindText(p)) || !gone.set(p.id, p)).map((p) => ({ ...p, states: p.states.filter((s) => !off(s, stateKind(s, names)) || !gone.set(s.id, s)) }));
  for (const p of J.pages) if (gone.has(p.id)) for (const s of p.states) gone.set(s.id, s);
  const ends = (id, seen = /* @__PURE__ */ new Set()) => {
    if (!gone.has(id)) return [id];
    if (seen.has(id) || !gone.get(id).card) return [];
    seen.add(id);
    return J.links.filter((l) => l.from === id).flatMap((l) => ends(l.to, seen));
  };
  const links = [];
  for (const l of J.links)
    if (!gone.has(l.from))
      ends(l.to).forEach((to, i) => {
        const doubled = to !== l.to && [...J.links, ...links].some((x) => x.from === l.from && x.to === to);
        if (to !== l.from && !doubled) links.push({ ...l, to, id: i ? `${l.id}~${i + 1}` : l.id, level: i && l.level === "main" ? "branch" : l.level });
      });
  return { ...J, start: gone.has(J.start) ? pages[0]?.id ?? J.start : J.start, pages, links };
};

// src/products/journey/map/names.ts
var lastPart = (t) => String(t ?? "").split("/").filter(Boolean).pop() ?? "";
var deslug = (s) => {
  const t = String(s).replace(/[-_]+/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};
var namesOf = (model, stories = {}) => {
  const stateOf = /* @__PURE__ */ new Map();
  for (const p of Object.values(model.pages)) for (const s of p.states ?? []) stateOf.set(s, p.id);
  for (const j of model.journeys) for (const p of j.pages) for (const s of p.states) if (!stateOf.has(s.id)) stateOf.set(s.id, p.id);
  const page = (id) => {
    const p = model.pages[id];
    if (p?.name && p.name !== "Default") return p.name;
    const st = stories[p?.story ?? id];
    if (st) return lastPart(st.title) || st.name;
    return p?.title ? lastPart(p.title) : id;
  };
  const state = (id) => {
    const own = model.pages[id];
    if (own?.name && own.name !== "Default") return own.name;
    const st = stories[own?.story ?? id];
    if (st) return st.name && st.name !== "Default" ? st.name : lastPart(st.title);
    const m = /--(.+)$/.exec(id);
    return deslug(m ? m[1] : id);
  };
  return {
    page,
    state,
    isState: (id) => stateOf.has(id),
    at: (id) => {
      if (!id) return "";
      if (model.pages[id]) return page(id);
      const of = stateOf.get(id);
      if (of) return `${page(of)}: ${state(id)}`;
      if (stories[id]) return page(id);
      return id;
    },
    journey: (id) => model.journeys.find((j) => j.id === id)?.title ?? id
  };
};

// src/products/journey/map/pictures.ts
import { useEffect as useEffect2, useRef, useState as useState3 } from "react";
import { useChannel } from "storybook/manager-api";
import { FORCE_REMOUNT } from "storybook/internal/core-events";

// src/viewport.ts
var px = (v) => {
  const n = typeof v === "number" ? v : typeof v === "string" && /^\d+(\.\d+)?(px)?$/.test(v.trim()) ? parseFloat(v) : NaN;
  return Number.isFinite(n) && n >= 200 && n <= 4e3 ? Math.round(n) : null;
};
var STORYBOOK_VIEWPORTS = {
  mobile1: { styles: { width: "320px", height: "568px" } },
  mobile2: { styles: { width: "414px", height: "896px" } },
  tablet: { styles: { width: "834px", height: "1112px" } },
  desktop: { styles: { width: "1280px", height: "1024px" } }
};
var viewportSize = (globals, param) => {
  const g2 = globals?.viewport;
  const key = typeof g2 === "string" ? g2 : g2?.value;
  const opt = key ? (param?.options ?? param?.viewports)?.[key] ?? STORYBOOK_VIEWPORTS[key] : void 0;
  const w = px(opt?.styles?.width), h = px(opt?.styles?.height);
  if (!w || !h) return null;
  return typeof g2 === "object" && g2?.isRotated ? { w: h, h: w } : { w, h };
};

// src/products/journey/map/screens.ts
var DEFAULT_SIZE = { w: 393, h: 852 };
var DESKTOP_SIZE = { w: 1440, h: 900 };
var LIVE_K = 0.45;
var LIVE_K_NO_PICTURES = 0.1;
var screenSize = (globals, param, picked, start) => picked?.w && picked.h ? { w: picked.w, h: picked.h } : viewportSize(globals, param) ?? (start === "desktop" ? DESKTOP_SIZE : DEFAULT_SIZE);
var SKIP = /* @__PURE__ */ new Set(["viewport", "measureEnabled", "outline", "grid", "clickThrough", "screenDevice", "screenFrame", "screenOrientation", "screenStyle", "screenCamera", "screenBrowserBar", "screenWidth", "screenHeight", "screenLength"]);
var SAFE = /^[A-Za-z0-9_.\- #]+$/;
var globalsText = (globals) => {
  const out = [];
  const add = (k, v) => {
    if (SKIP.has(k.split(".").pop())) return;
    if (typeof v === "boolean") out.push(`${k}:!${v}`);
    else if (typeof v === "number" && Number.isFinite(v)) out.push(`${k}:${v}`);
    else if (typeof v === "string" && v && SAFE.test(v)) out.push(`${k}:${v}`);
    else if (v && typeof v === "object" && !Array.isArray(v)) for (const [s, x] of Object.entries(v)) add(`${k}.${s}`, x);
  };
  for (const [k, v] of Object.entries(globals ?? {})) if (SAFE.test(k)) add(k, v);
  return out.sort().join(";");
};
var norm2 = (t) => (t ?? "").replace(/\s+/g, " ").trim().toLowerCase();
var addressMatches = (pattern, href = "") => Boolean(pattern && href && routeFor([{ pattern, story: "this" }], href.split("#").pop() ?? href));
var findEl = (els, words, address) => {
  const w = norm2(words);
  if (w) {
    const exact = els.find((e) => e.names.includes(w));
    if (exact) return exact;
    const start = els.find((e) => e.names.some((n) => n.startsWith(w) && n.length <= w.length + 24));
    if (start) return start;
  }
  return address ? els.find((e) => addressMatches(address, e.href)) ?? null : null;
};

// src/products/journey/map/pictures.ts
var baseLiveLimit = () => {
  const mem = navigator.deviceMemory ?? 4;
  const cores = navigator.hardwareConcurrency || 4;
  return mem >= 16 && cores >= 8 ? 8 : mem >= 8 ? 6 : mem >= 4 ? 4 : 3;
};
var useLiveLimit = () => {
  const [limit, setLimit] = useState3(baseLiveLimit);
  useEffect2(() => {
    const base = baseLiveLimit();
    const t = setInterval(() => {
      const m = performance.memory;
      if (!m) return;
      const used = m.usedJSHeapSize / m.jsHeapSizeLimit;
      setLimit((l) => used > 0.35 ? Math.max(2, l - 2) : used < 0.2 ? Math.min(base, l + 1) : l);
    }, 5e3);
    return () => clearInterval(t);
  }, []);
  return limit;
};
var usePictures = (order, size, globals, off) => {
  const [pics, setPics] = useState3({});
  const [noBrowser, setNoBrowser] = useState3(false);
  const askRef = useRef(() => {
  });
  const specOf = (id) => ({ id, w: size.w, h: size.h, globals });
  const emit = useChannel({
    // Storybook's Reload story button on a map: every picture of it is taken again
    [FORCE_REMOUNT]: () => askRef.current(true, true),
    [EVT_PIC]: (a) => {
      if (a.noBrowser) return setNoBrowser(true);
      setPics((p) => ({ ...p, [picKey(a)]: { img: a.img ?? p[picKey(a)]?.img, els: a.els ?? p[picKey(a)]?.els, issues: a.issues ?? p[picKey(a)]?.issues, stale: a.stale, taking: a.taking, failed: a.failed } }));
    }
  });
  const base = `${location.origin}${location.pathname.replace(/[^/]*$/, "")}`;
  const orderRef = useRef(order);
  orderRef.current = order;
  const ask = (all, retake) => {
    if (off || PUBLISHED) return;
    const ids = [...new Set(orderRef.current)];
    if (ids.length) emit(EVT_PIC_ASK, { specs: ids.map(specOf), all, base, ...retake ? { retake } : {} });
  };
  askRef.current = ask;
  const sizeKey = `${size.w}x${size.h}|${globals}`;
  useEffect2(() => ask(true), [sizeKey, off]);
  const orderKey = order.join("|");
  useEffect2(() => {
    const t = setTimeout(() => ask(false), 400);
    return () => clearTimeout(t);
  }, [orderKey]);
  useEffect2(() => {
    const t = setInterval(() => ask(false), 15e3);
    return () => clearInterval(t);
  }, [sizeKey, off]);
  const saved = PUBLISHED ? publishedNow()?.pictures ?? {} : void 0;
  if (saved) {
    const bySize = Object.fromEntries(Object.keys(saved).map((k) => [k.split("|").slice(0, 2).join("|"), k]));
    const pic = (id) => {
      const p = saved[picKey(specOf(id))] ?? saved[bySize[`${id}|${size.w}x${size.h}`] ?? ""];
      return p && { img: publishedImg(p.file), els: p.els, issues: p.issues };
    };
    return { pic, all: saved, noBrowser: !Object.keys(saved).length, retake: () => void 0 };
  }
  return {
    pic: (id) => pics[picKey(specOf(id))],
    /** Changes when any picture changes (for memos). */
    all: pics,
    noBrowser,
    retake: (id) => ask(false, id)
  };
};

// src/products/journey/map/layout-edit.tsx
import React9, { useCallback, useEffect as useEffect3, useRef as useRef2, useState as useState5, useSyncExternalStore as useSyncExternalStore2 } from "react";
import { useChannel as useChannel2 } from "storybook/manager-api";

// src/kit-ui/band.tsx
import React7, { useLayoutEffect as useLayoutEffect3, useState as useState4 } from "react";
var BAND_PX = 56;
var B = KIT.band;
var CSS_ID3 = "design-kit-band-css";
var CSS = `
.dk-band { position: absolute; top: ${SPACE.medium}px; left: 50%; transform: translateX(-50%); width: max-content; max-width: calc(100% - 16px); height: 40px; z-index: 20; display: flex; align-items: center; gap: ${SPACE.large}px; padding: 0 ${SPACE.small}px 0 ${SPACE.large}px; box-sizing: border-box; isolation: isolate; overflow: hidden; color: ${B.text}; background: ${B.bg}; border: 1px solid ${B.line}; border-radius: ${CORNER.pill}px; box-shadow: 0 4px 16px color-mix(in srgb, ${B.bg} 35%, transparent); font: 400 ${TEXT.body}px/20px ${HOST_FONT}; }
.dk-band::before { content: ''; position: absolute; inset: auto 0 0; height: 70%; z-index: -1; pointer-events: none; background: radial-gradient(50% 100% at 50% 100%, color-mix(in srgb, ${B.accent} 30%, transparent), transparent) 0 0 / 50% 100% no-repeat; animation: dk-glow 8s ease-in-out infinite alternate; }
@keyframes dk-glow { from { background-position: -10% 0; } to { background-position: 110% 0; } }
@media (prefers-reduced-motion: reduce) { .dk-band::before { animation: none; background-position: 50% 0; } }
.dk-band .where { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; max-width: 420px; }
.dk-band .quiet { color: ${B.quiet}; }
.dk-band .right { display: flex; align-items: center; gap: ${SPACE.hair}px; flex: none; }
.dk-band .right button { display: inline-flex; align-items: center; gap: ${SPACE.tiny}px; font: inherit; font-weight: 700; color: inherit; background: transparent; border: 0; border-radius: ${CORNER.pill}px; padding: 0 ${SPACE.row}px; height: 28px; cursor: pointer; }
.dk-band .right button:hover:not(:disabled) { background: color-mix(in srgb, currentColor 12%, transparent); }
.dk-band .right button:disabled { opacity: .45; cursor: default; }
.dk-band .right button.icon { width: 28px; padding: 0; display: inline-flex; align-items: center; justify-content: center; }
.dk-band .right button.icon svg { width: 16px; height: 16px; }
.dk-band .right button.go, .dk-band .right button.go:hover:not(:disabled) { margin-left: ${SPACE.small}px; background: ${B.accent}; color: ${B.bg}; }
.dk-band-list { position: fixed; translate: -50% 0; z-index: 20; margin: 0; padding: ${SPACE.small}px; list-style: none; min-width: 220px; max-width: 360px; max-height: 60vh; overflow: auto; color: ${B.text}; background: ${B.bg}; border: 1px solid ${B.line}; border-radius: ${CORNER.card}px; box-shadow: 0 4px 16px color-mix(in srgb, ${B.bg} 35%, transparent); font: 400 ${TEXT.body}px/20px ${HOST_FONT}; }
.dk-band-list li { display: flex; align-items: center; justify-content: space-between; gap: ${SPACE.large}px; padding-left: ${SPACE.medium}px; overflow-wrap: anywhere; }
.dk-band-list button { display: inline-flex; padding: ${SPACE.small}px; color: inherit; background: transparent; border: 0; border-radius: ${CORNER.pill}px; cursor: pointer; }
.dk-band-list button:hover { background: color-mix(in srgb, currentColor 12%, transparent); }
.dk-band-list button:focus-visible, .dk-band .right button:focus-visible { outline: 2px solid ${B.focus}; outline-offset: 1px; }
`;
var EditBand = ({ label, where, children, ...rest }) => {
  useLayoutEffect3(() => {
    if (document.getElementById(CSS_ID3)) return;
    const tag = document.createElement("style");
    tag.id = CSS_ID3;
    tag.textContent = CSS;
    document.head.append(tag);
  }, []);
  return /* @__PURE__ */ React7.createElement("div", { className: "dk-band", role: "toolbar", "aria-label": label, ...rest }, typeof where === "string" && where ? /* @__PURE__ */ React7.createElement(Tip, { text: where }, /* @__PURE__ */ React7.createElement("span", { className: "where", role: "status", tabIndex: 0 }, where)) : where ? /* @__PURE__ */ React7.createElement("span", { className: "where", role: "status" }, where) : null, /* @__PURE__ */ React7.createElement("span", { className: "right" }, children));
};

// src/products/journey/map/layout-file.ts
var LAYOUT_LIMITS = { entries: 2e3, keyLength: 1e3, value: 1e5 };
var emptyLayout = () => ({ frames: {}, links: {} });
var whole = (v) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(-LAYOUT_LIMITS.value, Math.min(LAYOUT_LIMITS.value, n)) : 0;
};
var record = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : {};
var normaliseLayout = (l) => {
  const out = emptyLayout();
  const src = record(l);
  const frames2 = record(src.frames);
  for (const id of Object.keys(frames2).sort()) {
    const f = record(frames2[id]);
    const dx = whole(f.dx);
    const dy = whole(f.dy);
    if (dx || dy) out.frames[id] = { dx, dy };
  }
  const links = record(src.links);
  for (const key of Object.keys(links).sort()) {
    const v = whole(links[key]);
    if (v) out.links[key] = v;
  }
  const routes = record(src.routes);
  for (const key of Object.keys(routes).sort()) {
    const v = routes[key];
    if (typeof v !== "string" || !/^[HV]{1,40}:\d{1,3}$/.test(v)) continue;
    if (Object.keys(out.links).some((k) => k === key || k.startsWith(`${key}#`))) (out.routes ??= {})[key] = v;
  }
  return out;
};
var isEmptyLayout = (l) => !Object.keys(l.frames).length && !Object.keys(l.links).length;
var layoutText = (l) => `${JSON.stringify(normaliseLayout(l), null, 2)}
`;

// src/products/journey/map/edit.ts
var STUB = 24;
var STUB_TOP = 160;
var GRID = 8;
var SNAP_PX = 6;
var HANDLE_MIN_PX = 30;
var HISTORY_STEPS = 50;
var at = (P, i) => P[i];
var isH = (a, b) => Math.abs(a[1] - b[1]) < 0.01;
var isV = (a, b) => Math.abs(a[0] - b[0]) < 0.01;
var dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
var simplifyRoute = (input) => {
  const out = [];
  for (const p of input) {
    const l = out[out.length - 1];
    if (!l || Math.abs(l[0] - p[0]) > 0.01 || Math.abs(l[1] - p[1]) > 0.01) out.push([p[0], p[1]]);
  }
  for (let i = 1; i < out.length - 1; ) {
    const [a, b, c] = [at(out, i - 1), at(out, i), at(out, i + 1)];
    if (isV(a, b) && isV(b, c) || isH(a, b) && isH(b, c)) out.splice(i, 1);
    else i++;
  }
  return out;
};
var isStepped = (P) => P.length >= 2 && P.every((p, i) => i === 0 || isH(at(P, i - 1), p) || isV(at(P, i - 1), p));
var routePrint = (P) => {
  const dirs = P.slice(1).map((p, i) => isH(at(P, i), p) ? "H" : "V");
  return `${dirs.slice(0, 40).join("")}:${Math.min(999, dirs.length)}`;
};
var segKey = (key, i) => `${key}#${i}`;
var middleSeg = (P) => {
  const n = P.length;
  const ok = (i) => i >= 1 && i <= n - 3;
  const segs = n - 1;
  const middles = segs % 2 ? [(segs - 1) / 2] : [segs / 2 - 1, segs / 2];
  const inner = Array.from({ length: Math.max(0, n - 3) }, (_, i) => i + 1);
  const len = (i) => dist(at(P, i), at(P, i + 1));
  const longest = (list) => list.filter(ok).sort((a, b) => len(b) - len(a))[0] ?? -1;
  const best = longest(middles);
  return best >= 0 ? best : longest(inner);
};
var offsetsOf = (key, P, mid, links) => {
  const out = {};
  for (let i = -1; i <= P.length - 1; i++) {
    const v = links[segKey(key, i)] ?? (i === mid ? links[key] : void 0);
    if (v) out[i] = v;
  }
  return out;
};
var baseLevels = (P, o, endStub, stub = STUB) => {
  const n = P.length;
  const last = n - 2;
  const hs = Array.from({ length: n - 1 }, (_, i) => isH(at(P, i), at(P, i + 1)));
  const len = (i) => dist(at(P, i), at(P, i + 1));
  const along = (i) => (hs[i] ? Math.sign(at(P, i + 1)[0] - at(P, i)[0]) : Math.sign(at(P, i + 1)[1] - at(P, i)[1])) || 1;
  const both = n === 2 && !!o[0];
  const st = (i) => Math.min(i === last ? endStub : stub, len(i) / (both ? 3 : 2));
  const level = (i) => {
    if (i === -1) return (hs[0] ? at(P, 0)[0] : at(P, 0)[1]) + along(0) * st(0);
    if (i === n - 1) return (hs[last] ? at(P, n - 1)[0] : at(P, n - 1)[1]) - along(last) * st(last);
    return hs[i] ? at(P, i)[1] : at(P, i)[0];
  };
  return { hs, level };
};
var routeWith = (P, o, endStub = STUB, stub = STUB) => {
  const n = P.length;
  const last = n - 2;
  if (n < 2) return { pts: P, segs: [] };
  const pieces = [];
  const { hs, level } = baseLevels(P, o, endStub, stub);
  const h = (i) => !!hs[i];
  const off = (i) => o[i] ?? 0;
  const piece = (i, hz) => pieces.push({ h: hz, c: level(i) + off(i), src: i, moved: !!off(i) });
  if (off(0)) {
    pieces.push({ h: h(0), c: level(0), src: null, moved: false });
    piece(-1, !h(0));
  }
  for (let i = 0; i < n - 1; i++) piece(i, h(i));
  if (off(last)) {
    piece(n - 1, !h(last));
    pieces.push({ h: h(last), c: level(last), src: null, moved: false });
  }
  for (const p of pieces) {
    if (!p.moved) continue;
    const near = pieces.find((q) => q !== p && q.h === p.h && !q.moved && Math.abs(q.c - p.c) < 1) ?? pieces.find((q) => q !== p && q.h === p.h && Math.abs(q.c - p.c) < 1);
    if (near) p.c = near.c;
  }
  const pts = [at(P, 0)];
  for (let k = 0; k < pieces.length - 1; k++) {
    const a = pieces[k];
    const b = pieces[k + 1];
    pts.push(a.h ? [b.c, a.c] : [a.c, b.c]);
  }
  pts.push(at(P, n - 1));
  const raw = pieces.map((p, k) => ({ a: at(pts, k), b: at(pts, k + 1), h: p.h, srcs: p.src === null ? [] : [p.src], moved: p.moved })).filter((s) => dist(s.a, s.b) >= 0.5);
  const segs = [];
  for (const s of raw) {
    const prev = segs[segs.length - 1];
    if (prev && prev.h === s.h) {
      prev.b = s.b;
      prev.srcs.push(...s.srcs);
      prev.moved ||= s.moved;
    } else segs.push({ ...s, srcs: [...s.srcs] });
  }
  const first = segs[0];
  if (!first) return { pts: [at(P, 0), at(P, n - 1)], segs: [] };
  return { pts: [first.a, ...segs.map((s) => s.b)], segs };
};
var endStubOf = (P, targetTop, stub = STUB, stubTop = STUB_TOP) => {
  const a = P[P.length - 2];
  const b = P[P.length - 1];
  return a && b && targetTop !== void 0 && isV(a, b) && b[1] > a[1] && Math.abs(b[1] - targetTop) < 1 ? stubTop : stub;
};
var applyLineEdits = (lines2, layout2, targetTop = () => void 0, sizes = {}) => {
  const stub = sizes.stub ?? STUB;
  const stale = [];
  for (const l of lines2) {
    if (!l.key) continue;
    const P = simplifyRoute(l.pts);
    if (!isStepped(P)) continue;
    l.auto = P;
    l.mid = middleSeg(P);
    l.endStub = endStubOf(P, targetTop(l), stub, sizes.stubTop ?? STUB_TOP);
    let o = offsetsOf(l.key, P, l.mid, layout2.links);
    const was = layout2.routes?.[l.key];
    if (was && was !== routePrint(P) && Object.keys(o).length) {
      stale.push(l.key);
      l.stale = true;
      o = {};
    }
    const r = routeWith(P, o, l.endStub, stub);
    l.pts = r.pts;
    l.segs = r.segs;
  }
  return stale;
};
var withLineOffsets = (l, key, o, P) => {
  const n = P.length;
  const links = { ...l.links };
  delete links[key];
  for (let i = -1; i <= n - 1; i++) {
    delete links[segKey(key, i)];
    const v = Math.round(o[i] ?? 0);
    const jogless = i === -1 && !Math.round(o[0] ?? 0) || i === n - 1 && !Math.round(o[n - 2] ?? 0);
    if (v && !jogless) links[segKey(key, i)] = v;
  }
  const routes = { ...l.routes ?? {}, [key]: routePrint(P) };
  return normaliseLayout({ ...l, links, routes });
};
var withMove = (l, id, dx, dy) => ({
  ...l,
  frames: { ...l.frames, [id]: { dx: Math.round(dx), dy: Math.round(dy) } }
});
var snapLevel = (c, levels, k, free) => {
  let snap = null;
  if (!free) {
    for (const v of levels)
      if (Math.abs(v - c) * k <= SNAP_PX && (snap === null || Math.abs(v - c) < Math.abs(snap - c))) snap = v;
  }
  return { c: snap ?? c, snap };
};
var levelsFor = (segs, s, P) => {
  const ax = s.h ? 1 : 0;
  const first = P[0];
  const last = P[P.length - 1];
  return [
    .../* @__PURE__ */ new Set([
      ...segs.filter((q) => q !== s && q.h === s.h).map((q) => q.a[ax]),
      ...first ? [first[ax]] : [],
      ...last ? [last[ax]] : []
    ])
  ];
};
var dragOffsets = (P, o0, s, c, endStub, stub = STUB) => {
  const base = baseLevels(P, o0, endStub, stub);
  const o = { ...o0 };
  for (const i of s.srcs) o[i] = Math.round(c - base.level(i));
  return o;
};
var snapBox = (raw, size, others, k, free) => {
  const thr = free ? 0.5 : SNAP_PX / k;
  const xs = (q) => [q.x, q.x + q.w / 2, q.x + q.w];
  const ys = (q) => [q.y, q.y + q.h / 2, q.y + q.h];
  const near = (v0, len, edges) => {
    let best = null;
    for (const q of others)
      for (const m of [0, len / 2, len])
        for (const v of edges(q)) {
          const d = v - (v0 + m);
          if (Math.abs(d) < thr && (best === null || Math.abs(d) < Math.abs(best))) best = d;
        }
    return best;
  };
  const sx = near(raw.x, size.w, xs);
  const sy = near(raw.y, size.h, ys);
  const x = sx !== null ? raw.x + sx : free ? raw.x : Math.round(raw.x / GRID) * GRID;
  const y = sy !== null ? raw.y + sy : free ? raw.y : Math.round(raw.y / GRID) * GRID;
  const guides = [];
  const pad = 24;
  for (const q of others) {
    for (const m of [0, size.w / 2, size.w])
      for (const v of xs(q))
        if (Math.abs(v - (x + m)) < 0.5)
          guides.push({ axis: "x", at: v, from: Math.min(y, q.y) - pad, to: Math.max(y + size.h, q.y + q.h) + pad });
    for (const m of [0, size.h / 2, size.h])
      for (const v of ys(q))
        if (Math.abs(v - (y + m)) < 0.5)
          guides.push({ axis: "y", at: v, from: Math.min(x, q.x) - pad, to: Math.max(x + size.w, q.x + q.w) + pad });
  }
  return { x, y, guides };
};
var nudgeOf = (key, shift) => {
  const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[key];
  const step = shift ? 10 : 1;
  return d ? [d[0] * step, d[1] * step] : null;
};
var createHistory = () => {
  const past = [];
  const future = [];
  const cap = (list) => list.length > HISTORY_STEPS && list.shift();
  return {
    push(before) {
      past.push(before);
      cap(past);
      future.length = 0;
    },
    undo(now) {
      const prev = past.pop();
      if (!prev) return null;
      future.push(now);
      cap(future);
      return prev;
    },
    redo(now) {
      const next = future.pop();
      if (!next) return null;
      past.push(now);
      cap(past);
      return next;
    },
    clear() {
      past.length = 0;
      future.length = 0;
    },
    get canUndo() {
      return past.length > 0;
    },
    get canRedo() {
      return future.length > 0;
    }
  };
};

// src/kit-ui/icon-button.tsx
import React8 from "react";
var IconButton = ({ icon, tip, name = tip, keys, disabled, onClick }) => /* @__PURE__ */ React8.createElement(Tip, { text: tip }, /* @__PURE__ */ React8.createElement("button", { type: "button", className: "icon", "aria-label": name, "aria-keyshortcuts": keys, disabled, onClick }, /* @__PURE__ */ React8.createElement(KitIcon, { name: icon })));

// src/products/journey/map/layout-edit.tsx
var LAYOUT_SAVE_DELAY_MS = 400;
var isTyping = (t) => t instanceof HTMLElement && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName));
var useLayoutEdit = (journey, on, saved) => {
  const [layout2, setLayout] = useState5(emptyLayout);
  const layoutRef = useRef2(layout2);
  layoutRef.current = layout2;
  const history = useRef2(createHistory());
  const [, setSteps] = useState5(0);
  const [loaded2, setLoaded] = useState5(false);
  const [editable, setEditable] = useState5(false);
  const [error, setError] = useState5("");
  const [editing, setEditingNow] = useState5(false);
  const [sel, setSel] = useState5(null);
  const [selLine, setSelLine] = useState5(null);
  const [hotLine, setHotLine] = useState5(null);
  const hotTimer = useRef2(null);
  const [guides, setGuides] = useState5([]);
  const [dragSeg, setDragSeg] = useState5(null);
  const dragged = useRef2(false);
  const asked = useRef2(0);
  const journeyRef = useRef2(journey);
  journeyRef.current = journey;
  const waiting = useRef2(null);
  const base = useRef2(emptyLayout());
  const before = useRef2(emptyLayout());
  const emit = useChannel2({
    [EVT_LAYOUT]: (a) => {
      if (!a || a.journey !== journeyRef.current) return;
      if (a.n === asked.current) {
        if (a.ok && a.layout && !history.current.canUndo) setLayout(base.current = normaliseLayout(a.layout));
        setEditable(a.ok);
        setLoaded(true);
        setError(a.ok ? "" : a.error ?? "The layout could not be read.");
        return;
      }
      setError(a.ok ? "" : `Not saved: ${a.error ?? "unknown reason"}`);
      if (!a.ok) base.current = before.current;
      else if (a.layout && !waiting.current && layoutText(layoutRef.current) === layoutText(base.current) && layoutText(a.layout) !== layoutText(base.current)) {
        setLayout(base.current = normaliseLayout(a.layout));
        history.current.clear();
        setSteps((n) => n + 1);
      }
    }
  });
  const timer = useRef2(null);
  const flush = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    const w = waiting.current;
    waiting.current = null;
    if (!w) return;
    emit(EVT_LAYOUT_SAVE, { journey: w.journey, n: -1, layout: w.layout, base: base.current });
    before.current = base.current;
    base.current = w.layout;
  }, [emit]);
  const schedule = useCallback(
    (l) => {
      if (!journeyRef.current) return;
      waiting.current = { journey: journeyRef.current, layout: normaliseLayout(l) };
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(flush, LAYOUT_SAVE_DELAY_MS);
    },
    [flush]
  );
  useEffect3(() => {
    setLayout(base.current = before.current = emptyLayout());
    setLoaded(false);
    setEditable(false);
    setError("");
    setEditingNow(false);
    setSel(null);
    setSelLine(null);
    history.current.clear();
    setSteps((n) => n + 1);
    if (!on && journey && saved) {
      setLayout(base.current = normaliseLayout(saved[journey] ?? emptyLayout()));
      setLoaded(true);
      return;
    }
    if (!on || !journey) return;
    asked.current += 1;
    emit(EVT_LAYOUT_GET, { journey, n: asked.current });
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [journey, on, saved]);
  const show = useCallback(
    (l) => {
      setLayout(l);
      schedule(l);
      setSteps((n) => n + 1);
    },
    [schedule]
  );
  const commit = useCallback(
    (next, before2) => {
      const n = normaliseLayout(next);
      setLayout(n);
      if (layoutText(n) === layoutText(before2)) return;
      history.current.push(before2);
      show(n);
    },
    [show]
  );
  const undo = useCallback(() => {
    const prev = history.current.undo(layoutRef.current);
    if (prev) show(prev);
  }, [show]);
  const redo = useCallback(() => {
    const next = history.current.redo(layoutRef.current);
    if (next) show(next);
  }, [show]);
  const reset = useCallback(() => {
    const before2 = layoutRef.current;
    if (isEmptyLayout(before2)) return;
    commit(emptyLayout(), before2);
    setSel(null);
    setSelLine(null);
  }, [commit]);
  const clear = useCallback(() => {
    const had = !!(sel || selLine);
    setSel(null);
    setSelLine(null);
    return had;
  }, [sel, selLine]);
  const setEditing = useCallback(
    (v) => {
      flush();
      setEditingNow(v);
      setSel(null);
      setSelLine(null);
      setHotLine(null);
      setGuides([]);
    },
    [flush]
  );
  const keys = useRef2({ undo, redo, clear, setEditing });
  keys.current = { undo, redo, clear, setEditing };
  useEffect3(() => {
    if (!editing) return;
    const key = (e) => {
      if (isTyping(e.target)) return;
      const mod = (e.metaKey || e.ctrlKey) && !e.altKey;
      const k = e.key.toLowerCase();
      if (mod && k === "z" && !e.shiftKey) {
        e.preventDefault();
        keys.current.undo();
      } else if (mod && (k === "z" && e.shiftKey || k === "y" && e.ctrlKey && !e.metaKey && !e.shiftKey)) {
        e.preventDefault();
        keys.current.redo();
      } else if (e.key === "Escape" && !keys.current.clear()) keys.current.setEditing(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [editing]);
  const hot = useCallback((key) => {
    if (hotTimer.current) clearTimeout(hotTimer.current);
    hotTimer.current = null;
    if (key) setHotLine(key);
    else hotTimer.current = setTimeout(() => setHotLine(null), 250);
  }, []);
  const pick = useCallback((key) => {
    setSel(key);
    setSelLine(null);
  }, []);
  const selectLine = useCallback((key) => {
    setSelLine(key);
    setSel(null);
  }, []);
  const markDragged = () => {
    dragged.current = true;
    setTimeout(() => dragged.current = false, 0);
  };
  const follow = (move, end) => {
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      end();
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };
  const startMove = (e, it, k, others) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    e.preventDefault();
    e.currentTarget.focus?.({ preventScroll: true });
    const before2 = layoutRef.current;
    const o = before2.frames[it.key] ?? { dx: 0, dy: 0 };
    const [sx, sy] = [e.clientX, e.clientY];
    let last = null;
    setSel(it.key);
    setSelLine(null);
    follow(
      (m) => {
        if (!last && Math.hypot(m.clientX - sx, m.clientY - sy) < 3) return;
        const raw = { x: it.home.x + o.dx + (m.clientX - sx) / k, y: it.home.y + o.dy + (m.clientY - sy) / k };
        const r = snapBox(raw, { w: it.box.w, h: it.box.h }, others, k, m.altKey);
        setGuides(r.guides);
        last = withMove(before2, it.key, r.x - it.home.x, r.y - it.home.y);
        setLayout(last);
      },
      () => {
        setGuides([]);
        if (!last) return;
        markDragged();
        commit(last, before2);
      }
    );
  };
  const nudge = (e, it) => {
    const d = nudgeOf(e.key, e.shiftKey);
    if (!d) {
      if (e.key === "Escape" && sel) {
        e.preventDefault();
        e.stopPropagation();
        setSel(null);
      }
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    const before2 = layoutRef.current;
    const o = before2.frames[it.key] ?? { dx: 0, dy: 0 };
    setSel(it.key);
    commit(withMove(before2, it.key, o.dx + d[0], o.dy + d[1]), before2);
  };
  const startSeg = (e, l, s, k) => {
    const P = l.auto;
    if (e.button !== 0 || !P || !s.srcs.length) return;
    e.stopPropagation();
    e.preventDefault();
    setSelLine(l.key);
    setSel(null);
    const before2 = layoutRef.current;
    const o0 = offsetsOf(l.key, P, l.mid ?? -1, before2.links);
    const endStub = l.endStub ?? STUB;
    const ax = s.h ? 1 : 0;
    const c0 = s.a[ax];
    const levels = levelsFor(l.segs ?? [], s, P);
    const [sx, sy] = [e.clientX, e.clientY];
    let last = null;
    follow(
      (m) => {
        const d = ax ? m.clientY - sy : m.clientX - sx;
        if (!last && Math.abs(d) < 2) return;
        if (!last) setDragSeg({ key: l.key, src: s.srcs[0] ?? 0 });
        const { c, snap } = snapLevel(c0 + d / k, levels, k, m.altKey);
        const o = dragOffsets(P, o0, s, c, endStub, STUB);
        const along = routeWith(P, o, endStub, STUB).pts.map((p) => p[1 - ax] ?? 0);
        setGuides(snap === null ? [] : [{ axis: ax ? "y" : "x", at: snap, from: Math.min(...along) - 24 / k, to: Math.max(...along) + 24 / k, dash: true }]);
        last = withLineOffsets(before2, l.key, o, P);
        setLayout(last);
      },
      () => {
        setDragSeg(null);
        setGuides([]);
        if (!last) return;
        markDragged();
        commit(last, before2);
      }
    );
  };
  const resetSeg = (l, s) => {
    if (!l.auto || !s.moved) return;
    const before2 = layoutRef.current;
    const o = offsetsOf(l.key, l.auto, l.mid ?? -1, before2.links);
    for (const i of s.srcs) o[i] = 0;
    commit(withLineOffsets(before2, l.key, o, l.auto), before2);
  };
  return {
    on,
    loaded: loaded2,
    editable,
    error,
    /** The layout now (while dragging, the live one). */
    layout: layout2,
    editing: on && editing,
    setEditing,
    sel,
    selLine,
    hotLine,
    guides,
    dragSeg,
    canUndo: history.current.canUndo,
    canRedo: history.current.canRedo,
    /** True right after a drag (its click is not a click). */
    dragged,
    undo,
    redo,
    reset,
    clear,
    hot,
    selectLine,
    pick,
    startMove,
    nudge,
    startSeg,
    resetSeg
  };
};
var EDIT_ROW_PX = BAND_PX + 12;
var EDIT_CSS = `
.dkj-ctl { display: flex; gap: ${SPACE.medium}px; align-items: center; }
.dkj-msg { align-self: center; max-width: 420px; padding: ${SPACE.tiny}px ${SPACE.row}px; border-radius: ${CORNER.pill}px; background: var(--b-frame); color: var(--b-quiet); font-size: ${TEXT.body}px; font-weight: 500; line-height: 1.3; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.dkj-mv { position: absolute; z-index: 6; cursor: move; border-radius: ${CORNER.medium}px; touch-action: none; }
.dkj-mv:focus { outline: none; }
.dkj-mv.stage { z-index: -1; }
.dkj-mv.stage.sel, .dkj-mv.title.sel { outline: 3px solid var(--b-main); }
.dkj-mv:focus-visible:not(.sel) { outline: 2px dashed var(--b-main); outline-offset: 2px; }
.dkj-vp.editing .dkj-cap { cursor: move; }
.dkj-hd { position: absolute; z-index: 7; background: var(--b-main); border: 1.5px solid var(--b-frame); border-radius: ${CORNER.pill}px; touch-action: none; box-shadow: ${KIT.map.lift}; }
.dkj-hd.y { width: 24px; height: 10px; cursor: ns-resize; }
.dkj-hd.x { width: 10px; height: 24px; cursor: ew-resize; }
.dkj-hd.moved { background: var(--b-frame); border-color: var(--b-main); }
.dkj-hd.faint { opacity: 0.45; }
.dkj-hd.active { box-shadow: 0 0 0 3px color-mix(in srgb, var(--b-main) 30%, transparent); }
.dkj-hd::before { content: ''; position: absolute; inset: -8px; }
.dkj-guide { position: absolute; z-index: 5; pointer-events: none; background: var(--b-main); opacity: 0.7; }
.dkj-guide.dash { background-color: transparent; opacity: 0.9; }
.dkj-ends { position: absolute; left: 0; top: 0; width: 1px; height: 1px; overflow: visible; z-index: 7; pointer-events: none; }
.dkj-ends circle { fill: var(--b-frame); stroke: var(--b-ink); }
`;
var EditBar = ({ edit, stale }) => {
  if (!edit.editing) return null;
  const note = edit.error || (stale > 0 ? `${stale} line ${stale === 1 ? "edit no longer matches and was" : "edits no longer match and were"} skipped` : "");
  return /* @__PURE__ */ React9.createElement(
    EditBand,
    {
      label: "Edit journeys layout",
      "data-no-pan": "",
      where: note || /* @__PURE__ */ React9.createElement("span", { className: "quiet" }, "Editing layout")
    },
    edit.canUndo || edit.canRedo ? /* @__PURE__ */ React9.createElement(React9.Fragment, null, /* @__PURE__ */ React9.createElement(IconButton, { icon: "undo", tip: "Undo", keys: "Meta+Z Control+Z", disabled: !edit.canUndo, onClick: edit.undo }), /* @__PURE__ */ React9.createElement(IconButton, { icon: "redo", tip: "Redo", keys: "Meta+Shift+Z Control+Shift+Z Control+Y", disabled: !edit.canRedo, onClick: edit.redo })) : null,
    isEmptyLayout(edit.layout) ? null : /* @__PURE__ */ React9.createElement("button", { type: "button", onClick: edit.reset }, "Reset layout"),
    /* @__PURE__ */ React9.createElement("button", { type: "button", onClick: () => edit.setEditing(false) }, "Done")
  );
};
var shared = null;
var listeners = /* @__PURE__ */ new Set();
var shareEdit = (next) => {
  shared = next;
  listeners.forEach((f) => f());
};
var subscribe2 = (f) => {
  listeners.add(f);
  return () => void listeners.delete(f);
};
var EditPanel = () => {
  const edit = useSyncExternalStore2(subscribe2, () => shared)?.edit;
  const off = !edit || !edit.on || !edit.editable && !edit.editing;
  const why = edit?.on && !edit.editing && edit.error ? edit.error : void 0;
  return /* @__PURE__ */ React9.createElement(Section, { title: "Edit journeys layout", icon: "move" }, /* @__PURE__ */ React9.createElement(SwitchRow, { label: "Turn on", note: why, disabled: off, on: Boolean(edit?.editing), set: (on) => edit && (edit.editable || !on) && edit.setEditing(on) }));
};
var handleAt = (l, s, k) => {
  const half = l.labelAt && l.labelHalf ? l.labelHalf + 18 / k : 0;
  for (const t of [0.5, 0.3, 0.7, 0.18, 0.82, 0.1, 0.9]) {
    const q = [s.a[0] + (s.b[0] - s.a[0]) * t, s.a[1] + (s.b[1] - s.a[1]) * t];
    if (!half || !l.labelAt || Math.hypot(q[0] - l.labelAt[0], q[1] - l.labelAt[1]) > half) return q;
  }
  return [(s.a[0] + s.b[0]) / 2, (s.a[1] + s.b[1]) / 2];
};
var EditLayer = ({ edit, k, items, lines: lines2, capPx }) => {
  if (!edit.editing) return null;
  const selL = edit.selLine ? lines2.find((l) => l.key === edit.selLine) : void 0;
  const hotL = edit.hotLine && edit.hotLine !== edit.selLine ? lines2.find((l) => l.key === edit.hotLine) : void 0;
  const ends = selL?.pts.length ? [selL.pts[0], selL.pts[selL.pts.length - 1]] : [];
  return /* @__PURE__ */ React9.createElement(React9.Fragment, null, items.map((it) => /* @__PURE__ */ React9.createElement(
    "div",
    {
      key: `mv-${it.key}`,
      role: "button",
      tabIndex: 0,
      "data-no-pan": "",
      className: `dkj-mv${it.part ? ` ${it.part}` : ""}${edit.sel === it.key ? " sel" : ""}`,
      "aria-label": `Move ${it.label}`,
      style: { left: it.box.x - 6 / k, top: it.box.y - (it.part ? 0 : capPx) - 6 / k, width: it.box.w + 12 / k, height: it.box.h + (it.part ? 0 : capPx) + 12 / k },
      onPointerDown: (e) => edit.startMove(e, it, k, items.filter((q) => q.key !== it.key && q.part === "stage" === (it.part === "stage")).map((q) => q.box)),
      onClick: (e) => e.stopPropagation(),
      onDoubleClick: (e) => e.stopPropagation(),
      onKeyDown: (e) => edit.nudge(e, it),
      onFocus: () => edit.pick(it.key)
    }
  )), edit.guides.map((g2, i) => /* @__PURE__ */ React9.createElement(
    "div",
    {
      key: `gd${i}`,
      "aria-hidden": "true",
      className: `dkj-guide${g2.dash ? " dash" : ""}`,
      style: {
        ...g2.axis === "x" ? { left: g2.at - 0.5 / k, top: g2.from, width: 1 / k, height: g2.to - g2.from } : { left: g2.from, top: g2.at - 0.5 / k, width: g2.to - g2.from, height: 1 / k },
        ...g2.dash ? { backgroundImage: `repeating-linear-gradient(${g2.axis === "x" ? 180 : 90}deg, var(--b-main) 0 ${4 / k}px, transparent ${4 / k}px ${7 / k}px)` } : null
      }
    }
  )), ends.length ? /* @__PURE__ */ React9.createElement("svg", { "aria-hidden": "true", className: "dkj-ends" }, ends.map((p, i) => /* @__PURE__ */ React9.createElement("circle", { key: i, cx: p[0], cy: p[1], r: 4.5 / k, style: { strokeWidth: 2 / k } }))) : null, [selL, hotL].map(
    (l) => l?.segs && l.segs.map((sg) => {
      if (!sg.srcs.length) return null;
      const active = !!edit.dragSeg && edit.dragSeg.key === l.key && sg.srcs.includes(edit.dragSeg.src);
      if (!active && Math.hypot(sg.b[0] - sg.a[0], sg.b[1] - sg.a[1]) * k < HANDLE_MIN_PX) return null;
      const [hx, hy] = handleAt(l, sg, k);
      return /* @__PURE__ */ React9.createElement(
        "div",
        {
          key: `hd${l.key}:${sg.srcs.join(",")}`,
          "data-no-pan": "",
          "aria-hidden": "true",
          className: `dkj-hd ${sg.h ? "y" : "x"}${sg.moved ? " moved" : ""}${l !== selL ? " faint" : ""}${active ? " active" : ""}`,
          style: { left: hx, top: hy, transform: `translate(-50%, -50%) scale(${1 / k})` },
          onPointerEnter: () => edit.hot(l.key),
          onPointerLeave: () => edit.hot(null),
          onPointerDown: (e) => edit.startSeg(e, l, sg, k),
          onDoubleClick: (e) => {
            e.stopPropagation();
            edit.resetSeg(l, sg);
          },
          onClick: (e) => e.stopPropagation()
        }
      );
    })
  ));
};

// src/products/journey/map/around.ts
var NEAR = 8;
var TURN = 150;
var FOREIGN = 2;
var ROOMS = [44, 24];
var spread = (v) => {
  const out = [];
  for (const n of v.map(Math.round).sort((a, b) => a - b)) if (!out.length || n - out[out.length - 1] >= 6) out.push(n);
  return out;
};
var gridOf = (solid, screens, tiles, gap) => {
  const hit = (x, y0, y1) => solid.some((o) => x > o.x - NEAR && x < o.x + o.w + NEAR && y0 < o.y + o.h && y1 > o.y);
  const beside = (b, dir) => {
    const at2 = (room) => dir === 1 ? b.x + b.w + room : b.x - room;
    return at2(ROOMS.find((r) => !hit(at2(r), b.y, b.y + b.h)) ?? ROOMS[0]);
  };
  const xs = spread([...screens.flatMap((b) => [beside(b, -1), beside(b, 1)]), ...tiles.flatMap((t) => [t.x - gap / 2, t.x + t.w + gap / 2])]);
  const ys = spread([...screens.flatMap((b) => [b.y - 52, b.y + b.h + 16]), ...tiles.flatMap((t) => [t.y - gap / 2, t.y + t.h + gap / 2])]);
  const W = xs.length, size = W * ys.length;
  const noRow = new Uint8Array(size), noCol = new Uint8Array(size), rowIn = new Int8Array(size).fill(-1), colIn = new Int8Array(size).fill(-1);
  const mark = (b, near, row, col, v) => {
    const x0 = b.x - near, x1 = b.x + b.w + near, y0 = b.y - near, y1 = b.y + b.h + near;
    for (let j = 0; j < ys.length; j++)
      for (let i = 0; i < W; i++) {
        if (ys[j] > y0 && ys[j] < y1 && i + 1 < W && xs[i] < x1 && xs[i + 1] > x0) row[j * W + i] = v;
        if (xs[i] > x0 && xs[i] < x1 && j + 1 < ys.length && ys[j] < y1 && ys[j + 1] > y0) col[j * W + i] = v;
      }
  };
  for (const b of solid) mark(b, NEAR, noRow, noCol, 1);
  tiles.forEach((t, i) => mark(t, 0, rowIn, colIn, i));
  return { xs, ys, solid, noRow, noCol, rowIn, colIn };
};
var wayAround = (G, outs, ins, home) => {
  const { xs, ys } = G, W = xs.length;
  const clear = (a, b, own) => !G.solid.some((o) => !(o.x === own.x && o.y === own.y && o.w === own.w) && Math.min(a.x, b.x) < o.x + o.w + NEAR && Math.max(a.x, b.x) > o.x - NEAR && Math.min(a.y, b.y) < o.y + o.h + NEAR && Math.max(a.y, b.y) > o.y - NEAR);
  const tips = (d) => d.ys.flatMap((y, nth) => {
    const first2 = d.dir === 1 ? xs.findIndex((x) => x >= d.x + 20) : xs.findLastIndex((x) => x <= d.x - 20);
    const under = ys.findIndex((v) => v >= y);
    return (first2 < 0 ? [] : [0, 1, 2]).flatMap((k) => {
      const i = first2 + k * d.dir, x = xs[i];
      if (x == null || !clear({ x: d.x, y }, { x, y }, d.own)) return [];
      return [under, under < 0 ? ys.length - 1 : under - 1].flatMap((j) => {
        if (j < 0 || !clear({ x, y }, { x, y: ys[j] }, d.own)) return [];
        return [{ at: j * W + i, pts: [{ x: d.x, y }, { x, y }], cost: Math.abs(x - d.x) + Math.abs(ys[j] - y) + TURN + nth * 20 }];
      });
    });
  });
  const goals = /* @__PURE__ */ new Map();
  for (const t of ins.flatMap(tips)) if (t.cost < (goals.get(t.at)?.cost ?? Infinity)) goals.set(t.at, t);
  if (!goals.size) return null;
  const aim = ins[0].own;
  const left = (p) => {
    const x = xs[p % W], y = ys[Math.floor(p / W)];
    return Math.max(aim.x - x, 0, x - aim.x - aim.w) + Math.max(aim.y - y, 0, y - aim.y - aim.h);
  };
  const heap = [];
  const push = (x) => {
    let i = heap.push(x) - 1;
    while (i && heap[i - 1 >> 1].f > x.f) heap[i] = heap[i - 1 >> 1], i = i - 1 >> 1;
    heap[i] = x;
  };
  const pop = () => {
    const top = heap[0], x = heap.pop();
    if (heap.length) {
      let i = 0;
      for (let c = 1; c < heap.length; c = 2 * i + 1) {
        if (c + 1 < heap.length && heap[c + 1].f < heap[c].f) c++;
        if (heap[c].f >= x.f) break;
        heap[i] = heap[c];
        i = c;
      }
      heap[i] = x;
    }
    return top;
  };
  for (const t of outs.flatMap(tips)) push({ f: t.cost + left(t.at), g: t.cost, s: t.at * 2, pts: t.pts });
  const done = new Uint8Array(W * ys.length * 2);
  let end = null;
  while (heap.length) {
    const c = pop();
    if (end && c.f >= end.cost) break;
    if (done[c.s]) continue;
    done[c.s] = 1;
    const p = c.s >> 1, flat = c.s & 1, goal = goals.get(p);
    if (goal) {
      const cost = c.g + goal.cost + (flat ? TURN : 0);
      if (!end || cost < end.cost) end = { step: c, pts: goal.pts, cost };
    }
    const i = p % W, j = Math.floor(p / W);
    const go = (q, piece, isFlat, len) => {
      if ((isFlat ? G.noRow : G.noCol)[piece] || done[q * 2 + isFlat]) return;
      const tile = (isFlat ? G.rowIn : G.colIn)[piece];
      const g2 = c.g + len * (tile >= 0 && !home.includes(tile) ? FOREIGN : 1) + (isFlat === flat ? 0 : TURN);
      push({ f: g2 + left(q), g: g2, s: q * 2 + isFlat, from: c });
    };
    if (i + 1 < W) go(p + 1, p, 1, xs[i + 1] - xs[i]);
    if (i) go(p - 1, p - 1, 1, xs[i] - xs[i - 1]);
    if (j + 1 < ys.length) go(p + W, p, 0, ys[j + 1] - ys[j]);
    if (j) go(p - W, p - W, 0, ys[j] - ys[j - 1]);
  }
  if (!end) return null;
  const mid = [];
  let first = end.step;
  for (let s = end.step; s; s = s.from) {
    mid.unshift({ x: xs[(s.s >> 1) % W], y: ys[Math.floor((s.s >> 1) / W)] });
    first = s;
  }
  return [...first.pts, ...mid, ...[...end.pts].reverse()].map((p) => ({ ...p }));
};

// src/products/journey/map/crowd.ts
var busiest = (all) => {
  let most = 0;
  for (const s of all) most = Math.max(most, new Set(all.filter((o) => o.lo <= s.lo && o.hi > s.lo).map((o) => o.line)).size);
  return most;
};
var crowded = (L, stageOf, lane, edge, into) => {
  const up = [], flat = [];
  for (const l of L.lines)
    if (l.level !== "everywhere")
      l.P.forEach((p, i) => {
        const q = l.P[i - 1];
        if (!q) return;
        if (Math.abs(p.x - q.x) < 0.5) up.push({ line: l.id, at: p.x, lo: Math.min(p.y, q.y), hi: Math.max(p.y, q.y) });
        else flat.push({ line: l.id, at: p.y, lo: Math.min(p.x, q.x), hi: Math.max(p.x, q.x) });
      });
  const nodes = [...L.nodes.values()];
  let more = false;
  const look = (n, p, lines2, need, to) => {
    const size = p === "x" ? "w" : "h", o = p === "x" ? "y" : "x", across = p === "x" ? "h" : "w";
    const beside = (m) => m[p] + m[size] <= n[p] && m[o] < n[o] + n[across] && m[o] + m[across] > n[o];
    const ends = nodes.filter((m) => stageOf(m.id) === stageOf(n.id) && beside(m)).map((m) => m[p] + m[size]);
    if (!ends.length) return;
    const from = Math.max(...ends);
    const count = busiest(lines2.filter((s) => s.at > from && s.at < n[p] && s.lo < n[o] + n[across] && s.hi > n[o]));
    const short = count ? need + (count - 1) * lane - (n[p] - from) : 0;
    if (short < 1) return;
    to.set(n.id, (to.get(n.id) ?? 0) + Math.ceil(short));
    more = true;
  };
  for (const n of nodes) {
    look(n, "x", up, edge.x, into.x);
    look(n, "y", flat, edge.y, into.y);
  }
  return more;
};
var spread2 = (frames2, extras) => {
  const cuts = (p) => {
    const at2 = /* @__PURE__ */ new Map();
    for (const n of frames2) if (extras[p].has(n.id)) at2.set(Math.round(n[p]), Math.max(at2.get(Math.round(n[p])) ?? 0, extras[p].get(n.id)));
    return (v) => [...at2].reduce((sum, [from, extra]) => sum + (Math.round(v) >= from ? extra : 0), 0);
  };
  const right = cuts("x"), down = cuts("y");
  for (const n of frames2) {
    const x = right(n.x), y = down(n.y);
    n.x += x;
    n.y += y;
  }
  return right;
};

// src/products/journey/map/tidy.ts
var NEAR2 = 7;
var SIDE = 22;
var APART = 14;
var END = 34;
var COST = { turn: 45, on: 160, close: 50, end: 120, side: 15, cross: 4, length: 0.03 };
var ROUNDS = 2;
var stretches = (P) => P.slice(1).map((q, i) => {
  const p = P[i], up = Math.abs(p.x - q.x) < 0.5;
  return up ? { up, at: p.x, lo: Math.min(p.y, q.y), hi: Math.max(p.y, q.y) } : { up, at: p.y, lo: Math.min(p.x, q.x), hi: Math.max(p.x, q.x) };
});
var endsOf = (P) => [[P[0], P[1]], [P[P.length - 1], P[P.length - 2]]].map(([p, q]) => ({ ...p, out: Math.sign(q.x - p.x) }));
var inEnd = (at2, x, out) => (at2 - x) * out > -12 && (at2 - x) * out < END;
var STEPS = [1, 2, 3, 4, 6, 8, 10].flatMap((k) => [k * 8, -k * 8]);
var tidy = (L, lines2, solid, range, simplify2) => {
  const ups = [], flats = [], ends = [];
  const add = (P, n) => {
    for (const s of stretches(P)) (s.up ? ups : flats).push([s.at, s.lo, s.hi, n]);
    for (const e of endsOf(P)) ends.push([e.x, e.y, e.out, n]);
  };
  const drop = (n) => [ups, flats, ends].forEach((list) => list.splice(0, list.length, ...list.filter((x) => x[3] !== n)));
  lines2.forEach((l, n) => add(l.P, n));
  const stretchCost = (s, own, last, n) => {
    let sum = 0;
    for (const o of solid) {
      const a = s.up ? o.x : o.y, b = a + (s.up ? o.w : o.h), c = s.up ? o.y : o.x, d = c + (s.up ? o.h : o.w);
      if (s.at <= a - SIDE || s.at >= b + SIDE || s.lo >= d + NEAR2 || s.hi <= c - NEAR2 || !s.up && (o.id === own || o.id === last)) continue;
      if (s.at > a - NEAR2 && s.at < b + NEAR2) return Infinity;
      if (s.up) sum += COST.side;
    }
    for (const t of s.up ? ups : flats) {
      const gap = Math.abs(s.at - t[0]);
      if (gap < APART && s.lo < t[2] + 12 && s.hi > t[1] - 12 && t[3] !== n) sum += gap < 8 ? COST.on : COST.close;
    }
    for (const t of s.up ? flats : ups) if (t[0] > s.lo && t[0] < s.hi && s.at > t[1] && s.at < t[2] && t[3] !== n) sum += COST.cross;
    if (s.up) {
      for (const e of ends) if (e[1] > s.lo && e[1] < s.hi && e[3] !== n && inEnd(s.at, e[0], e[2])) sum += COST.end;
    }
    return sum;
  };
  const wrong = new Array(lines2.length).fill(true);
  for (let round = 0; round < ROUNDS; round++)
    lines2.forEach((l, n) => {
      if (!wrong[n]) return;
      const known2 = /* @__PURE__ */ new Map();
      const cost = (P2, best) => {
        const S = stretches(P2), base = (P2.length - 2) * COST.turn + S.reduce((sum2, s) => sum2 + s.hi - s.lo, 0) * COST.length;
        let sum = base;
        for (let i = 0; i < S.length && sum < best; i++) {
          const s = S[i], own = i === 0 ? l.from : "", last = i === S.length - 1 ? l.target : "";
          const key = `${s.up}|${s.at}|${s.lo}|${s.hi}|${own}|${last}`;
          let c = known2.get(key);
          if (c === void 0) known2.set(key, c = stretchCost(s, own, last, n));
          sum += c;
        }
        if (sum < best) {
          for (const e of endsOf(P2)) for (const t of ups) if (e.y > t[1] && e.y < t[2] && t[3] !== n && inEnd(t[0], e.x, e.out)) sum += COST.end;
        }
        return sum;
      };
      let P = l.P, now = cost(P, Infinity);
      const plain = (P.length - 2) * COST.turn + stretches(P).reduce((sum, s) => sum + s.hi - s.lo, 0) * COST.length;
      if (P.length <= 4 && now - plain < COST.side) return void (wrong[n] = false);
      const [lo0, hi0] = range(L.nodes.get(l.from)), [lo1, hi1] = range(L.nodes.get(l.target));
      const A0 = P[0], B0 = P[P.length - 1], [outA, outB] = endsOf(P).map((e) => e.out);
      const turn = (Q) => {
        const R = simplify2(Q.map((p) => ({ ...p })));
        if (R.length < 2) return;
        const a = R[0], b = R[R.length - 1];
        if (Math.abs(a.y - A0.y) > 0.5 && (l.src || a.y < lo0 || a.y > hi0)) return;
        if (Math.abs(b.y - B0.y) > 0.5 && (b.y < lo1 || b.y > hi1)) return;
        const [x, y] = endsOf(R);
        if (x.out !== outA || y.out !== outB || R.some((p, i) => i && Math.abs(p.x - R[i - 1].x) > 0.5 && Math.abs(p.y - R[i - 1].y) > 0.5)) return;
        const c = cost(R, now);
        if (c < now - 1) P = R, now = c;
      };
      if (P.length > 4) for (const x of new Set(P.slice(1, -1).map((p) => p.x))) turn([A0, { x, y: A0.y }, { x, y: B0.y }, B0]);
      for (let i = 0; i < P.length - 1; i++) {
        const was = P, p = was[i], c = Math.abs(p.x - was[i + 1].x) < 0.5 ? "x" : "y";
        for (const o of [was[i - 2], was[i + 3]]) if (o) turn(was.map((q, j) => j === i || j === i + 1 ? { ...q, [c]: o[c] } : q));
        for (const d of STEPS) turn(was.map((q, j) => j === i || j === i + 1 ? { ...q, [c]: q[c] + d } : q));
      }
      if (P === l.P) return;
      l.P = P;
      drop(n);
      add(P, n);
    });
};
var colours = (lines2, count) => {
  const out = /* @__PURE__ */ new Map(), done = [];
  for (const l of lines2) {
    if (l.colour === void 0) continue;
    const S = stretches(l.P), near = Array.from({ length: count }, () => 0);
    for (const o of done)
      for (const s of S) for (const t of o.S) if (s.up === t.up && Math.abs(s.at - t.at) < 45) near[o.c] += Math.max(0, Math.min(s.hi, t.hi) - Math.max(s.lo, t.lo) + 12) / (10 + Math.abs(s.at - t.at));
    const c = near.map((n, i) => [n, (i - l.colour % count + count) % count, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0][2];
    out.set(l.id, c);
    done.push({ S, c });
  }
  return out;
};

// src/products/journey/map/tiles.ts
var TILE_GAP = 110;
var gapFor = (lines2) => TILE_GAP + 4 * Math.min(50, Math.max(0, lines2 - 10));
var WIDE = 1.7;
var KEEP = 30;
var apart = (a, b, gap) => a.x >= b.x + b.w + gap || b.x >= a.x + a.w + gap || a.y >= b.y + b.h + gap || b.y >= a.y + a.h + gap;
var pack = (sizes, shared2, gap = TILE_GAP) => {
  let best = [{ put: [], far: 0, score: 0 }];
  sizes.forEach((s, i) => {
    const next = [];
    for (const t of best) {
      const xs = /* @__PURE__ */ new Set([0, ...t.put.flatMap((p) => [p.x, p.x + p.w + gap])]);
      const ys = /* @__PURE__ */ new Set([0, ...t.put.flatMap((p) => [p.y, p.y + p.h + gap])]);
      for (const x of xs)
        for (const y of ys) {
          const b = { x, y, ...s };
          if (t.put.some((p) => !apart(b, p, gap) || y + s.h <= p.y && x < p.x + p.w || x < p.x && y < p.y + p.h)) continue;
          if (y && !t.put.some((p) => p.y + p.h + gap === y && p.x < x + s.w && x < p.x + p.w)) continue;
          const far = t.put.reduce((sum, p, k) => sum + (shared2(i, k) + (k === i - 1 ? 2 : 0)) * (Math.abs(x + s.w / 2 - p.x - p.w / 2) + Math.abs(y + s.h / 2 - p.y - p.h / 2)), t.far);
          const put = [...t.put, b];
          const w = Math.max(...put.map((p) => p.x + p.w)), h = Math.max(...put.map((p) => p.y + p.h));
          const empty = w * h - put.reduce((sum, p) => sum + p.w * p.h, 0);
          next.push({ put, far, score: far * 0.2 + Math.max(w / WIDE, h) * 9 + (w / WIDE + h) + empty / 900 });
        }
    }
    best = next.sort((a, b) => a.score - b.score).slice(0, KEEP);
  });
  return best[0].put;
};
var makeRoom = (was, now, gap = TILE_GAP) => {
  const by = now.map(() => ({ x: 0, y: 0 }));
  const axes = [["x", "w"], ["y", "h"]];
  for (let round = 0; round < 60; round++) {
    let calm = true;
    for (let i = 0; i < now.length; i++)
      for (let j = 0; j < now.length; j++) {
        if (i === j) continue;
        const ways = axes.flatMap(([p2, size]) => {
          const space = was[j][p2] - was[i][p2] - was[i][size];
          if (space < 0) return [];
          const left2 = now[j][p2] + by[j][p2];
          return [{ p: p2, left: left2, short: now[i][p2] + by[i][p2] + now[i][size] + Math.min(space, gap) - left2 }];
        });
        if (!ways.length || ways.some((w) => w.short < 0.5)) continue;
        const other = axes.every(([p2, size]) => now[i][p2] + by[i][p2] < now[j][p2] + by[j][p2] + now[j][size] + gap && now[j][p2] + by[j][p2] < now[i][p2] + by[i][p2] + now[i][size] + gap);
        if (!other) continue;
        const { p, left, short } = ways.reduce((a, b) => b.short < a.short ? b : a);
        const back = Math.min(short, Math.max(0, was[j][p] - left));
        by[i][p] -= back;
        by[j][p] += short - back;
        calm = false;
      }
    if (calm) break;
  }
  return by;
};

// src/products/journey/map/layout.ts
var FW = 180;
var FW_WIDE = 360;
var BLANK_H = 300;
var CARD_H = 148;
var CARD_FOOT = { chip: 32, room: 44, tag: 110 };
var CARD_TEXT = { name: TEXT.map, nameLine: 24, kind: TEXT.title, kindLine: 20, pad: SPACE.card, gap: SPACE.small };
var CAP = 22;
var CAP2 = 40;
var STATE_GAP = 64;
var STATE_SIDE = 48;
var STATES_ACROSS = 3;
var STAGE_PAD = 88;
var STAGE_CARD = { w: 204, h: 124 };
var STAGE_TITLE = STAGE_CARD.h + 56;
var PAGE_GAP = 92;
var HOLD = 10;
var PORT_T = 28;
var PORT_B = 12;
var PORT_M = 36;
var SLOT = 26;
var LANE = 16;
var BAND = 26;
var KINK = 16;
var ROOM = 44;
var ROUNDS2 = 3;
var LONG = 1800;
var LINE_COLOURS = 3;
var GAP_MIN = 190;
var GAP_MAX = 400;
var LEFT = 120;
var TITLE_MAX = 560;
var PILL_H = 22;
var OTHER_W = 270;
var OTHER_H = 104;
var PILL_MAX = 240;
var NO_NAME = "no name";
var isCut = (words, measure) => {
  const room = PILL_MAX - 22;
  let rows = 1, row = "";
  for (const word of words.split(/\s+/)) {
    const next = row ? `${row} ${word}` : word;
    if (measure(next, 12, 600) <= room) row = next;
    else if (measure(word, 12, 600) > room) return true;
    else rows += 1, row = word;
  }
  return rows > 2;
};
var wordsOf = (l) => String(l.words ?? "").trim() || (l.kind === "redirect" ? "sends you on" : l.kind === "next" ? "leads to" : NO_NAME);
var isNoName = (l) => wordsOf(l) === NO_NAME;
var READ_ONLY = ["code", "design", "hand"];
var srcMark = (sources = []) => {
  if (sources.some((x) => !READ_ONLY.includes(x))) return "";
  if (sources.includes("code")) return "from code";
  if (sources.includes("design")) return "design";
  return "";
};
var secs = (ms) => ms % 1e3 === 0 ? `${ms / 1e3} s` : `${(ms / 1e3).toFixed(1)} s`;
var timerText = (m) => Number.isFinite(m.ms) && m.ms > 0 ? `moves on after ${secs(m.ms)}` : "moves on by itself";
var noteOf = (x) => x.tag || x.note ? [{ kind: "note", text: x.tag ?? "", title: x.note ?? x.tag }] : [];
var marksOf = (p, names) => {
  const out = noteOf(p);
  for (const m of p.marks ?? [])
    if (m?.kind === "timer") {
      const t = timerText(m);
      out.push({ kind: "timer", text: t, title: `${t.replace(/^m/, "M")}, to ${m.to ? names.at(m.to) : "the next page"}${m.timeKnown === false ? " (how long is not known)" : ""}` });
    }
  const away = (p.marks ?? []).filter((m) => m?.kind === "outside");
  if (away.length)
    out.push({
      kind: "outside",
      text: away.length > 1 ? `leaves the app (${away.length})` : "leaves the app",
      title: away.map((m) => `${String(m.words ?? "").trim() || NO_NAME}${m.to ? ` goes to ${m.to}` : " goes outside the app"}${m.newTab ? ", in a new tab" : ""}`).join("\n")
    });
  return out;
};
var pillWidth = (l, measure) => {
  const mark = srcMark(l.sources);
  const wt = l.level === "main" ? 600 : 500;
  return Math.ceil(Math.min(PILL_MAX, measure(wordsOf(l), 12, wt) + 20 + (mark ? measure(mark, 11, 400) + 6 : 0)));
};
var blankOf = (model, id, story, names) => {
  if (!story) return { title: "No story yet", sub: model.pages[id]?.patterns?.join(", ") || id };
  const p = model.pages[id];
  return { title: names.isState(id) ? names.state(id) : names.page(id), sub: p?.patterns?.join(", ") || "" };
};
var layout = (model, J, names, measure, frameH = BLANK_H, anchors, saved, frameW = FW) => draw(model, J, names, measure, frameH, anchors, saved, frameW, extrasOf(model, J, names, measure, frameH, frameW));
var known = /* @__PURE__ */ new WeakMap();
var extrasOf = (model, J, names, measure, frameH, frameW) => {
  const sizes = known.get(J) ?? /* @__PURE__ */ new Map(), key = `${frameW}x${frameH}`;
  known.set(J, sizes);
  let extras = sizes.get(key);
  if (!extras) {
    extras = { x: /* @__PURE__ */ new Map(), y: /* @__PURE__ */ new Map(), colour: /* @__PURE__ */ new Map() };
    const stage = new Map((J.stages ?? []).flatMap((s, i) => s.pages.map((id) => [id, i])));
    for (let round = 0; round < ROUNDS2; round++) {
      const L = draw(model, J, names, measure, frameH, void 0, void 0, frameW, extras);
      if (!crowded(L, (id) => stage.get(L.nodes.get(id)?.of ?? id) ?? -1, LANE, { x: 2 * ROOM, y: STATE_GAP }, extras)) break;
    }
    extras.colour = colours(draw(model, J, names, measure, frameH, void 0, void 0, frameW, extras).lines.filter((l) => l.level !== "everywhere"), LINE_COLOURS);
    sizes.set(key, extras);
  }
  return extras;
};
var draw = (model, J, names, measure, frameH, anchors, saved, frameW, extras) => {
  const across = frameW > FW ? 2 : STATES_ACROSS;
  const linked = new Set(J.links.flatMap((l) => [l.from, l.to]));
  const nodes = /* @__PURE__ */ new Map();
  const maxCol = Math.max(0, ...J.pages.map((p) => p.col));
  const caps = [];
  const markW = (m) => measure(m.text, 12, 400) + 18;
  const capOf = (p) => {
    const name = names.page(p.id);
    const marks = marksOf(p, names);
    const mw = marks.reduce((a, m) => a + markW(m) + 8, 0);
    const twoRows = marks.length > 0 && Math.min(frameW, measure(name, 13, 600)) + 8 + mw > frameW + 40;
    return { name, marks, rows: twoRows ? 2 : 1 };
  };
  const linesOf = (text, px2, weight, room = frameW - 2 * CARD_TEXT.pad) => {
    let lines3 = 1, at2 = 0;
    for (const word of text.split(" ")) {
      const w = measure(`${word} `, px2, weight);
      if (at2 && at2 + w > room) lines3++, at2 = 0;
      lines3 += Math.floor(w / room);
      at2 += w % room;
    }
    return lines3;
  };
  const cardH = (p, name) => {
    const T = CARD_TEXT;
    const foot = Math.max(CARD_FOOT.room, linesOf(p.tag ?? "", T.kind, 400, CARD_FOOT.tag) * T.kindLine + T.gap);
    return Math.max(CARD_H, 2 * T.pad + linesOf(p.card, T.kind, 400) * T.kindLine + T.gap + linesOf(name, T.name, 600) * T.nameLine + foot);
  };
  const keyOf = (x, kind) => `${x.story ?? `${kind}:${x.id}`}${x.nth ? `~${x.nth}` : ""}`;
  const colPages = Array.from({ length: maxCol + 1 }, () => []);
  const order = new Map(J.pages.map((p, i) => [p, i]));
  J.pages.forEach((p) => colPages[p.col].push(p));
  const rowOf = (p) => Number.isFinite(p.row) ? p.row : order.get(p);
  for (const c of colPages) c.sort((a, b) => rowOf(a) - rowOf(b) || order.get(a) - order.get(b));
  for (let c = 0; c <= maxCol; c++) {
    let y = 0;
    colPages[c].forEach((p, i) => {
      const cp = capOf(p);
      if (i > 0) y += PAGE_GAP + (cp.rows === 2 ? CAP2 - CAP : 0);
      else if (cp.rows === 2) y += CAP2 - CAP;
      const n = { id: p.id, key: keyOf(p, "page"), kind: "page", col: c, x: 0, y, w: frameW, h: p.card ? cardH(p, names.page(p.id)) : frameH, cap: cp, page: p, card: p.card, blank: p.card ? { title: names.page(p.id), sub: p.card } : blankOf(model, p.id, p.story, names) };
      nodes.set(p.id, n);
      y += n.h;
      const states = [...p.states ?? []].sort((a, b) => Number(linked.has(b.id)) - Number(linked.has(a.id)));
      const alone = states.filter((x) => linked.has(x.id)).length;
      states.forEach((s, k) => {
        const at2 = k < alone ? 0 : (k - alone) % across;
        if (at2 === 0) y += STATE_GAP;
        nodes.set(s.id, { id: s.id, key: keyOf(s, "state"), kind: "state", col: c, x: at2 * (frameW + STATE_SIDE), y, w: frameW, h: s.card ? cardH(s, names.state(s.id)) : frameH, of: p.id, cap: { name: names.state(s.id), marks: noteOf(s), rows: 1 }, card: s.card, blank: s.card ? { title: names.state(s.id), sub: s.card } : blankOf(model, s.id, s.story, names) });
        if (k < alone || at2 === across - 1 || k === states.length - 1) y += frameH;
      });
    });
  }
  const jumpCol = maxCol + 1;
  (J.jumps ?? []).filter((x) => model.journeys.some((y) => y.id === x.to)).forEach((x, i) => {
    const text = names.journey(x.to);
    nodes.set("jump:" + x.to, { id: "jump:" + x.to, key: "journey:" + x.to, kind: "jump", col: jumpCol, x: 0, y: i * (OTHER_H + 36), w: OTHER_W, h: OTHER_H, to: x.to, text });
  });
  const lines2 = [];
  for (const l of J.links) {
    if (!nodes.has(l.from)) continue;
    if (l.to === "(previous)") continue;
    const to = nodes.has(l.to) ? l.to : l.jump && nodes.has("jump:" + l.jump) ? "jump:" + l.jump : null;
    if (!to) continue;
    const level = l.kind === "redirect" ? "everywhere" : ["main", "branch", "everywhere"].includes(l.level) ? l.level : "branch";
    lines2.push({ ...l, target: to, level, P: [], S: [], pillW: l.kind === "next" ? 0 : pillWidth({ ...l, level }, measure), key: "" });
  }
  const rank = { main: 0, branch: 1, everywhere: 2 };
  lines2.sort((a, b) => rank[a.level] - rank[b.level] || nodes.get(a.from).col - nodes.get(b.from).col || nodes.get(a.from).y - nodes.get(b.from).y);
  let colourIx = 0;
  for (const l of lines2) {
    l.style = l.target.startsWith("jump:") ? "ho" : l.kind === "redirect" || l.kind === "timer" ? "sy" : l.level === "main" ? "m" : l.level === "branch" ? "br" : "tb";
    if (l.style === "br" || l.style === "sy") l.colour = colourIx++;
  }
  const gapNeed = /* @__PURE__ */ new Map();
  const need = (g2, w) => gapNeed.set(g2, Math.max(gapNeed.get(g2) ?? 0, w));
  const lanes = /* @__PURE__ */ new Map();
  const lane = (g2) => lanes.set(g2, (lanes.get(g2) ?? 0) + 1);
  for (const l of lines2) {
    const fc = nodes.get(l.from).col, tc = nodes.get(l.target).col;
    if (l.level !== "everywhere" && Math.abs(tc - fc) === 1) {
      need(Math.min(fc, tc), l.pillW + 64);
      lane(Math.min(fc, tc));
    } else if (l.level !== "everywhere") {
      lane(tc > fc ? fc : fc - 1);
      lane(tc > fc ? tc - 1 : tc);
    }
  }
  const lastCols = new Set((J.stages ?? []).map((s) => Math.max(...s.pages.map((id) => nodes.get(id)?.col ?? 0))));
  const gapW = (g2) => (lastCols.has(g2) ? 2 * STAGE_PAD + 20 : 0) + Math.max(GAP_MIN, Math.min(GAP_MAX, Math.max(gapNeed.get(g2) ?? 0, 2 * ROOM + 30 + (lanes.get(g2) ?? 0) * LANE)));
  const colW = Array.from({ length: jumpCol + 1 }, () => frameW);
  for (const n of nodes.values()) colW[n.col] = Math.max(colW[n.col], n.x + n.w);
  const colX = [LEFT];
  for (let c = 1; c <= jumpCol; c++) colX[c] = colX[c - 1] + colW[c - 1] + gapW(c - 1);
  for (const n of nodes.values()) n.x += colX[n.col];
  const group = /* @__PURE__ */ new Map();
  const tiled = (J.stages?.length ?? 0) > 1;
  const colGroup = [];
  if (tiled) {
    J.stages.forEach((s, i) => s.pages.forEach((id) => group.set(id, i)));
    for (const n of nodes.values()) {
      const g2 = n.kind === "jump" ? J.stages.length : group.get(n.of ?? n.id);
      group.set(n.id, g2);
      colGroup[n.col] = g2;
    }
  }
  for (const g2 of new Set([...nodes.values()].map((n) => group.get(n.id)))) {
    const own = [...nodes.values()].filter((n) => group.get(n.id) === g2);
    const right = spread2(own, extras);
    for (const c of new Set(own.map((n) => n.col))) {
      const end = colX[c] + colW[c];
      colX[c] = colX[c] + right(colX[c]);
      colW[c] = end + right(end - 1) - colX[c];
    }
  }
  const ground = (own) => {
    const x = Math.min(...own.map((n) => n.x)) - STAGE_PAD, y = Math.min(...own.map((n) => n.y)) - CAP2 - STAGE_TITLE;
    return { x, y, w: Math.max(...own.map((n) => n.x + n.w)) + STAGE_PAD - x, h: Math.max(...own.map((n) => n.y + n.h)) + STAGE_PAD - y };
  };
  const blocks = () => {
    const own = [];
    for (const n of nodes.values()) (own[group.get(n.id)] ??= []).push(n);
    return [...own].flatMap((o) => o ? [ground(o)] : []);
  };
  const above = [];
  const gap = gapFor(tiled ? lines2.filter((l) => l.level !== "everywhere" && group.get(l.from) !== group.get(l.target)).length : 0);
  const roomOf = (a) => a.base + a.every ? 34 + (a.base + a.every) * BAND : 0;
  const withRoom = (b, i) => ({ ...b, y: b.y - roomOf(above[i]), h: b.h + roomOf(above[i]) });
  if (tiled) {
    const ids = [...new Set(group.values())].sort((a, b) => a - b);
    for (const [id, g2] of group) group.set(id, ids.indexOf(g2));
    colGroup.forEach((g2, c) => colGroup[c] = ids.indexOf(g2));
    const passing = /* @__PURE__ */ new Map();
    ids.forEach((_, i) => above[i] = { base: 0, every: 0 });
    for (const l of lines2) {
      const f = nodes.get(l.from), t = nodes.get(l.target), g2 = group.get(f.id);
      const every = l.level === "everywhere";
      if (g2 !== group.get(t.id) || f === t || !every && Math.abs(f.col - t.col) < 2) continue;
      for (let c = Math.min(f.col, t.col) - 1; c <= Math.max(f.col, t.col); c++) {
        const key = `${g2}|${every ? f.id : ""}|${c}`, n = (passing.get(key) ?? 0) + 1;
        passing.set(key, n);
        above[g2][every ? "every" : "base"] = Math.max(above[g2][every ? "every" : "base"], n);
      }
    }
    const boxes2 = blocks(), room = above.map(roomOf);
    const shared2 = /* @__PURE__ */ new Map();
    for (const l of lines2) {
      if (l.level === "everywhere") continue;
      const a = group.get(l.from), b = group.get(l.target), key = `${Math.max(a, b)},${Math.min(a, b)}`;
      shared2.set(key, (shared2.get(key) ?? 0) + 1);
    }
    const at2 = pack(boxes2.map((b, i) => ({ w: b.w, h: b.h + room[i] })), (a, b) => shared2.get(`${a},${b}`) ?? 0, gap);
    const move = boxes2.map((b, i) => ({ x: at2[i].x + LEFT - STAGE_PAD - b.x, y: at2[i].y + room[i] - b.y }));
    for (const n of nodes.values()) {
      n.x += move[group.get(n.id)].x;
      n.y += move[group.get(n.id)].y;
    }
    colGroup.forEach((g2, c) => colX[c] = colX[c] + move[g2].x);
  }
  const used = /* @__PURE__ */ new Map();
  for (const n of nodes.values()) {
    const c = (used.get(n.key) ?? 0) + 1;
    used.set(n.key, c);
    if (c > 1) n.key += "~" + c;
  }
  const lineKeys = /* @__PURE__ */ new Map();
  for (const l of lines2) {
    const base = `${nodes.get(l.from).key}>${nodes.get(l.target).key}`;
    const c = (lineKeys.get(base) ?? 0) + 1;
    lineKeys.set(base, c);
    l.key = c > 1 ? `${base}~${c}` : base;
  }
  const stageKeys = (J.stages ?? []).map((s, i, list) => {
    const same = list.slice(0, i).filter((x) => x.title === s.title).length;
    return `stage:${s.title}${same ? `~${same + 1}` : ""}`;
  });
  const moves = saved && Object.keys(saved.frames).length ? saved.frames : void 0;
  if (moves)
    J.stages?.forEach((s, i) => {
      const own = moves[stageKeys[i]];
      if (!own) return;
      const cols = /* @__PURE__ */ new Set();
      for (const n of nodes.values())
        if (s.pages.includes(n.of ?? n.id)) {
          n.x += own.dx;
          n.y += own.dy;
          cols.add(n.col);
        }
      for (const c of cols) colX[c] = colX[c] + own.dx;
    });
  const before = moves && tiled ? blocks().map(withRoom) : [];
  if (moves)
    for (const n of nodes.values()) {
      const own = moves[n.key], pg = n.of ? moves[nodes.get(n.of)?.key ?? ""] : void 0;
      n.x += (own?.dx ?? 0) + (pg?.dx ?? 0);
      n.y += (own?.dy ?? 0) + (pg?.dy ?? 0);
    }
  if (before.length) {
    const by = makeRoom(before, blocks().map(withRoom), gap);
    for (const n of nodes.values()) {
      n.x += by[group.get(n.id)].x;
      n.y += by[group.get(n.id)].y;
    }
    colGroup.forEach((g2, c) => colX[c] = colX[c] + by[g2].x);
  }
  for (const n of nodes.values()) {
    if (n.kind === "jump" || !n.cap || n.card) continue;
    if (n.kind === "state") {
      caps.push({ x: n.x, y: n.y - 20, w: Math.min(n.w, measure(n.cap.name, 12, 500) + 2), h: 16, kind: "cap", id: n.id });
      continue;
    }
    const cw = Math.min(frameW, measure(n.cap.name, 13, 600) + 2);
    caps.push({ x: n.x, y: n.y - CAP, w: cw, h: 18, kind: "cap", id: n.id });
    let mx = n.cap.rows === 2 ? n.x : n.x + cw + 8;
    for (const m of n.cap.marks) {
      m.box = { x: mx, y: n.y - (n.cap.rows === 2 ? CAP2 : CAP), w: markW(m), h: 18 };
      caps.push({ ...m.box, kind: "mark", id: n.id });
      mx += m.box.w + 8;
    }
  }
  const all = [...nodes.values()];
  const stages = (J.stages ?? []).flatMap((s, i) => {
    const own = all.filter((n) => s.pages.includes(n.of ?? n.id));
    if (!own.length) return [];
    const b = ground(own);
    const key = stageKeys[i], card = moves?.[`title ${key}`];
    return [{ key, no: s.no ?? i + 1, title: s.title, steps: s.pages.length, card: { x: b.x + STAGE_PAD + (card?.dx ?? 0), y: b.y + 32 + (card?.dy ?? 0), ...STAGE_CARD }, ...b }];
  });
  const top = Math.min(...all.map((n) => n.y - (n.cap?.rows === 2 ? CAP2 : CAP)), ...stages.map((s) => s.y));
  for (const l of lines2) {
    const r = anchors?.at[l.id], f = nodes.get(l.from);
    if (!r || !f || f.kind === "jump") continue;
    const k = f.w / anchors.screenW;
    const b = { x: f.x + r.x * k, y: f.y + r.y * k, w: r.w * k, h: r.h * k };
    if (b.y + b.h / 2 >= f.y + PORT_T && b.y + b.h / 2 <= f.y + f.h - PORT_B && b.x >= f.x - 1 && b.x + b.w <= f.x + f.w + 1) l.src = b;
  }
  const L = { J, nodes, lines: lines2, caps, stages, colX, top, title: { x: 0, y: 0, w: 0, h: 0, text: "", sub: "" }, stale: 0 };
  const inCol = (c) => all.filter((n) => n.col === c);
  const gapL = moves ? (g2) => g2 < 0 ? Math.min(...all.map((n) => n.x)) - LEFT : Math.max(colX[g2] + colW[g2], ...inCol(g2).map((n) => n.x + n.w)) : (g2) => g2 < 0 ? colX[0] - LEFT : colX[g2] + colW[g2];
  const gapR = moves ? (g2) => g2 < 0 ? Math.min(...all.map((n) => n.x)) : Math.min(...inCol(g2 + 1).map((n) => n.x), colX[g2 + 1] ?? Infinity) : (g2) => g2 < 0 ? colX[0] : colX[g2 + 1];
  const boxes = tiled ? blocks() : [];
  const tops = boxes.map((b, i) => ({ y: b.y, every: b.y - 34 - above[i].base * BAND - 8 }));
  const full = boxes.map(withRoom);
  route(L, gapL, gapR, !!moves, tiled ? { of: (id) => group.get(id), ofCol: (c) => colGroup[c], tops, full, gap } : void 0);
  if (saved) {
    const edits = lines2.map((l) => ({ key: l.key, pts: l.P.map((p) => [p.x, p.y]), line: l }));
    L.stale = applyLineEdits(edits, saved).length;
    for (const e of edits) {
      if (!e.auto || !e.segs) continue;
      e.line.edit = { auto: e.auto, mid: e.mid ?? -1, segs: e.segs, endStub: e.endStub ?? STUB };
      if (e.segs.some((sg) => sg.moved)) e.line.P = e.pts.map(([x, y]) => ({ x, y }));
    }
  }
  for (const l of lines2) {
    l.S = trim(cleanRoute(l.P));
    l.long = l.P.reduce((sum, p, i) => sum + (i ? Math.abs(p.x - l.P[i - 1].x) + Math.abs(p.y - l.P[i - 1].y) : 0), 0) > LONG;
    l.colour = l.colour === void 0 ? void 0 : extras.colour.get(l.id) ?? l.colour;
  }
  const bandTop = Math.min(top, ...lines2.filter((l) => l.band === "top").flatMap((l) => l.P.map((p) => p.y)));
  const goal = J.goal ? names.page(J.goal) : null;
  const sub = [`Starts at ${names.page(J.start)}`, goal ? `ends at ${goal}${J.goalOrigin === "auto" ? " (worked out)" : ""}` : "no end found, so every line is a side path"].join(", ");
  L.title = { x: colX[0], y: bandTop - 62, w: Math.min(TITLE_MAX, Math.max(measure(J.title, 15, 600), measure(sub, 12, 400)) + 4), h: 38, text: J.title, sub };
  placeLabels(L);
  return L;
};
var route = (L, gapL, gapR, moved, tiles) => {
  const edge = (g2) => !!tiles && tiles.ofCol(g2) !== tiles.ofCol(g2 + 1);
  const EDGE = STAGE_PAD + TILE_GAP / 2;
  const H = [];
  const V = [];
  const ports = /* @__PURE__ */ new Map();
  const clash = (me, e) => (e.cls === "base" || e.cls === me.cls) && !(me.merge && me.merge === e.merge);
  const hFree = (me, y, x0, x1) => !H.some((e) => clash(me, e) && Math.abs(e.y - y) < (e.cls === me.cls ? SLOT : SLOT - 8) && Math.min(x0, x1) < e.x1 && Math.max(x0, x1) > e.x0);
  const vFree = (me, x, y0, y1) => !V.some((e) => clash(me, e) && Math.abs(e.x - x) < LANE && Math.min(y0, y1) < e.y1 + 6 && Math.max(y0, y1) > e.y0 - 6);
  const pFree = (me, n, side, y) => !(ports.get(n.id + side) ?? []).some((e) => clash(me, e) && Math.abs(e.y - y) < SLOT);
  const addH = (me, y, x0, x1) => H.push({ y, x0: Math.min(x0, x1), x1: Math.max(x0, x1), cls: me.cls, merge: me.merge });
  const addV = (me, x, y0, y1) => V.push({ x, y0: Math.min(y0, y1), y1: Math.max(y0, y1), cls: me.cls, merge: me.merge });
  const addP = (me, n, side, y) => {
    const k = n.id + side;
    ports.set(k, [...ports.get(k) ?? [], { y, cls: me.cls, merge: me.merge }]);
  };
  const range = (n) => n.kind === "jump" ? [n.y + 12, n.y + n.h - 12] : [n.y + PORT_T, n.y + n.h - PORT_B];
  const around = (lo, hi, pref, step = 6) => {
    const out = [];
    if (hi < lo) return out;
    pref = Math.max(lo, Math.min(hi, pref));
    for (let d = 0; d <= hi - lo + step; d += step) {
      if (pref + d <= hi) out.push(pref + d);
      if (d && pref - d >= lo) out.push(pref - d);
    }
    out.push(lo, hi);
    return out;
  };
  const sideX = (n, side) => side === "r" ? n.x + n.w : n.x;
  const solid = [...frames(L), ...L.caps, ...L.stages.map((s) => ({ ...s.card, id: s.key }))];
  const inWay = (p, q, f, t, ends = false, away = 7) => {
    const box = segBox(p, q, away);
    return solid.some((o) => (ends || o.id !== f.id && o.id !== t.id) && hitR(box, o));
  };
  const blocked = (P, f, t) => P.some((p, i) => i > 0 && inWay(P[i - 1], p, f, t));
  let grid;
  const trunks = /* @__PURE__ */ new Map();
  let evTop;
  const portY = (me, n, side, pref, stub) => {
    const [lo, hi] = range(n);
    const xa = sideX(n, side);
    for (const y of around(lo, hi, pref)) if (pFree(me, n, side, y) && hFree(me, y, xa, stub)) return y;
    return null;
  };
  const laneX = (me, g2, fromLeft, y0, y1) => {
    const l = (edge(g2) && !fromLeft ? gapR(g2) - EDGE : gapL(g2)) + ROOM, r = (edge(g2) && fromLeft ? gapL(g2) + EDGE : gapR(g2)) - ROOM;
    for (let k = 0; k < 40; k++) {
      const x = fromLeft ? l + k * LANE : r - k * LANE;
      if (x < l - 0.5 || x > r + 0.5) break;
      if (vFree(me, x, y0, y1)) return x;
    }
    return null;
  };
  for (const l of L.lines) {
    const f = L.nodes.get(l.from), t = L.nodes.get(l.target);
    const me = { cls: l.level === "everywhere" ? "ev:" + l.from : "base", merge: t.kind === "jump" ? `${t.id}|${l.level === "everywhere" ? "ev" : "base"}` : null };
    const dc = t.col - f.col;
    let pts = null;
    const srcY = l.src ? l.src.y + l.src.h / 2 : void 0;
    const commit = (P) => {
      for (let i = 0; i < P.length - 1; i++) {
        const a = P[i], b = P[i + 1];
        const who = i >= P.length - 3 ? me : { cls: me.cls };
        if (Math.abs(a.y - b.y) < 0.5) addH(who, a.y, a.x, b.x);
        else addV(who, a.x, a.y, b.y);
      }
      return P;
    };
    if (f === t) {
      const r = f.x + f.w, [lo, hi] = range(f);
      const y02 = portY(me, f, "r", f.y + PORT_M, r + 30) ?? lo;
      const y1 = y02 + 24 <= hi ? y02 + 24 : Math.max(lo, y02 - 24);
      pts = [{ x: r, y: y02 }, { x: r + 30, y: y02 }, { x: r + 30, y: y1 }, { x: r, y: y1 }];
      addP(me, f, "r", y02);
      addP(me, f, "r", y1);
      l.loop = { x: r + 36, y: (y02 + y1) / 2 };
    }
    const same = !tiles || tiles.of(f.id) === tiles.of(t.id);
    if (!pts && same && me.cls === "base" && Math.abs(dc) === 1) {
      const fs = dc > 0 ? "r" : "l", ts = dc > 0 ? "l" : "r", g2 = Math.min(f.col, t.col);
      const xa = sideX(f, fs), xb = sideX(t, ts);
      const [flo, fhi] = range(f), [tlo, thi] = range(t);
      const lo = Math.max(flo, tlo), hi = Math.min(fhi, thi);
      const tr = me.merge ? trunks.get(me.merge + "|n") : void 0;
      const pref = tr ? tr.y : srcY ?? lo + (hi - lo) * (l.level === "main" ? 0.5 : 0.62);
      for (const y of around(lo, hi, pref)) {
        if (tr && y !== tr.y || !pFree(me, f, fs, y) || !pFree(me, t, ts, y) || !hFree(me, y, xa, xb)) continue;
        pts = [{ x: xa, y }, { x: xb, y }];
        addP(me, f, fs, y);
        addP(me, t, ts, y);
        if (me.merge && !tr) trunks.set(me.merge + "|n", { x: xb, y });
        break;
      }
      if (!pts) {
        const nearL = dc > 0;
        for (let k = 0; k < 30 && !pts; k++) {
          const x = nearL ? gapL(g2) + ROOM + k * LANE : gapR(g2) - ROOM - k * LANE;
          if (x < gapL(g2) + ROOM / 2 || x > gapR(g2) - ROOM / 2) break;
          const y02 = portY(me, f, fs, srcY ?? f.y + f.h * 0.55, x);
          const y1 = tr ? tr.y : portY(me, t, ts, t.y + t.h * 0.55, x);
          if (y02 == null || y1 == null || !vFree(me, x, y02, y1) || !hFree(me, y1, x, xb)) continue;
          pts = [{ x: xa, y: y02 }, { x, y: y02 }, { x, y: y1 }, { x: xb, y: y1 }];
          addP(me, f, fs, y02);
          addP(me, t, ts, y1);
          if (me.merge && !tr) trunks.set(me.merge + "|n", { x: xb, y: y1 });
        }
      }
    }
    if (!pts && same && me.cls === "base" && dc === 0) {
      const g2 = f.col;
      const y02 = portY(me, f, "r", srcY ?? f.y + f.h * 0.5, gapL(g2) + ROOM);
      const y1 = portY(me, t, "r", t.y + t.h * 0.5, gapL(g2) + ROOM);
      const x = y02 != null && y1 != null ? laneX(me, g2, true, y02, y1) : null;
      if (x != null && y02 != null && y1 != null) {
        pts = [{ x: f.x + f.w, y: y02 }, { x, y: y02 }, { x, y: y1 }, { x: t.x + t.w, y: y1 }];
        addP(me, f, "r", y02);
        addP(me, t, "r", y1);
      }
    }
    if (pts && f !== t && blocked(pts, f, t)) pts = null;
    const dir = t.x >= f.x + f.w ? 1 : t.x + t.w <= f.x ? -1 : 0;
    const doorYs = (n, pref) => {
      const [lo, hi] = range(n);
      return [...new Set([pref, n.y + PORT_M, n.y + n.h / 2, hi].map((y) => Math.round(Math.max(lo, Math.min(hi, y)))))];
    };
    const y0 = srcY ?? f.y + f.h / 2;
    if (!pts && me.cls === "base" && !me.merge && dir) {
      const fs = dir > 0 ? "r" : "l", ts = dir > 0 ? "l" : "r", xa = sideX(f, fs), xb = sideX(t, ts), near = xa + dir * ROOM, last = xb - dir * ROOM;
      const clear = (P) => !blocked(P, f, t) && P.every((p, i) => !i || (Math.abs(p.y - P[i - 1].y) < 0.5 ? hFree(me, p.y, P[i - 1].x, p.x) : vFree(me, p.x, P[i - 1].y, p.y)));
      const from = portY(me, f, fs, y0, near);
      const xs = (last - near) * dir < 0 ? [] : [0, 1, 2, 3, 4].flatMap((k) => [last - dir * k * LANE, near + dir * k * LANE]).filter((x) => (x - near) * dir >= -0.5 && (last - x) * dir >= -0.5);
      for (const want of from == null ? [] : doorYs(t, from)) {
        const to = portY(me, t, ts, want, last);
        if (to == null) continue;
        pts = (Math.abs(to - from) < 0.5 ? [[{ x: xa, y: to }, { x: xb, y: to }]] : xs.map((x) => [{ x: xa, y: from }, { x, y: from }, { x, y: to }, { x: xb, y: to }])).find(clear) ?? null;
        if (!pts) continue;
        addP(me, f, fs, from);
        addP(me, t, ts, to);
        break;
      }
    }
    if (!pts && f !== t && (tiles || moved)) {
      const doors = (n, pref, first) => (first === "r" ? ["r", "l"] : ["l", "r"]).map((side) => ({ x: sideX(n, side), dir: side === "r" ? 1 : -1, own: n, ys: [...new Set(doorYs(n, pref).map((y) => Math.round(portY(me, n, side, y, sideX(n, side) + (side === "r" ? 30 : -30)) ?? y)))] }));
      grid ??= gridOf(solid, frames(L), tiles?.full ?? [], tiles?.gap ?? TILE_GAP);
      const way = wayAround(grid, doors(f, y0, dir < 0 ? "l" : "r").map((d) => srcY == null ? d : { ...d, ys: d.ys.slice(0, 1) }), doors(t, y0, dir < 0 ? "r" : "l"), tiles ? [tiles.of(f.id), tiles.of(t.id)] : []);
      if (way) {
        const P = simplify(way);
        for (let i = 1; i < P.length - 2; i++) {
          const p = P[i], q = P[i + 1], flat = Math.abs(p.y - q.y) < 0.5;
          const taken = (d2, space, away) => (d2 !== 0 || away > 7) && inWay(flat ? { x: p.x, y: p.y + d2 } : { x: p.x + d2, y: p.y }, flat ? { x: q.x, y: q.y + d2 } : { x: q.x + d2, y: q.y }, f, t, true, away) || (flat ? H.some((e) => clash(me, e) && Math.abs(e.y - p.y - d2) < space && Math.min(p.x, q.x) < e.x1 && Math.max(p.x, q.x) > e.x0) : V.some((e) => clash(me, e) && Math.abs(e.x - p.x - d2) < space && Math.min(p.y, q.y) < e.y1 && Math.max(p.y, q.y) > e.y0));
          const d = [[LANE, flat ? 12 : ROOM / 2], [LANE, 7], [LANE / 2, 7]].flatMap(([space, away]) => {
            const most = Math.floor(((tiles?.gap ?? TILE_GAP) / 2 - 6) / space) + (away > 7 ? 4 : 0);
            return Array.from({ length: most + 1 }, (_, k) => k * space).flatMap((x) => x ? [x, -x] : [0]).filter((x) => !taken(x, space, away)).slice(0, 1);
          })[0] ?? 0;
          if (flat) p.y += d, q.y += d;
          else p.x += d, q.x += d;
        }
        pts = P;
        addP(me, f, P[0].x > f.x ? "r" : "l", P[0].y);
        addP(me, t, P[P.length - 1].x > t.x ? "r" : "l", P[P.length - 1].y);
      }
    }
    if (!pts) {
      const bandStart = tiles ? me.cls === "base" ? tiles.tops[tiles.of(f.id)].y - 34 : tiles.tops[tiles.of(f.id)].every : me.cls === "base" ? L.top - 34 : evTop ??= Math.min(L.top - 34, ...H.filter((e) => e.cls === "base" && e.y < L.top).map((e) => e.y)) - BAND - 8;
      const fwd = dc >= 0;
      const fs = dc >= 0 ? "r" : "l", ts = dc > 0 ? "l" : "r";
      const gf = dc >= 0 ? f.col : f.col - 1, gt = dc > 0 ? t.col - 1 : t.col;
      const xa = sideX(f, fs), xb = sideX(t, ts);
      const tr = me.merge ? trunks.get(me.merge + "|" + gt + "u") : void 0;
      const prefF = srcY ?? f.y + PORT_M;
      const prefT = t.y + (t.kind === "jump" ? t.h / 2 : PORT_M);
      const x1guess = fwd ? gapL(gf) + ROOM : gapR(gf) - ROOM;
      const y02 = portY(me, f, fs, prefF, x1guess) ?? prefF;
      const y1 = tr ? tr.y : portY(me, t, ts, prefT, dc > 0 ? gapR(gt) - ROOM : gapL(gt) + ROOM) ?? prefT;
      let yb = null;
      for (let k = 0; k < 60; k++) {
        const y = bandStart - k * BAND;
        if (hFree({ cls: me.cls }, y, Math.min(xa, xb) - 40, Math.max(xa, xb) + 40)) {
          yb = y;
          break;
        }
      }
      yb ??= bandStart;
      const x1 = laneX(me, gf, dc >= 0, y02, yb) ?? x1guess;
      const x2 = tr ? tr.x : laneX(me, gt, !(dc > 0), yb, y1) ?? (dc > 0 ? gapR(gt) - ROOM : gapL(gt) + ROOM);
      pts = [{ x: xa, y: y02 }, { x: x1, y: y02 }, { x: x1, y: yb }, { x: x2, y: yb }, { x: x2, y: y1 }, { x: xb, y: y1 }];
      addP(me, f, fs, y02);
      addP(me, t, ts, y1);
      if (me.merge && !tr) trunks.set(me.merge + "|" + gt + "u", { x: x2, y: y1 });
      l.band = "top";
    }
    if (pts.length === 4 && f !== t && Math.abs(pts[0].y - pts[1].y) < 0.5 && Math.abs(pts[0].y - pts[3].y) < KINK) {
      const y = pts[3].y, [lo, hi] = range(f);
      if (y >= lo && y <= hi && !inWay({ x: pts[0].x, y }, pts[3], f, t)) pts = [{ x: pts[0].x, y }, pts[3]];
    }
    l.P = commit(simplify(pts));
  }
  if (tiles || moved)
    tidy(L, L.lines.filter((l) => l.P.length > 1 && l.level !== "everywhere" && l.band !== "top" && l.from !== l.target && !l.target.startsWith("jump:")), solid, range, simplify);
};
var simplify = (P) => {
  const out = [];
  for (const p of P) {
    const a = out[out.length - 1];
    if (a && Math.abs(a.x - p.x) < 0.5 && Math.abs(a.y - p.y) < 0.5) continue;
    out.push(p);
    while (out.length >= 3) {
      const [x, y, z] = out.slice(-3);
      if (Math.abs(x.x - y.x) < 0.5 && Math.abs(y.x - z.x) < 0.5 || Math.abs(x.y - y.y) < 0.5 && Math.abs(y.y - z.y) < 0.5) out.splice(out.length - 2, 1);
      else break;
    }
  }
  return out;
};
var trim = (P) => {
  const Q = P.map((p) => ({ ...p })), n = Q.length;
  if (n < 2) return Q;
  const u = (a2, b2) => {
    const l = Math.hypot(b2.x - a2.x, b2.y - a2.y) || 1;
    return { x: (b2.x - a2.x) / l, y: (b2.y - a2.y) / l };
  };
  const a = u(Q[0], Q[1]);
  Q[0] = { x: Q[0].x + a.x * HOLD, y: Q[0].y + a.y * HOLD };
  const b = u(Q[n - 2], Q[n - 1]);
  Q[n - 1] = { x: Q[n - 1].x - b.x * HOLD, y: Q[n - 1].y - b.y * HOLD };
  return Q;
};
var cleanRoute = (P0) => {
  const P = P0.filter((p, i) => i === 0 || i === P0.length - 1 || Math.hypot(p.x - P0[i - 1].x, p.y - P0[i - 1].y) >= 0.5);
  for (let i = P.length - 2; i >= 1; i--) {
    const a = P[i - 1], b = P[i], c = P[i + 1];
    const flat = Math.abs((b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x)) < 0.01;
    if (flat || Math.hypot(c.x - b.x, c.y - b.y) < 0.5) P.splice(i, 1);
  }
  return P;
};
var stepped = (P0, r0 = 10) => {
  const P = cleanRoute(P0);
  if (P.length < 2) return P.length ? `M${P[0].x},${P[0].y}` : "";
  let d = `M${P[0].x},${P[0].y}`;
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[i - 1], b = P[i], c = P[i + 1];
    const l1 = Math.hypot(b.x - a.x, b.y - a.y), l2 = Math.hypot(c.x - b.x, c.y - b.y);
    const r = Math.min(r0, l1 / 2, l2 / 2);
    const u1 = { x: (b.x - a.x) / l1, y: (b.y - a.y) / l1 }, u2 = { x: (c.x - b.x) / l2, y: (c.y - b.y) / l2 };
    d += ` L${b.x - u1.x * r},${b.y - u1.y * r} Q${b.x},${b.y} ${b.x + u2.x * r},${b.y + u2.y * r}`;
  }
  const e = P[P.length - 1];
  return d + ` L${e.x},${e.y}`;
};
var chevron = (P) => {
  const n = P.length, a = P[n - 2], e = P[n - 1], l = Math.hypot(e.x - a.x, e.y - a.y) || 1;
  const u = { x: (e.x - a.x) / l, y: (e.y - a.y) / l }, p = { x: -u.y, y: u.x };
  return `M${e.x - u.x * 7 + p.x * 4.5},${e.y - u.y * 7 + p.y * 4.5} L${e.x},${e.y} L${e.x - u.x * 7 - p.x * 4.5},${e.y - u.y * 7 - p.y * 4.5}`;
};
var hitR = (a, b, m = 0) => a.x < b.x + b.w + m && a.x + a.w + m > b.x && a.y < b.y + b.h + m && a.y + a.h + m > b.y;
var segBox = (a, b, pad = 1) => ({ x: Math.min(a.x, b.x) - pad, y: Math.min(a.y, b.y) - pad, w: Math.abs(a.x - b.x) + 2 * pad, h: Math.abs(a.y - b.y) + 2 * pad });
var frames = (L) => [...L.nodes.values()].map((n) => ({ x: n.x, y: n.y, w: n.w, h: n.h, kind: n.kind === "jump" ? "card" : "frame", id: n.id }));
var placeLabels = (L) => {
  const fixed = [...frames(L), ...L.caps, ...L.stages.map((s) => s.card), L.title];
  const base = L.lines.filter((l) => l.level !== "everywhere" && l.kind !== "next");
  const segsOf = (l) => l.S.slice(0, -1).map((a, i) => ({ ...segBox(a, l.S[i + 1], 2), line: l }));
  const try1 = (l, blockers, lines2, avoids) => {
    const w = l.pillW, h = PILL_H, P = l.S;
    const isH2 = (i) => Math.abs(P[i].y - P[i + 1].y) < 0.5;
    const len = (i) => Math.hypot(P[i + 1].x - P[i].x, P[i + 1].y - P[i].y);
    const order = [...Array(Math.max(0, P.length - 1)).keys()].sort((a, b) => Number(isH2(b)) - Number(isH2(a)) || len(b) - len(a));
    for (const i of order) {
      const a = P[i], b = P[i + 1], ln = len(i), horiz = isH2(i);
      const needLen = (horiz ? w : h) + 16;
      if (ln < needLen) continue;
      const room = (ln - needLen) / 2;
      const strip = { x: Math.min(a.x, b.x) - w / 2, y: Math.min(a.y, b.y) - h / 2, w: Math.abs(a.x - b.x) + w, h: Math.abs(a.y - b.y) + h };
      const near = blockers.filter((q) => hitR(strip, q, 4));
      const nearLines = lines2.filter((q) => hitR(strip, q, 1) && avoids(q.line));
      for (let s = 0; s <= room; s += 8)
        for (const sg of s ? [1, -1] : [1]) {
          const t = 0.5 + sg * s / ln;
          const c = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
          const bx = { x: c.x - w / 2, y: c.y - h / 2, w, h };
          if (near.some((q) => hitR(bx, q, 4))) continue;
          if (nearLines.some((q) => hitR(bx, q, 1))) continue;
          return bx;
        }
    }
    if (l.loop) {
      const bx = { x: l.loop.x, y: l.loop.y - h / 2, w, h };
      if (!blockers.some((q) => hitR(bx, q, 4))) return bx;
    }
    return void 0;
  };
  const taken = [];
  const baseSegs = base.flatMap(segsOf);
  for (const l of base) {
    const avoids = (o) => o !== l && !(o.target === l.target && L.nodes.get(o.target).kind === "jump");
    l.pill = try1(l, [...fixed, ...taken], baseSegs, avoids) ?? try1(l, [...fixed, ...taken], [], avoids);
    if (l.pill) taken.push(l.pill);
  }
  const bySrc = /* @__PURE__ */ new Map();
  for (const l of L.lines.filter((x) => x.level === "everywhere")) bySrc.set(l.from, [...bySrc.get(l.from) ?? [], l]);
  for (const list of bySrc.values()) {
    const mine = [];
    const segs = [...baseSegs, ...list.flatMap(segsOf)];
    for (const l of list) {
      const avoids = (o) => o.level !== "everywhere" || o !== l && o.target !== l.target;
      l.pill = try1(l, [...fixed, ...taken, ...mine], segs, avoids) ?? try1(l, [...fixed, ...taken, ...mine], [], avoids);
      if (l.pill) mine.push(l.pill);
    }
  }
};
var bounds = (L, topRow) => {
  const first = /* @__PURE__ */ new Set();
  if (topRow) {
    for (const n of [...L.nodes.values()].sort((a, b) => a.y - b.y))
      if (n.kind !== "state" && ![...first].some((id) => L.nodes.get(id).col === n.col)) first.add(n.id);
  }
  const inRow = (id) => !topRow || first.has(id);
  const r = [...frames(L).filter((o) => inRow(o.id)), ...L.caps.filter((c) => inRow(c.id)), L.title];
  if (!topRow)
    for (const l of L.lines) {
      if (l.pill) r.push(l.pill);
      for (const p of l.P) r.push({ x: p.x, y: p.y, w: 1, h: 1 });
    }
  else {
    const bottom = Math.max(...[...first].map((id) => L.nodes.get(id).y + L.nodes.get(id).h));
    for (const l of L.lines) if (l.level !== "everywhere" && l.pill && l.pill.y < bottom) r.push(l.pill);
  }
  if (!topRow) r.push(...L.stages);
  r.push({ x: L.colX[0] - 80, y: L.title.y, w: 1, h: 1 });
  const x0 = Math.min(...r.map((b) => b.x)), y0 = Math.min(...r.map((b) => b.y));
  const x1 = Math.max(...r.map((b) => b.x + b.w)), y1 = Math.max(...r.map((b) => b.y + b.h));
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
};

// src/kit-ui/copy.ts
var copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const box = document.createElement("textarea");
    try {
      box.value = text;
      document.body.append(box);
      box.select();
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      box.remove();
    }
  }
};

// src/kit-ui/map-zoom.ts
import * as React10 from "react";
var ASK = "design-kit:map-zoom";
var SCALE = "design-kit:map-scale";
var g = globalThis;
var sayMapScale = (k) => {
  g.__designKitMapScale = k;
  window.dispatchEvent(new Event(SCALE));
};
var onMapAsk = (run) => {
  const on = (e) => {
    e.preventDefault();
    run(e.detail);
  };
  window.addEventListener(ASK, on);
  return () => window.removeEventListener(ASK, on);
};

// src/products/journey/manager.tsx
var EVT_SCREEN_SIZE = `${"storybook-design-kit"}/screen-size`;
var ADDON_ID = `${"storybook-design-kit"}/journey`;
var MAP_TAG2 = "kind:map";
var LEVEL_LONG = { main: "main path", branch: "side path", everywhere: "on every page (tab bar, back)" };
var useMeasure = (font) => useMemo(() => {
  const ctx = document.createElement("canvas").getContext("2d");
  return (t, px2 = 12, wt = 600) => {
    if (!ctx) return t.length * px2 * 0.58;
    ctx.font = `${wt} ${px2}px ${font}`;
    return ctx.measureText(t).width;
  };
}, [font]);
var mapLook = (P) => ({
  canvas: P.well,
  frame: P.card,
  ink: P.text,
  quiet: P.muted
});
var css = (M, P) => `
.dkj { position: absolute; inset: 0; display: flex; flex-direction: column; background: ${M.canvas}; color: ${M.ink}; font: ${TEXT.body}px/18px ${P.font}; }
.dkj button { font: inherit; color: inherit; }
.dkj-body { flex: 1; display: flex; min-height: 0; position: relative; }
.dkj button:focus-visible, .dkj-fr:focus-visible { outline: 2px solid ${P.accentText}; outline-offset: 2px; }
.dkj-over { flex: 1; overflow: auto; padding: ${SPACE.page}px ${SPACE.section}px ${SPACE.page}px; }
.dkj-over h2 { margin: ${SPACE.page}px 0 ${SPACE.card}px; color: ${M.quiet}; font-size: ${TEXT.body}px; line-height: 18px; font-weight: 700; text-align: center; }
.dkj-over > p { text-align: center; }
.dkj-over ul { margin: 0; padding: 0; list-style: none; }
.dkj-cols { display: flex; flex-wrap: wrap; justify-content: center; row-gap: ${SPACE.section}px; }
.dkj-cols > li { position: relative; width: 168px; box-sizing: border-box; padding: 0 ${SPACE.medium}px; }
.dkj-cols li ul { display: grid; gap: ${SPACE.small}px; margin-top: ${SPACE.card}px; }
.dkj-ones { display: flex; flex-wrap: wrap; justify-content: center; gap: ${SPACE.small}px; }
.dkj-ones li { width: 152px; }
.dkj-over .sec, .dkj-over .scr { display: block; width: 100%; border: 0; border-radius: ${CORNER.medium}px; padding: ${SPACE.small}px ${SPACE.medium}px; overflow-wrap: anywhere; cursor: pointer; }
.dkj-over .sec { padding: ${SPACE.medium}px; background: ${M.frame}; font-weight: 700; box-shadow: 0 2px 10px color-mix(in srgb, ${M.ink} 14%, transparent); }
.dkj-over .sec:hover { box-shadow: 0 4px 18px color-mix(in srgb, ${M.ink} 26%, transparent); }
.dkj-over .scr { background: color-mix(in srgb, ${P.accentText} 12%, ${M.canvas}); }
.dkj-over .scr:hover { background: color-mix(in srgb, ${P.accentText} 24%, ${M.canvas}); }
.dkj-over .scr:disabled { background: none; color: ${M.quiet}; cursor: default; }
.dkj-tree { --tree: color-mix(in srgb, ${M.quiet} 55%, transparent); width: max-content; min-width: 100%; display: grid; justify-items: center; }
.dkj-tree > b { border-radius: ${CORNER.medium}px; padding: ${SPACE.medium}px ${SPACE.large}px; background: ${M.ink}; color: ${M.frame}; }
.dkj-tree .stem { width: 1px; height: ${SPACE.section}px; background: var(--tree); }
.dkj-tree .dkj-cols { flex-wrap: nowrap; }
.dkj-tree .dkj-cols > li { padding-top: ${SPACE.section}px; }
.dkj-tree .dkj-cols > li::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px; background: var(--tree); }
.dkj-tree .dkj-cols > li:first-child::before { left: 50%; }
.dkj-tree .dkj-cols > li:last-child::before { right: calc(50% - 1px); }
.dkj-tree .dkj-cols > li::after { content: ''; position: absolute; top: 0; left: 50%; width: 1px; height: ${SPACE.section}px; background: var(--tree); }
.dkj-empty { margin: ${SPACE.page}px auto; max-width: 460px; padding: ${SPACE.large}px ${SPACE.large}px; border-radius: ${CORNER.frame}px; background: ${M.frame}; border: 1px solid ${P.line}; }
.dkj-empty b { display: block; font-size: ${TEXT.title}px; line-height: 22px; font-weight: 600; }
.dkj-empty span { display: block; margin-top: ${SPACE.tiny}px; color: ${M.quiet}; }

${MAP_CSS}
${EDIT_CSS}
`;
var INK = "var(--b-ink)";
var MAIN = "var(--b-main)";
var LIGHT = "var(--b-light)";
var COLOURS = KIT.map.paths.map((_, i) => `var(--b-c${i})`);
var CANVAS = "var(--b-canvas)";
var CARD_DARK = "var(--b-card)";
var QUIET = "var(--b-quiet)";
var FRAME = "var(--b-frame)";
var boardVars = (P) => {
  const dark = P.segOff !== P.text;
  const m = KIT.map;
  const line = (c) => ensureContrast(c, P.well, P.text, 3);
  const b = dark ? {
    ink: P.text,
    main: `color-mix(in srgb, ${P.text} 90%, ${P.well})`,
    light: `color-mix(in srgb, ${P.text} 68%, ${P.well})`,
    card: `color-mix(in srgb, ${P.text} 14%, ${P.card})`,
    cardInk: P.text,
    cardSub: `color-mix(in srgb, ${P.text} 85%, ${P.card})`,
    // a fine border and a sharper shadow instead of the white halo
    shadow: `0 0 0 1px ${P.line}, ${m.shadowDark}`,
    cardLine: P.line,
    // a state's line keeps its hue, lighter
    colours: m.paths.map((c) => `color-mix(in srgb, ${c} 45%, ${P.text})`)
  } : { ink: m.ink, main: line(m.main), light: m.back, card: m.card, cardInk: m.frame, cardSub: m.cardSub, shadow: m.shadow, cardLine: "transparent", colours: m.paths.map(line) };
  const v = {
    "--b-ink": b.ink,
    "--b-main": b.main,
    "--b-light": b.light,
    "--b-canvas": P.well,
    "--b-card": b.card,
    "--b-card-ink": b.cardInk,
    "--b-card-sub": b.cardSub,
    "--b-quiet": P.muted,
    "--b-frame": P.card,
    "--b-dot": dotOn(P.text, dark),
    "--b-shadow": b.shadow,
    "--b-card-line": b.cardLine
  };
  b.colours.forEach((c, i) => v[`--b-c${i}`] = c);
  return v;
};
var LIGHT_LINE = 0.3;
var FADE = 0.12;
var LINE_PX = 1.5;
var DOT_PX = 4;
var ZOOM_MIN = 0.15;
var ZOOM_MAX = 2;
var clampK = (k) => Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, k));
var bandOf = (k) => k < 0.35 ? "far" : k < 0.7 ? "mid" : "near";
var showsIn = (style, band) => band === "far" ? style === "m" : style === "m" || style === "br" || style === "sy";
var ACTS_PX = 62;
var NAME_PX = 70;
var textPx = (t) => t.length * 7.3;
var colourOf = (l) => l.style === "m" ? MAIN : l.style === "br" || l.style === "sy" ? COLOURS[(l.colour ?? 0) % COLOURS.length] ?? MAIN : LIGHT;
var faded = (c) => `color-mix(in srgb, ${c} ${FADE * 100}%, ${CANVAS})`;
var CARD_LOOKS = {
  Start: ["play", KIT.cards.start],
  End: ["flag", KIT.cards.end],
  "Outside the app": ["logOut", KIT.cards.outside],
  Decision: ["split", KIT.cards.decision],
  "No screen yet": ["imageOff", KIT.cards.none],
  Note: ["stickyNote", KIT.cards.note],
  "Story not found": ["triangleAlert", KIT.cards.problem],
  Error: ["triangleAlert", KIT.cards.problem]
};
var cardLook = (kind) => CARD_LOOKS[kind.split(" \xB7 ")[0]] ?? ["layers", KIT.cards.other];
var MAP_CSS = `
.dkj-vp { flex: 1; position: relative; overflow: hidden; cursor: grab; touch-action: none; user-select: none; background-color: ${CANVAS}; background-image: radial-gradient(var(--b-dot) 1px, transparent 1px); color: ${INK}; }
.dkj-vp.panning { cursor: grabbing; }
.dkj-world { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
.dkj-world.anim { transition: transform 750ms cubic-bezier(0.4, 0, 0.2, 1); }
@media (prefers-reduced-motion: reduce) { .dkj-world.anim { transition: none; } }
.dkj-fr { position: absolute; box-sizing: border-box; border-radius: ${CORNER.frame}px; overflow: hidden; background: ${FRAME}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${SPACE.small}px; padding: ${SPACE.large}px; text-align: center;
  box-shadow: var(--b-shadow); }
.dkj-fr.card { gap: ${CARD_TEXT.gap}px; padding: ${CARD_TEXT.pad}px; }
.dkj-fr b { font-size: ${TEXT.body}px; line-height: 18px; font-weight: 600; overflow-wrap: anywhere; color: ${INK}; }
/* a card: its kind's colour glows from below, with its icon in the corner */
.dkj-fr.card { --glow: 55%; align-items: flex-start; justify-content: flex-start; text-align: left; isolation: isolate; }
.dkj-fr.card::before { content: ''; position: absolute; inset: auto 0 0; height: 75%; z-index: -1; pointer-events: none; background: radial-gradient(50% 100% at 50% 100%, color-mix(in srgb, var(--tint) var(--glow), transparent), transparent) 50% 0 / 90% 100% no-repeat; }
.dkj-fr.card.none { outline: 2px dashed ${QUIET}; outline-offset: -2px; }
.dkj-fr .chip { position: absolute; right: ${SPACE.card}px; bottom: ${SPACE.card}px; display: flex; align-items: center; justify-content: center; width: ${CARD_FOOT.chip}px; height: ${CARD_FOOT.chip}px; border-radius: ${CORNER.pill}px; background: color-mix(in srgb, var(--tint) 45%, ${FRAME}); transition: transform .18s; }
.dkj-fr.card .chip { color: ${INK}; }
.dkj-fr.card .q { position: absolute; left: ${SPACE.card}px; bottom: ${SPACE.card}px; z-index: 1; max-width: ${CARD_FOOT.tag}px; }
/* one that opens another map: the edit band's navy, and all of it is the button */
.dkj-fr.opens { --tint: ${KIT.band.accent}; --glow: 40%; background: ${KIT.band.bg}; box-shadow: 0 0 0 1px ${KIT.band.line}, 0 6px 22px color-mix(in srgb, ${KIT.band.bg} 35%, transparent); }
.dkj-fr.opens:hover::before { animation: dkj-glow 2.4s ease-in-out infinite alternate; }
@keyframes dkj-glow { from { background-position: -150% 0; } to { background-position: 250% 0; } }
.dkj-fr.opens span { color: ${KIT.band.quiet}; }
.dkj-fr .go { font: inherit; font-weight: 600; text-align: left; overflow-wrap: anywhere; color: ${KIT.band.text}; background: none; border: 0; padding: 0; cursor: pointer; }
.dkj-fr .go::after { content: ''; position: absolute; inset: 0; border-radius: ${CORNER.frame}px; }
.dkj-fr .go:focus-visible { outline: none; }
.dkj-fr .go:focus-visible::after { outline: 3px solid ${KIT.band.focus}; outline-offset: -5px; }
.dkj-fr.opens .chip { background: var(--tint); color: ${KIT.band.bg}; }
.dkj-fr.opens:hover .chip { transform: translate(2px, -2px); }
@media (prefers-reduced-motion: reduce) { .dkj-fr.opens:hover::before { animation: none; } .dkj-fr .chip, .dkj-fr.opens:hover .chip { transition: none; transform: none; } }
.dkj-fr span { font-size: ${TEXT.small}px; line-height: 16px; color: ${QUIET}; overflow-wrap: anywhere; }
.dkj-fr.card b, .dkj-fr.card .go { font-size: ${CARD_TEXT.name}px; line-height: ${CARD_TEXT.nameLine}px; }
.dkj-fr.card span { font-size: ${CARD_TEXT.kind}px; line-height: ${CARD_TEXT.kindLine}px; }
.dkj-fr .pic, .dkj-fr .live { position: absolute; left: 0; top: 0; border: 0; pointer-events: none; user-select: none; transition: opacity 200ms; }
.dkj-fr .pic { width: 100%; height: auto; }
.dkj-fr .skel { position: absolute; left: 0; top: 0; transform-origin: 0 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 22px; padding: 28px 28px 36px; background: ${FRAME}; border-radius: 12px; pointer-events: none; }
.dkj-fr .skel .nm { margin: auto 0; font-size: 30px; line-height: 1.3; font-weight: 600; color: ${QUIET}; text-align: center; overflow: hidden; }
.dkj-fr .live { transform-origin: 0 0; background: ${KIT.map.frame}; }
.dkj-fr .upd { position: absolute; top: 6px; right: 6px; z-index: 1; padding: ${SPACE.hair}px ${SPACE.small}px; border-radius: ${CORNER.small}px; background: ${KIT.map.updatingBg}; color: ${KIT.map.updatingInk}; font-size: ${TEXT.tiny}px; line-height: 12px; font-weight: 500; box-shadow: ${KIT.map.lift}; }
.dkj-fr:focus-visible { outline: none; box-shadow: 0 0 0 3px ${FRAME}, 0 0 0 6px ${INK}; }
.dkj-cap { position: absolute; display: flex; align-items: baseline; gap: calc(var(--f) * 0.6); font-weight: 600; font-size: var(--f); white-space: nowrap; color: ${INK}; line-height: 1.3; transition: opacity .15s; }
.dkj .dkj-issues { position: absolute; transform: translate(calc(var(--f) * 0.55), calc(var(--f) * -0.25)); box-sizing: border-box; min-width: calc(var(--f) * 1.7); height: calc(var(--f) * 1.7); padding: 0 calc(var(--f) * 0.5); border: 0; border-radius: ${CORNER.pill}px; background: ${KIT.band.bg}; color: ${KIT.band.text}; font: inherit; font-size: var(--f); font-weight: 700; line-height: calc(var(--f) * 1.7); text-align: center; cursor: pointer; z-index: 3; }
.dkj-issues:hover, .dkj-issues:focus-visible { z-index: 6; }
.dkj-stage { position: absolute; pointer-events: none; border-radius: ${CORNER.frame}px; background: color-mix(in srgb, ${INK} 6%, transparent); }
/* --kit-stage: a project's own colour for the stage cards (white words on it) */
.dkj-stagecard { position: absolute; box-sizing: border-box; display: flex; flex-direction: column; justify-content: center; gap: ${SPACE.tiny}px; padding: ${SPACE.card}px ${SPACE.large}px; border-radius: ${CORNER.frame}px; background: var(--kit-stage, ${KIT.map.card}); color: ${KIT.map.frame}; font-size: ${TEXT.title}px; line-height: 1.2; }
.dkj-stagecard b { line-height: 1.15; }
.dkj-cap .t { overflow: hidden; text-overflow: ellipsis; flex: 0 1 auto; }
.dkj-cap .q { font-weight: 500; color: ${QUIET}; }
.dkj-acts { position: absolute; z-index: 5; display: flex; gap: ${SPACE.hair}px; border-radius: ${CORNER.small}px; background: ${CANVAS}; }
.dkj .dkj-acts button { position: relative; display: grid; place-items: center; width: 26px; height: 26px; padding: 0; border: 0; border-radius: ${CORNER.small}px; background: none; color: ${QUIET}; cursor: pointer; }
.dkj .dkj-acts button:hover, .dkj .dkj-acts button:focus-visible { background: color-mix(in srgb, ${INK} 12%, transparent); color: ${INK}; }
.dkj-lines { position: absolute; left: 0; top: 0; width: 10px; height: 10px; overflow: visible; pointer-events: none; }
.dkj-srcs { z-index: 2; }
.dkj-lines path { fill: none; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.dkj-lines .hit { stroke: transparent; stroke-width: 14px; pointer-events: stroke; cursor: pointer; }
/* zoomed in, a label keeps its size on the screen (--lab) */
.dkj .dkj-lab { position: absolute; box-sizing: border-box; transform: translate(-50%, -50%) scale(var(--lab)); width: max-content; min-height: ${PILL_H}px; padding: ${SPACE.hair}px ${SPACE.row}px; border-radius: ${CORNER.pill}px; background: ${FRAME}; border: 1px solid; margin: 0;
  font-family: inherit; font-size: ${TEXT.small}px; font-weight: 600; line-height: 16px; text-align: center; overflow-wrap: anywhere; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; cursor: pointer; transition: opacity .15s; z-index: 1; }
.dkj .dkj-lab.offmap:not(:focus) { clip-path: inset(50%); width: 1px; height: 1px; padding: 0; border: 0; overflow: hidden; }
.dkj-card { position: absolute; box-sizing: border-box; background: ${CARD_DARK}; color: var(--b-card-ink); box-shadow: 0 0 0 1px var(--b-card-line); border-radius: ${CORNER.frame}px; padding: ${SPACE.card}px ${SPACE.large}px; text-align: left; border: 0; font: inherit; overflow: hidden; cursor: pointer; }
.dkj-card:hover { filter: brightness(1.3); }
.dkj-card .h { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 700; font-size: ${TEXT.body}px; line-height: 1.3; color: var(--b-card-ink); }
.dkj-card .p { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: ${TEXT.body}px; color: var(--b-card-sub); line-height: 1.35; margin-top: ${SPACE.hair}px; }
.dkj-card .go { display: block; text-align: center; margin-top: ${SPACE.small}px; font-size: ${TEXT.body}px; font-weight: 600; color: var(--b-card-ink); opacity: .85; }
.dkj-vp button:focus-visible { outline: 2px solid ${INK}; outline-offset: 2px; }
`;
var slugOf = (t) => t.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 60).replace(/-$/, "");
var SKEL = "color-mix(in srgb, var(--b-quiet) 20%, var(--b-frame))";
var bar = (w, h, r) => ({ width: w, height: h, borderRadius: r ?? h / 2, background: SKEL, flex: "none" });
var Skeleton = ({ name, w, size }) => /* @__PURE__ */ React11.createElement("div", { "aria-hidden": "true", className: "skel", style: { width: size.w, height: size.h, transform: `scale(${w / size.w})`, border: `3px solid ${SKEL}` } }, /* @__PURE__ */ React11.createElement("div", { style: { display: "flex", justifyContent: "space-between" } }, /* @__PURE__ */ React11.createElement("span", { style: bar(70, 14) }), /* @__PURE__ */ React11.createElement("span", { style: bar(90, 14) })), /* @__PURE__ */ React11.createElement("div", { style: { display: "flex", alignItems: "center", gap: SPACE.large, marginTop: SPACE.row } }, /* @__PURE__ */ React11.createElement("span", { style: bar(44, 44) }), /* @__PURE__ */ React11.createElement("span", { style: bar("55%", 26) })), /* @__PURE__ */ React11.createElement("span", { style: bar("100%", 150, 20) }), /* @__PURE__ */ React11.createElement("span", { style: bar("85%", 18) }), /* @__PURE__ */ React11.createElement("span", { style: bar("70%", 18) }), /* @__PURE__ */ React11.createElement("span", { style: bar("100%", 110, 20) }), /* @__PURE__ */ React11.createElement("span", { style: bar("60%", 18) }), /* @__PURE__ */ React11.createElement("span", { className: "nm" }, name));
var JourneyMap = ({
  measure,
  L,
  names,
  lit,
  setLit,
  openJourney,
  openStory,
  size = DEFAULT_SIZE,
  globals = "",
  settled,
  addressOf,
  onAnchors,
  spot,
  journeyTitle = "",
  edit,
  filter
}) => {
  const vp = useRef3(null);
  const P = useCanvasPanel();
  const board = useMemo(() => boardVars(P), [P]);
  const [view, setView] = useState7({ k: 1, x: 40, y: 40 });
  const [anim, setAnim] = useState7(false);
  const [hoverFrame, setHoverFrame] = useState7(null);
  const [hoverLine, setHoverLine] = useState7(null);
  const tip = useRef3(null);
  const [marked, setMarked] = useState7(null);
  const before = useRef3(null);
  const atEnd = useRef3(null);
  const timer = useRef3(0);
  const drag = useRef3(null);
  const [panning, setPanning] = useState7(false);
  const k = view.k;
  const band = bandOf(k);
  const frames2 = useMemo(() => {
    const out = [];
    for (const p of L.J.pages)
      for (const [id, story] of [[p.id, p.story], ...p.states.map((x) => [x.id, x.story])]) {
        const n = L.nodes.get(id);
        if (n && story) out.push({ id, story, x: n.x, y: n.y, w: n.w, h: n.h });
      }
    return out;
  }, [L]);
  const middle = () => {
    const r = vp.current;
    const vw = (r?.clientWidth ?? 1200) / k, vh = (r?.clientHeight ?? 800) / k;
    return { vx: -view.x / k, vy: -view.y / k, vw, vh, cx: -view.x / k + vw / 2, cy: -view.y / k + vh / 2 };
  };
  const nearFirst = () => {
    const m = middle();
    return [...frames2].sort((a, b) => Math.hypot(a.x + a.w / 2 - m.cx, a.y + a.h / 2 - m.cy) - Math.hypot(b.x + b.w / 2 - m.cx, b.y + b.h / 2 - m.cy));
  };
  const order = useMemo(() => nearFirst().map((f) => f.story), [frames2, view]);
  const pictures = usePictures(order, size, globals, !settled);
  const storyOfFrame = useMemo(() => new Map(frames2.map((f) => [f.id, f.story])), [frames2]);
  const anchorKey = useMemo(() => {
    const at2 = {};
    for (const l of L.lines) {
      const st = storyOfFrame.get(l.from);
      const els = st ? pictures.pic(st)?.els : void 0;
      if (!els || l.level === "everywhere" || l.kind === "redirect" || l.kind === "timer") continue;
      const el = findEl(els, l.button ?? (isNoName(l) ? void 0 : l.words), !l.target || l.target.startsWith("jump:") ? void 0 : addressOf?.(l.target));
      if (el) at2[l.id] = { x: el.x, y: el.y, w: el.w, h: el.h };
    }
    return JSON.stringify(at2);
  }, [L, pictures.all, storyOfFrame, size.w, size.h, globals]);
  useEffect5(() => {
    onAnchors?.({ at: JSON.parse(anchorKey), screenW: size.w });
  }, [anchorKey, size.w]);
  const [hoverSrc, setHoverSrc] = useState7(null);
  const sources = useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    for (const l of L.lines) {
      if (!l.src) continue;
      const key = `${l.from}|${Math.round(l.src.x)},${Math.round(l.src.y)},${Math.round(l.src.w)}`;
      const cur = m.get(key) ?? { r: l.src, ids: [], first: l };
      cur.ids.push(l.id);
      m.set(key, cur);
    }
    return [...m.entries()];
  }, [L]);
  const limit = useLiveLimit();
  const [live, setLive] = useState7(() => /* @__PURE__ */ new Set());
  useEffect5(() => {
    const t = setTimeout(() => {
      if (k < (pictures.noBrowser ? LIVE_K_NO_PICTURES : LIVE_K)) return setLive((s) => s.size ? /* @__PURE__ */ new Set() : s);
      const m = middle();
      const ids = nearFirst().filter((b) => b.x < m.vx + m.vw && b.x + b.w > m.vx && b.y < m.vy + m.vh && b.y + b.h > m.vy).slice(0, limit).map((b) => b.id);
      setLive((s) => s.size === ids.length && ids.every((id) => s.has(id)) ? s : new Set(ids));
    }, 250);
    return () => clearTimeout(t);
  }, [view, frames2, limit, pictures.noBrowser]);
  const [loaded2, setLoaded] = useState7(() => /* @__PURE__ */ new Set());
  const nameOf = (id) => L.nodes.get(id)?.cap?.name ?? id;
  const screenOf = (id, story, w) => {
    if (!story) return null;
    const pic = pictures.pic(story);
    const isLive = live.has(id);
    const ready = isLive && loaded2.has(id);
    return /* @__PURE__ */ React11.createElement(React11.Fragment, null, !pic?.img && !ready ? /* @__PURE__ */ React11.createElement(Skeleton, { name: nameOf(id), w, size }) : null, pic?.img ? /* @__PURE__ */ React11.createElement("img", { className: "pic", src: pic.img, alt: "", draggable: false, style: { opacity: ready ? 0 : 1 } }) : null, isLive ? /* @__PURE__ */ React11.createElement(
      "iframe",
      {
        className: "live",
        "data-id": id,
        title: `${id} (live)`,
        tabIndex: -1,
        src: `iframe.html?id=${encodeURIComponent(story)}&viewMode=story&globals=${encodeURIComponent(`${globals ? `${globals};` : ""}a11y.manual:!true`)}`,
        onLoad: (e) => {
          const doc = e.currentTarget.contentDocument;
          const t0 = Date.now();
          const wait = () => {
            const drawn = (doc?.getElementById("storybook-root")?.childElementCount ?? 0) > 0;
            if (drawn || !doc || Date.now() - t0 > 8e3) window.setTimeout(() => setLoaded((s) => new Set(s).add(id)), 250);
            else window.setTimeout(wait, 100);
          };
          wait();
        },
        style: { width: size.w, height: size.h, transform: `scale(${w / size.w})`, opacity: ready ? 1 : 0 }
      }
    ) : null, pic?.img && (pic.stale || pic.taking) && !ready ? /* @__PURE__ */ React11.createElement("span", { className: "upd" }, "Updating\u2026") : null);
  };
  useEffect5(() => {
    if (!loaded2.size) return;
    const t = setInterval(() => {
      const gone = Array.from(vp.current?.querySelectorAll(".dkj-fr iframe.live") ?? []).filter((f) => {
        const root = f.contentDocument?.getElementById("storybook-root");
        return root && root.childElementCount === 0;
      });
      if (!gone.length) return;
      const ids = new Set(gone.map((f) => f.dataset.id));
      setLoaded((s) => new Set(Array.from(s).filter((id) => !ids.has(id))));
    }, 1e3);
    return () => clearInterval(t);
  }, [loaded2]);
  useEffect5(() => {
    setLoaded((s) => Array.from(s).every((id) => live.has(id)) ? s : new Set(Array.from(s).filter((id) => live.has(id))));
  }, [live]);
  const go = useCallback2((v, animate) => {
    if (animate && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setAnim(true);
      window.setTimeout(() => setAnim(false), 800);
    }
    setView(v);
  }, []);
  const fitBox = useCallback2(
    (b, pad, max, min = ZOOM_MIN) => {
      const el = vp.current;
      if (!el) return;
      const vw = el.clientWidth, vh = el.clientHeight;
      const nk = clampK(Math.max(min, Math.min(max, (vw - 2 * pad) / b.w, (vh - 2 * pad) / b.h)));
      go({ k: nk, x: vw / 2 - (b.x + b.w / 2) * nk, y: vh / 2 - (b.y + b.h / 2) * nk }, true);
    },
    [go]
  );
  const fit = useCallback2(
    (animate, whole2) => {
      const el = vp.current;
      if (!el || !L.nodes.size) return;
      const vw = el.clientWidth, vh = el.clientHeight;
      const b = bounds(L, false);
      const fk = clampK(Math.min((vw - 32) / b.w, (vh - 32) / b.h, ZOOM_MAX));
      if (whole2 || fk >= 0.5) {
        const v = { k: fk, x: (vw - b.w * fk) / 2 - b.x * fk, y: (vh - b.h * fk) / 2 - b.y * fk };
        go([v.k, v.x, v.y].every(Number.isFinite) ? v : { k: 1, x: 40, y: 40 }, animate);
      } else {
        const r = bounds(L, true);
        go({ k: 0.5, x: 24 - r.x * 0.5, y: 24 - r.y * 0.5 }, animate);
      }
    },
    [L, go]
  );
  const spots = useMemo(() => {
    const used = /* @__PURE__ */ new Set();
    const out = {};
    for (const n of L.nodes.values()) {
      if (n.kind === "jump") continue;
      const base = slugOf(n.cap?.name ?? "") || slugOf(n.id) || "screen";
      let sp = base;
      for (let i = 2; used.has(sp); i++) sp = `${base}-${i}`;
      used.add(sp);
      out[n.id] = sp;
    }
    return out;
  }, [L]);
  const target = useMemo(() => spot ? Object.entries(spots).find(([, v]) => v === spot)?.[0] ?? null : null, [spots, spot]);
  const touched = useRef3(false);
  const zoomToFrame = (id) => {
    const f = L.nodes.get(id);
    if (!f) return;
    touched.current = true;
    before.current = null;
    setLit(null);
    setMarked(null);
    fitBox({ x: f.x, y: f.y, w: f.w, h: f.h }, 16, 1);
  };
  const lastFrame = useRef3(null);
  const storyOfNode = (id) => frames2.find((x) => x.id === id)?.story;
  const [copied, setCopied] = useState7(null);
  const copySpot = async (id, label) => {
    const q = new URLSearchParams(window.location.search);
    q.set("spot", spots[id] ?? "");
    const link = `${window.location.origin}${window.location.pathname}?${q.toString()}`;
    if (await copyText(`${journeyTitle}, "${label}": ${link}`)) {
      setCopied(id);
      window.setTimeout(() => setCopied((c) => c === id ? null : c), 2e3);
    }
  };
  useLayoutEffect4(() => {
    if (touched.current) return;
    const t = target ? L.nodes.get(target) : void 0;
    if (t) {
      setMarked(t.id);
      fitBox({ x: t.x - 60, y: t.y - 60, w: t.w + 120, h: t.h + 120 }, 16, 1, 0.3);
      setAnim(false);
    } else fit(false, false);
  }, [fit, target]);
  useEffect5(() => {
    const el = vp.current;
    if (!el) return;
    const mark = () => touched.current = true;
    el.addEventListener("pointerdown", mark);
    el.addEventListener("wheel", mark, { passive: true });
    return () => {
      el.removeEventListener("pointerdown", mark);
      el.removeEventListener("wheel", mark);
    };
  }, []);
  useEffect5(() => {
    const el = vp.current;
    if (!el) return;
    const wheel = (e) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const unit = e.deltaMode === 1 ? 16 : 1;
      if (e.ctrlKey || e.metaKey)
        setView((v) => {
          const z = clampK(v.k * Math.exp(-Math.max(-10, Math.min(10, e.deltaY * unit)) * 0.01));
          const cx = e.clientX - r.left, cy = e.clientY - r.top, wx = (cx - v.x) / v.k, wy = (cy - v.y) / v.k;
          return { k: z, x: cx - wx * z, y: cy - wy * z };
        });
      else setView((v) => ({ ...v, x: v.x - e.deltaX * unit, y: v.y - e.deltaY * unit }));
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);
  useEffect5(() => {
    if (!edit.editing || !L.nodes.size) return;
    const top = view.y + (bounds(L, false).y - 30) * k;
    if (top < EDIT_ROW_PX) go({ ...view, y: view.y + EDIT_ROW_PX - top }, true);
  }, [edit.editing]);
  const lineById = (id) => id ? L.lines.find((l) => l.id === id) : void 0;
  const letGo = useCallback2(() => {
    if (before.current) go(before.current, true);
    before.current = null;
    setLit(null);
    setMarked(null);
  }, [go, setLit]);
  useEffect5(() => {
    const key = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") letGo();
      const t = e.target;
      if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))) return;
      const el = vp.current;
      if (!el || e.key !== "+" && e.key !== "=" && e.key !== "-" && e.key !== "_") return;
      touched.current = true;
      setView((v) => {
        const z = clampK(v.k * (e.key === "-" || e.key === "_" ? 0.8 : 1.25)), cx = el.clientWidth / 2, cy = el.clientHeight / 2;
        return { k: z, x: cx - (cx - v.x) / v.k * z, y: cy - (cy - v.y) / v.k * z };
      });
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [letGo]);
  const viewNow = useRef3(view);
  viewNow.current = view;
  useEffect5(() => sayMapScale(view.k), [view.k]);
  useEffect5(() => () => sayMapScale(null), []);
  useEffect5(
    () => onMapAsk((a) => {
      const el = vp.current;
      if (!el) return;
      touched.current = true;
      if ("kind" in a && a.kind === "fit") return fit(true, true);
      const v = viewNow.current;
      const z = clampK("factor" in a ? v.k * a.factor : 1), cx = el.clientWidth / 2, cy = el.clientHeight / 2;
      go({ k: z, x: cx - (cx - v.x) / v.k * z, y: cy - (cy - v.y) / v.k * z }, true);
    }),
    [fit, go]
  );
  const touches = useRef3(/* @__PURE__ */ new Map());
  const pinch = useRef3(null);
  const spread3 = () => {
    const [a, b] = [...touches.current.values()];
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) || 1 : 1;
  };
  const letGoTouch = (id) => {
    touches.current.delete(id);
    if (!pinch.current) return false;
    if (touches.current.size < 2) pinch.current = null;
    drag.current = null;
    setPanning(false);
    return true;
  };
  const editKey = (id) => edit.editing ? L.lines.find((l) => l.id === id)?.key : void 0;
  const enterLine = (id) => {
    if (band === "far" && !edit.editing) return;
    window.clearTimeout(timer.current);
    setHoverLine(id);
    const ek = editKey(id);
    if (ek) edit.hot(ek);
  };
  const leaveLine = (id) => {
    if (editKey(id)) edit.hot(null);
    setHoverLine((h) => h === id ? null : h);
    timer.current = window.setTimeout(() => setHoverFrame(null), 350);
  };
  const [actsFor, setActsFor] = useState7(null);
  const enterFrame = (id, screen) => {
    window.clearTimeout(timer.current);
    setHoverFrame(id);
    setActsFor(screen);
  };
  const leaveFrame = (id) => {
    timer.current = window.setTimeout(() => {
      setHoverFrame((h) => h === id ? null : h);
      setActsFor(null);
    }, 350);
  };
  const clickLine = (id, e) => {
    const l = lineById(id);
    if (!l) return;
    if (edit.editing) {
      if (!edit.dragged.current && l.key) edit.selectLine(l.key);
      return;
    }
    const ends = [l.from, l.target].filter((x) => !!x && L.nodes.has(x));
    if (lit === id) {
      const r = vp.current?.getBoundingClientRect();
      if (!r) return;
      const wx = (e.clientX - r.left - view.x) / k, wy = (e.clientY - r.top - view.y) / k;
      const dist2 = (n2) => Math.hypot(Math.max(n2.x - wx, 0, wx - n2.x - n2.w), Math.max(n2.y - wy, 0, wy - n2.y - n2.h));
      const other = atEnd.current ? ends.find((x) => x !== atEnd.current) : void 0;
      const next = other ?? [...ends].sort((a, b) => dist2(L.nodes.get(a)) - dist2(L.nodes.get(b)))[0];
      const n = next ? L.nodes.get(next) : void 0;
      if (n && next) {
        atEnd.current = next;
        fitBox({ x: n.x - 40, y: n.y - CAP - 20, w: n.w + 80, h: n.h + CAP + 60 }, 16, Math.max(1, k), k);
      }
      return;
    }
    if (!before.current) before.current = view;
    atEnd.current = null;
    setMarked(null);
    setLit(id);
    const rects = ends.map((x) => L.nodes.get(x));
    if (!rects.length) return;
    const x0 = Math.min(...rects.map((n) => n.x)) - 70, y0 = Math.min(...rects.map((n) => n.y)) - 70 - CAP;
    const x1 = Math.max(...rects.map((n) => n.x + n.w)) + 70, y1 = Math.max(...rects.map((n) => n.y + n.h)) + 70;
    fitBox({ x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, 24, 1.2, 0.2);
  };
  const ofFrame = (id) => L.lines.filter((l) => l.from === id || l.target === id && l.style !== "tb" && l.style !== "ho").map((l) => l.id);
  const active = lit ? [lit] : hoverLine ? [hoverLine] : hoverSrc ? hoverSrc : hoverFrame && band !== "far" ? ofFrame(hoverFrame) : null;
  const on = (id) => !!active && active.includes(id);
  const visible = (l) => showsIn(l.style ?? "tb", band) || on(l.id);
  const light = (l) => !!l.long && l.style !== "m" && !on(l.id) && !(edit.editing && edit.selLine === l.key);
  const ll = lineById(lit);
  const ringColour = ll ? colourOf(ll) : null;
  const ring = /* @__PURE__ */ new Map();
  if (ll && ringColour) {
    ring.set(ll.from, ringColour);
    if (ll.target) ring.set(ll.target, ringColour);
  }
  if (marked) ring.set(marked, INK);
  if (edit.editing && edit.sel) {
    for (const n of L.nodes.values()) if (n.key === edit.sel) ring.set(n.id, MAIN);
  }
  const targetName = (l) => l.target?.startsWith("jump:") ? `the journey ${names.journey(l.target.slice(5))}` : l.target ? names.at(l.target) : "the page before";
  const halo = (c) => c ? `0 0 0 3px ${FRAME}, 0 0 0 6px ${c}` : void 0;
  const groups = [];
  for (const p of L.J.pages) {
    const n = L.nodes.get(p.id);
    if (!n) continue;
    const items = [];
    for (const f of [n, ...p.states.map((s) => L.nodes.get(s.id)).filter((x) => !!x)]) {
      const st = f.kind === "state";
      const label = st ? `${names.page(p.id)}: ${f.cap?.name}` : f.cap?.name ?? f.id;
      const story = st ? p.states.find((s) => s.id === f.id)?.story : p.story;
      const name = f.cap?.name ?? "";
      const opens = f.card ? (st ? p.states.find((s) => s.id === f.id) : p)?.opens : void 0;
      const issues = Object.entries(story && pictures.pic(story)?.issues || {});
      const issueCount = issues.reduce((sum, [, n2]) => sum + n2, 0);
      const marks = f.cap?.marks ?? [];
      const tags = marks.map((m) => m.text).filter(Boolean).join(" \xB7 ");
      const note = f.card || textPx(tags) <= f.w * k * 0.4 ? tags : "";
      const noteW = marks.length ? note ? textPx(`${note}  `) : 24 : 0;
      const acts = band !== "far" && actsFor === f.id && story;
      const room = f.w * k;
      const titleRoom = room - (acts ? ACTS_PX : 0);
      const cut = textPx(name) + noteW > titleRoom;
      const title = /* @__PURE__ */ React11.createElement("span", { className: "t", style: { maxWidth: Math.max(40, titleRoom - noteW) / k } }, name);
      const behind = [...new Set(marks.flatMap((m) => [m.text, ...m.title.split("\n")]).filter(Boolean))];
      const noteTip = marks.length ? /* @__PURE__ */ React11.createElement(ListTip, { lines: behind }, /* @__PURE__ */ React11.createElement("span", { className: "q", "data-no-pan": "" }, note || /* @__PURE__ */ React11.createElement(KitIcon, { name: "stickyNote", size: f.card ? 13 : 13 / k }))) : null;
      const nameFits = band !== "far" && room >= NAME_PX;
      const look = f.card ? cardLook(f.card) : void 0;
      items.push(
        /* @__PURE__ */ React11.createElement(
          "div",
          {
            key: "fr" + f.id,
            className: `dkj-fr${f.card ? " card" : ""}${opens ? " opens" : look?.[0] === "imageOff" ? " none" : ""}`,
            role: opens ? "group" : "img",
            "aria-label": `${label}, ${st ? "state" : "page"}`,
            tabIndex: st || opens ? void 0 : 0,
            "data-page": p.id,
            "data-frame": f.id,
            onKeyDown: (e) => {
              if (e.key === "Enter" && story) openStory(story);
            },
            onPointerEnter: () => enterFrame(p.id, f.id),
            onPointerLeave: () => leaveFrame(p.id),
            onFocus: () => enterFrame(p.id, f.id),
            style: { left: f.x, top: f.y, width: f.w, height: f.h, boxShadow: halo(ring.get(f.id)), borderRadius: st ? CORNER.card : CORNER.frame, ...look && !opens ? { "--tint": look[1] } : {} }
          },
          f.card ? /* @__PURE__ */ React11.createElement("span", null, f.card) : null,
          opens ? /* @__PURE__ */ React11.createElement("button", { type: "button", className: "go", "data-no-pan": "", onClick: () => openStory(opens) }, f.blank?.title) : /* @__PURE__ */ React11.createElement("b", null, f.blank?.title),
          look ? /* @__PURE__ */ React11.createElement("span", { className: "chip" }, /* @__PURE__ */ React11.createElement(KitIcon, { name: opens ? "arrowUpRight" : look[0], size: 18 })) : null,
          f.card ? noteTip : f.blank?.sub ? /* @__PURE__ */ React11.createElement("span", null, f.blank.sub) : null,
          screenOf(f.id, story, f.w)
        ),
        /* @__PURE__ */ React11.createElement(
          "div",
          {
            key: "cap" + f.id,
            className: "dkj-cap",
            onPointerEnter: () => enterFrame(p.id, f.id),
            onPointerLeave: () => leaveFrame(p.id),
            style: { left: f.x, top: `calc(${f.y}px - var(--cap-off))`, opacity: nameFits && !f.card ? 1 : 0, pointerEvents: nameFits && !f.card ? void 0 : "none" }
          },
          cut ? /* @__PURE__ */ React11.createElement(Tip, { text: name }, title) : title,
          noteTip
        ),
        issueCount && story ? /* @__PURE__ */ React11.createElement(ListTip, { key: "issues" + f.id, lines: issues }, /* @__PURE__ */ React11.createElement(
          "button",
          {
            type: "button",
            className: "dkj-issues",
            "data-no-pan": "",
            "aria-label": `${label}, issues: ${issues.map(([kind, n2]) => `${kind} ${n2}`).join(", ")}`,
            style: { left: f.x + f.w, top: f.y, ["--f"]: `${Math.min(13 / k, 22)}px` }
          },
          issueCount
        )) : null,
        acts ? /* @__PURE__ */ React11.createElement(
          "div",
          {
            key: "acts" + f.id,
            className: "dkj-acts",
            "data-no-pan": "",
            onPointerEnter: () => enterFrame(p.id, f.id),
            onPointerLeave: () => leaveFrame(p.id),
            onFocus: () => enterFrame(p.id, f.id),
            style: { left: f.x + f.w, top: Math.max(f.y - 2 / k, (72 - view.y) / k), transform: `translate(-100%, -100%) scale(${1 / k})`, transformOrigin: "100% 100%" }
          },
          spots[f.id] ? /* @__PURE__ */ React11.createElement(IconButton, { icon: copied === f.id ? "check" : "bot", tip: copied === f.id ? "Copied" : "Link for my agent", onClick: () => void copySpot(f.id, label) }) : null,
          /* @__PURE__ */ React11.createElement(IconButton, { icon: "arrowUpRight", tip: "Open", onClick: () => openStory(acts) })
        ) : null
      );
    }
    for (const l of L.lines.filter((x) => x.from === p.id)) {
      const c = colourOf(l);
      const lab = on(l.id) || band === "near" && visible(l) && !light(l);
      const pill = /* @__PURE__ */ React11.createElement(
        "button",
        {
          key: "lab" + l.id,
          type: "button",
          "data-no-pan": "",
          className: `dkj-lab${l.pill ? "" : " offmap"}`,
          "aria-label": `${wordsOf(l)}: ${names.at(l.from)} to ${targetName(l)}, ${LEVEL_LONG[l.level]}`,
          onPointerEnter: () => enterLine(l.id),
          onPointerLeave: () => leaveLine(l.id),
          onFocus: () => {
            window.clearTimeout(timer.current);
            setHoverLine(l.id);
          },
          onClick: (e) => {
            e.stopPropagation();
            clickLine(l.id, e);
          },
          style: {
            ...active && !on(l.id) ? { color: faded(c), borderColor: faded(c), background: faded(FRAME) } : { color: c, borderColor: c },
            opacity: lab ? 1 : 0,
            pointerEvents: lab ? void 0 : "none",
            left: l.pill ? l.pill.x + l.pill.w / 2 : (l.S[0]?.x ?? 0) + 6,
            top: l.pill ? l.pill.y + PILL_H / 2 : (l.S[0]?.y ?? 0) + 6,
            maxWidth: PILL_MAX
          }
        },
        wordsOf(l)
      );
      items.push(isCut(wordsOf(l), measure) ? /* @__PURE__ */ React11.createElement(Tip, { key: "lab" + l.id, text: wordsOf(l) }, pill) : pill);
    }
    groups.push(/* @__PURE__ */ React11.createElement(React11.Fragment, { key: p.id }, items));
  }
  const cards = [...L.nodes.values()].filter((n) => n.kind === "jump").map((n) => {
    const title = names.journey(n.to);
    const nameFits = textPx(title) + 24 <= n.w * k;
    if (band === "far" && !nameFits) return null;
    return /* @__PURE__ */ React11.createElement(
      "button",
      {
        key: n.id,
        type: "button",
        "data-no-pan": "",
        className: "dkj-card",
        "aria-label": `Open the journey ${title}`,
        onClick: (e) => {
          e.stopPropagation();
          openJourney(n.to);
        },
        style: { left: n.x, top: n.y, width: n.w, height: n.h, boxShadow: halo(ring.get(n.id)) }
      },
      /* @__PURE__ */ React11.createElement("span", { className: "h" }, title),
      nameFits && textPx("Another journey") + 24 <= n.w * k ? /* @__PURE__ */ React11.createElement("span", { className: "p" }, "Another journey") : null,
      nameFits && band !== "far" ? /* @__PURE__ */ React11.createElement("span", { className: "go" }, "Open map \u203A") : null
    );
  });
  const editItems = !edit.editing ? [] : [
    ...L.stages.flatMap(
      ({ key, title, card, ...box }) => ["stage", "title"].map((part2) => {
        const id = part2 === "stage" ? key : `title ${key}`, b = part2 === "stage" ? box : card;
        const own = edit.layout.frames[id] ?? { dx: 0, dy: 0 };
        return { key: id, part: part2, label: part2 === "stage" ? `the stage ${title}` : `the title ${title}`, box: { x: b.x, y: b.y, w: b.w, h: b.h }, home: { x: b.x - own.dx, y: b.y - own.dy } };
      })
    ),
    ...[...L.nodes.values()].map((n) => {
      const own = edit.layout.frames[n.key] ?? { dx: 0, dy: 0 };
      const label = n.kind === "jump" ? `the card ${names.journey(n.to)}` : n.kind === "state" ? `${names.page(n.of)}: ${n.cap?.name ?? n.id}` : n.cap?.name ?? n.id;
      return { key: n.key, label, box: { x: n.x, y: n.y, w: n.w, h: n.h }, home: { x: n.x - own.dx, y: n.y - own.dy } };
    })
  ];
  const editLines = !edit.editing ? [] : L.lines.flatMap(
    (l) => l.edit && l.S.length > 1 ? [{ key: l.key, pts: l.S.map((p) => [p.x, p.y]), ...l.edit, labelAt: l.pill ? [l.pill.x + l.pill.w / 2, l.pill.y + PILL_H / 2] : void 0, labelHalf: l.pill ? l.pill.w / 2 : void 0 }] : []
  );
  const lw = Math.max(LINE_PX, 1 / k);
  const dash = (a, b) => `${a * lw / LINE_PX} ${b * lw / LINE_PX}`;
  return /* @__PURE__ */ React11.createElement(
    "div",
    {
      ref: vp,
      className: `dkj-vp${panning ? " panning" : ""}${edit.editing ? " editing" : ""}`,
      "aria-label": "Journey map canvas",
      style: { ...board, backgroundSize: `${DOT_GAP * k}px ${DOT_GAP * k}px`, backgroundPosition: `${view.x}px ${view.y}px`, backgroundImage: DOT_GAP * k < 8 ? "none" : void 0 },
      onPointerDown: (e) => {
        if (e.button !== 0 || e.target.closest("[data-no-pan], .hit, button")) return;
        if (e.pointerType === "touch") {
          touches.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          if (touches.current.size >= 2) {
            drag.current = null;
            setPanning(false);
            pinch.current = { d: spread3(), k: view.k };
            e.currentTarget.setPointerCapture(e.pointerId);
            return;
          }
        }
        const fr = e.target.closest(".dkj-fr")?.dataset.frame ?? null;
        drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false, frame: fr };
        lastFrame.current = fr;
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onPointerMove: (e) => {
        if (touches.current.has(e.pointerId)) touches.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        const pn = pinch.current;
        const [a, b] = [...touches.current.values()];
        if (pn && a && b) {
          const r = e.currentTarget.getBoundingClientRect();
          const cx = (a.x + b.x) / 2 - r.left, cy = (a.y + b.y) / 2 - r.top, z = clampK(pn.k * spread3() / pn.d);
          setView((v) => ({ k: z, x: cx - (cx - v.x) / v.k * z, y: cy - (cy - v.y) / v.k * z }));
          return;
        }
        const d = drag.current;
        if (!d) return;
        const dx = e.clientX - d.x, dy = e.clientY - d.y;
        if (!d.moved && Math.hypot(dx, dy) > 4) {
          d.moved = true;
          setPanning(true);
        }
        if (d.moved) setView((v) => ({ ...v, x: d.vx + dx, y: d.vy + dy }));
      },
      onPointerCancel: (e) => {
        letGoTouch(e.pointerId);
        drag.current = null;
        setPanning(false);
      },
      onPointerUp: (e) => {
        if (letGoTouch(e.pointerId)) return;
        const d = drag.current;
        if (edit.editing) {
          if (d && !d.moved) edit.clear();
        } else if (d && !d.moved && d.frame) zoomToFrame(d.frame);
        else if (d && !d.moved && (lit || marked)) letGo();
        drag.current = null;
        setPanning(false);
      },
      onDoubleClick: (e) => {
        const id = e.target.closest(".dkj-fr")?.dataset.frame ?? lastFrame.current;
        const st = id ? storyOfNode(id) : void 0;
        if (st) openStory(st);
      },
      onBlur: (e) => {
        if (!vp.current?.contains(e.relatedTarget)) {
          setHoverFrame(null);
          setHoverLine(null);
        }
      }
    },
    /* @__PURE__ */ React11.createElement(
      "div",
      {
        className: `dkj-world${anim ? " anim" : ""}`,
        style: { transform: `translate(${view.x}px,${view.y}px) scale(${k})`, ["--f"]: `${13 / k}px`, ["--cap-off"]: `${24 / k}px`, ["--lab"]: Math.min(1, 1 / k) }
      },
      L.stages.map((s) => /* @__PURE__ */ React11.createElement("div", { key: "stage" + s.key, className: "dkj-stage", style: { left: s.x, top: s.y, width: s.w, height: s.h } })),
      /* @__PURE__ */ React11.createElement("svg", { className: "dkj-lines", "aria-hidden": "true" }, [...L.lines].sort((a, b) => Number(!!b.long && b.style !== "m") - Number(!!a.long && a.style !== "m")).map((l) => {
        if (!visible(l) || l.S.length < 2) return null;
        const d = stepped(l.S);
        const c = light(l) ? MAIN : colourOf(l);
        const lt = on(l.id);
        const w = lt ? LINE_PX + 0.5 : l.style === "m" || l.style === "br" || l.style === "sy" ? LINE_PX : 1.2;
        return /* @__PURE__ */ React11.createElement("g", { key: l.id, style: { opacity: active && !lt ? light(l) ? FADE / 2 : FADE : light(l) ? LIGHT_LINE : 1, transition: "opacity .12s" } }, lt ? /* @__PURE__ */ React11.createElement("path", { d, style: { stroke: c, opacity: 0.2 }, strokeWidth: LINE_PX + 5 }) : null, /* @__PURE__ */ React11.createElement("path", { d, style: { stroke: c }, strokeWidth: w, strokeDasharray: l.style === "br" ? dash(4, 3) : l.style === "sy" ? dash(1.5, 2.5) : void 0 }), /* @__PURE__ */ React11.createElement("path", { d: chevron(l.S), style: { stroke: c }, strokeWidth: w }), /* @__PURE__ */ React11.createElement("circle", { cx: l.S[0].x, cy: l.S[0].y, r: DOT_PX, style: { fill: c } }), l.style !== "tb" ? /* @__PURE__ */ React11.createElement(
          "path",
          {
            className: "hit",
            d,
            onPointerEnter: () => enterLine(l.id),
            onPointerMove: l.long && band !== "far" ? (e) => tip.current?.(`${names.at(l.from)} \u2192 ${targetName(l)}`, e) : void 0,
            onPointerLeave: () => {
              tip.current?.(null);
              leaveLine(l.id);
            },
            onClick: (e) => {
              e.stopPropagation();
              clickLine(l.id, e);
            }
          }
        ) : null);
      })),
      L.stages.map((s) => {
        const word = Math.max(...s.title.split(/\s+/).map((w) => w.length));
        const inside = s.card.w - 2 * SPACE.large;
        let size2 = Math.min(band === "far" ? 40 : TEXT.page, inside / (word * 0.62));
        while (size2 > 14 && Math.ceil(s.title.length * 0.62 * size2 / inside) * size2 * 1.15 > s.card.h - 2 * SPACE.card) size2--;
        return /* @__PURE__ */ React11.createElement("div", { key: "card" + s.key, className: "dkj-stagecard", role: "heading", "aria-level": 2, style: { left: s.card.x, top: s.card.y, width: s.card.w, height: s.card.h } }, band === "far" ? null : /* @__PURE__ */ React11.createElement("span", null, "Stage ", s.no), /* @__PURE__ */ React11.createElement("b", { style: { fontSize: size2 } }, s.title), band === "far" ? null : /* @__PURE__ */ React11.createElement("span", null, s.steps === 1 ? "1 step" : `${s.steps} steps`));
      }),
      groups,
      cards,
      /* @__PURE__ */ React11.createElement("svg", { className: "dkj-lines dkj-srcs", "aria-hidden": "true" }, sources.map(([key, s]) => /* @__PURE__ */ React11.createElement(
        "rect",
        {
          key,
          "data-no-pan": "",
          x: s.r.x - 2,
          y: s.r.y - 2,
          width: s.r.w + 4,
          height: s.r.h + 4,
          rx: 7,
          fill: "transparent",
          strokeWidth: lw,
          style: { stroke: colourOf(s.first), pointerEvents: s.ids.some(on) ? "all" : "none", cursor: "pointer", opacity: s.ids.some(on) ? 1 : 0, transition: "opacity .12s" },
          onPointerEnter: () => {
            window.clearTimeout(timer.current);
            setHoverSrc(s.ids);
          },
          onPointerLeave: () => setHoverSrc(null),
          onClick: (e) => {
            e.stopPropagation();
            clickLine(s.ids[0], e);
          }
        }
      ))),
      /* @__PURE__ */ React11.createElement(EditLayer, { edit, k, items: editItems, lines: editLines, capPx: 30 / k })
    ),
    /* @__PURE__ */ React11.createElement(EditBar, { edit, stale: L.stale }),
    /* @__PURE__ */ React11.createElement("div", { "data-no-pan": "", style: { position: "absolute", top: 12, right: 12, zIndex: 8, display: "flex", gap: SPACE.medium, alignItems: "center" } }, filter, band === "far" ? null : /* @__PURE__ */ React11.createElement(PointerTip, { show: tip }))
  );
};
var Overview = ({ model, names, open, openStory }) => {
  const menu = model.journeys.filter((j) => j.menu);
  const others = model.journeys.filter((j) => !j.menu && j.pages.length > 1);
  const groups = model.groups.map((g2) => ({ title: g2.title, journeys: others.filter((j) => g2.journeys.includes(j.id)) })).filter((g2) => g2.journeys.length);
  const rest = others.filter((j) => !groups.some((g2) => g2.journeys.includes(j)));
  if (rest.length) groups.push({ title: "Other journeys", journeys: rest });
  const screen = (name, story) => /* @__PURE__ */ React11.createElement("li", { key: name + story }, /* @__PURE__ */ React11.createElement("button", { type: "button", className: "scr", disabled: !story, onClick: () => story && openStory(story) }, name));
  const columns = (journeys) => /* @__PURE__ */ React11.createElement("ul", { className: "dkj-cols" }, journeys.map((j) => /* @__PURE__ */ React11.createElement("li", { key: j.id }, /* @__PURE__ */ React11.createElement("button", { type: "button", className: "sec", onClick: () => open(j.id) }, j.title), /* @__PURE__ */ React11.createElement("ul", null, [...j.pages].sort((a, b) => a.col - b.col || (a.row ?? 0) - (b.row ?? 0)).filter((p) => p.id !== j.start).map((p) => screen(names.page(p.id), p.story))))));
  const pages = (title, list) => list.length ? /* @__PURE__ */ React11.createElement(React11.Fragment, null, /* @__PURE__ */ React11.createElement("h2", null, title), /* @__PURE__ */ React11.createElement("ul", { className: "dkj-ones" }, list)) : null;
  return /* @__PURE__ */ React11.createElement("div", { className: "dkj-over" }, menu.length ? /* @__PURE__ */ React11.createElement("div", { className: "dkj-tree" }, /* @__PURE__ */ React11.createElement("b", null, "Main menu"), /* @__PURE__ */ React11.createElement("span", { className: "stem" }), columns(menu)) : null, groups.map((g2) => /* @__PURE__ */ React11.createElement(React11.Fragment, { key: g2.title }, groups.length > 1 ? /* @__PURE__ */ React11.createElement("h2", null, g2.title.split("/").join(" / ")) : menu.length ? /* @__PURE__ */ React11.createElement("h2", null, "Not in the menu") : null, columns(g2.journeys))), pages("Single pages", model.journeys.filter((j) => !j.menu && j.pages.length === 1).map((j) => screen(j.title, j.pages[0].story))), pages("Page for an address that does not exist", model.notFound.map((x) => screen(x.story && names.at(x.story) || x.pattern || "(unknown)", x.story))), pages("Not on any journey", model.notReached.map((id) => screen(names.at(id) || id, model.pages[id]?.story))), !model.journeys.length ? /* @__PURE__ */ React11.createElement("p", null, "The code shows no journeys yet.") : null);
};
var ALL = "(all)";
var ShowMenu = ({ menu, hidden, set }) => {
  const { kinds, situations } = menu;
  if (!kinds.length && !situations.length) return null;
  const row = (k) => /* @__PURE__ */ React11.createElement(
    CheckRow,
    {
      key: k,
      label: k,
      on: !hidden.has(k),
      set: (on) => {
        const next = new Set(hidden);
        if (on) next.delete(k);
        else next.add(k);
        set(next);
      }
    }
  );
  const off = [...kinds, ...situations].filter((k) => hidden.has(k)).length;
  return /* @__PURE__ */ React11.createElement(MenuButton, { label: "Filter the map", text: off ? `Filter (${off} hidden)` : "Filter" }, /* @__PURE__ */ React11.createElement("div", { "data-no-pan": "", style: { maxHeight: "60vh", maxWidth: 320, overflow: "auto" } }, kinds.map(row), situations.length ? /* @__PURE__ */ React11.createElement("div", { style: { marginTop: kinds.length ? SPACE.card : 0 } }, /* @__PURE__ */ React11.createElement(Muted, null, "Situations")) : null, situations.map(row)));
};
var Tab = ({ journey }) => {
  const api = useStorybookApi2();
  const P = useCanvasPanel();
  const M = useMemo(() => mapLook(P), [P]);
  const measure = useMeasure(P.font);
  const state = useStorybookState2();
  const entries = useMemo(() => indexOf(state.index), [state.index]);
  const [result, setResult] = useState7(null);
  const [asked, setAsked] = useState7(0);
  const spot = useMemo(() => new URLSearchParams(window.location.search).get("spot"), []);
  const [lit, setLit] = useState7(null);
  const emit = useChannel3({ [EVT_MODEL]: (r) => setResult(r), [FORCE_REMOUNT2]: () => setAsked((n) => n + 1) });
  const production = PUBLISHED;
  const published = usePublished();
  useEffect5(() => {
    if (published) setResult(published.result);
  }, [published]);
  const indexKey = entries.map((e) => e.id).join("|");
  useEffect5(() => {
    if (production || !entries.length) return;
    emit(EVT_REQUEST, { index: entries, again: asked > 0 });
  }, [indexKey, asked]);
  const norm3 = useMemo(() => result?.ok ? normModel(result.model) : null, [result]);
  const model = norm3?.model ?? null;
  const stories = useMemo(() => Object.fromEntries(entries.map((e) => [e.id, { title: e.title, name: e.name }])), [entries]);
  const names = useMemo(() => model ? namesOf(model, stories) : null, [model, stories]);
  const current = model?.journeys.some((j) => j.id === journey) ? journey : ALL;
  const whole2 = useMemo(() => model?.journeys.find((x) => x.id === current), [model, current]);
  const [hidden, setHidden] = useState7(/* @__PURE__ */ new Set());
  const menu = useMemo(() => whole2 && names ? menuOf(whole2, names) : null, [whole2, names]);
  const J = useMemo(() => whole2 && names && withStages(without(whole2, names, hidden), stories), [whole2, names, hidden, stories]);
  const [globals] = useGlobals3();
  const viewportParam = useParameter2("viewport", void 0);
  const [picked, setPicked] = useState7(() => addons4.getChannel().last(EVT_SCREEN_SIZE)?.[0]);
  useChannel3({ [EVT_SCREEN_SIZE]: (s) => setPicked(s) });
  const size = screenSize(globals, viewportParam, picked, window.__designKitStartSize);
  const look = globalsText(globals);
  const frameW = size.w > size.h ? FW_WIDE : FW;
  const frameH = Math.round(frameW * size.h / size.w);
  const [anchors, setAnchors] = useState7(void 0);
  const edit = useLayoutEdit(model && current !== ALL ? current : null, !production, published?.layouts);
  const L = useMemo(
    () => model && names && J && J.pages.length ? layout(model, J, names, measure, frameH, anchors, edit.loaded ? edit.layout : void 0, frameW) : null,
    [model, names, J, measure, frameW, frameH, anchors, edit.on, edit.loaded, edit.layout]
  );
  useEffect5(() => shareEdit({ edit }));
  useEffect5(() => () => shareEdit(null), []);
  const open = (id) => {
    const map = Object.values(state.index ?? {}).find((e) => {
      const x = e;
      return x.type === "story" && x.tags?.includes(`journey:${id}`);
    });
    if (map) api.navigate(`/story/${map.id}`);
  };
  const openOnCanvas = (id) => api.navigate(`/story/${id}`);
  let body;
  if (production && published === null)
    body = /* @__PURE__ */ React11.createElement(Empty, { title: "No journey map in this Storybook", text: "It was published without the design kit's Journeys, or its map could not be saved." });
  else if (!result) body = /* @__PURE__ */ React11.createElement(Empty, { title: production ? "Opening the map\u2026" : "Reading the code\u2026", text: production ? "" : "The first read of a project can take a few seconds." });
  else if (!result.ok) body = /* @__PURE__ */ React11.createElement(Empty, { title: "The code could not be read", text: `${result.error}.` });
  else if (!model || !names) body = /* @__PURE__ */ React11.createElement(Empty, { title: "The map could not be drawn", text: `${norm3?.problems.join("; ") ?? "there is no model"}.` });
  else
    body = /* @__PURE__ */ React11.createElement(React11.Fragment, null, current === ALL ? /* @__PURE__ */ React11.createElement(Overview, { model, names, open, openStory: openOnCanvas }) : L ? /* @__PURE__ */ React11.createElement(JourneyMap, { key: current, L, measure, names, lit, setLit, openJourney: open, openStory: openOnCanvas, size, globals: look, settled: Object.keys(globals).length > 0, addressOf: (id) => model.pages[id]?.patterns?.[0], onAnchors: setAnchors, spot, journeyTitle: J?.title ?? "", edit, filter: menu && /* @__PURE__ */ React11.createElement(ShowMenu, { menu, hidden, set: setHidden }) }) : /* @__PURE__ */ React11.createElement("div", { className: "dkj-over" }, menu && hidden.size ? /* @__PURE__ */ React11.createElement("div", { style: { display: "flex", justifyContent: "flex-end", padding: SPACE.card } }, /* @__PURE__ */ React11.createElement(ShowMenu, { menu, hidden, set: setHidden })) : null, /* @__PURE__ */ React11.createElement(Empty, { title: J?.title ?? "This journey", text: hidden.size ? "Everything is hidden." : "This journey has no pages, so there is nothing to draw." })));
  return /* @__PURE__ */ React11.createElement("div", { className: "dkj" }, /* @__PURE__ */ React11.createElement("style", null, css(M, P)), /* @__PURE__ */ React11.createElement("div", { className: "dkj-body" }, body));
};
var Empty = ({ title, text }) => /* @__PURE__ */ React11.createElement("div", { style: { flex: 1, overflow: "auto", padding: SPACE.large } }, /* @__PURE__ */ React11.createElement("div", { className: "dkj-empty", role: "status" }, /* @__PURE__ */ React11.createElement("b", null, title), /* @__PURE__ */ React11.createElement("span", null, text)));
var MapStage = () => {
  const { storyId, index } = useStorybookState2();
  const tags = storyId && index?.[storyId]?.tags || [];
  if (!tags.includes(MAP_TAG2)) return null;
  const journey = tags.find((t) => t.startsWith("journey:"))?.slice("journey:".length) ?? ALL;
  return /* @__PURE__ */ React11.createElement("div", { style: { position: "absolute", inset: 0, zIndex: 10, display: "flex" } }, /* @__PURE__ */ React11.createElement(Tab, { key: journey, journey }));
};
addons4.register(ADDON_ID, () => {
  if (!PUBLISHED) addToTab("edit", { id: "edit-layout", order: 10, on: "map", render: () => /* @__PURE__ */ React11.createElement(EditPanel, null) });
  addons4.add(`${ADDON_ID}/map`, {
    type: types3.PREVIEW,
    render: ({ children }) => /* @__PURE__ */ React11.createElement(React11.Fragment, null, children, /* @__PURE__ */ React11.createElement(MapStage, null))
  });
});
