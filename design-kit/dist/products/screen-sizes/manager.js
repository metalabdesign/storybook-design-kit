// src/products/screen-sizes/manager.tsx
import React10 from "react";
import { addons as addons3, types as types3, useArgs, useChannel, useGlobals as useGlobals4, useParameter as useParameter2, useStorybookState as useStorybookState2 } from "storybook/manager-api";

// src/kit-ui/background.ts
import { useGlobals, useParameter } from "storybook/manager-api";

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
  const line2 = t?.appBorderColor ?? FALLBACK.border;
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
    line: line2,
    rowLine: `color-mix(in srgb, ${line2} 60%, transparent)`,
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

// src/kit-ui/background.ts
var useBackground = () => {
  const [globals] = useGlobals();
  const options = useParameter("backgrounds", void 0)?.options ?? KIT.backgrounds;
  const picked = globals.backgrounds;
  return (options[(typeof picked === "string" ? picked : picked?.value) ?? ""] ?? options.light ?? KIT.backgrounds.light).value;
};

// src/kit-ui/look.ts
var dotOn = (ink2, dark) => `color-mix(in srgb, ${ink2} ${dark ? 18 : 12}%, transparent)`;
var kitLook = (P) => {
  const dark = contrast(P.card, "#FFFFFF") >= 3;
  return {
    ...P,
    dark,
    canvas: P.well,
    dot: dotOn(dark ? P.text : KIT.inkLight, dark),
    ink: dark ? P.text : KIT.inkLight,
    grip: dark ? P.muted : KIT.gripLight,
    focus: P.accentText
  };
};
var onCanvas = (look, canvas) => ({
  ...look,
  canvas,
  dot: dotOn(ensureContrast(look.ink, canvas, ""), contrast(canvas, "#FFFFFF") >= 3),
  ink: ensureContrast(look.ink, canvas, ""),
  grip: ensureContrast(look.grip, canvas, "", 3),
  focus: ensureContrast(look.focus, canvas, "", 3)
});
var useKitLook = () => kitLook(usePanel());

// src/kit-ui/reload.ts
import { FORCE_REMOUNT } from "storybook/internal/core-events";
var onReload = (channel, fn) => {
  const hear = (e) => {
    if (!e?.redraw) fn();
  };
  channel.on(FORCE_REMOUNT, hear);
  return () => void channel.off(FORCE_REMOUNT, hear);
};

