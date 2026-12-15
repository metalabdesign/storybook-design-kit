// src/products/edit/manager.tsx
import React9, { useEffect, useLayoutEffect as useLayoutEffect4, useState as useState3, useSyncExternalStore as useSyncExternalStore3 } from "react";
import { addons as addons2, types as types2, useStorybookApi as useStorybookApi2 } from "storybook/manager-api";
import { FORCE_REMOUNT, STORY_RENDERED as STORY_RENDERED2 } from "storybook/internal/core-events";

// src/kit-ui/band.tsx
import React2, { useLayoutEffect, useState } from "react";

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

// src/kit-ui/sizes.ts
var TEXT = { tiny: 11, small: 12, body: 13, title: 14, map: 18, page: 22, board: 28 };
var CORNER = { small: 4, medium: 6, card: 10, frame: 14, pill: 999 };
var SPACE = { hair: 2, tiny: 4, small: 6, medium: 8, row: 10, card: 12, large: 16, section: 24, page: 48 };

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

// src/kit-ui/tip.tsx
import React from "react";
var Tip = ({ text, children }) => /* @__PURE__ */ React.createElement(TooltipProvider, { tooltip: /* @__PURE__ */ React.createElement(TooltipNote, { note: text }) }, children);

// src/kit-ui/band.tsx
var BAND_PX = 56;
var B = KIT.band;
var CSS_ID = "design-kit-band-css";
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
  useLayoutEffect(() => {
    if (document.getElementById(CSS_ID)) return;
    const tag = document.createElement("style");
    tag.id = CSS_ID;
    tag.textContent = CSS;
    document.head.append(tag);
  }, []);
  return /* @__PURE__ */ React2.createElement("div", { className: "dk-band", role: "toolbar", "aria-label": label, ...rest }, typeof where === "string" && where ? /* @__PURE__ */ React2.createElement(Tip, { text: where }, /* @__PURE__ */ React2.createElement("span", { className: "where", role: "status", tabIndex: 0 }, where)) : where ? /* @__PURE__ */ React2.createElement("span", { className: "where", role: "status" }, where) : null, /* @__PURE__ */ React2.createElement("span", { className: "right" }, children));
};
var BandList = ({ children }) => {
  const [at, setAt] = useState(null);
  useLayoutEffect(() => {
    const r = document.querySelector(".dk-band")?.getBoundingClientRect();
    if (r) setAt({ left: r.left + r.width / 2, top: r.bottom + SPACE.small });
  }, []);
  return at ? /* @__PURE__ */ React2.createElement("ul", { className: "dk-band-list", style: at }, children) : null;
};

// src/kit-ui/icons.tsx
import React3 from "react";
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
var KitIcon = ({ name, size = 16 }) => /* @__PURE__ */ React3.createElement("svg", { viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", style: { flex: "none" } }, KIT_ICONS[name].map((d) => /* @__PURE__ */ React3.createElement("path", { key: d, d })));

// src/kit-ui/panel.tsx
import React4, { useLayoutEffect as useLayoutEffect3, useState as useState2 } from "react";

// src/kit-ui/style-tag.ts
import { useLayoutEffect as useLayoutEffect2 } from "react";
var useStyleTag = (id, text) => useLayoutEffect2(() => {
  let tag = document.getElementById(id);
  if (!tag) {
    tag = document.createElement("style");
    tag.id = id;
    document.head.append(tag);
  }
  if (tag.textContent !== text) tag.textContent = text;
}, [id, text]);

// src/kit-ui/panel.tsx
var CSS_ID2 = "design-kit-panel-css";
var Css = ({ P }) => {
  const text = `
.dk-card button:focus-visible, .dk-card select:focus-visible, .dk-card input:focus-visible, .dk-card textarea:focus-visible { outline: 2px solid ${P.accentText}; outline-offset: 1px; }
.dk-card [data-dk-pick]:hover { background: ${P.well}; }
.dk-btn:hover:not(:disabled):not([aria-pressed="true"]) { color: ${P.accentText} !important; background: color-mix(in srgb, ${P.accent} 7%, transparent) !important; }
.dk-card select:hover:not(:disabled), .dk-card input:hover, .dk-card textarea:hover:not(:disabled) { border-color: ${P.accent} !important; }
`;
  useStyleTag(CSS_ID2, text);
  return null;
};
var PAGE_MAX = 2e3;
var Page = ({ children }) => {
  const ref = React4.useRef(null);
  const [cards, setCards] = useState2(1);
  useLayoutEffect3(() => {
    const el = ref.current;
    if (!el) return;
    const count = () => setCards(Math.max(1, el.querySelectorAll(":scope > .dk-card").length));
    count();
    const watch = new MutationObserver(count);
    watch.observe(el, { childList: true });
    return () => watch.disconnect();
  }, []);
  return /* @__PURE__ */ React4.createElement("div", { ref, style: { columnWidth: 360, columnCount: cards, columnGap: SPACE.card, padding: SPACE.card, maxWidth: PAGE_MAX, boxSizing: "border-box" } }, children);
};
var Section = ({
  title,
  icon,
  count,
  soon,
  children
}) => {
  const P = usePanel();
  const [folded, setFolded] = useState2(false);
  const bodyId = React4.useId();
  const open = !soon && !folded;
  const quiet = { color: P.muted, fontWeight: 400 };
  return /* @__PURE__ */ React4.createElement(
    "section",
    {
      className: "dk-card",
      "aria-label": title,
      style: { margin: `0 0 ${SPACE.medium}px`, breakInside: "avoid", paddingBottom: open ? SPACE.tiny : 0, borderRadius: CORNER.card, background: P.card, overflow: "clip", color: P.text, fontFamily: P.font, opacity: soon ? 0.5 : 1 }
    },
    /* @__PURE__ */ React4.createElement(Css, { P }),
    /* @__PURE__ */ React4.createElement("div", { style: { display: "flex", alignItems: "center", gap: SPACE.medium, padding: open ? `${SPACE.row}px ${SPACE.card}px ${SPACE.small}px` : `${SPACE.row}px ${SPACE.card}px` } }, /* @__PURE__ */ React4.createElement(
      "button",
      {
        type: "button",
        disabled: soon,
        "aria-expanded": soon ? void 0 : open,
        "aria-controls": soon ? void 0 : bodyId,
        onClick: () => setFolded(!folded),
        style: { all: "unset", boxSizing: "border-box", flex: "1 1 auto", minWidth: 0, display: "flex", alignItems: "center", gap: SPACE.medium, minHeight: 24, cursor: soon ? "default" : "pointer", fontFamily: P.font, fontSize: TEXT.title, fontWeight: 500 }
      },
      /* @__PURE__ */ React4.createElement(KitIcon, { name: icon }),
      /* @__PURE__ */ React4.createElement("span", { style: { whiteSpace: "nowrap" } }, title),
      count !== void 0 ? /* @__PURE__ */ React4.createElement("span", { style: { ...quiet, whiteSpace: "nowrap" } }, "\xB7 ", count) : null,
      soon ? /* @__PURE__ */ React4.createElement("span", { style: { marginLeft: "auto", fontSize: TEXT.tiny, fontWeight: 700, lineHeight: "18px", padding: `0 ${SPACE.small}px`, borderRadius: CORNER.pill, border: `1px solid ${P.line}`, color: P.muted } }, "coming soon") : /* @__PURE__ */ React4.createElement("span", { style: { marginLeft: "auto", display: "inline-flex", color: P.muted, transform: open ? "rotate(90deg)" : "none" } }, /* @__PURE__ */ React4.createElement(KitIcon, { name: "chevRight" }))
    )),
    open ? /* @__PURE__ */ React4.createElement("div", { id: bodyId }, children) : null
  );
};
var Block = ({ children, gap = 8 }) => /* @__PURE__ */ React4.createElement("div", { style: { display: "flex", flexDirection: "column", gap, padding: `${SPACE.small}px ${SPACE.card}px` } }, children);
var Muted = ({ children, small }) => {
  const P = usePanel();
  return /* @__PURE__ */ React4.createElement("span", { style: { fontSize: small ? TEXT.small : TEXT.body, lineHeight: small ? "16px" : "18px", color: P.muted, overflowWrap: "anywhere" } }, children);
};
var Row = ({ label, hint, labelFor, note, stack, children }) => {
  const Name = labelFor ? "label" : "span";
  const P = usePanel();
  return /* @__PURE__ */ React4.createElement("div", { style: { padding: `${SPACE.row}px ${SPACE.card}px`, fontSize: TEXT.body } }, /* @__PURE__ */ React4.createElement("div", { style: { display: "flex", flexDirection: stack ? "column" : "row", alignItems: stack ? "stretch" : "center", gap: SPACE.medium } }, /* @__PURE__ */ React4.createElement("span", { style: { flex: "1 1 auto", minWidth: 0 } }, /* @__PURE__ */ React4.createElement(Name, { ...labelFor ? { htmlFor: labelFor } : {}, style: { cursor: labelFor ? "pointer" : void 0 } }, label), hint ? /* @__PURE__ */ React4.createElement("span", { style: { display: "block", fontSize: TEXT.small, lineHeight: "16px", color: P.muted } }, hint) : null), /* @__PURE__ */ React4.createElement("span", { style: { display: "flex", justifyContent: stack ? "flex-start" : "flex-end", flexWrap: "wrap", gap: SPACE.small, minWidth: 0 } }, children)), note ? /* @__PURE__ */ React4.createElement("span", { style: { display: "block", fontSize: TEXT.small, lineHeight: "16px", color: P.muted, marginTop: SPACE.tiny } }, note) : null);
};
var QuietButton = ({
  children,
  onClick,
  pressed,
  expanded,
  disabled
}) => {
  const P = usePanel();
  return /* @__PURE__ */ React4.createElement(
    "button",
    {
      type: "button",
      className: "dk-btn",
      onClick,
      disabled,
      "aria-pressed": pressed,
      "aria-expanded": expanded,
      style: {
        font: "inherit",
        fontSize: TEXT.body,
        fontWeight: 700,
        padding: `${SPACE.tiny}px ${SPACE.row}px`,
        whiteSpace: "nowrap",
        borderRadius: CORNER.small,
        border: `1px solid ${pressed ? P.accent : P.line}`,
        background: "transparent",
        color: P.text,
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? "not-allowed" : "pointer"
      }
    },
    children
  );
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
  return /* @__PURE__ */ React4.createElement("span", { style: { position: "relative", display: "inline-flex", flex: "0 1 auto", width: SELECT_WIDTH, minWidth: 0, maxWidth: "100%" } }, /* @__PURE__ */ React4.createElement(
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
    items.map(([key, title]) => /* @__PURE__ */ React4.createElement("option", { key, value: key }, title))
  ), /* @__PURE__ */ React4.createElement("span", { style: { position: "absolute", insetInlineEnd: SPACE.medium, top: "50%", marginTop: -7, display: "inline-flex", color: P.muted, pointerEvents: "none" } }, /* @__PURE__ */ React4.createElement(KitIcon, { name: "chevDown", size: 14 })));
};
var Warning = ({ title, text, children }) => {
  const P = usePanel();
  return /* @__PURE__ */ React4.createElement("div", { role: "alert", style: { margin: `${SPACE.medium}px ${SPACE.card}px`, padding: `${SPACE.row}px ${SPACE.card}px`, borderRadius: CORNER.medium, border: `1px solid ${P.warn}`, borderInlineStartWidth: 4, background: P.warnBg } }, /* @__PURE__ */ React4.createElement("div", { style: { display: "flex", gap: SPACE.medium, alignItems: "flex-start", color: P.warnText, fontWeight: 700, fontSize: TEXT.body, lineHeight: "20px" } }, /* @__PURE__ */ React4.createElement(KitIcon, { name: "triangleAlert" }), /* @__PURE__ */ React4.createElement("span", null, title)), text ? /* @__PURE__ */ React4.createElement("div", { style: { color: P.text, fontSize: TEXT.small, lineHeight: "18px", marginTop: SPACE.tiny, marginInlineStart: SPACE.section } }, text) : null, children ? /* @__PURE__ */ React4.createElement("div", { style: { display: "flex", gap: SPACE.medium, marginTop: SPACE.medium, marginInlineStart: SPACE.section, flexWrap: "wrap" } }, children) : null);
};
var TextArea = ({ label, value, note, done }) => {
  const P = usePanel();
  const [text, setText] = useState2(value);
  const box = React4.useRef(null);
  const back = React4.useRef(false);
  useLayoutEffect3(() => {
    if (document.activeElement !== box.current) setText(value);
  });
  return /* @__PURE__ */ React4.createElement(React4.Fragment, null, /* @__PURE__ */ React4.createElement("span", { style: { position: "relative", display: "flex" } }, /* @__PURE__ */ React4.createElement(
    "textarea",
    {
      ref: box,
      "aria-label": label,
      rows: 1,
      value: text,
      onChange: (e) => setText(e.target.value),
      onBlur: () => {
        if (back.current) setText(value);
        else done(text.trim());
        back.current = false;
      },
      onKeyDown: (e) => {
        if (e.nativeEvent.isComposing) return;
        if (e.key === "Escape") back.current = true;
        if (e.key === "Enter") e.preventDefault();
        if (e.key === "Enter" || e.key === "Escape") box.current?.blur();
      },
      style: { fieldSizing: "content", font: "inherit", fontSize: TEXT.body, lineHeight: "20px", minHeight: 32, padding: `${SPACE.tiny + 1}px ${SPACE.section}px ${SPACE.tiny + 1}px ${INSET}px`, borderRadius: CORNER.small, border: `1px solid ${P.line}`, backgroundColor: P.field, color: P.text, width: "100%", resize: "none", overflow: "hidden", boxSizing: "border-box" }
    }
  ), /* @__PURE__ */ React4.createElement("span", { style: { position: "absolute", right: SPACE.medium, top: SPACE.medium, display: "inline-flex", color: P.muted, pointerEvents: "none" } }, /* @__PURE__ */ React4.createElement(KitIcon, { name: "pencil", size: 14 }))), note ? /* @__PURE__ */ React4.createElement(Muted, { small: true }, note) : null);
};
var Switch = ({ label, on, set: set3, id, disabled }) => {
  const P = usePanel();
  return /* @__PURE__ */ React4.createElement(
    "button",
    {
      id,
      type: "button",
      role: "switch",
      "aria-checked": on,
      "aria-label": label,
      disabled,
      onClick: () => set3(!on),
      style: { position: "relative", width: 34, height: 18, borderRadius: CORNER.pill, border: "none", background: on ? P.accent : P.line, cursor: disabled ? "not-allowed" : "pointer", padding: 0, flex: "none", opacity: disabled ? 0.5 : 1 }
    },
    /* @__PURE__ */ React4.createElement("span", { style: { position: "absolute", top: 2, left: on ? 18 : 2, width: 14, height: 14, borderRadius: CORNER.pill, background: on ? P.onAccent : P.muted } })
  );
};
var SwitchRow = ({
  label,
  hint,
  note,
  on,
  set: set3,
  disabled
}) => {
  const id = React4.useId();
  return /* @__PURE__ */ React4.createElement(Row, { label, hint, note, labelFor: disabled ? void 0 : id }, /* @__PURE__ */ React4.createElement(Switch, { id, label, on, set: set3, disabled }));
};
var Badge2 = ({ label, color, textColor }) => {
  const P = usePanel();
  return /* @__PURE__ */ React4.createElement(
    "span",
    {
      style: {
        flex: "none",
        fontSize: TEXT.tiny,
        fontWeight: 700,
        lineHeight: "16px",
        padding: `0 ${SPACE.small}px`,
        borderRadius: CORNER.medium,
        whiteSpace: "nowrap",
        background: color ?? P.well,
        color: color ? textColor ?? P.text : P.text,
        border: color ? "none" : `1px solid ${P.line}`
      }
    },
    label
  );
};

// src/kit-ui/room.ts
var NAME = "--dk-top-room";
var CHANGED = "dk-top-room";
var setTopRoom = (px) => {
  if (px === topRoom()) return;
  document.documentElement.style.setProperty(NAME, `${px}px`);
  window.dispatchEvent(new Event(CHANGED));
};
var topRoom = () => parseFloat(document.documentElement.style.getPropertyValue(NAME)) || 0;

// src/kit-ui/tabs.tsx
import React5, { useSyncExternalStore } from "react";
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
  return /* @__PURE__ */ React5.createElement(Page, null, parts.map((p) => /* @__PURE__ */ React5.createElement(React5.Fragment, { key: p.id }, p.render(active))));
};
var Title = ({ tab }) => {
  const all = useSyncExternalStore(subscribe, () => store.counts);
  const selected = useStorybookState().selectedPanel === tabId(tab);
  const n = Object.entries(all ?? {}).reduce((sum, [k, v]) => k.startsWith(`${tab}|`) ? sum + v : sum, 0);
  return /* @__PURE__ */ React5.createElement("div", { style: { display: "flex", alignItems: "center", gap: SPACE.small } }, /* @__PURE__ */ React5.createElement("span", null, TITLES[tab]), n ? /* @__PURE__ */ React5.createElement(Badge, { compact: true, status: selected ? "active" : "neutral" }, n) : null);
};
var addToTab = (tab, part2) => {
  store.parts[tab] = [...store.parts[tab].filter((p) => p.id !== part2.id), part2].sort((a, b) => a.order - b.order);
  store.listeners.forEach((f) => f());
  if (store.added) return;
  store.added = true;
  for (const t of Object.keys(TITLES)) {
    addons.add(tabId(t), {
      type: types.PANEL,
      title: () => /* @__PURE__ */ React5.createElement(Title, { tab: t }),
      // hidden when none of its cards is for this page (Edit layout is only on a journey map)
      disabled: () => {
        const place = store.api?.getCurrentStoryData()?.tags?.includes("kind:map") ? "map" : "screen";
        return !store.parts[t].some((p) => (p.on ?? place) === place);
      },
      render: ({ active }) => /* @__PURE__ */ React5.createElement(AddonPanel, { active: Boolean(active) }, /* @__PURE__ */ React5.createElement(Body, { tab: t, active: Boolean(active) }))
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

// src/products/edit/texts.tsx
import React6 from "react";
import { useChannel, useStorybookApi } from "storybook/manager-api";

// src/kit-ui/texts.ts
var EVT_OPEN = "design-kit/content/open";
var EVT_TEXTS = "design-kit/content/texts";
var EVT_CLOSE = "design-kit/content/close";
var readableOn = (color) => {
  const c = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(color ?? "") ? parseColor(color ?? "") : null;
  if (!c) return void 0;
  const light = lum(c);
  return 1.05 / (light + 0.05) >= (light + 0.05) / 0.05 ? "#FFFFFF" : "#000000";
};

// src/products/edit/shared.ts
var VARIANTS = /^((?:[\w-]+:)*!?)(.+)$/;
var swapClass = (cls, to) => `${VARIANTS.exec(cls)?.[1] ?? ""}${to}`;
var EVT_PICKED = `${"storybook-design-kit"}/edit/picked`;
var EVT_STYLE_CHECK = `${"storybook-design-kit"}/edit/style-check`;
var EVT_STYLE_ANSWER = `${"storybook-design-kit"}/edit/style-answer`;
var STYLE_WORDS = { style: "Text style", text: "Text colour", size: "Text size", weight: "Text weight", background: "Background", padding: "Padding", gap: "Gap", radius: "Corner radius" };
var EVT_SAVE = `${"storybook-design-kit"}/edit/save`;
var EVT_SAVED = `${"storybook-design-kit"}/edit/saved`;
var EVT_MODE = `${"storybook-design-kit"}/edit/mode`;
var EVT_TYPED = `${"storybook-design-kit"}/edit/typed`;
var EVT_TEXT_CHECK = `${"storybook-design-kit"}/edit/text-check`;
var EVT_TEXT_ANSWER = `${"storybook-design-kit"}/edit/text-answer`;
var EVT_LOCKS_CHECK = `${"storybook-design-kit"}/edit/locks-check`;
var EVT_LOCKS = `${"storybook-design-kit"}/edit/locks`;
var undoKey = (e) => {
  if (!(e.metaKey || e.ctrlKey) || e.altKey) return null;
  const k = e.key.toLowerCase();
  if (k === "y") return "redo";
  if (k === "z") return e.shiftKey ? "redo" : "undo";
  return null;
};
var EVT_UNDO = `${"storybook-design-kit"}/edit/undo`;
var EVT_ESCAPE = `${"storybook-design-kit"}/edit/escape`;
var EVT_EDITABLE = `${"storybook-design-kit"}/edit/editable`;

// src/products/edit/texts.tsx
var Selected = ({ active, picked: picked2, styles, bare, typed: typed2, inCode }) => {
  const api = useStorybookApi();
  const storyId = api.getCurrentStoryData()?.id ?? "";
  const [payload, setPayload] = React6.useState();
  const [locks, setLocks] = React6.useState({ story: "", why: {} });
  const asked2 = React6.useRef(/* @__PURE__ */ new Set());
  const activeRef = React6.useRef(active);
  activeRef.current = active;
  const emit = useChannel({
    [EVT_TEXTS]: (p) => setPayload(p),
    [EVT_LOCKS]: (a) => setLocks((l) => ({ story: a.story, why: { ...l.story === a.story ? l.why : {}, ...a.why } })),
    // a screen that started again (a reload) forgets that the texts are read
    storyRendered: () => activeRef.current && emit(EVT_OPEN)
  });
  React6.useEffect(() => {
    emit(active ? EVT_OPEN : EVT_CLOSE);
    asked2.current.clear();
  }, [active, storyId]);
  React6.useEffect(() => () => void emit(EVT_CLOSE), []);
  const items = payload?.storyId === storyId ? payload.items : [];
  React6.useEffect(() => {
    const texts = [...new Set(items.map((i) => inCode(i.text)))].filter((t) => t && !asked2.current.has(t)).slice(0, 200);
    for (const t of texts) asked2.current.add(t);
    if (texts.length) emit(EVT_LOCKS_CHECK, { story: storyId, texts });
  }, [payload, storyId]);
  const whyOf = (text) => inCode(text) ? locks.story === storyId ? locks.why[inCode(text)] : void 0 : "";
  const open = items.filter((i) => whyOf(i.text) === "").map((i) => i.text);
  React6.useEffect(() => {
    emit(EVT_EDITABLE, { story: storyId, texts: open });
  }, [storyId, open.join("\n")]);
  if (!picked2) return null;
  const item = items.find((i) => i.id === picked2.textId);
  const why = item && whyOf(item.text);
  return /* @__PURE__ */ React6.createElement(Section, { title: "Selected", icon: "type" }, item && why === "" ? /* @__PURE__ */ React6.createElement(Block, { gap: SPACE.tiny }, item.badge ? /* @__PURE__ */ React6.createElement(Badge2, { label: item.badge.label, color: item.badge.color, textColor: readableOn(item.badge.color) }) : null, /* @__PURE__ */ React6.createElement(TextArea, { key: item.id, label: "Text", value: item.text, note: item.detail, done: (to) => to && to !== item.text && typed2(item.text, to) })) : null, styles, bare && (!item || why) ? /* @__PURE__ */ React6.createElement(Block, null, /* @__PURE__ */ React6.createElement(Muted, null, "Nothing to change here")) : null);
};

// src/products/edit/notes-card.tsx
import React7, { useSyncExternalStore as useSyncExternalStore2 } from "react";
import "storybook/manager-api";
import { DOCS_RENDERED, STORY_RENDERED } from "storybook/internal/core-events";

// src/products/edit/notes.ts
var EVT_NOTES_ASK = `${"storybook-design-kit"}/edit/notes-ask`;
var EVT_NOTES = `${"storybook-design-kit"}/edit/notes`;
var EVT_NOTES_SHOW = `${"storybook-design-kit"}/edit/notes-show`;
var EVT_NOTE_PLACED = `${"storybook-design-kit"}/edit/note-placed`;
var EVT_NOTE_DO = `${"storybook-design-kit"}/edit/note-do`;

// src/kit-ui/stored.ts
var readStored = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
var writeStored = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
  }
};

// src/products/edit/notes-card.tsx
var HIDDEN_KEY = `${"storybook-design-kit"}:notes-hidden`;
var PLACING_CLASS = "dk-placing-note";
var CURSOR = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="${KIT.note.pin}" stroke="${KIT.note.text}" stroke-width="1.5" stroke-linejoin="round">${KIT_ICONS.stickyNote.map((d) => `<path d="${d}"/>`).join("")}</svg>`
)}") 14 14, crosshair`;
var state = { story: "", notes: [], placing: false, hidden: readStored(HIDDEN_KEY) === "yes" };
var listeners = /* @__PURE__ */ new Set();
var set = (patch) => {
  state = { ...state, ...patch };
  writeStored(HIDDEN_KEY, state.hidden ? "yes" : "no");
  document.documentElement.classList.toggle(PLACING_CLASS, state.placing);
  listeners.forEach((f) => f());
};
var useNotes = () => useSyncExternalStore2((f) => (listeners.add(f), () => void listeners.delete(f)), () => state);
var NotesCard = () => {
  const n = useNotes();
  if (!n.story) return null;
  return /* @__PURE__ */ React7.createElement(Section, { title: "Notes", icon: "stickyNote", count: n.notes.length }, /* @__PURE__ */ React7.createElement(SwitchRow, { label: "Show on screen", on: !n.hidden, set: (on) => set({ hidden: !on, placing: false }) }), /* @__PURE__ */ React7.createElement(Row, { label: "New note" }, /* @__PURE__ */ React7.createElement(QuietButton, { onClick: () => set({ placing: !n.placing, hidden: false }) }, n.placing ? "Cancel" : "Add note")));
};
var registerNotes = (api) => {
  addToTab("edit", { id: "edit-notes", order: 9, on: "screen", render: () => /* @__PURE__ */ React7.createElement(NotesCard, null) });
  const css = document.createElement("style");
  css.textContent = `html.${PLACING_CLASS} * { cursor: ${CURSOR} !important; }`;
  document.head.append(css);
  let asked2 = 0;
  const ask = (story, op) => api.emit(EVT_NOTES_ASK, { id: ++asked2, story, ...op ? { op } : {} });
  const show = () => {
    const { story, notes, placing, hidden } = state;
    api.emit(EVT_NOTES_SHOW, { story, notes: hidden ? [] : notes, placing, hidden, cursor: CURSOR, check: KIT_ICONS.check[0] });
  };
  listeners.add(show);
  const opened = () => {
    const s = api.getCurrentStoryData();
    const story = s?.type === "story" && !s.tags?.includes("kind:map") ? s.id : "";
    if (story !== state.story) set({ story, notes: [], placing: false });
    else show();
    if (story) ask(story);
  };
  api.on(STORY_RENDERED, opened);
  api.on(DOCS_RENDERED, opened);
  api.on(EVT_NOTES, (a) => {
    if (a.error) api.addNotification({ id: `${"storybook-design-kit"}/notes`, content: { headline: "Note not saved", subHeadline: a.error } });
    if (a.story === state.story) set({ notes: a.notes ?? [] });
  });
  api.on(EVT_NOTE_DO, ({ story, op }) => ask(story, op));
  api.on(EVT_NOTE_PLACED, () => set({ placing: false }));
  window.addEventListener(
    "keydown",
    (e) => {
      if (e.key !== "Escape" || !state.placing) return;
      e.stopImmediatePropagation();
      set({ placing: false });
    },
    true
  );
};

// src/kit-ui/icon-button.tsx
import React8 from "react";
var IconButton = ({ icon, tip, name = tip, keys: keys2, disabled, onClick }) => /* @__PURE__ */ React8.createElement(Tip, { text: tip }, /* @__PURE__ */ React8.createElement("button", { type: "button", className: "icon", "aria-label": name, "aria-keyshortcuts": keys2, disabled, onClick }, /* @__PURE__ */ React8.createElement(KitIcon, { name: icon })));

// src/products/edit/manager.tsx
var ADDON_ID = `${"storybook-design-kit"}/edit`;
var ON_KEY = `${"storybook-design-kit"}:edit-mode`;
var DEV = globalThis.CONFIG_TYPE !== "PRODUCTION";
var EDITING_CLASS = "dk-edit-mode";
var state2 = { on: DEV && readStored(ON_KEY) === "on", waiting: [], undone: [], note: "", busy: false, leaving: false, listing: false, picked: null, answers: {}, ask: null };
var listeners2 = /* @__PURE__ */ new Set();
var set2 = (patch) => {
  state2 = { ...state2, ...patch };
  if ("on" in patch) writeStored(ON_KEY, state2.on ? "on" : "off");
  document.documentElement.classList.toggle(EDITING_CLASS, state2.on);
  listeners2.forEach((f) => f());
};
var useEdit = () => useSyncExternalStore3((f) => (listeners2.add(f), () => void listeners2.delete(f)), () => state2);
var keys = (c) => c.kind === "args" ? [...Object.keys(c.set), ...c.remove].sort().join(",") : c.kind === "style" ? `${c.prop}|${c.rule?.selector ?? ""}|${c.forms.join(",")}` : "";
var wait = (c, what, file, before, look) => {
  const same = (w) => w.story === c.story && w.kind === c.kind && (c.kind === "status" || (c.kind === "args" || c.kind === "style") && keys(w) === keys(c));
  set2({ waiting: [...state2.waiting.filter((w) => !same(w)), { ...c, what, file, before, ...look ? { look } : {} }], undone: [], note: "", leaving: false });
};
var short = (s, n = 24) => s.length > n ? `${s.slice(0, n - 1)}\u2026` : s;
var fileOf = (s) => s.importPath?.replace(/^\.\//, "") ?? "";
var tellScreen = (api) => {
  const id = api.getCurrentStoryData()?.id;
  const here = state2.waiting.filter((w) => w.story === id);
  const texts = here.flatMap((w) => w.kind === "text" ? [{ from: w.from, to: w.to, at: w.at ?? "" }] : []);
  const styles = here.flatMap((w) => w.kind === "style" && w.look ? [{ ...w.look, prop: w.prop }] : []);
  api.emit(EVT_MODE, { on: state2.on, texts, styles });
};
var redraw = (api) => {
  const id = api.getCurrentStoryData()?.id;
  if (id) api.emit(FORCE_REMOUNT, { storyId: id, redraw: true });
};
var putBack = (api, w) => {
  if (w.kind === "args" && w.before) api.updateStoryArgs(api.getData(w.story), w.before);
};
var redrawFor = (api, gone) => {
  if (!gone.some((w) => w.kind === "text" || w.kind === "style")) return;
  const id = api.getCurrentStoryData()?.id;
  if (gone.some((w) => w.kind === "args" && w.story === id)) api.once(STORY_RENDERED2, () => redraw(api));
  else redraw(api);
};
var discard = (api, patch = {}) => {
  const gone = state2.waiting;
  for (const w of [...gone].reverse()) putBack(api, w);
  set2({ waiting: [], undone: [], note: "", leaving: false, ...patch });
  redrawFor(api, gone);
};
var leave = () => set2(state2.waiting.length ? { leaving: true } : { on: false, note: "" });
var pending = /* @__PURE__ */ new Map();
var checking = 0;
var saving = [];
var typed = (api, from, to, at) => {
  const story = api.getCurrentStoryData();
  if (!story || story.type !== "story") return;
  const args = Object.entries(story.args ?? {}).flatMap(([k, v]) => v === from ? [k] : []);
  const arg = args[0];
  if (args.length > 1) {
    set2({ note: `Not changed: Typed in ${args.length} places` });
    return redraw(api);
  }
  if (arg) {
    api.updateStoryArgs(story, { [arg]: to });
    const earlierArg = state2.waiting.find((w) => w.kind === "args" && w.story === story.id && keys(w) === arg);
    wait({ kind: "args", story: story.id, set: { [arg]: to }, remove: [] }, `${short(String(earlierArg?.before?.[arg] ?? from))} \u2192 ${short(to)}`, fileOf(story), earlierArg?.before ?? { [arg]: from });
    return;
  }
  const earlier = state2.waiting.find((w) => w.kind === "text" && w.story === story.id && w.at === at && w.to === from && !saving.includes(w));
  const start = earlier?.from ?? from;
  if (start === to) return set2({ waiting: state2.waiting.filter((w) => w !== earlier) });
  checking += 1;
  pending.set(checking, { story, from: start, to, at, earlier });
  set2({ note: "Checking where this text is typed\u2026" });
  api.emit(EVT_TEXT_CHECK, { id: checking, story: story.id, from: start, to });
};
var answered = (api, a) => {
  const q = pending.get(a.id);
  pending.delete(a.id);
  if (!q) return;
  if (a.ok) {
    state2 = { ...state2, waiting: state2.waiting.filter((w) => w !== q.earlier) };
    wait({ kind: "text", story: q.story.id, from: q.from, to: q.to, at: q.at }, `${short(q.from)} \u2192 ${short(q.to)}`, a.file);
  } else {
    set2({ note: `Not changed: ${a.error}` });
    redraw(api);
  }
  tellScreen(api);
};
var Card = () => {
  const edit = useEdit();
  return /* @__PURE__ */ React9.createElement(Section, { title: "Edit mode", icon: "squarePen" }, /* @__PURE__ */ React9.createElement(SwitchRow, { label: "Turn on", on: edit.on, set: (on) => on ? set2({ on }) : leave() }));
};
var styleAsked = 0;
var picked = (api, p) => {
  set2({ picked: p, answers: {}, ask: null, ...p ? { listing: false } : {} });
  for (const prop of p?.props ?? []) {
    styleAsked += 1;
    api.emit(EVT_STYLE_CHECK, { id: styleAsked, story: p?.story, prop: prop.prop, forms: prop.forms, rule: prop.rule, drawn: prop.drawn });
  }
};
var withStyles = (prop, a) => a?.styles ? { ...prop, value: a.now ?? "", token: a.now, options: a.styles.map((name) => ({ key: name, label: name, css: "", write: { str: name } })) } : prop;
var styleAnswered = (a) => set2({ answers: { ...state2.answers, [a.prop]: a } });
var useToken = (api, prop, option, answer, confirmed = false) => {
  const story = api.getCurrentStoryData();
  if (!story) return;
  wait(
    { kind: "style", story: story.id, prop: prop.prop, forms: prop.forms, rule: prop.rule, drawn: prop.drawn, write: option.write, ...confirmed ? { confirmed } : {} },
    `${STYLE_WORDS[prop.prop]}: ${option.key}`,
    answer.file ?? fileOf(story),
    void 0,
    !state2.picked ? void 0 : option.write.utility && prop.rule?.cls ? { css: "", at: state2.picked.at, swap: [prop.rule.cls, swapClass(prop.rule.cls, option.write.str)] } : option.css ? { css: option.css, at: state2.picked.at } : void 0
  );
  set2({ ask: null });
};
var reachOf = (a) => a.selector ? `every ${a.selector}` : `${a.reach} other ${a.reach === 1 ? "file" : "files"}`;
var Styles = () => {
  const api = useStorybookApi2();
  const edit = useEdit();
  const p = edit.picked;
  if (!edit.on || !p) return null;
  return /* @__PURE__ */ React9.createElement("div", { role: "group", "aria-label": "Styles" }, p.props.map((found) => {
    const a = edit.answers[found.prop];
    const prop = withStyles(found, a);
    const styled = Boolean(edit.answers.style?.styles) || Boolean(p.props.find((x) => x.prop === "style")?.rule?.cls);
    if (prop.prop === "style" ? !styled : styled && (prop.prop === "size" || prop.prop === "weight")) return null;
    if (!a || a.level === "locked" || !prop.options.length) return null;
    const now = prop.token ?? prop.value;
    return /* @__PURE__ */ React9.createElement(React9.Fragment, { key: prop.prop }, /* @__PURE__ */ React9.createElement(Row, { label: STYLE_WORDS[prop.prop] }, /* @__PURE__ */ React9.createElement(
      SelectBox,
      {
        label: STYLE_WORDS[prop.prop],
        current: "",
        items: [["", now], ...prop.options.filter((o) => o.key !== prop.token).map((o) => [o.key, o.label])],
        pick: (key) => {
          const option = prop.options.find((o) => o.key === key);
          if (!option) return;
          if (a.level === "warn") set2({ ask: { prop, option, answer: a } });
          else useToken(api, prop, option, a);
        }
      }
    )), edit.ask?.prop.prop === prop.prop ? /* @__PURE__ */ React9.createElement(
      Warning,
      {
        title: `This changes ${reachOf(edit.ask.answer)}`,
        text: `${STYLE_WORDS[edit.ask.prop.prop]} \u2192 ${edit.ask.option.label} is written in ${edit.ask.answer.file}, which other screens use. They change as well.`
      },
      /* @__PURE__ */ React9.createElement(QuietButton, { onClick: () => edit.ask && useToken(api, edit.ask.prop, edit.ask.option, edit.ask.answer, true) }, "Change everywhere"),
      /* @__PURE__ */ React9.createElement(QuietButton, { onClick: () => set2({ ask: null }) }, "Cancel")
    ) : null);
  }));
};
var SelectedCard = ({ active }) => {
  const api = useStorybookApi2();
  const edit = useEdit();
  if (!edit.on) return null;
  const story = api.getCurrentStoryData();
  const controls = Object.values(story?.args ?? {});
  const answers = Object.values(edit.answers);
  return /* @__PURE__ */ React9.createElement(
    Selected,
    {
      active,
      picked: edit.picked,
      styles: /* @__PURE__ */ React9.createElement(Styles, null),
      bare: answers.length === edit.picked?.props.filter((p) => p.forms.length).length && answers.every((a) => a.level === "locked"),
      typed: (from, to) => typed(api, from, to, edit.picked?.at ?? ""),
      inCode: (text) => controls.filter((c) => c === text).length === 1 ? "" : edit.waiting.find((w) => w.kind === "text" && w.story === story?.id && w.to === text)?.from ?? text
    }
  );
};
var undo = (api) => {
  const last = state2.waiting[state2.waiting.length - 1];
  if (!last || state2.busy) return;
  set2({ waiting: state2.waiting.slice(0, -1), undone: [...state2.undone, last], note: "", leaving: false });
  putBack(api, last);
  redrawFor(api, [last]);
};
var redo = (api) => {
  const next = state2.undone[state2.undone.length - 1];
  if (!next || state2.busy) return;
  set2({ waiting: [...state2.waiting, next], undone: state2.undone.slice(0, -1), note: "" });
  if (next.kind === "args") api.updateStoryArgs(api.getData(next.story), next.set);
};
var escape = () => {
  if (state2.leaving || state2.listing) set2({ leaving: false, listing: false });
  else leave();
};
var onKey = (api, e) => {
  const t = e.target;
  if (!state2.on || api.getCurrentStoryData()?.tags?.includes("kind:map") || t && (t.closest("input, textarea, select") || t.isContentEditable)) return;
  if (e.key === "Escape" && !t?.closest('[role="dialog"], [role="menu"], [role="listbox"]')) return escape();
  const what = undoKey(e);
  if (!what) return;
  e.preventDefault();
  if (what === "undo") undo(api);
  else redo(api);
};
var ChangeList = () => {
  const api = useStorybookApi2();
  const edit = useEdit();
  return /* @__PURE__ */ React9.createElement(BandList, null, edit.waiting.map((w, i) => /* @__PURE__ */ React9.createElement("li", { key: `${i}-${w.what}` }, /* @__PURE__ */ React9.createElement(Tip, { text: w.file }, /* @__PURE__ */ React9.createElement("span", { tabIndex: 0 }, w.what)), /* @__PURE__ */ React9.createElement(
    IconButton,
    {
      icon: "undo",
      tip: "Undo",
      name: `Undo ${w.what}`,
      disabled: edit.busy,
      onClick: () => {
        putBack(api, w);
        set2({ waiting: edit.waiting.filter((x) => x !== w) });
        redrawFor(api, [w]);
      }
    }
  ))));
};
var asked = 0;
var save = (api) => {
  if (!state2.waiting.length || state2.busy) return;
  asked += 1;
  saving = state2.waiting;
  set2({ busy: true, note: "" });
  api.emit(EVT_SAVE, { id: asked, changes: saving.map(({ what: _w, file: _f, ...c }) => c) });
};
var saved = (a) => {
  if (a.id !== asked) return;
  const left = state2.waiting.filter((w) => !saving.includes(w));
  saving = [];
  if (a.ok) set2({ busy: false, waiting: left, undone: [], note: left.length ? "" : `Saved in ${a.files.length} ${a.files.length === 1 ? "file" : "files"}` });
  else set2({ busy: false, note: `Not saved: ${a.error}` });
};
var Band = () => {
  const api = useStorybookApi2();
  const edit = useEdit();
  const onMap = useOnMap();
  const [box, setBox] = useState3(null);
  useLayoutEffect4(() => {
    if (!edit.on) return;
    const wrap = document.getElementById("storybook-preview-wrapper");
    if (!wrap) return;
    const place = () => {
      const r = wrap.getBoundingClientRect();
      setBox({ left: r.left, top: r.top, width: r.width });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(wrap);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, [edit.on]);
  useEffect(() => {
    const id = "design-kit-edit-css";
    if (document.getElementById(id)) return;
    const tag = document.createElement("style");
    tag.id = id;
    tag.textContent = `html.${EDITING_CLASS} #storybook-preview-iframe { margin-top: ${BAND_PX}px; height: calc(100% - ${BAND_PX}px) !important; }`;
    document.head.append(tag);
    document.documentElement.classList.toggle(EDITING_CLASS, state2.on);
  }, []);
  const shown = edit.on && !onMap;
  useEffect(() => setTopRoom(shown ? BAND_PX : 0), [shown]);
  useEffect(() => () => setTopRoom(0), []);
  if (!shown || !box) return null;
  const n = edit.waiting.length;
  const screens = [...new Set(edit.waiting.map((w) => w.story))];
  const only = screens.length === 1 && screens[0] !== api.getCurrentStoryData()?.id ? api.getData(screens[0])?.title.split("/").pop() : "";
  const changes = `${n} unsaved ${n === 1 ? "change" : "changes"}${screens.length > 1 ? ` on ${screens.length} screens` : only ? ` on ${only}` : ""}`;
  const asking = edit.leaving && n > 0;
  return /* @__PURE__ */ React9.createElement(React9.Fragment, null, /* @__PURE__ */ React9.createElement(
    EditBand,
    {
      label: "Edit mode",
      style: { position: "fixed", left: box.left + box.width / 2, top: box.top + SPACE.medium, maxWidth: box.width - SPACE.large },
      where: asking ? `Discard ${changes}?` : edit.note || (n ? null : /* @__PURE__ */ React9.createElement("span", { className: "quiet" }, "Double-click a text to change it"))
    },
    asking ? /* @__PURE__ */ React9.createElement(React9.Fragment, null, /* @__PURE__ */ React9.createElement("button", { type: "button", disabled: edit.busy, onClick: () => discard(api, { on: false }) }, "Discard"), /* @__PURE__ */ React9.createElement("button", { type: "button", className: "go", onClick: () => set2({ leaving: false }) }, "Keep editing")) : null,
    n && !asking ? /* @__PURE__ */ React9.createElement("button", { type: "button", "aria-expanded": edit.listing, onClick: () => set2({ listing: !edit.listing }) }, changes, " ", /* @__PURE__ */ React9.createElement(KitIcon, { name: "chevDown" })) : null,
    !asking && (n || edit.undone.length) ? /* @__PURE__ */ React9.createElement(React9.Fragment, null, /* @__PURE__ */ React9.createElement(IconButton, { icon: "undo", tip: "Undo", keys: "Meta+Z Control+Z", disabled: !n || edit.busy, onClick: () => undo(api) }), /* @__PURE__ */ React9.createElement(IconButton, { icon: "redo", tip: "Redo", keys: "Meta+Shift+Z Meta+Y Control+Y", disabled: !edit.undone.length || edit.busy, onClick: () => redo(api) })) : null,
    asking ? null : n ? /* @__PURE__ */ React9.createElement(React9.Fragment, null, /* @__PURE__ */ React9.createElement("button", { type: "button", disabled: edit.busy, onClick: () => discard(api) }, "Discard"), /* @__PURE__ */ React9.createElement("button", { type: "button", className: "go", disabled: edit.busy, onClick: () => save(api) }, "Save")) : /* @__PURE__ */ React9.createElement("button", { type: "button", onClick: leave }, "Done")
  ), n && edit.listing ? /* @__PURE__ */ React9.createElement(ChangeList, null) : null);
};
if (DEV)
  addons2.register(ADDON_ID, (api) => {
    addToTab("edit", { id: "edit-mode", order: 5, on: "screen", render: () => /* @__PURE__ */ React9.createElement(Card, null) });
    registerNotes(api);
    addToTab("edit", { id: "edit-selected", order: 8, on: "screen", render: (active) => /* @__PURE__ */ React9.createElement(SelectedCard, { active }) });
    api.on(EVT_PICKED, (p) => picked(api, p));
    api.on(EVT_STYLE_ANSWER, (a) => styleAnswered(a));
    listeners2.add(() => tellScreen(api));
    api.on(STORY_RENDERED2, () => tellScreen(api));
    api.on(EVT_TYPED, ({ from, to, at }) => typed(api, from, to, at));
    api.on(EVT_SAVED, saved);
    api.on(EVT_TEXT_ANSWER, (a) => answered(api, a));
    window.addEventListener("keydown", (e) => onKey(api, e), true);
    api.on(EVT_ESCAPE, escape);
    window.addEventListener("beforeunload", (e) => state2.waiting.length && e.preventDefault());
    api.on(EVT_UNDO, ({ redo: again }) => again ? redo(api) : undo(api));
    addons2.add(`${ADDON_ID}/band`, { type: types2.TOOL, title: "Edit mode band", match: ({ viewMode }) => viewMode === "story", render: () => /* @__PURE__ */ React9.createElement(Band, null) });
  });