// src/kit-ui/tabs.tsx
import React3, { useSyncExternalStore } from "react";
import { addons, types, useStorybookState } from "storybook/manager-api";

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
    const el2 = ref.current;
    if (!el2) return;
    const count = () => setCards(Math.max(1, el2.querySelectorAll(":scope > .dk-card").length));
    count();
    const watch = new MutationObserver(count);
    watch.observe(el2, { childList: true });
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
var Block = ({ children, gap = 8 }) => /* @__PURE__ */ React2.createElement("div", { style: { display: "flex", flexDirection: "column", gap, padding: `${SPACE.small}px ${SPACE.card}px` } }, children);
var Muted = ({ children, small: small2 }) => {
  const P = usePanel();
  return /* @__PURE__ */ React2.createElement("span", { style: { fontSize: small2 ? TEXT.small : TEXT.body, lineHeight: small2 ? "16px" : "18px", color: P.muted, overflowWrap: "anywhere" } }, children);
};
var Row = ({ label, hint, labelFor, note, stack, children }) => {
  const Name = labelFor ? "label" : "span";
  const P = usePanel();
  return /* @__PURE__ */ React2.createElement("div", { style: { padding: `${SPACE.row}px ${SPACE.card}px`, fontSize: TEXT.body } }, /* @__PURE__ */ React2.createElement("div", { style: { display: "flex", flexDirection: stack ? "column" : "row", alignItems: stack ? "stretch" : "center", gap: SPACE.medium } }, /* @__PURE__ */ React2.createElement("span", { style: { flex: "1 1 auto", minWidth: 0 } }, /* @__PURE__ */ React2.createElement(Name, { ...labelFor ? { htmlFor: labelFor } : {}, style: { cursor: labelFor ? "pointer" : void 0 } }, label), hint ? /* @__PURE__ */ React2.createElement("span", { style: { display: "block", fontSize: TEXT.small, lineHeight: "16px", color: P.muted } }, hint) : null), /* @__PURE__ */ React2.createElement("span", { style: { display: "flex", justifyContent: stack ? "flex-start" : "flex-end", flexWrap: "wrap", gap: SPACE.small, minWidth: 0 } }, children)), note ? /* @__PURE__ */ React2.createElement("span", { style: { display: "block", fontSize: TEXT.small, lineHeight: "16px", color: P.muted, marginTop: SPACE.tiny } }, note) : null);
};
var Segmented = ({
  items,
  current: current2,
  pick: pick2,
  label,
  disabled,
  off
}) => {
  const P = usePanel();
  return /* @__PURE__ */ React2.createElement("div", { role: "group", "aria-label": label, "aria-disabled": disabled || void 0, style: { display: "inline-flex", background: P.well, border: `1px solid ${P.line}`, borderRadius: CORNER.pill, padding: SPACE.hair, opacity: disabled ? 0.5 : 1 } }, items.map(([key, title]) => {
    const on = current2 === key;
    const itemOff = disabled || Boolean(off?.includes(key));
    return /* @__PURE__ */ React2.createElement(
      "button",
      {
        key,
        type: "button",
        className: "dk-btn",
        "aria-pressed": on,
        disabled: itemOff,
        onClick: () => pick2(key),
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
  current: current2,
  pick: pick2,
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
      value: current2,
      disabled,
      onChange: (e) => pick2(e.target.value),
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
  const place2 = useOnMap() ? "map" : "screen";
  const parts = useSyncExternalStore(subscribe, () => store.parts[tab]).filter((p) => (p.on ?? place2) === place2);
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
        const place2 = store.api?.getCurrentStoryData()?.tags?.includes("kind:map") ? "map" : "screen";
        return !store.parts[t].some((p) => (p.on ?? place2) === place2);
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

// src/kit-ui/toolbar.tsx
import React5 from "react";
import { addons as addons2, types as types2 } from "storybook/manager-api";

// src/kit-ui/tip.tsx
import React4 from "react";
var Tip = ({ text, children }) => /* @__PURE__ */ React4.createElement(TooltipProvider, { tooltip: /* @__PURE__ */ React4.createElement(TooltipNote, { note: text }) }, children);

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
var ToolbarBox = ({ label, children, ...rest }) => {
  const P = usePanel();
  return /* @__PURE__ */ React5.createElement(
    "div",
    {
      role: "group",
      "aria-label": label,
      ...rest,
      style: { display: "flex", alignItems: "center", flex: "0 0 auto", padding: SPACE.hair, borderRadius: CORNER.medium, background: P.card, border: `1px solid ${P.line}`, alignSelf: "center", ...rest.style }
    },
    children
  );
};
var BoxButton = ({ tip, style, ...rest }) => {
  const P = usePanel();
  const button = /* @__PURE__ */ React5.createElement(
    "button",
    {
      type: "button",
      ...rest,
      style: { border: 0, background: "transparent", color: P.text, fontFamily: P.font, fontSize: TEXT.small, fontWeight: 600, lineHeight: 1, height: 24, minWidth: 22, padding: `0 ${SPACE.tiny}px`, borderRadius: CORNER.small, cursor: "pointer", ...style }
    }
  );
  return tip ? /* @__PURE__ */ React5.createElement(Tip, { text: tip }, button) : button;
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
var ToolbarItem = ({ cluster, place: place2 = 0, children }) => {
  const P = usePanel();
  return /* @__PURE__ */ React5.createElement(
    "span",
    {
      ...{ [TOOLBAR_ATTR]: cluster },
      ...cluster === "right" && place2 === Math.min(...rightPlaces()) ? { "data-dk-first": "" } : {},
      style: { order: CLUSTER_BASE[cluster] + place2 }
    },
    /* @__PURE__ */ React5.createElement(Css2, { P }),
    children
  );
};

// src/products/screen-sizes/adapter.ts
var SELECTORS = {
  wrapper: "#storybook-preview-wrapper",
  iframe: "#storybook-preview-iframe",
  box: "#storybook-preview-wrapper [data-dragging]",
  area: "#storybook-preview-wrapper > div:has(> [data-dragging])",
  /** Storybook's own zoom control in the toolbar: always hidden while Screen sizes is on (one zoom: the kit's). */
  zoom: '[data-testid="sb-preview-toolbar"] button[aria-label="Change zoom level"]',
  /** Storybook's own Viewport button: hidden while Screen sizes is on (one place for the size: the kit's). */
  viewport: '[data-testid="sb-preview-toolbar"] button[aria-label^="Viewport size"]',
  /** Storybook's Background button: the picked colour's name stands next to its icon. */
  background: '[data-testid="sb-preview-toolbar"] button[aria-label^="Preview background"]',
  /** Storybook's own resize handles on the box. */
  handles: "[data-side], [data-edge]"
};
var MARK = { area: "data-kit-sizes-area", box: "data-kit-sizes-box", stage: "data-kit-sizes-stage", overlay: "data-kit-sizes-overlay", board: "data-kit-sizes-board" };
var pick = (doc, selector) => {
  try {
    return doc.querySelector(selector);
  } catch {
    return null;
  }
};
var findParts = (doc = typeof document === "undefined" ? void 0 : document) => {
  if (!doc) return { ok: false, reason: "there is no page" };
  const area = pick(doc, SELECTORS.area);
  const box2 = pick(doc, SELECTORS.box);
  const iframe = pick(doc, SELECTORS.iframe);
  if (!area || !box2 || !iframe) return { ok: false, reason: "Storybook's canvas was not found (this Storybook may be too new for the kit)" };
  return { ok: true, area, box: box2, iframe };
};
var findWrapper = (doc = typeof document === "undefined" ? void 0 : document) => doc ? pick(doc, SELECTORS.wrapper) : null;

// src/products/screen-sizes/device.ts
var KINDS = ["phone", "tablet", "desktop"];
var PRESETS = [
  { key: "phone", kind: "phone", label: "Phone 390 \xD7 844", w: 390, h: 844 },
  { key: "phone-island", kind: "phone", label: "Phone 393 \xD7 852", w: 393, h: 852 },
  { key: "phone-large", kind: "phone", label: "Large phone 430 \xD7 932", w: 430, h: 932 },
  { key: "tablet", kind: "tablet", label: "Tablet 820 \xD7 1180", w: 820, h: 1180 },
  { key: "tablet-small", kind: "tablet", label: "Tablet 768 \xD7 1024", w: 768, h: 1024 },
  { key: "desktop", kind: "desktop", label: "Desktop 1440 \xD7 900", w: 1440, h: 900 },
  { key: "laptop", kind: "desktop", label: "Laptop 1280 \xD7 800", w: 1280, h: 800 },
  { key: "desktop-wide", kind: "desktop", label: "Wide desktop 1920 \xD7 1080", w: 1920, h: 1080 }
];
var presetsOf = (kind) => PRESETS.filter((p) => p.kind === kind);
var defaultPreset = (kind) => presetsOf(kind)[0];
var presetByKey = (key) => PRESETS.find((p) => p.key === key);
var G_SIZE = "screenSize";
var G_DEVICE = "screenDevice";
var G_FRAME = "screenFrame";
var G_PLATFORM = "screenPlatform";
var G_ORIENTATION = "screenOrientation";
var G_STYLE = "screenStyle";
var G_CAMERA = "screenCamera";
var G_BAR = "screenBrowserBar";
var G_W = "screenWidth";
var G_H = "screenHeight";
var G_THREE = "screenThree";
var G_LENGTH = "screenLength";
var INITIAL_GLOBALS = {
  [G_SIZE]: "phone",
  [G_DEVICE]: "auto",
  [G_FRAME]: "off",
  [G_PLATFORM]: "web",
  [G_ORIENTATION]: "auto",
  [G_STYLE]: "home",
  [G_CAMERA]: "left",
  [G_BAR]: "top",
  [G_W]: 390,
  [G_H]: 844,
  [G_THREE]: "off",
  [G_LENGTH]: "full"
};
var CUSTOM_MIN = 320;
var CUSTOM_MAX = 2560;
var clampCustom = (n) => {
  const v = typeof n === "string" ? Number(n) : n;
  return Math.min(CUSTOM_MAX, Math.max(CUSTOM_MIN, Math.round(typeof v === "number" && Number.isFinite(v) ? v : CUSTOM_MIN)));
};
var kindOfCustom = (w, h) => w >= 1024 ? "desktop" : Math.min(w, h) < 600 ? "phone" : "tablet";
var customPreset = (w, h) => {
  const cw = clampCustom(w);
  const ch = clampCustom(h);
  return { key: "custom", kind: kindOfCustom(cw, ch), label: `Custom ${cw} \xD7 ${ch}`, w: cw, h: ch };
};
var STYLES = { phone: ["home", "gesture", "buttons"], tablet: ["home", "taskbar"], desktop: [] };
var isSized = (state) => state.kind !== "off" && state.preset !== void 0;
var pickOf = (value, allowed, fallback) => allowed.find((a) => a === value) ?? fallback;
var readState = (globals) => {
  const g2 = globals ?? {};
  const kind = KINDS.find((k2) => k2 === g2[G_SIZE]);
  const frameValue = pickOf(g2[G_FRAME], ["off", "on", "keyboard"], "off");
  const common = { frame: frameValue !== "off", fullLength: frameValue === "off" && pickOf(g2[G_LENGTH], ["full", "cropped"], "full") === "full", camera: pickOf(g2[G_CAMERA], ["left", "right"], "left"), browserBar: pickOf(g2[G_BAR], ["top", "bottom"], "top") };
  const custom = g2[G_SIZE] === "custom";
  if (!kind && !custom) return { ...common, kind: "off", preset: void 0, custom: false, keyboard: false, landscape: false, platform: "web", style: "home" };
  if (custom) {
    const preset2 = customPreset(g2[G_W], g2[G_H]);
    return { ...common, ...sizedRest(g2, preset2.kind, frameValue), kind: preset2.kind, preset: preset2, custom: true, landscape: preset2.w > preset2.h };
  }
  const k = kind;
  const picked = presetByKey(g2[G_DEVICE]);
  const preset = picked && picked.kind === k ? picked : defaultPreset(k);
  const orientation = pickOf(g2[G_ORIENTATION], ["auto", "portrait", "landscape"], "auto");
  return {
    ...common,
    ...sizedRest(g2, k, frameValue),
    kind: k,
    preset,
    custom: false,
    landscape: orientation === "auto" ? preset.w > preset.h : orientation === "landscape"
  };
};
var sizedRest = (g2, kind, frameValue) => ({
  keyboard: frameValue === "keyboard" && kind !== "desktop",
  // A desktop is always a web page.
  platform: kind === "desktop" ? "web" : pickOf(g2[G_PLATFORM], ["web", "native"], "web"),
  style: pickOf(g2[G_STYLE], STYLES[kind], STYLES[kind][0] ?? "home")
});
var orientedSize = (preset, landscape) => {
  const long = Math.max(preset.w, preset.h);
  const short = Math.min(preset.w, preset.h);
  return landscape ? { w: long, h: short } : { w: short, h: long };
};
var rowShown = (row, state) => {
  if (state.kind === "off") return row === "style";
  if (row === "camera") return state.kind === "phone" && state.landscape;
  if (row === "browserBar") return state.kind === "phone" && state.platform === "web";
  return true;
};
var reasonOff = (row, state) => {
  if (row === "style" && state.kind === "desktop") return "notOnDesktop";
  if (!state.frame) return "turnFrameOn";
  return void 0;
};
var STATUS_NOTCH = 47;
var STATUS_ISLAND = 59;
var STATUS_HOLE = 24;
var STATUS_TABLET = 32;
var HOME_PHONE = 34;
var HOME_PHONE_SIDE = 21;
var HOME_TABLET = 20;
var GESTURE = 24;
var BUTTONS = 48;
var TASKBAR = 56;
var WINDOW_BAR = 40;
var BROWSER_PHONE = 44;
var BROWSER_PHONE_SIDE = 36;
var BROWSER_TABLET = 36 + 44;
var KEYBOARD = 300;
var KEYBOARD_SIDE = 200;
var SHELL = {
  phone: { bezel: 12, radius: 56 },
  tablet: { bezel: 10, radius: 36 },
  desktop: { bezel: 0, radius: 10 }
};
var hasNotch = (w, h) => Math.min(w, h) >= 380 && Math.min(w, h) < 393;
var layoutOf = (state) => {
  const { kind, preset, frame: framed, landscape, platform, style, camera } = state;
  const { w, h } = orientedSize(preset, landscape);
  const empty = { status: null, nav: null, bottom: null, browser: null, window: null, keyboard: null };
  const base = { kind, framed, platform, style, landscape, camera };
  if (!framed) {
    return {
      ...base,
      cutout: null,
      outer: { w, h },
      bezel: 0,
      radius: 0,
      device: { x: 0, y: 0, w, h },
      status: 0,
      bar: 0,
      bottom: 0,
      parts: empty,
      screen: { x: 0, y: 0, w, h }
    };
  }
  const { bezel, radius } = SHELL[kind];
  const outer = { w: w + 2 * bezel, h: h + 2 * bezel };
  const device = { x: bezel, y: bezel, w, h };
  if (kind === "desktop") {
    return {
      ...base,
      cutout: null,
      outer,
      bezel,
      radius,
      device,
      status: 0,
      bar: WINDOW_BAR,
      bottom: 0,
      parts: { ...empty, window: { x: 0, y: 0, w, h: WINDOW_BAR } },
      screen: { x: bezel, y: bezel + WINDOW_BAR, w, h: h - WINDOW_BAR }
    };
  }
  let cutout = null;
  let status = 0;
  let bottom = 0;
  let navSide = null;
  if (kind === "tablet") {
    status = STATUS_TABLET;
    bottom = style === "taskbar" ? TASKBAR : HOME_TABLET;
  } else if (style === "home") {
    cutout = hasNotch(w, h) ? "notch" : "island";
    status = landscape ? 0 : cutout === "notch" ? STATUS_NOTCH : STATUS_ISLAND;
    bottom = landscape ? HOME_PHONE_SIDE : HOME_PHONE;
  } else {
    cutout = "hole";
    status = STATUS_HOLE;
    bottom = style === "buttons" ? BUTTONS : GESTURE;
    if (style === "buttons" && landscape) {
      navSide = camera === "left" ? "right" : "left";
      bottom = 0;
    }
  }
  const x0 = navSide === "left" ? BUTTONS : 0;
  const x1 = navSide === "right" ? w - BUTTONS : w;
  const keyboard2 = state.keyboard;
  const homeInside = keyboard2 && style === "home";
  const keyboardH = keyboard2 ? Math.min(landscape && kind === "phone" ? KEYBOARD_SIDE : KEYBOARD, Math.floor(h * 0.55)) : 0;
  const browserH = platform === "web" ? (kind === "tablet" ? BROWSER_TABLET : landscape ? BROWSER_PHONE_SIDE : BROWSER_PHONE) + 1 : 0;
  const position = kind === "tablet" ? "top" : state.browserBar;
  let floor = h - (homeInside ? 0 : bottom);
  const keyboardRect = keyboard2 ? { x: x0, y: floor - keyboardH, w: x1 - x0, h: keyboardH, homeInside } : null;
  if (keyboardRect) floor = keyboardRect.y;
  let ceiling = status;
  const browser2 = browserH ? { rect: { x: x0, y: position === "top" ? ceiling : floor - browserH, w: x1 - x0, h: browserH }, position } : null;
  if (browser2) position === "top" ? ceiling += browserH : floor -= browserH;
  return {
    ...base,
    cutout,
    outer,
    bezel,
    radius,
    device,
    status,
    bar: 0,
    bottom,
    parts: {
      status: status ? { x: 0, y: 0, w, h: status } : null,
      nav: navSide ? { rect: { x: navSide === "left" ? 0 : w - BUTTONS, y: status, w: BUTTONS, h: h - status }, side: navSide } : null,
      bottom: bottom && !homeInside ? { x: 0, y: h - bottom, w, h: bottom } : null,
      browser: browser2,
      window: null,
      keyboard: keyboardRect
    },
    screen: { x: bezel + x0, y: bezel + ceiling, w: x1 - x0, h: floor - ceiling }
  };
};
var screenCorners = (layout) => {
  if (!layout.framed) return [0, 0, 0, 0];
  const r = Math.max(0, layout.radius - layout.bezel);
  const { screen, device } = layout;
  const left = screen.x === device.x;
  const top = screen.y === device.y;
  const right = screen.x + screen.w === device.x + device.w;
  const bottom = screen.y + screen.h === device.y + device.h;
  return [top && left ? r : 0, top && right ? r : 0, bottom && right ? r : 0, bottom && left ? r : 0];
};
var eventOf = (state) => {
  if (!isSized(state)) return { w: null, h: null, kind: "off", landscape: false, frame: state.frame, device: null };
  const { screen } = layoutOf(state);
  return { w: screen.w, h: screen.h, kind: state.kind, landscape: state.landscape, frame: state.frame, device: state.preset.key };
};
var SNAP_PX = 8;
var snapWidth = (w, marks, inset, tolerance) => {
  const page = w - inset;
  let best;
  for (const bp of marks) if (Math.abs(page - bp) <= tolerance && (best === void 0 || Math.abs(page - bp) < Math.abs(page - best))) best = bp;
  return best === void 0 ? w : clampCustom(best + inset);
};

// src/products/screen-sizes/events.ts
var EVT_SCREEN_SIZE = `${"storybook-design-kit"}/screen-size`;
var EVT_CSS_WIDTHS = `${"storybook-design-kit"}/screen-size-css-widths`;
var EVT_ZOOM = `${"storybook-design-kit"}/screen-size-zoom`;
var EVT_PAGE_EDGES = `${"storybook-design-kit"}/screen-size-page-edges`;
var EVT_PAGE_HEIGHT = `${"storybook-design-kit"}/screen-size-page-height`;
var EVT_CAN_PAN = `${"storybook-design-kit"}/screen-size-can-pan`;

// src/products/screen-sizes/options.ts
var cleanWidths = (value) => Array.isArray(value) ? [...new Set(value.filter((n) => typeof n === "number" && Number.isFinite(n) && n > 0).map((n) => Math.round(n)))].sort((a, b) => a - b) : [];
var isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var readConfig = (option) => {
  const given = isObject(option) ? option : {};
  return { breakpoints: cleanWidths(given.breakpoints), start: given.start === "desktop" ? "desktop" : "phone" };
};
var resolveBreakpoints = (given) => {
  const fromOption = cleanWidths(given.option);
  if (fromOption.length) return { list: fromOption, source: "option" };
  const fromCss = cleanWidths(given.detected);
  if (fromCss.length) return { list: fromCss, source: "css" };
  return { list: [], source: "none" };
};

// src/products/screen-sizes/panel.tsx
import React7 from "react";
import { useGlobals as useGlobals2 } from "storybook/manager-api";

// src/products/screen-sizes/custom.tsx
import React6 from "react";

// src/products/screen-sizes/status.ts
import { useSyncExternalStore as useSyncExternalStore2 } from "react";
var current = { note: void 0, scale: 1, breakpoints: { list: [], source: "none" }, live: null, zoomed: false, active: false, canPan: false };
var listeners = /* @__PURE__ */ new Set();
var getStatus = () => current;
var setStatus = (patch) => {
  const next = { ...current, ...patch };
  if (JSON.stringify(next) === JSON.stringify(current)) return;
  current = next;
  listeners.forEach((l) => l());
};
var subscribeStatus = (listener) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
var useStatus = () => useSyncExternalStore2(subscribeStatus, getStatus);

// src/products/screen-sizes/words.ts
var WORDS = {
  sections: { size: "Screen size" },
  rows: {
    device: "System bars",
    platform: "Platform",
    size: "Size",
    custom: "Width, height",
    startFrom: "Start from",
    orientation: "Orientation",
    camera: "Camera side",
    browserBar: "Browser bar",
    frame: "Device frame",
    length: "Page length"
  },
  reasons: {
    turnFrameOn: "Turn Frame on",
    notOnDesktop: "Not on desktop"
  },
  values: {
    off: "Off",
    on: "On",
    keyboard: "On + keyboard",
    web: "Web",
    native: "Native app",
    phone: "Phone",
    tablet: "Tablet",
    desktop: "Desktop",
    custom: "Custom",
    portrait: "Portrait",
    landscape: "Landscape",
    left: "Left",
    right: "Right",
    top: "Top",
    bottom: "Bottom",
    cropped: "Cropped",
    full: "Full length",
    startFromPrompt: "A preset size"
  },
  /** The Device row: the system parts per size. */
  styles: {
    phone: [
      ["home", "Phone \xB7 home line"],
      ["gesture", "Phone \xB7 gesture bar"],
      ["buttons", "Phone \xB7 3 buttons"]
    ],
    tablet: [
      ["home", "Tablet \xB7 home line"],
      ["taskbar", "Tablet \xB7 taskbar"]
    ],
    desktop: [["browser", "Desktop browser"]]
  },
  toolbar: { threeSizes: "3 sizes", zoom: "Zoom", zoomIn: "Zoom in", zoomOut: "Zoom out", fit: "Fit", actual: "100%" },
  page: (w, h) => `The page is ${w} \xD7 ${h}`,
  shownAt: (pct, fit) => `, shown at ${pct}%${fit ? " to fit" : ""}`,
  notDrawn: (why) => `Screen size is not drawn: ${why}.`,
  snapsTo: (list, source) => `Snaps to ${list} (${source})`,
  sources: { option: "from the kit option", css: "from the story's CSS", none: "" }
};

// src/products/screen-sizes/custom.tsx
var NumberField = ({ label, value, set }) => {
  const P = usePanel();
  const [draft, setDraft] = React6.useState(String(value));
  const [typing, setTyping] = React6.useState(false);
  React6.useEffect(() => {
    if (!typing) setDraft(String(value));
  }, [value, typing]);
  const valid = (t) => /^\d+$/.test(t) && Number(t) >= CUSTOM_MIN && Number(t) <= CUSTOM_MAX;
  const commit = () => {
    setTyping(false);
    const n = clampCustom(Number(draft) || value);
    setDraft(String(n));
    if (n !== value) set(n);
  };
  return /* @__PURE__ */ React6.createElement("label", { style: { display: "inline-flex", alignItems: "center", gap: SPACE.small, fontSize: TEXT.body, color: P.text } }, /* @__PURE__ */ React6.createElement("span", null, label), /* @__PURE__ */ React6.createElement(
    "input",
    {
      type: "text",
      inputMode: "numeric",
      "aria-label": `${label} in px, ${CUSTOM_MIN} to ${CUSTOM_MAX}`,
      value: draft,
      onChange: (e) => {
        setDraft(e.target.value.replace(/\D/g, "").slice(0, 4));
        setTyping(true);
      },
      onBlur: commit,
      onKeyDown: (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          commit();
          return;
        }
        const dir = e.key === "ArrowUp" ? 1 : e.key === "ArrowDown" ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        const n = clampCustom((valid(draft) ? Number(draft) : value) + dir * (e.shiftKey ? 10 : 1));
        setDraft(String(n));
        setTyping(false);
        set(n);
      },
      style: {
        font: "inherit",
        fontSize: TEXT.body,
        fontWeight: 700,
        lineHeight: "20px",
        width: 64,
        height: 30,
        padding: `0 ${SPACE.medium}px`,
        borderRadius: CORNER.small,
        border: `1px solid ${P.line}`,
        background: P.field,
        color: P.text
      }
    }
  ), /* @__PURE__ */ React6.createElement("span", { style: { color: P.muted } }, "px"));
};
var WidthBar = ({ w, base, h, marks, inset, set }) => {
  const P = usePanel();
  const track = React6.useRef(null);
  const held = React6.useRef(null);
  const pct = (n) => `${Math.min(CUSTOM_MAX, Math.max(0, n)) / CUSTOM_MAX * 100}%`;
  const fromX = (clientX) => {
    const r = track.current?.getBoundingClientRect();
    if (!r || !r.width) return w;
    const n = clampCustom((clientX - r.left) / r.width * CUSTOM_MAX);
    return snapWidth(n, marks, inset, SNAP_PX / r.width * CUSTOM_MAX);
  };
  const show = (n) => setStatus({ live: n === null ? null : { w: n, h } });
  const page = w - inset;
  const first = marks[0];
  const text = first === void 0 ? `${w} px` : page === first ? `${w} px, the page at the ${first} px switch` : `${w} px, the page ${page > first ? "wider" : "narrower"} than the ${first} px switch`;
  return /* @__PURE__ */ React6.createElement("div", { style: { padding: `${SPACE.small}px ${SPACE.card}px ${marks.length ? SPACE.section : SPACE.tiny}px ${SPACE.card}px` } }, /* @__PURE__ */ React6.createElement(
    "div",
    {
      ref: track,
      role: "slider",
      tabIndex: 0,
      "aria-label": "Width",
      "aria-orientation": "horizontal",
      "aria-valuemin": CUSTOM_MIN,
      "aria-valuemax": CUSTOM_MAX,
      "aria-valuenow": w,
      "aria-valuetext": text,
      onPointerDown: (e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.focus();
        held.current = fromX(e.clientX);
        show(held.current);
      },
      onPointerMove: (e) => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
        held.current = fromX(e.clientX);
        show(held.current);
      },
      onPointerUp: (e) => {
        e.currentTarget.releasePointerCapture(e.pointerId);
        const n = held.current;
        held.current = null;
        if (n !== null && n !== base) set(n);
        else show(null);
      },
      onPointerCancel: () => {
        held.current = null;
        show(null);
      },
      onKeyDown: (e) => {
        const step = e.shiftKey ? 10 : 1;
        const k = e.key;
        const n = k === "ArrowRight" || k === "ArrowUp" ? w + step : k === "ArrowLeft" || k === "ArrowDown" ? w - step : k === "Home" ? CUSTOM_MIN : k === "End" ? CUSTOM_MAX : void 0;
        if (n === void 0) return;
        e.preventDefault();
        set(clampCustom(n));
      },
      style: { position: "relative", height: 8, borderRadius: CORNER.small, background: P.well, border: `1px solid ${P.line}`, cursor: "pointer", touchAction: "none" }
    },
    /* @__PURE__ */ React6.createElement("div", { style: { position: "absolute", left: 0, top: 0, bottom: 0, width: pct(w), background: P.accent, borderRadius: CORNER.small } }),
    marks.map((bp) => /* @__PURE__ */ React6.createElement(React6.Fragment, { key: bp }, /* @__PURE__ */ React6.createElement("span", { style: { position: "absolute", left: pct(bp + inset), top: -4, width: 2, height: 16, marginLeft: -1, background: P.text } }), /* @__PURE__ */ React6.createElement("span", { style: { position: "absolute", left: pct(bp + inset), top: 14, transform: "translateX(-50%)", fontSize: TEXT.body, lineHeight: "18px", color: P.text } }, bp))),
    /* @__PURE__ */ React6.createElement(
      "span",
      {
        style: {
          position: "absolute",
          left: pct(w),
          top: "50%",
          width: 16,
          height: 16,
          marginLeft: -8,
          marginTop: -8,
          boxSizing: "border-box",
          borderRadius: "50%",
          background: P.field,
          border: `2px solid ${P.accent}`,
          boxShadow: `0 0 0 1px ${P.line}`,
          pointerEvents: "none"
        }
      }
    )
  ));
};
var CustomRows = ({
  w,
  base,
  h,
  inset,
  marks,
  source,
  set
}) => /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement(Row, { label: WORDS.rows.custom }, /* @__PURE__ */ React6.createElement(NumberField, { label: "Width", value: w, set: (n) => set(n, h) }), /* @__PURE__ */ React6.createElement(NumberField, { label: "Height", value: h, set: (n) => set(w, n) })), /* @__PURE__ */ React6.createElement(Block, { gap: 4 }, /* @__PURE__ */ React6.createElement(WidthBar, { w, base, h, marks, inset, set: (n) => set(n, h) }), marks.length ? /* @__PURE__ */ React6.createElement(Muted, null, WORDS.snapsTo(marks.join(", "), WORDS.sources[source])) : null));

// src/kit-ui/address.ts
var WORDS2 = /^[A-Za-z0-9 _-]+$/;
var NUMBER = /^-?[0-9]+(\.[0-9]+)?$/;
var HEX = /^#([a-f0-9]{3,4}|[a-f0-9]{6}|[a-f0-9]{8})$/i;
var COLOUR = /^(rgba?|hsla?)\(([0-9]{1,3}),\s?([0-9]{1,3})%?,\s?([0-9]{1,3})%?,?\s?([0-9](\.[0-9]{1,2})?)?\)$/i;
var KEY = /^[A-Za-z0-9_-]+$/;
var encodeValue = (value) => {
  if (typeof value === "boolean") return `!${value}`;
  if (typeof value === "number") return Number.isFinite(value) ? String(value) : void 0;
  if (typeof value !== "string") return void 0;
  if (HEX.test(value)) return `!hex(${value.slice(1)})`;
  if (COLOUR.test(value)) return `!${value.replace(/[\s%]/g, "")}`;
  if (WORDS2.test(value) || NUMBER.test(value)) return value;
  return void 0;
};
var encodeGlobals = (globals, defaults = {}) => {
  const parts = [];
  const add = (key, value, base) => {
    if (value === base) return;
    const text = encodeValue(value);
    if (text !== void 0) parts.push(`${key}:${text}`);
  };
  for (const [key, value] of Object.entries(globals)) {
    if (!KEY.test(key)) continue;
    if (value === void 0 || value === null) continue;
    const base = defaults[key];
    if (Array.isArray(value)) continue;
    if (typeof value === "object") {
      const baseObject = base && typeof base === "object" ? base : {};
      const entries = Object.entries(value).filter(([sub]) => KEY.test(sub));
      const anyDiffers = entries.some(([sub, inner]) => inner !== baseObject[sub]);
      for (const [sub, inner] of entries) add(`${key}.${sub}`, inner, anyDiffers ? void 0 : baseObject[sub]);
    } else add(key, value, base);
  }
  return parts.join(";");
};

// src/products/screen-sizes/three.ts
var threeIsOn = (globals) => globals?.[G_THREE] === "on";
var GAP = 48;
var PAD = 40;
var LABEL = 44;
var threeStates = (globals) => KINDS.map((kind) => readState({ ...globals ?? {}, [G_SIZE]: kind, screenDevice: "auto", screenOrientation: "auto" })).filter(isSized);
var boardOf = (states) => {
  let x = PAD;
  const items = states.map((state) => {
    const layout = layoutOf(state);
    const { w, h } = orientedSize(state.preset, state.landscape);
    const item = { state, layout, name: `${WORDS.values[state.kind]} ${w} \xD7 ${h}`, x, y: PAD + LABEL };
    x += layout.outer.w + GAP;
    return item;
  });
  return { items, w: x - GAP + PAD, h: PAD * 2 + LABEL + Math.max(0, ...items.map((i) => i.layout.outer.h)) };
};
var KIT_OWN = /^screen[A-Z]/;
var frameGlobals = (globals) => {
  const own = encodeGlobals(Object.fromEntries(Object.entries(globals ?? {}).filter(([k]) => !KIT_OWN.test(k) && k !== "viewport")));
  return [...own ? [own] : [], `${G_SIZE}:off`, `${G_THREE}:frame`].join(";");
};
var frameSrc = (previewSrc, story, globals, base, args = "") => {
  const url = new URL(previewSrc, base);
  url.search = "";
  url.hash = "";
  return `${url.toString()}?id=${encodeURIComponent(story)}&viewMode=story&globals=${globals}${args ? `&args=${args}` : ""}`;
};

// src/products/screen-sizes/panel.tsx
var SIZES = [["off", WORDS.values.off], ["phone", WORDS.values.phone], ["tablet", WORDS.values.tablet], ["desktop", WORDS.values.desktop], ["custom", WORDS.values.custom]];
var START_FROM = [["", WORDS.values.startFromPrompt], ...PRESETS.map((p) => [p.key, p.label])];
var Panel = () => {
  const [globals, updateGlobals] = useGlobals2();
  const status = useStatus();
  const state = readState(globals);
  const off = state.kind === "off";
  const three = threeIsOn(globals);
  const set = (name) => (value) => updateGlobals({ [name]: value });
  const setCustom = (w, h, more = {}) => updateGlobals({ [G_SIZE]: "custom", [G_W]: w, [G_H]: h, ...more });
  const pickSize = (size) => {
    if (size !== "custom") return updateGlobals({ [G_SIZE]: size, [G_DEVICE]: "auto" });
    const now = state.preset ? orientedSize(state.preset, state.landscape) : { w: 390, h: 844 };
    setCustom(now.w, now.h);
  };
  const pickPlatform = (platform) => updateGlobals({ [G_PLATFORM]: platform, ...platform === "native" && (state.kind === "desktop" || state.custom) ? { [G_SIZE]: "phone", [G_DEVICE]: "auto" } : {} });
  const pickOrientation = (value) => {
    const p = state.custom ? state.preset : void 0;
    if (p && p.w !== p.h && value === "landscape" !== p.w > p.h) setCustom(p.h, p.w, { [G_ORIENTATION]: value });
    else updateGlobals({ [G_ORIENTATION]: value });
  };
  const startFrom = (key) => {
    const p = presetByKey(key);
    if (p) setCustom(p.w, p.h);
  };
  const shown = state.custom && status.live ? status.live : state.preset ? orientedSize(state.preset, state.landscape) : void 0;
  const layout = isSized(state) ? layoutOf(state) : void 0;
  const inset = layout ? layout.device.w - layout.screen.w : 0;
  const page = eventOf(state);
  const why = (row) => {
    const r = reasonOff(row, state);
    return r ? WORDS.reasons[r] : void 0;
  };
  const scale = Math.round(status.scale * 100);
  const frameNow = state.keyboard ? "keyboard" : state.frame ? "on" : "off";
  return /* @__PURE__ */ React7.createElement(Section, { title: WORDS.sections.size, icon: "phone" }, page.w !== null && !three || status.note ? /* @__PURE__ */ React7.createElement(Block, { gap: 2 }, page.w !== null && !three ? /* @__PURE__ */ React7.createElement(Muted, null, WORDS.page(page.w, page.h ?? 0), status.zoomed ? WORDS.shownAt(scale, false) : status.scale < 1 ? WORDS.shownAt(scale, true) : "") : null, status.note ? /* @__PURE__ */ React7.createElement(Muted, null, WORDS.notDrawn(status.note)) : null) : null, off ? null : /* @__PURE__ */ React7.createElement(React7.Fragment, null, /* @__PURE__ */ React7.createElement(Row, { label: WORDS.rows.device, labelFor: "dk-device", note: why("style") }, /* @__PURE__ */ React7.createElement(
    SelectBox,
    {
      id: "dk-device",
      label: WORDS.rows.device,
      items: state.kind === "off" ? [] : WORDS.styles[state.kind],
      current: state.kind === "desktop" ? "browser" : state.style,
      disabled: why("style") !== void 0,
      pick: set(G_STYLE)
    }
  )), /* @__PURE__ */ React7.createElement(Row, { label: WORDS.rows.platform }, /* @__PURE__ */ React7.createElement(Segmented, { label: WORDS.rows.platform, items: [["web", WORDS.values.web], ["native", WORDS.values.native]], current: state.platform, pick: pickPlatform }))), /* @__PURE__ */ React7.createElement(Row, { label: WORDS.rows.size }, /* @__PURE__ */ React7.createElement(Segmented, { label: WORDS.rows.size, items: SIZES, current: state.custom ? "custom" : state.kind, off: !off && state.platform === "native" ? ["desktop", "custom"] : [], pick: pickSize })), state.custom && shown ? /* @__PURE__ */ React7.createElement(React7.Fragment, null, /* @__PURE__ */ React7.createElement(CustomRows, { w: shown.w, base: state.preset?.w ?? shown.w, h: shown.h, inset, marks: status.breakpoints.list, source: status.breakpoints.source, set: setCustom }), /* @__PURE__ */ React7.createElement(Row, { label: WORDS.rows.startFrom }, /* @__PURE__ */ React7.createElement(SelectBox, { label: WORDS.rows.startFrom, items: START_FROM, current: "", pick: startFrom }))) : null, off ? null : /* @__PURE__ */ React7.createElement(Row, { label: WORDS.rows.orientation }, /* @__PURE__ */ React7.createElement(Segmented, { label: WORDS.rows.orientation, items: [["portrait", WORDS.values.portrait], ["landscape", WORDS.values.landscape]], current: state.landscape ? "landscape" : "portrait", pick: pickOrientation })), rowShown("camera", state) ? /* @__PURE__ */ React7.createElement(Row, { label: WORDS.rows.camera, note: why("camera") }, /* @__PURE__ */ React7.createElement(Segmented, { label: WORDS.rows.camera, disabled: why("camera") !== void 0, items: [["left", WORDS.values.left], ["right", WORDS.values.right]], current: state.camera, pick: set(G_CAMERA) })) : null, rowShown("browserBar", state) ? /* @__PURE__ */ React7.createElement(Row, { label: WORDS.rows.browserBar, note: why("browserBar") }, /* @__PURE__ */ React7.createElement(Segmented, { label: WORDS.rows.browserBar, disabled: why("browserBar") !== void 0, items: [["top", WORDS.values.top], ["bottom", WORDS.values.bottom]], current: state.browserBar, pick: set(G_BAR) })) : null, off ? null : /* @__PURE__ */ React7.createElement(React7.Fragment, null, /* @__PURE__ */ React7.createElement(Row, { label: WORDS.rows.frame }, /* @__PURE__ */ React7.createElement(
    Segmented,
    {
      label: WORDS.rows.frame,
      items: [["off", WORDS.values.off], ["on", WORDS.values.on], ["keyboard", WORDS.values.keyboard]],
      current: state.kind === "desktop" && frameNow === "keyboard" ? "on" : frameNow,
      off: state.kind === "desktop" ? ["keyboard"] : [],
      pick: set(G_FRAME)
    }
  )), state.frame ? null : /* @__PURE__ */ React7.createElement(Row, { label: WORDS.rows.length }, /* @__PURE__ */ React7.createElement(Segmented, { label: WORDS.rows.length, items: [["cropped", WORDS.values.cropped], ["full", WORDS.values.full]], current: state.fullLength ? "full" : "cropped", pick: set(G_LENGTH) }))));
};

// src/products/screen-sizes/settings.ts
var WINDOW_KEY = "__designKitScreenSizes";
var pageConfig = () => readConfig(window[WINDOW_KEY]);

// src/products/screen-sizes/icons.ts
var SIGNAL = {
  w: 18.5,
  h: 12.5,
  viewBox: "0 0 18.5 12.5",
  body: [8, 5.5, 3, 0].map((y, i) => `<rect x="${i * 5}" y="${y}" width="3.5" height="${12.5 - y}" rx="1" fill="currentColor"/>`).join("")
};
var WIFI = {
  w: 18,
  h: 14,
  viewBox: "0 0 18 14",
  body: '<circle cx="9" cy="12" r="1.6" fill="currentColor"/><path d="M5.1 8.4a5.5 5.5 0 0 1 7.8 0M2 5.3a9.9 9.9 0 0 1 14 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
};
var BATTERY = {
  w: 27,
  h: 14,
  viewBox: "0 0 27 14",
  body: '<rect x="0.5" y="0.5" width="23.5" height="13" rx="3.5" fill="none" stroke="currentColor" opacity="0.35"/><rect x="25" y="4.75" width="2" height="4.5" rx="1" fill="currentColor" opacity="0.4"/><rect x="2.5" y="2.5" width="19.5" height="9" rx="2" fill="currentColor"/>'
};
var LOCK = {
  w: 16,
  h: 16,
  viewBox: "0 0 16 16",
  body: '<path d="M5.75 7.5V5.5a2.75 2.75 0 0 1 5.5 0v2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="4" y="7.25" width="9" height="7.75" rx="1.5" fill="currentColor"/>'
};

// src/products/screen-sizes/frame.ts
var ADDRESS = "app.example";
var CLOCK = "9:41";
var tone = (look) => look.dark ? KIT.device.dark : KIT.device.light;
var ink = (look) => tone(look).ink;
var barBg = (look) => tone(look).bar;
var atEdge = (look, side) => {
  const bg = look.app?.[side];
  return bg ? { ...look, dark: contrast(bg, KIT.device.screen) >= 3, bg } : { ...look, bg: barBg(look) };
};
var browser = (look) => tone(look).browser;
var font = "font:600 15px/18px -apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;";
var small = (size) => `font:400 ${size}px/${size + 4}px system-ui,sans-serif;`;
var px2 = (n) => `${Math.round(n * 100) / 100}px`;
var at = (r) => `left:${px2(r.x)};top:${px2(r.y)};width:${px2(r.w)};height:${px2(r.h)};`;
var box = (style, inner = "") => `<div style="position:absolute;${style}">${inner}</div>`;
var svg = (icon, k = 1) => `<svg width="${px2(icon.w * k)}" height="${px2(icon.h * k)}" viewBox="${icon.viewBox}" fill="none" style="display:block;flex:none" aria-hidden="true">${icon.body}</svg>`;
var line = (d, size, colour, extra = "") => `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" stroke="${colour}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="display:block;flex:none" aria-hidden="true"${extra}><path d="${d}"/></svg>`;
var dots = (colour, size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="${colour}" style="display:block;flex:none" aria-hidden="true"><circle cx="8" cy="3" r="1.4"/><circle cx="8" cy="8" r="1.4"/><circle cx="8" cy="13" r="1.4"/></svg>`;
var cornerInset = (r, top, pad) => r <= 0 || top >= r ? pad : Math.max(pad, Math.ceil(r - Math.sqrt(r * r - (r - top) ** 2) + 6));
var NOTCH_W = 184;
var NOTCH_H = 30;
var ISLAND_W = 122;
var ISLAND_H = 36;
var ISLAND_TOP = 12;
var HOLE = 14;
var SIDE_HOLE_INSET = 32;
var notchPath = (edge) => {
  const pts = [
    ["M", 0, 0],
    ["Q", 10, 0],
    ["", 10, 10],
    ["L", 10, 12],
    ["Q", 10, 30],
    ["", 28, 30],
    ["L", NOTCH_W - 28, 30],
    ["Q", NOTCH_W - 10, 30],
    ["", NOTCH_W - 10, 12],
    ["L", NOTCH_W - 10, 10],
    ["Q", NOTCH_W - 10, 0],
    ["", NOTCH_W, 0]
  ];
  const map = (x, y) => edge === "top" ? `${x} ${y}` : edge === "left" ? `${y} ${x}` : `${NOTCH_H - y} ${x}`;
  return { d: `${pts.map(([c, x, y]) => `${c} ${map(x, y)}`).join(" ")} Z`, w: edge === "top" ? NOTCH_W : NOTCH_H, h: edge === "top" ? NOTCH_H : NOTCH_W };
};
var notch = (left, top, edge) => {
  const { d, w, h } = notchPath(edge);
  return box(`left:${px2(left)};top:${px2(top)};width:${w}px;height:${h}px`, `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block"><path d="${d}" fill="${KIT.device.camera}"/></svg>`);
};
var topCamera = (layout) => {
  const w = layout.device.w;
  if (layout.cutout === "notch") return notch((w - NOTCH_W) / 2, 0, "top");
  if (layout.cutout === "island") return box(`left:${px2((w - ISLAND_W) / 2)};top:${ISLAND_TOP}px;width:${ISLAND_W}px;height:${ISLAND_H}px;border-radius:${ISLAND_H / 2}px;background:${KIT.device.camera}`);
  if (layout.cutout === "hole") return box(`left:${px2((w - HOLE) / 2)};top:${px2((layout.status - HOLE) / 2)};width:${HOLE}px;height:${HOLE}px;border-radius:50%;background:${KIT.device.camera}`);
  return "";
};
var sideCamera = (layout) => {
  if (!layout.cutout || !layout.landscape || layout.kind !== "phone") return "";
  const { w, h } = layout.device;
  const left = layout.camera === "left";
  const edge = (len, inset) => left ? `left:${px2(inset)}` : `left:${px2(w - len - inset)}`;
  if (layout.cutout === "notch") return notch(left ? 0 : w - NOTCH_H, (h - NOTCH_W) / 2, layout.camera);
  if (layout.cutout === "island") return box(`${edge(ISLAND_H, ISLAND_TOP)};top:${px2((h - ISLAND_W) / 2)};width:${ISLAND_H}px;height:${ISLAND_W}px;border-radius:${ISLAND_H / 2}px;background:${KIT.device.camera}`);
  return box(`${edge(HOLE, (SIDE_HOLE_INSET - HOLE) / 2)};top:${px2((h - HOLE) / 2)};width:${HOLE}px;height:${HOLE}px;border-radius:50%;background:${KIT.device.camera}`);
};
var ICON_GAP = 6;
var ICONS_W = SIGNAL.w + WIFI.w + BATTERY.w + 2 * ICON_GAP;
var icons = (k) => `<div style="display:flex;align-items:center;gap:${px2(ICON_GAP * k)}">${svg(SIGNAL, k)}${svg(WIFI, k)}${svg(BATTERY, k)}</div>`;
var statusBar = (layout, shell) => {
  const look = atEdge(shell, "top");
  const rect = layout.parts.status;
  if (!rect) return "";
  const w = rect.w;
  const inner = Math.max(0, layout.radius - layout.bezel);
  const inkTop = (rect.h - 18) / 2;
  const base = `${at(rect)}background:${look.bg};color:${ink(look)};${font}`;
  const row = (side, inset2, content, top = inkTop) => `<div style="position:absolute;top:${px2(top)};height:18px;${side}:${px2(inset2)};display:flex;align-items:center">${content}</div>`;
  if (layout.kind === "phone" && !layout.landscape && (layout.cutout === "notch" || layout.cutout === "island")) {
    const cutW = layout.cutout === "notch" ? NOTCH_W : ISLAND_W;
    const edge = 30;
    const room = (w - cutW) / 2 - edge - 6;
    const k = Math.min(1, room / ICONS_W);
    const middle = layout.cutout === "notch" ? 17 : ISLAND_TOP + ISLAND_H / 2;
    const cell = (side, content) => `<div style="position:absolute;${side}:${edge}px;width:${px2(room)};top:${px2(middle - 9)};height:18px;display:flex;align-items:center;justify-content:center">${content}</div>`;
    return box(base, cell("left", CLOCK) + cell("right", icons(k)) + topCamera(layout));
  }
  const pad = layout.kind === "tablet" ? 20 : 16;
  const inset = cornerInset(inner, inkTop, pad);
  return box(base, row("left", inset, CLOCK) + row("right", inset, icons(1)) + (layout.landscape ? "" : topCamera(layout)));
};
var glyph = (kind, colour) => `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="${colour}" stroke-width="1.8" style="display:block;flex:none" aria-hidden="true">${kind === "back" ? '<path d="M13 4L6 10l7 6z" stroke-linejoin="round"/>' : kind === "home" ? '<circle cx="10" cy="10" r="5.5"/>' : '<rect x="4.5" y="4.5" width="11" height="11" rx="2"/>'}</svg>`;
var buttons = (colour, side) => `<div style="position:absolute;inset:0;display:flex;flex-direction:${side === "left" ? "column" : side === "right" ? "column-reverse" : "row"};align-items:center;justify-content:center;gap:${side ? 56 : 72}px">${glyph("back", colour)}${glyph("home", colour)}${glyph("overview", colour)}</div>`;
var taskbar = (colour) => `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:14px">${[0, 1, 2, 3, 4].map((i) => `<div style="width:28px;height:28px;border-radius:8px;background:${colour};opacity:${i === 1 ? 0.55 : 0.22}"></div>`).join("")}</div>`;
var homeIndicator = (look, up = 8) => box(`left:50%;margin-left:-67px;bottom:${up}px;width:134px;height:5px;border-radius:3px;background:${ink(look)}`);
var bottomBar = (layout, shell) => {
  const look = atEdge(shell, "bottom");
  const rect = layout.parts.bottom;
  if (!rect) return "";
  const c = ink(look);
  const content = layout.style === "gesture" ? box(`left:50%;margin-left:-54px;bottom:8px;width:108px;height:4px;border-radius:2px;background:${c}`) : layout.style === "buttons" ? buttons(c, null) : layout.style === "taskbar" ? taskbar(c) : homeIndicator(look, layout.kind === "phone" ? 8 : 7);
  return box(`${at(rect)}background:${look.bg}`, content);
};
var navColumn = (layout, shell) => {
  const look = atEdge(shell, "bottom");
  const nav = layout.parts.nav;
  return nav ? box(`${at(nav.rect)}background:${look.bg}`, buttons(ink(look), nav.side)) : "";
};
var pillContent = (look, size) => `<span style="display:flex;color:${browser(look).text}">${svg(LOCK, 0.75)}</span><span style="color:${browser(look).text};${small(size)}">${ADDRESS}</span>`;
var phoneBrowserBar = (layout, shell) => {
  const look = atEdge(shell, "top");
  const b = layout.parts.browser;
  if (!b || layout.kind !== "phone") return "";
  const c = browser(look);
  const pillH = layout.landscape ? 28 : 36;
  const tabs = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="${c.ink}" stroke-width="1.6" style="display:block;flex:none" aria-hidden="true"><rect x="3.5" y="3.5" width="13" height="13" rx="3"/><text x="10" y="13.6" text-anchor="middle" font-size="9" font-weight="700" fill="${c.ink}" stroke="none">1</text></svg>`;
  const row = `<div style="position:absolute;left:0;right:0;${b.position === "top" ? "top:0" : "bottom:0"};height:${b.rect.h - 1}px;display:flex;align-items:center;gap:12px;padding:0 12px;box-sizing:border-box">
<div style="flex:1;max-width:${layout.landscape ? 520 : 9999}px;margin:0 auto;height:${pillH}px;border-radius:${pillH / 2}px;background:${c.pill};display:flex;align-items:center;justify-content:center;gap:6px">${pillContent(look, 14)}</div>${tabs}${dots(c.ink, 20)}</div>`;
  const edge = b.position === "top" ? `border-bottom:1px solid ${c.line}` : `border-top:1px solid ${c.line}`;
  return box(`${at(b.rect)}background:${c.bg};box-sizing:border-box;${edge}`, row);
};
var tabletBrowserBar = (layout, shell) => {
  const look = atEdge(shell, "top");
  const b = layout.parts.browser;
  if (!b || layout.kind !== "tablet") return "";
  const c = browser(look);
  const tab = (title, active) => `<div style="display:flex;align-items:center;gap:8px;width:168px;height:28px;padding:0 12px;box-sizing:border-box;border-radius:14px;background:${active ? c.tab : "transparent"};flex-shrink:1;min-width:0"><span style="width:12px;height:12px;border-radius:50%;border:1.5px solid ${c.ink};box-sizing:border-box;flex:none"></span><span style="color:${c.text};${small(12)}white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${title}</span></div>`;
  const strip = `<div style="display:flex;align-items:center;height:36px;padding:0 12px"><div style="display:flex;align-items:center;gap:4px;height:32px;padding:0 2px;border-radius:16px;background:${c.strip}">${tab(ADDRESS, true)}${tab("New tab", false)}${line("M8 3.5v9M3.5 8h9", 14, c.ink)}</div></div>`;
  const toolbar = `<div style="display:flex;align-items:center;gap:14px;height:44px;padding:0 16px">${line("M10 3.5L5.5 8l4.5 4.5", 16, c.ink)}${line("M6 3.5L10.5 8 6 12.5", 16, c.ink)}${line("M12.5 8a4.5 4.5 0 11-1.4-3.3M12.5 3v2.5H10", 16, c.ink)}<div style="flex:1;min-width:0;height:32px;border-radius:16px;background:${c.pill};display:flex;align-items:center;justify-content:center;gap:6px">${pillContent(look, 13)}</div>${line("M8 10V2.5M5 5l3-3 3 3M3.5 8v5.5h9V8", 16, c.ink)}${line("M3.5 3.5h9v9h-9z", 16, c.ink)}${dots(c.ink)}</div>`;
  return box(`${at(b.rect)}background:${c.bg};box-sizing:border-box;border-bottom:1px solid ${c.line}`, strip + toolbar);
};
var dot = (left) => box(`left:${left}px;top:14px;width:12px;height:12px;border-radius:50%;background:${KIT.device.windowDot}`);
var windowBar = (layout, look) => {
  const rect = layout.parts.window;
  if (!rect) return "";
  const c = tone(look).window;
  const pillW = Math.min(520, Math.max(160, rect.w - 240));
  const pill = box(
    `left:${px2((rect.w - pillW) / 2)};top:6px;width:${px2(pillW)};height:${rect.h - 12}px;border-radius:${(rect.h - 12) / 2}px;background:${c.pill};display:flex;align-items:center;justify-content:center;gap:6px;color:${c.text};${small(13)}`,
    `<span style="display:flex;color:${c.text}">${svg(LOCK, 0.75)}</span><span>${ADDRESS}</span>`
  );
  return box(
    `${at(rect)}box-sizing:border-box;background:${c.bg};border-bottom:1px solid ${c.edge}`,
    dot(14) + dot(34) + dot(54) + pill
  );
};
var KEY_ROWS = [[..."qwertyuiop"], [..."asdfghjkl"], ["\u21E7", ..."zxcvbnm", "\u232B"], ["123", ",", "space", ".", "\u21B5"]];
var keyboard = (layout, shell) => {
  const look = atEdge(shell, "bottom");
  const k = layout.parts.keyboard;
  if (!k) return "";
  const c = tone(look).keys;
  const gap = layout.landscape ? 6 : 10;
  const bottomPad = k.homeInside ? Math.max(layout.bottom, layout.landscape ? 16 : 24) : 8;
  const side = layout.landscape && layout.kind === "phone" && layout.cutout ? layout.cutout === "notch" ? 47 : layout.cutout === "island" ? 59 : SIDE_HOLE_INSET : 3;
  const rows = KEY_ROWS.map((row, i) => {
    const keys = row.map((key) => {
      const fn = key !== "space" && (key.length > 1 || "\u21E7\u232B\u21B5".includes(key));
      return `<div style="flex:${key === "space" ? 5 : fn ? 1.4 : 1} 1 0;display:flex;align-items:center;justify-content:center;border-radius:6px;background:${fn ? c.fn : c.key};color:${c.text};font:400 ${fn ? 15 : 20}px/1 system-ui,sans-serif">${key === "space" ? "" : key}</div>`;
    }).join("");
    return `<div style="flex:1;display:flex;gap:6px;padding:0 ${i === 1 ? "5%" : "0"}">${keys}</div>`;
  }).join("");
  return box(
    `${at(k)}box-sizing:border-box;background:${c.bg};padding:${Math.round(gap * 0.7)}px ${side}px ${bottomPad}px;display:flex;flex-direction:column;gap:${gap}px`,
    rows + (k.homeInside ? homeIndicator(look) : "")
  );
};
var frameHtml = (layout, look) => {
  const { outer, bezel, radius, device } = layout;
  if (!layout.framed) {
    return box(`left:0;top:0;width:${outer.w}px;height:${outer.h}px;box-shadow:${tone(look).unframed}`);
  }
  const body = layout.kind === "desktop" ? box(`left:0;top:0;width:${outer.w}px;height:${outer.h}px;box-sizing:border-box;border-radius:${radius}px;box-shadow:${tone(look).desktop}`) : box(`left:0;top:0;width:${outer.w}px;height:${outer.h}px;box-sizing:border-box;border:${bezel}px solid ${KIT.device.shell};border-radius:${radius}px;box-shadow:${tone(look).phone}`);
  const inner = statusBar(layout, look) + windowBar(layout, look) + phoneBrowserBar(layout, look) + tabletBrowserBar(layout, look) + navColumn(layout, look) + bottomBar(layout, look) + keyboard(layout, look) + sideCamera(layout);
  const clip = box(`${at(device)}border-radius:${px2(Math.max(0, radius - bezel))};overflow:hidden`, inner);
  return `<div style="position:absolute;inset:0;direction:ltr">${body}${clip}</div>`;
};

// src/kit-ui/font.ts
var FAMILY = "Design Kit Sans";
var SCREEN_FONT = `"${FAMILY}", system-ui, sans-serif`;
if (typeof document !== "undefined" && document.fonts && ![...document.fonts].some((f) => f.family.includes(FAMILY)))
  for (const [weight, file] of [["400", "regular"], ["700", "bold"]])
    document.fonts.add(new FontFace(FAMILY, `url(./sb-common-assets/nunito-sans-${file}.woff2)`, { weight }));

// src/products/screen-sizes/board.ts
var buildBoard = (plan, from, look) => {
  const root = document.createElement("div");
  root.setAttribute(MARK.board, "");
  for (const item of plan.items) {
    const { layout } = item;
    const name = document.createElement("div");
    name.style.cssText = `position:absolute;left:${item.x}px;top:${item.y - LABEL}px;font:600 ${TEXT.board}px/36px ${SCREEN_FONT};color:${look.ink};white-space:nowrap`;
    name.textContent = item.name;
    const holder = document.createElement("div");
    holder.style.cssText = `position:absolute;left:${item.x}px;top:${item.y}px;width:${layout.outer.w}px;height:${layout.outer.h}px`;
    holder.setAttribute("data-three", item.state.kind);
    holder.innerHTML = frameHtml(layout, look);
    const frame = document.createElement("iframe");
    frame.title = item.name;
    frame.src = frameSrc(from.previewSrc, from.story, from.globals, document.location.href, from.args);
    const [tl, tr, br, bl] = screenCorners(layout);
    const { x, y, w, h } = layout.screen;
    frame.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border:0;display:block;background:${KIT.device.screen};border-radius:${tl}px ${tr}px ${br}px ${bl}px`;
    const cover = document.createElement("div");
    cover.style.cssText = "position:absolute;inset:0";
    holder.append(frame, cover);
    root.append(name, holder);
  }
  return root;
};

// src/kit-ui/room.ts
var NAME = "--dk-top-room";
var CHANGED = "dk-top-room";
var topRoom = () => parseFloat(document.documentElement.style.getPropertyValue(NAME)) || 0;
var onTopRoom = (f) => window.addEventListener(CHANGED, f);

// src/products/screen-sizes/camera.ts
var MARGIN = 20;
var ZOOM_MIN = 0.1;
var ZOOM_MAX = 4;
var ZOOM_STEP = 1.25;
var FIT = { zoom: null, pan: { x: 0, y: 0 } };
var fitScale = (outer, area) => {
  const s = Math.min((area.w - 2 * MARGIN) / outer.w, (area.h - 2 * MARGIN) / outer.h, 1);
  return Number.isFinite(s) && s > 0 ? s : 1;
};
var place = (outer, area, top, fit, view) => {
  const s = view.zoom ?? fit;
  const room = { w: area.w, h: area.h - top };
  const scrollRoom = view.zoom === null ? Math.max(0, outer.h * s - (room.h - 2 * MARGIN)) : 0;
  if (scrollRoom > 0) {
    const pan = { x: 0, y: Math.min(0, Math.max(-scrollRoom, view.pan.y)) };
    return { s, ox: Math.max(0, (room.w - outer.w * s) / 2), oy: top + MARGIN + pan.y, view: { zoom: null, pan }, scrollRoom };
  }
  const cx = (room.w - outer.w * s) / 2;
  const cy = (room.h - outer.h * s) / 2;
  if (view.zoom === null) return { s, ox: Math.max(0, cx), oy: top + Math.max(0, cy), view: FIT, scrollRoom };
  return { s, ox: cx + view.pan.x, oy: top + cy + view.pan.y, view, scrollRoom };
};
var zoomAround = (from, next, at2, outer, area, top) => {
  const s = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, next));
  const ux = (at2.x - from.ox) / from.s;
  const uy = (at2.y - from.oy) / from.s;
  const placed = { s, ox: at2.x - ux * s, oy: at2.y - uy * s };
  const pan = { x: placed.ox - (area.w - outer.w * s) / 2, y: placed.oy - top - (area.h - top - outer.h * s) / 2 };
  return { view: { zoom: s, pan }, placed };
};

// src/products/screen-sizes/overlay.ts
var el = (tag, css, parent) => {
  const e = document.createElement(tag);
  e.style.cssText = css;
  parent.append(e);
  return e;
};
var createOverlay = (hooks) => {
  let root;
  let grips;
  let marksDrawn = "";
  let shown;
  const insetFor = (w, h) => {
    const st = hooks.stateFor(w, h);
    if (!st || !isSized(st)) return 0;
    const l = layoutOf(st);
    return l.device.w - l.screen.w;
  };
  const drag = (ev, grip, axis) => {
    const now = shown;
    if (!now || !isSized(now.state)) return;
    ev.preventDefault();
    grip.setPointerCapture(ev.pointerId);
    grip.focus();
    const start = { w: now.state.preset.w, h: now.state.preset.h };
    const { s } = now.at;
    const x0 = ev.clientX;
    const y0 = ev.clientY;
    let last = null;
    const move = (e) => {
      const w = axis === "w" ? clampCustom(start.w + (e.clientX - x0) / s) : start.w;
      const h = axis === "h" ? clampCustom(start.h + (e.clientY - y0) / s) : start.h;
      const size = { w: axis === "w" ? snapWidth(w, now.marks, insetFor(w, h), SNAP_PX / s) : w, h };
      if (last && last.w === size.w && last.h === size.h) return;
      last = size;
      hooks.drag(size);
    };
    const end = (apply) => () => {
      grip.removeEventListener("pointermove", move);
      grip.removeEventListener("pointerup", up);
      grip.removeEventListener("pointercancel", cancel);
      hooks.drop(apply && last && (last.w !== start.w || last.h !== start.h) ? last : null);
    };
    const up = end(true);
    const cancel = end(false);
    grip.addEventListener("pointermove", move);
    grip.addEventListener("pointerup", up);
    grip.addEventListener("pointercancel", cancel);
  };
  const makeGrip = (axis) => {
    const g2 = document.createElement("div");
    g2.setAttribute("data-grip", axis);
    g2.setAttribute("role", "slider");
    g2.setAttribute("aria-label", axis === "w" ? "Screen width" : "Screen height");
    g2.setAttribute("aria-valuemin", String(CUSTOM_MIN));
    g2.setAttribute("aria-valuemax", String(CUSTOM_MAX));
    g2.tabIndex = 0;
    g2.style.cursor = axis === "w" ? "ew-resize" : "ns-resize";
    g2.append(document.createElement("span"));
    g2.addEventListener("pointerdown", (ev) => drag(ev, g2, axis));
    g2.addEventListener("keydown", (e) => {
      const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      const st = shown?.state;
      if (!dir || !st || !isSized(st)) return;
      e.preventDefault();
      const d = dir * (e.shiftKey ? 50 : 10);
      hooks.step({ w: axis === "w" ? clampCustom(st.preset.w + d) : st.preset.w, h: axis === "h" ? clampCustom(st.preset.h + d) : st.preset.h });
    });
    return g2;
  };
  return {
    /** Draws the marks (only when they changed) and, at a custom size, places the grips. */
    draw(area, state, layout, at2, marks, look) {
      shown = { state, at: at2, marks };
      if (!root || root.parentElement !== area) {
        root?.remove();
        root = el("div", "", area);
        root.setAttribute(MARK.overlay, "");
        grips = void 0;
        marksDrawn = "";
      }
      const { s, ox, oy } = at2;
      const left = ox + layout.screen.x * s;
      const key = `${marks.join()}|${left.toFixed(1)}|${s.toFixed(4)}|${oy.toFixed(1)}|${look.ink}`;
      if (key !== marksDrawn) {
        marksDrawn = key;
        root.querySelectorAll("[data-mark]").forEach((n) => n.remove());
        for (const bp of marks) {
          const x = left + bp * s;
          el("span", `position:absolute;left:${x}px;top:${oy - 12}px;width:2px;height:10px;margin-left:-1px;background:${look.ink}`, root).setAttribute("data-mark", "");
          const label = el("span", `position:absolute;left:${x}px;top:${oy - 30}px;transform:translateX(-50%);font:700 ${TEXT.small}px/16px ${SCREEN_FONT};color:${look.ink};white-space:nowrap`, root);
          label.setAttribute("data-mark", "");
          label.textContent = String(bp);
        }
      }
      if (!state.custom || !isSized(state)) {
        grips?.w.remove();
        grips?.h.remove();
        grips = void 0;
        return;
      }
      if (!grips) {
        grips = { w: makeGrip("w"), h: makeGrip("h") };
        root.append(grips.w, grips.h);
      }
      const right = (layout.device.x + layout.device.w) * s;
      const bottom = (layout.device.y + layout.device.h) * s;
      Object.assign(grips.w.style, { left: `${ox + right - 8}px`, top: `${oy}px`, width: "16px", height: `${Math.max(16, layout.outer.h * s)}px` });
      Object.assign(grips.h.style, { left: `${ox}px`, top: `${oy + bottom - 8}px`, width: `${Math.max(16, layout.outer.w * s)}px`, height: "16px" });
      grips.w.firstChild.style.cssText = `width:5px;height:40px;background:${look.grip}`;
      grips.h.firstChild.style.cssText = `width:40px;height:5px;background:${look.grip}`;
      grips.w.setAttribute("aria-valuenow", String(state.preset.w));
      grips.h.setAttribute("aria-valuenow", String(state.preset.h));
    },
    remove() {
      root?.remove();
      root = grips = shown = void 0;
      marksDrawn = "";
    }
  };
};

// src/products/screen-sizes/zoom.ts
var wheelFactor = (e, clamp = 25) => {
  const dy = Math.max(-clamp, Math.min(clamp, e.deltaY * (e.deltaMode === 1 ? 16 : 1)));
  return Math.exp(-dy * 0.01);
};
var closest = (t, selector) => typeof t === "object" && t !== null && "closest" in t && typeof t.closest === "function" && Boolean(t.closest(selector));
var isTyping = (t) => closest(t, 'input, textarea, select, [contenteditable=""], [contenteditable="true"]');
var usesSpace = (t) => isTyping(t) || closest(t, 'button, a[href], summary, [role="button"], [role="switch"], [role="checkbox"], [role="tab"], [role="slider"]');
var zoomKey = (e) => !e.shiftKey || e.ctrlKey || e.metaKey || e.altKey ? void 0 : e.code === "Digit1" ? "fit" : e.code === "Digit0" ? "actual" : void 0;

// src/products/screen-sizes/stage.ts
var SIZED = "kit-sizes-on";
var SPACE2 = "kit-sizes-space";
var STYLE_ID = "design-kit-screen-sizes-css";
var MARK_ROOM = 30;
var OWN = `[${MARK.stage}], [${MARK.overlay}], [${MARK.board}]`;
var PROPS = ["--kit-sizes-canvas", "--kit-sizes-dot", "--kit-sizes-focus", "--kit-sizes-x", "--kit-sizes-y", "--kit-sizes-w", "--kit-sizes-h", "--kit-sizes-s", "--kit-sizes-round"];
var CSS = `
html.${SIZED} [${MARK.area}] { position: relative !important; display: block !important; overflow: hidden !important; padding: 0 !important; background: radial-gradient(var(--kit-sizes-dot) 1px, transparent 1px) 0 0 / 24px 24px var(--kit-sizes-canvas) !important; }
html.${SIZED} [${MARK.area}] > :not([${MARK.box}], ${OWN}) { display: none !important; }
html.${SIZED} [${MARK.box}] { position: absolute !important; left: var(--kit-sizes-x) !important; top: var(--kit-sizes-y) !important; width: var(--kit-sizes-w) !important; height: var(--kit-sizes-h) !important; max-width: none !important; max-height: none !important; margin: 0 !important; border: none !important; box-shadow: none !important; transform: scale(var(--kit-sizes-s)) !important; transform-origin: 0 0 !important; overflow: hidden !important; border-radius: var(--kit-sizes-round) !important; }
html.${SIZED} [${MARK.box}] :is(${SELECTORS.handles}) { display: none !important; }
html.${SIZED} [${MARK.area}] ${SELECTORS.iframe} { margin-top: 0 !important; height: 100% !important; }
[${MARK.stage}], [${MARK.board}] { position: absolute; left: 0; top: 0; transform-origin: 0 0; z-index: 2; }
[${MARK.stage}] { pointer-events: none; }
[${MARK.overlay}] { position: absolute; inset: 0; pointer-events: none; z-index: 3; }
[${MARK.overlay}] [data-grip] { position: absolute; pointer-events: auto; touch-action: none; }
[${MARK.overlay}] [data-grip] > span { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); border-radius: ${CORNER.small}px; }
[${MARK.overlay}] [data-grip]:focus-visible { outline: 2px solid var(--kit-sizes-focus); outline-offset: 1px; }
html.${SPACE2} [${MARK.area}] { cursor: grab; }
`;
var stretched = (l, h) => ({ ...l, outer: { ...l.outer, h }, device: { ...l.device, h }, screen: { ...l.screen, h } });
var createStage = (report) => {
  let input;
  let parts;
  let frameRequest = 0;
  let retries = 0;
  let retryTimer = 0;
  let lastReport = "";
  let view = FIT;
  let viewKey = "";
  let placed;
  let scrollable = false;
  let live = null;
  let frozen = null;
  let space = false;
  let device;
  let board;
  let watched;
  const overlay = createOverlay({
    stateFor: (w, h) => input?.stateFor(w, h),
    drag: (size) => {
      if (!frozen && placed) frozen = { s: placed.s, ox: placed.ox, oy: placed.oy };
      live = size;
      schedule();
    },
    drop: (size) => {
      if (size) return input?.commit(size.w, size.h);
      live = frozen = null;
      schedule();
    },
    step: (size) => input?.commit(size.w, size.h)
  });
  const say = (r) => {
    const key = JSON.stringify(r);
    if (key === lastReport) return;
    lastReport = key;
    report(r);
  };
  const sayOff = (note) => say({ note, scale: 1, live: null, zoomed: false, canPan: false });
  const setSpace = (on) => {
    space = on;
    document.documentElement.classList.toggle(SPACE2, on && (view.zoom !== null || scrollable));
  };
  const removeDevice = () => {
    device?.el.remove();
    device = void 0;
    overlay.remove();
  };
  const removeBoard = () => {
    board?.el.remove();
    board = void 0;
  };
  const clear = () => {
    watched?.stop();
    watched = void 0;
    window.clearTimeout(retryTimer);
    removeDevice();
    removeBoard();
    setSpace(false);
    document.documentElement.classList.remove(SIZED);
    document.querySelectorAll(`[${MARK.area}]`).forEach((n) => {
      n.removeAttribute(MARK.area);
      PROPS.forEach((p) => n.style.removeProperty(p));
    });
    document.querySelectorAll(`[${MARK.box}]`).forEach((n) => n.removeAttribute(MARK.box));
    placed = void 0;
    parts = void 0;
  };
  const ensureStyle = () => {
    let tag = document.getElementById(STYLE_ID);
    if (!tag) {
      tag = document.createElement("style");
      tag.id = STYLE_ID;
      document.head.append(tag);
    }
    if (tag.textContent !== CSS) tag.textContent = CSS;
  };
  const deviceScene = (inp) => {
    const state = live && inp.state.custom ? inp.stateFor(live.w, live.h) : inp.state;
    if (!isSized(state)) return void 0;
    const base = layoutOf(state);
    const long = !state.frame && state.fullLength && inp.pageHeight > base.screen.h;
    const layout = long ? stretched(base, inp.pageHeight) : base;
    return {
      key: `${inp.story}|${base.outer.w}x${base.outer.h}|${long}`,
      outer: layout.outer,
      // Fitted by the device's own size, so Full length keeps the scale of one screen.
      fitOuter: base.outer,
      top: inp.marks.length ? MARK_ROOM : 0,
      draw: (found, at2) => {
        removeBoard();
        const set = (name, value) => found.area.style.setProperty(name, value);
        set("--kit-sizes-x", `${at2.ox + layout.screen.x * at2.s}px`);
        set("--kit-sizes-y", `${at2.oy + layout.screen.y * at2.s}px`);
        set("--kit-sizes-w", `${layout.screen.w}px`);
        set("--kit-sizes-h", `${layout.screen.h}px`);
        set("--kit-sizes-s", String(at2.s));
        set("--kit-sizes-round", screenCorners(layout).map((r) => `${r}px`).join(" "));
        found.box.setAttribute(MARK.box, "");
        if (!device || device.el.parentElement !== found.area) {
          device?.el.remove();
          const el2 = document.createElement("div");
          el2.setAttribute(MARK.stage, "");
          el2.setAttribute("aria-hidden", "true");
          found.area.append(el2);
          device = { el: el2, html: "" };
        }
        Object.assign(device.el.style, { left: `${at2.ox}px`, top: `${at2.oy}px`, width: `${layout.outer.w}px`, height: `${layout.outer.h}px`, transform: `scale(${at2.s})` });
        const html = frameHtml(layout, inp.look);
        if (html !== device.html) device.el.innerHTML = device.html = html;
        overlay.draw(found.area, state, layout, at2, inp.marks, inp.look);
      }
    };
  };
  const boardScene = (inp, three) => {
    const plan = boardOf(three.states);
    const outer = { w: plan.w, h: plan.h };
    return {
      key: `three|${inp.story}|${plan.w}x${plan.h}`,
      outer,
      fitOuter: outer,
      top: 0,
      draw: (found, at2) => {
        removeDevice();
        found.box.removeAttribute(MARK.box);
        const src = found.iframe.getAttribute("src") ?? "";
        const from = { story: inp.story, globals: three.globals, args: three.args, previewSrc: /iframe\.html/.test(src) ? src : "iframe.html" };
        const key = `${JSON.stringify(from)}|${JSON.stringify(plan.items.map((i) => [i.layout.outer, i.layout.screen]))}|${inp.look.dark}`;
        if (!board || board.key !== key || board.el.parentElement !== found.area) {
          board?.el.remove();
          board = { el: buildBoard(plan, from, inp.look), key };
          found.area.append(board.el);
        }
        Object.assign(board.el.style, { left: `${at2.ox}px`, top: `${at2.oy}px`, width: `${plan.w}px`, height: `${plan.h}px`, transform: `scale(${at2.s})` });
      }
    };
  };
  const render = () => {
    frameRequest = 0;
    if (!input || !input.active || !input.three && !isSized(input.state)) {
      if (parts || document.documentElement.classList.contains(SIZED)) clear();
      live = frozen = null;
      view = FIT;
      return sayOff();
    }
    const found = findParts();
    if (!found.ok) {
      clear();
      sayOff(found.reason);
      if (retries++ < 20) retryTimer = window.setTimeout(schedule, 300);
      return;
    }
    retries = 0;
    if (parts && (parts.area !== found.area || parts.box !== found.box)) clear();
    parts = found;
    ensureStyle();
    const scene = input.three ? boardScene(input, input.three) : deviceScene(input);
    if (!scene) return;
    if (scene.key !== viewKey && !live) {
      viewKey = scene.key;
      view = FIT;
      setSpace(false);
    }
    const rect = found.area.getBoundingClientRect();
    const area = { w: rect.width, h: rect.height };
    const top = scene.top + topRoom();
    const fit = fitScale(scene.fitOuter, { w: area.w, h: area.h - top });
    const p = place(scene.outer, area, top, fit, view);
    view = p.view;
    scrollable = p.scrollRoom > 0;
    const at2 = frozen ?? p;
    placed = { s: at2.s, ox: at2.ox, oy: at2.oy, outer: scene.outer, top, fit };
    found.area.setAttribute(MARK.area, "");
    found.area.style.setProperty("--kit-sizes-canvas", input.look.canvas);
    found.area.style.setProperty("--kit-sizes-dot", input.look.dot);
    found.area.style.setProperty("--kit-sizes-focus", input.look.focus);
    document.documentElement.classList.add(SIZED);
    scene.draw(found, at2);
    watch(found.area);
    say({ note: void 0, scale: at2.s, live, zoomed: view.zoom !== null, canPan: view.zoom !== null || scrollable });
  };
  const schedule = () => {
    if (!frameRequest) frameRequest = requestAnimationFrame(render);
  };
  onTopRoom(schedule);
  const zoomTo = (next, at2) => {
    if (!placed || !parts || live) return;
    const rect = parts.area.getBoundingClientRect();
    const point = at2 ? { x: at2.x - rect.left, y: at2.y - rect.top } : { x: rect.width / 2, y: rect.height / 2 };
    const r = zoomAround(placed, next, point, placed.outer, { w: rect.width, h: rect.height }, placed.top);
    view = r.view;
    placed = { ...placed, ...r.placed };
    schedule();
  };
  const zoomBy = (factor, x, y) => placed && zoomTo(placed.s * factor, x === void 0 || y === void 0 ? void 0 : { x, y });
  const panBy = (dx, dy) => {
    if (view.zoom === null && !scrollable) return;
    view = { zoom: view.zoom, pan: { x: scrollable ? 0 : view.pan.x - dx, y: view.pan.y - dy } };
    schedule();
  };
  const watch = (area) => {
    if (watched?.area === area) return;
    watched?.stop();
    const resize = new ResizeObserver(() => schedule());
    resize.observe(area);
    const own = (n) => n instanceof Element && Boolean(n.closest(OWN));
    const mutations = new MutationObserver((records) => {
      if (records.some((r) => !own(r.target) && [...r.addedNodes, ...r.removedNodes].some((n) => !own(n)))) schedule();
    });
    const wrapper = findWrapper();
    if (wrapper) mutations.observe(wrapper, { childList: true, subtree: true });
    const wheel = (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        zoomBy(wheelFactor(e), e.clientX, e.clientY);
      } else if (view.zoom !== null || scrollable) {
        e.preventDefault();
        panBy(e.deltaX, e.deltaY);
      }
    };
    let drag;
    const down = (e) => {
      if (!(e.button === 1 || space && e.button === 0) || view.zoom === null && !scrollable) return;
      e.preventDefault();
      drag = { x: e.clientX, y: e.clientY };
    };
    const move = (e) => {
      if (!drag) return;
      if (e.buttons === 0) return void (drag = void 0);
      panBy(drag.x - e.clientX, drag.y - e.clientY);
      drag = { x: e.clientX, y: e.clientY };
    };
    const up = () => drag = void 0;
    area.addEventListener("wheel", wheel, { passive: false });
    area.addEventListener("mousedown", down);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    watched = {
      area,
      stop: () => {
        resize.disconnect();
        mutations.disconnect();
        area.removeEventListener("wheel", wheel);
        area.removeEventListener("mousedown", down);
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseup", up);
      }
    };
  };
  return {
    update(next) {
      input = next;
      const p = next.state.preset;
      if (live && (!next.state.custom || p && p.w === live.w && p.h === live.h)) live = frozen = null;
      retries = 0;
      schedule();
    },
    /** The panel's width bar while held: show this size now (null: back to the applied one). */
    preview(size) {
      if (!input?.state.custom) return;
      if (size === null ? live === null : live?.w === size.w && live?.h === size.h) return;
      live = size;
      frozen = null;
      schedule();
    },
    zoomBy,
    panBy,
    fit() {
      view = FIT;
      setSpace(false);
      schedule();
    },
    actual() {
      if (!placed || !parts) return;
      if (Math.abs(placed.fit - 1) < 5e-3) return this.fit();
      const free = parts.area.getBoundingClientRect().height - placed.top - placed.outer.h;
      view = { zoom: 1, pan: { x: 0, y: free < 0 ? -free / 2 + MARGIN : 0 } };
      schedule();
    },
    /** A point in the page's own px (from the preview) as a manager window point. */
    fromPage(x, y) {
      const f = parts?.iframe.getBoundingClientRect();
      return f && placed ? { x: f.left + x * placed.s, y: f.top + y * placed.s } : void 0;
    },
    setSpace,
    destroy() {
      if (frameRequest) cancelAnimationFrame(frameRequest);
      frameRequest = 0;
      input = void 0;
      clear();
    }
  };
};

// src/products/screen-sizes/tools.tsx
import React9 from "react";
import { useGlobals as useGlobals3 } from "storybook/manager-api";

// src/kit-ui/map-zoom.ts
import * as React8 from "react";
var ASK = "design-kit:map-zoom";
var SCALE = "design-kit:map-scale";
var g = globalThis;
var useMapScale = () => {
  const [k, setK] = React8.useState(g.__designKitMapScale ?? null);
  React8.useEffect(() => {
    const on = () => setK(g.__designKitMapScale ?? null);
    on();
    window.addEventListener(SCALE, on);
    return () => window.removeEventListener(SCALE, on);
  }, []);
  return k;
};
var askMap = (a) => !window.dispatchEvent(new CustomEvent(ASK, { detail: a, cancelable: true }));

// src/products/screen-sizes/tools.tsx
var ThreeSizesTool = () => {
  const [globals, updateGlobals] = useGlobals3();
  const on = threeIsOn(globals);
  return /* @__PURE__ */ React9.createElement(ToolbarButton, { label: WORDS.toolbar.threeSizes, pressed: on, onClick: () => updateGlobals({ [G_THREE]: on ? "off" : "on" }) }, /* @__PURE__ */ React9.createElement(ToolbarIcon, { paths: KIT_ICONS.devices }));
};
var ZoomTool = ({ stage }) => {
  const P = usePanel();
  const status = useStatus();
  const [menu, setMenu] = React9.useState(null);
  const group = React9.useRef(null);
  const map = useMapScale();
  const shown = map !== null || status.active && !status.note;
  React9.useEffect(() => {
    if (!shown) setMenu(null);
    if (!menu) return;
    const close = (e) => {
      if (e?.target instanceof Node && group.current?.contains(e.target)) return;
      setMenu(null);
    };
    const key = (e) => e.key === "Escape" && close();
    window.addEventListener("mousedown", close);
    window.addEventListener("keydown", key);
    window.addEventListener("blur", close);
    return () => {
      window.removeEventListener("mousedown", close);
      window.removeEventListener("keydown", key);
      window.removeEventListener("blur", close);
    };
  }, [menu, shown]);
  if (!shown) return null;
  const rows = [
    { label: WORDS.toolbar.fit, keys: "Shift+1", run: () => askMap({ kind: "fit" }) || stage()?.fit() },
    { label: WORDS.toolbar.actual, keys: "Shift+0", run: () => askMap({ kind: "actual" }) || stage()?.actual() }
  ];
  return /* @__PURE__ */ React9.createElement("span", { ref: group, style: { display: "inline-flex" } }, /* @__PURE__ */ React9.createElement(ToolbarBox, { label: WORDS.toolbar.zoom }, /* @__PURE__ */ React9.createElement(BoxButton, { tip: WORDS.toolbar.zoomOut, "aria-label": WORDS.toolbar.zoomOut, onClick: () => askMap({ factor: 1 / ZOOM_STEP }) || stage()?.zoomBy(1 / ZOOM_STEP) }, "\u2212"), /* @__PURE__ */ React9.createElement(
    BoxButton,
    {
      tip: WORDS.toolbar.zoom,
      "aria-haspopup": "menu",
      "aria-expanded": menu !== null,
      "aria-live": "polite",
      style: { minWidth: 40, textAlign: "center" },
      onClick: (e) => {
        if (menu) return setMenu(null);
        const r = e.currentTarget.getBoundingClientRect();
        setMenu({ x: Math.max(4, Math.min(r.left, window.innerWidth - 120)), y: r.bottom + 4 });
      }
    },
    Math.round((map ?? status.scale) * 100),
    "%"
  ), /* @__PURE__ */ React9.createElement(BoxButton, { tip: WORDS.toolbar.zoomIn, "aria-label": WORDS.toolbar.zoomIn, onClick: () => askMap({ factor: ZOOM_STEP }) || stage()?.zoomBy(ZOOM_STEP) }, "+"), menu ? /* @__PURE__ */ React9.createElement(
    "div",
    {
      role: "menu",
      style: { position: "fixed", left: menu.x, top: menu.y, zIndex: 1e5, minWidth: 110, padding: SPACE.tiny, borderRadius: CORNER.medium, background: P.card, border: `1px solid ${P.line}`, boxShadow: KIT.menuShadow }
    },
    rows.map((r) => /* @__PURE__ */ React9.createElement(
      BoxButton,
      {
        key: r.label,
        role: "menuitem",
        "aria-keyshortcuts": r.keys,
        style: { display: "block", width: "100%", height: 28, textAlign: "left", padding: `0 ${SPACE.row}px`, whiteSpace: "nowrap" },
        onClick: () => {
          r.run();
          setMenu(null);
        }
      },
      r.label
    ))
  ) : null));
};

// src/products/screen-sizes/manager.tsx
var ADDON_ID = `${"storybook-design-kit"}/screen-sizes`;
var liveStage;
var hasStorybookViewport = (globals) => {
  const v = globals.viewport;
  return typeof v === "string" ? v !== "" : typeof v === "object" && v !== null && Boolean(v.value);
};
var isHex = (v) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v);
var Stage = () => {
  const [globals, updateGlobals] = useGlobals4();
  const [args] = useArgs();
  const theme = useKitLook();
  const background = useBackground();
  const [app, setApp] = React10.useState();
  const look = { ...onCanvas(theme, background), app };
  const status = useStatus();
  const { viewMode, storyId = "", index } = useStorybookState2();
  const prepared = Boolean(index?.[storyId]?.prepared);
  const viewport = useParameter2("viewport", void 0);
  const stage = React10.useRef(void 0);
  const [cssWidths, setCssWidths] = React10.useState([]);
  const [page, setPage] = React10.useState({ story: "", h: 0 });
  const story = React10.useRef(storyId);
  story.current = storyId;
  const emit = useChannel({
    [EVT_CSS_WIDTHS]: (widths) => setCssWidths(Array.isArray(widths) ? widths : []),
    [EVT_PAGE_HEIGHT]: (h) => typeof h === "number" && h > 0 && setPage({ story: story.current, h }),
    [EVT_PAGE_EDGES]: (e) => isHex(e?.top) && isHex(e?.bottom) && setApp({ top: e.top, bottom: e.bottom }),
    // A zoom gesture over the page: its px become manager px here.
    [EVT_ZOOM]: (a) => {
      const st = stage.current;
      if (!st || !getStatus().active) return;
      if (a.kind === "fit") st.fit();
      else if (a.kind === "actual") st.actual();
      else if (a.kind === "pan") st.panBy(a.dx, a.dy);
      else if (a.kind === "space") st.setSpace(a.on);
      else {
        const at2 = st.fromPage(a.x, a.y);
        st.zoomBy(a.factor, at2?.x, at2?.y);
      }
    }
  });
  React10.useEffect(() => onReload(addons3.getChannel(), () => stage.current?.fit()), []);
  const state = readState(globals);
  const active = viewMode === "story";
  React10.useEffect(() => {
    setStatus({ breakpoints: resolveBreakpoints({ option: pageConfig().breakpoints, detected: cssWidths }) });
  }, [cssWidths.join()]);
  React10.useEffect(() => {
    stage.current ??= createStage((r) => setStatus(r));
    liveStage = stage.current;
    const three = threeIsOn(globals) ? { states: threeStates(globals), globals: frameGlobals(globals), args: new URL(window.location.href).searchParams.get("args") ?? "" } : null;
    setStatus({ active: active && (state.kind !== "off" || three !== null) });
    stage.current.update({
      state,
      look,
      active,
      story: storyId,
      marks: status.breakpoints.list,
      pageHeight: page.story === storyId ? page.h : 0,
      three,
      stateFor: (w, h) => readState({ ...globals, [G_SIZE]: "custom", [G_W]: w, [G_H]: h }),
      commit: (w, h) => updateGlobals({ [G_SIZE]: "custom", [G_W]: w, [G_H]: h })
    });
  }, [JSON.stringify(globals), JSON.stringify(args), JSON.stringify(look), active, storyId, status.breakpoints.list.join(), page]);
  React10.useEffect(() => {
    const down = (e) => {
      if (!getStatus().active || isTyping(e.target)) return;
      const k = zoomKey(e);
      if (k) {
        e.preventDefault();
        k === "fit" ? stage.current?.fit() : stage.current?.actual();
      } else if (e.code === "Space" && !e.metaKey && !e.ctrlKey && !e.altKey && !usesSpace(e.target) && getStatus().canPan) {
        e.preventDefault();
        stage.current?.setSpace(true);
      }
    };
    const up = (e) => e.code === "Space" && stage.current?.setSpace(false);
    const blur = () => stage.current?.setSpace(false);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);
  React10.useEffect(() => void emit(EVT_CAN_PAN, status.canPan && status.active), [status.canPan, status.active]);
  React10.useEffect(() => stage.current?.preview(status.live), [status.live?.w, status.live?.h]);
  React10.useEffect(
    () => () => {
      stage.current?.destroy();
      if (liveStage === stage.current) liveStage = void 0;
      stage.current = void 0;
    },
    []
  );
  const adopted = React10.useRef(/(^|;)screenSize:/.test(new URL(window.location.href).searchParams.get("globals") ?? ""));
  const resetTried = React10.useRef("");
  React10.useEffect(() => {
    if (state.kind === "off" || !hasStorybookViewport(globals)) return void (resetTried.current = "");
    if (!adopted.current) {
      if (!prepared) return;
      adopted.current = true;
      const own = viewportSize(globals, viewport);
      if (own) return updateGlobals({ [G_SIZE]: "custom", [G_W]: own.w, [G_H]: own.h });
    }
    const key = JSON.stringify(globals.viewport);
    if (resetTried.current === key) return;
    resetTried.current = key;
    updateGlobals({ viewport: { value: void 0, isRotated: false } });
  }, [state.kind, globals.viewport, prepared]);
  const payload = JSON.stringify(eventOf(active ? state : readState({})));
  React10.useEffect(() => void emit(EVT_SCREEN_SIZE, JSON.parse(payload)), [payload]);
  return null;
};
var tidyToolbar = () => {
  const style = document.createElement("style");
  style.textContent = `${SELECTORS.zoom}, ${SELECTORS.viewport} { display: none !important; }
${SELECTORS.background} { font-size: 0 !important; gap: 0 !important; }`;
  document.head.append(style);
};
addons3.register(ADDON_ID, () => {
  tidyToolbar();
  addKitTool(`${ADDON_ID}/three`, { title: WORDS.toolbar.threeSizes, cluster: "view", place: PLACE.threeSizes, render: () => /* @__PURE__ */ React10.createElement(ThreeSizesTool, null) });
  addKitTool(`${ADDON_ID}/zoom`, { title: WORDS.toolbar.zoom, cluster: "view", place: PLACE.zoom, render: () => /* @__PURE__ */ React10.createElement(ZoomTool, { stage: () => liveStage }) });
  addons3.add(`${ADDON_ID}/stage`, {
    type: types3.PREVIEW,
    // A wrapper round the preview: draws nothing itself, hands the preview on as it came.
    render: ({ children }) => /* @__PURE__ */ React10.createElement(React10.Fragment, null, /* @__PURE__ */ React10.createElement(Stage, null), children)
  });
  addToTab("kit", { id: "screen-size", order: 10, render: () => /* @__PURE__ */ React10.createElement(Panel, null) });
});
