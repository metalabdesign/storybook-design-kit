// src/products/design-check/preview.ts
import { addons } from "storybook/preview-api";
import { STORY_RENDERED } from "storybook/internal/core-events";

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

// src/products/design-check/house.ts
var COMMON = 3;
var commonValues = (used) => used.filter((u) => u.uses >= COMMON);
var RARE_SHARE = 1 / 3;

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
var lin = (x) => {
  const v = x / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
var EVEN = Math.sqrt(1.05 * 0.05) - 0.05;
var toLab = (rgb) => {
  const [r, g, b] = rgb.map(lin);
  const x = (0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047;
  const y = 0.2126729 * r + 0.7151522 * g + 0.072175 * b;
  const z = (0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883;
  const f = (t) => t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116;
  const [fx, fy, fz] = [f(x), f(y), f(z)];
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
};
var deltaE = (a, b) => {
  const [L1, a1, b1] = toLab(a);
  const [L2, a2, b2] = toLab(b);
  const rad = Math.PI / 180;
  const Cm = (Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cm ** 7 / (Cm ** 7 + 25 ** 7)));
  const ap1 = (1 + G) * a1;
  const ap2 = (1 + G) * a2;
  const Cp1 = Math.hypot(ap1, b1);
  const Cp2 = Math.hypot(ap2, b2);
  const hp = (y, x) => (Math.atan2(y, x) / rad + 360) % 360;
  const hp1 = Cp1 === 0 ? 0 : hp(b1, ap1);
  const hp2 = Cp2 === 0 ? 0 : hp(b2, ap2);
  let dh = 0;
  if (Cp1 * Cp2 !== 0) {
    dh = hp2 - hp1;
    if (dh > 180) dh -= 360;
    else if (dh < -180) dh += 360;
  }
  const dL = L2 - L1;
  const dC = Cp2 - Cp1;
  const dH = 2 * Math.sqrt(Cp1 * Cp2) * Math.sin(dh / 2 * rad);
  const Lm = (L1 + L2) / 2;
  const Cpm = (Cp1 + Cp2) / 2;
  let hm = hp1 + hp2;
  if (Cp1 * Cp2 !== 0) {
    if (Math.abs(hp1 - hp2) > 180) hm += hp1 + hp2 < 360 ? 360 : -360;
    hm /= 2;
  }
  const T = 1 - 0.17 * Math.cos((hm - 30) * rad) + 0.24 * Math.cos(2 * hm * rad) + 0.32 * Math.cos((3 * hm + 6) * rad) - 0.2 * Math.cos((4 * hm - 63) * rad);
  const SL = 1 + 0.015 * (Lm - 50) ** 2 / Math.sqrt(20 + (Lm - 50) ** 2);
  const SC = 1 + 0.045 * Cpm;
  const SH = 1 + 0.015 * Cpm * T;
  const RT = -2 * Math.sqrt(Cpm ** 7 / (Cpm ** 7 + 25 ** 7)) * Math.sin(60 * Math.exp(-(((hm - 275) / 25) ** 2)) * rad);
  return Math.sqrt((dL / SL) ** 2 + (dC / SC) ** 2 + (dH / SH) ** 2 + RT * (dC / SC) * (dH / SH));
};

// src/design-system/tokens.ts
var colourOf = parseRgba;
var hex2 = (n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0");
var hexOf = (c) => `#${hex2(c[0])}${hex2(c[1])}${hex2(c[2])}${c[3] < 1 ? hex2(c[3] * 255) : ""}`;
var lengthPx = (v, rootPx2 = 16) => {
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v !== "string") return null;
  const m = /^\s*(-?\d*\.?\d+)\s*(px|rem)?\s*$/.exec(v);
  if (!m) return null;
  const n = parseFloat(m[1] ?? "");
  return m[2] === "rem" ? n * rootPx2 : n;
};
var wordsOf = (path) => path.map((p) => p.replace(/([a-z0-9])([A-Z])/g, "$1-$2")).join("-").toLowerCase().replace(/[\s_.]+/g, "-");
var has = (w, re) => new RegExp(`(^|-)(${re})(-|$)`).test(w);
var TYPES = {
  color: "colour",
  borderradius: "radius",
  fontsize: "fontSize",
  fontsizes: "fontSize",
  lineheight: "lineHeight",
  lineheights: "lineHeight",
  fontweight: "fontWeight",
  fontweights: "fontWeight",
  fontfamily: "fontFamily",
  fontfamilies: "fontFamily",
  letterspacing: "letterSpacing",
  shadow: "shadow",
  boxshadow: "shadow",
  typography: "typography",
  duration: "skip",
  cubicbezier: "skip",
  opacity: "skip",
  number: "skip"
};
var kindOf = (path, value, type) => {
  const w = wordsOf(path);
  const t = TYPES[(type ?? "").toLowerCase().replace(/[^a-z]/g, "")];
  if (t === "skip") return null;
  if (t && t !== "typography") return t;
  const text = typeof value === "string" ? value.trim() : "";
  if (has(w, "shadow|shadows|elevation|box-shadow|drop-shadow")) return typeof value === "string" && /(rgba?|hsla?|oklch|#)/i.test(text) ? "shadow" : null;
  if (/gradient\(|^url\(/i.test(text)) return null;
  if (text && colourOf(text) && !has(w, "gradient|gradients")) return "colour";
  if (has(w, "radius|radii|rounded|corner|corners|border-radius")) return lengthPx(value) !== null ? "radius" : null;
  if (has(w, "line-height|lineheight|line-heights|leading|lh")) return lengthPx(value) !== null ? "lineHeight" : null;
  if (has(w, "letter-spacing|letterspacing|tracking")) return lengthPx(value) !== null ? "letterSpacing" : null;
  if (has(w, "weight|weights|font-weight")) return /^\d{3}$/.test(String(value).trim()) ? "fontWeight" : null;
  if (has(w, "family|families|font-family|typeface|fonts") && typeof value === "string" && lengthPx(value) === null && !colourOf(value)) return "fontFamily";
  if (has(w, "font-size|fontsize|font-sizes|text|type|fs|size|sizes") && has(w, "font|text|type|fs|f|typography|font-size|font-sizes") && !colourOf(text))
    return lengthPx(value) !== null ? "fontSize" : null;
  if (has(w, "breakpoint|breakpoints|screen|screens|z|z-index|zindex|duration|delay|ease|easing|opacity|transition|animation|keyframes|aspect|aspect-ratio|columns|grid|container|width|height|max|min|blur|scale|order|cursor|content|transform"))
    return null;
  if (has(w, "space|spaces|spacing|spacings|gap|gaps|gutter|gutters|pad|padding|margin|inset|unit|units|size|sizes|spacer|spacers"))
    return lengthPx(value) !== null ? "space" : null;
  return null;
};
var normalise = (kind, value, rootPx2 = 16) => {
  if (kind === "colour") {
    const c = typeof value === "string" ? colourOf(value) : null;
    return c && c[3] > 0 ? hexOf(c) : null;
  }
  if (kind === "fontWeight") {
    const n = Number(String(value).trim());
    return Number.isFinite(n) ? n : null;
  }
  if (kind === "fontFamily") return Array.isArray(value) ? value.join(", ") : typeof value === "string" ? value.trim() : null;
  if (kind === "shadow") return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : null;
  if (kind === "lineHeight" && typeof value === "number" && value > 0 && value < 4) return value;
  return lengthPx(value, rootPx2);
};
var isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var META = /* @__PURE__ */ new Set(["description", "comment", "attributes", "deprecated", "$description", "$extensions", "$type", "$deprecated", "$metadata", "$themes", "filePath", "isSource", "original", "path", "name"]);
var modesOf = (o) => {
  const ext = isObj(o.$extensions) ? o.$extensions : void 0;
  const m = (ext && (isObj(ext.mode) ? ext.mode : isObj(ext.modes) ? ext.modes : void 0)) ?? (isObj(o.modes) ? o.modes : void 0);
  return m && Object.keys(m).length ? m : void 0;
};
var flatten = (tree, prefix = [], groupType, out = /* @__PURE__ */ new Map()) => {
  if (Array.isArray(tree)) {
    const first = tree[0];
    if (tree.every((x) => typeof x === "string") && wordsOf(prefix).match(/famil|font/)) out.set(prefix.join("."), { raw: tree.join(", "), type: groupType });
    else if (typeof first === "string" || typeof first === "number") {
      out.set(prefix.join("."), { raw: first, type: groupType });
      if (isObj(tree[1])) flatten(tree[1], prefix, groupType, out);
    }
    return out;
  }
  if (!isObj(tree)) {
    if (typeof tree === "string" || typeof tree === "number") out.set(prefix.join("."), { raw: tree, type: groupType });
    return out;
  }
  const type = typeof tree.$type === "string" ? tree.$type : typeof tree.type === "string" && ("value" in tree || "$value" in tree) ? tree.type : groupType;
  if ("$value" in tree) {
    out.set(prefix.join("."), { raw: tree.$value, type, modes: modesOf(tree) });
    return out;
  }
  if ("value" in tree && (typeof tree.value !== "object" || tree.value === null || "type" in tree || Array.isArray(tree.value) || isObj(tree.value))) {
    out.set(prefix.join("."), { raw: tree.value, type, modes: modesOf(tree) });
    return out;
  }
  if ("val" in tree && Object.keys(tree).length <= 3) {
    out.set(prefix.join("."), { raw: tree.val, type });
    return out;
  }
  for (const [k, v] of Object.entries(tree)) if (!META.has(k)) flatten(v, [...prefix, k], type, out);
  return out;
};
var ALIAS = /\{([^{}]+)\}/g;
var resolve = (raw, find, depth = 0) => {
  if (depth > 10) return void 0;
  if (Array.isArray(raw)) return raw.map((x) => resolve(x, find, depth + 1));
  if (isObj(raw)) return Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, resolve(v, find, depth + 1)]));
  if (typeof raw !== "string" || !raw.includes("{")) return raw;
  const whole = /^\{([^{}]+)\}$/.exec(raw.trim());
  if (whole) return resolve(find((whole[1] ?? "").replace(/\.\$?value$/, "")), find, depth + 1);
  const text = raw.replace(ALIAS, (m, name) => {
    const v = resolve(find(name.replace(/\.\$?value$/, "")), find, depth + 1);
    return typeof v === "string" || typeof v === "number" ? String(v) : m;
  });
  const sum = /^\s*(-?\d*\.?\d+)(px|rem)?\s*([*/+-])\s*(-?\d*\.?\d+)(px|rem)?\s*$/.exec(text);
  if (sum) {
    const a = parseFloat(sum[1] ?? "");
    const b = parseFloat(sum[4] ?? "");
    const unit = sum[2] ?? sum[5] ?? "";
    const r = sum[3] === "*" ? a * b : sum[3] === "/" ? a / b : sum[3] === "+" ? a + b : a - b;
    return `${r}${unit}`;
  }
  return text;
};
var shadowCss = (v) => {
  const one = (s) => {
    if (!isObj(s)) return typeof s === "string" ? s : "";
    const px2 = (x) => typeof x === "number" ? `${x}px` : String(x ?? 0);
    return `${s.inset || s.type === "innerShadow" ? "inset " : ""}${px2(s.offsetX ?? s.x)} ${px2(s.offsetY ?? s.y)} ${px2(s.blur)} ${px2(s.spread)} ${String(s.color ?? "")}`.trim();
  };
  const out = Array.isArray(v) ? v.map(one).filter(Boolean).join(", ") : one(v);
  return out || null;
};
var THEME_NAME = /^(light|dark|dim|dimmed|high-?contrast|contrast|default|brand[-\w]*|[\w-]*(theme|mode)[-\w]*)$/i;
var isThemeName = (name) => THEME_NAME.test(name);
var tokensOf = (leaves, theme, add, rootPx2) => {
  const find = (name) => leaves.get(name)?.raw;
  const one = (name, raw, type, t) => {
    const v = resolve(raw, find);
    const path = name.split(".");
    if ((type ?? "").toLowerCase() === "typography" || isObj(v) && ("fontSize" in v || "fontFamily" in v) && !("color" in v)) {
      if (isObj(v))
        for (const [k, x] of Object.entries(v)) {
          const kind2 = kindOf([...path, k], x, k);
          const n2 = kind2 ? normalise(kind2, x, rootPx2) : null;
          if (kind2 && n2 !== null) add(`${name}.${k}`, kind2, t, n2);
        }
      return;
    }
    const isShadow = /shadow/i.test(type ?? "") || isObj(v) && "offsetX" in v || Array.isArray(v) && isObj(v[0]) && "offsetX" in v[0];
    const value = isShadow ? shadowCss(v) : v;
    const kind = isShadow ? "shadow" : kindOf(path, value, type);
    const n = kind ? normalise(kind, value, rootPx2) : null;
    if (kind && n !== null) add(name, kind, t, n);
  };
  for (const [name, leaf] of leaves) {
    one(name, leaf.raw, leaf.type, theme);
    for (const [mode, raw] of Object.entries(leaf.modes ?? {})) one(name, raw, leaf.type, mode);
  }
};
var collector = (refOf) => {
  const byName = /* @__PURE__ */ new Map();
  const add = (name, kind, theme, value) => {
    const t = byName.get(name) ?? { name, kind, ref: refOf(name), values: {} };
    t.values[theme] = value;
    byName.set(name, t);
  };
  return { add, tokens: () => [...byName.values()] };
};
var readFiles = (files, rootPx2 = 16) => {
  const c = collector((name) => name);
  const themes = /* @__PURE__ */ new Set();
  let { sets } = files;
  const kept = /* @__PURE__ */ new Set();
  const only = Object.keys(sets).length === 1 ? sets[Object.keys(sets)[0] ?? ""] : void 0;
  if (!files.themes.length && isObj(only)) {
    const named = Object.keys(only).filter((k) => !k.startsWith("$") && isThemeName(k));
    if (named.length >= 2) {
      sets = Object.fromEntries(Object.entries(only).filter(([k]) => !k.startsWith("$")));
      for (const k of Object.keys(sets)) if (!isThemeName(k)) kept.add(k);
    }
  }
  const merged = (names) => {
    const all = /* @__PURE__ */ new Map();
    for (const n of names) for (const [k, v] of flatten(sets[n], kept.has(n) ? [n] : [])) all.set(k, v);
    return all;
  };
  if (files.themes.length) {
    for (const th of files.themes) {
      themes.add(th.name);
      tokensOf(merged(th.sets.filter((s) => s in sets)), th.name, c.add, rootPx2);
    }
  } else {
    const themeSets = Object.keys(sets).filter((s) => s !== "" && isThemeName(s));
    const shared = Object.keys(sets).filter((s) => !themeSets.includes(s));
    if (themeSets.length) {
      for (const th of themeSets) {
        themes.add(th);
        tokensOf(merged([...shared, th]), th, c.add, rootPx2);
      }
    } else tokensOf(merged(shared), "", c.add, rootPx2);
  }
  const tokens = c.tokens();
  for (const t of tokens) for (const k of Object.keys(t.values)) if (k) themes.add(k);
  return { themes: [...themes], tokens };
};
var readVars = (byTheme, rootPx2 = 16) => {
  const c = collector((name) => `var(--${name})`);
  const lookup = (theme, name) => byTheme[theme]?.[name] ?? byTheme[""]?.[name];
  const expand = (theme, value, depth = 0) => depth > 10 ? value : value.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*(?:\([^()]*\))?[^()]*))?\)/g, (_m, n, fb) => {
    const v = lookup(theme, n);
    return v !== void 0 ? expand(theme, v, depth + 1) : (fb ?? "").trim();
  });
  for (const [theme, vars] of Object.entries(byTheme))
    for (const [name, raw] of Object.entries(vars)) {
      const path = [name.replace(/^--/, "")];
      const value = expand(theme, raw.trim());
      const kind = kindOf(path, value);
      const n = kind ? normalise(kind, value, rootPx2) : null;
      if (kind && n !== null) c.add(path[0] ?? name, kind, theme, n);
    }
  return { themes: Object.keys(byTheme).filter(Boolean), tokens: c.tokens() };
};
var THEME_CLASS = /^(?:t_)?((?:theme[-_])?(?:light|dark|dim|dimmed|(?:light[-_]|dark[-_])?high[-_]?contrast|contrast)(?:[-_](?:theme|mode))?)$/i;
var themeOf = (selector, dark) => {
  if (/data-kit|#storybook|\.sb-|\.docs-story|\.sbdocs/.test(selector)) return null;
  for (const one of selector.split(",").map((s) => s.trim()).filter((s) => !/t_lang-/.test(s))) {
    const attr = /\[data-(?:theme|mode|color-scheme|scheme|color-mode|bs-theme)[~|^*]?=\s*["']?([\w-]+)/.exec(one);
    if (attr) return attr[1] ?? null;
    const rest = one.replace(/^(?:(?::root|html|body|:host)\s*)+/, "").trim();
    if (!rest || /^\.font_[\w-]+$/.test(rest)) return dark ? "dark" : "";
    if (/^(?:\.[\w-]+\s*)+$/.test(rest)) {
      const last = /\.([\w-]+)\s*$/.exec(rest)?.[1] ?? "";
      const m = THEME_CLASS.exec(last);
      if (m) return (m[1] ?? "").toLowerCase();
    }
  }
  return null;
};

// src/design-system/contract.ts
var NAMESPACES = [
  ["background-color", "colour"],
  ["text-color", "colour"],
  ["border-color", "colour"],
  ["font-weight", "fontWeight"],
  ["color", "colour"],
  ["radius", "radius"],
  ["spacing", "space"],
  ["padding", "space"],
  ["gap", "space"],
  ["text", "fontSize"]
];
var groupOf = (name) => {
  const bare = name.replace(/^--/, "");
  for (const [group, kind] of NAMESPACES)
    if (bare.startsWith(`${group}-`)) {
      const key = bare.slice(group.length + 1);
      return key && !key.includes("--") ? { group, key, kind } : null;
    }
  return null;
};
var isRole = (value) => /^var\(\s*--[\w-]+\s*\)$/.test(value.trim());

// src/kit-ui/sheets.ts
var pageSheets = (adopted = false) => [...Array.from(document.styleSheets), ...adopted ? document.adoptedStyleSheets : []].filter((s) => {
  if (s.ownerNode?.id?.startsWith("kit-")) return false;
  try {
    return Boolean(s.cssRules);
  } catch {
    return false;
  }
});

// src/design-system/page.ts
var CONFIG_KEY = "__designKitDesignCheck";
var MAX_ELEMENTS = 3e3;
var rootPx = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
var isObj2 = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var defined = /* @__PURE__ */ new Set();
var unset = [];
var unsetUses = () => unset;
var VAR_USE = /var\(\s*(--[\w-]+)\s*([,)])/g;
var cssVars = () => {
  const by = {};
  defined = /* @__PURE__ */ new Set();
  const uses = [];
  const put = (theme, style, scope = "") => {
    for (let i = 0; i < style.length; i++) {
      const n = style[i] ?? "";
      if (!n.startsWith("--") || /^--(sb|dk|kit)-/.test(n)) continue;
      (by[theme] ??= {})[scope ? `--${scope}-${n.slice(2)}` : n] = style.getPropertyValue(n).trim();
    }
  };
  const walk = (rules, dark) => {
    for (const r of Array.from(rules)) {
      if (r instanceof CSSStyleRule) {
        for (let i = 0; i < r.style.length; i++) {
          const n = r.style[i] ?? "";
          if (n.startsWith("--")) defined.add(n);
          if (!n.startsWith("--")) {
            for (const m of r.style.getPropertyValue(n).matchAll(VAR_USE)) if (m[2] === ")" && !/^--(sb|dk|kit)-/.test(m[1] ?? "")) uses.push({ name: m[1] ?? "", sel: r.selectorText });
          }
        }
        const theme = themeOf(r.selectorText, dark);
        if (theme !== null) put(theme, r.style, /(?:^|,)\s*(?::root\s+)?\.font_([\w-]+)\s*(?:,|$)/.exec(r.selectorText)?.[1] ?? "");
      } else if (r instanceof CSSMediaRule) walk(r.cssRules, dark || /prefers-color-scheme:\s*dark/.test(r.conditionText));
      else if ("cssRules" in r) walk(r.cssRules, dark);
    }
  };
  for (const sheet of pageSheets()) walk(sheet.cssRules, false);
  put("", document.documentElement.style);
  for (let i = 0; i < document.documentElement.style.length; i++) defined.add(document.documentElement.style[i] ?? "");
  for (const el of Array.from((document.getElementById("storybook-root") ?? document.body).querySelectorAll('[style*="--"]')))
    for (let i = 0; i < el.style.length; i++) defined.add(el.style[i] ?? "");
  unset = uses.filter((u) => !defined.has(u.name));
  return by;
};
var house = () => {
  const seen = /* @__PURE__ */ new Map();
  const add = (kind, value) => {
    const key = `${kind}|${value}`;
    const t = seen.get(key);
    if (t) t.uses++;
    else seen.set(key, { name: String(value), kind, ref: String(value), values: { "": value }, uses: 1 });
  };
  const px2 = (v) => parseFloat(v) || 0;
  const colour = (v) => {
    const c = colourOf(v);
    if (c && c[3] > 0) add("colour", hexOf(c));
  };
  const root = document.getElementById("storybook-root") ?? document.body;
  let n = 0;
  for (const el of Array.from(root.querySelectorAll("*"))) {
    if (++n > MAX_ELEMENTS) break;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const s = getComputedStyle(el);
    if (s.visibility === "hidden" || s.display === "none") continue;
    const text = Array.from(el.childNodes).some((c) => c.nodeType === 3 && c.textContent?.trim());
    if (text) {
      colour(s.color);
      add("fontSize", px2(s.fontSize));
      add("fontWeight", Number(s.fontWeight) || 400);
      add("fontFamily", s.fontFamily);
      if (s.lineHeight !== "normal") add("lineHeight", px2(s.lineHeight));
    }
    colour(s.backgroundColor);
    for (const side of ["Top", "Right", "Bottom", "Left"])
      if (px2(s.getPropertyValue(`border-${side.toLowerCase()}-width`)) > 0) colour(s.getPropertyValue(`border-${side.toLowerCase()}-color`));
    for (const p of ["padding-top", "padding-right", "padding-bottom", "padding-left", "margin-top", "margin-right", "margin-bottom", "margin-left", "row-gap", "column-gap"]) {
      const v = px2(s.getPropertyValue(p));
      if (v > 0) add("space", v);
    }
    const radius = px2(s.borderTopLeftRadius);
    if (radius > 0) add("radius", radius);
    if (s.boxShadow && s.boxShadow !== "none") add("shadow", s.boxShadow);
  }
  return [...seen.values()];
};
var readProbe = (kind, probe, css) => {
  probe.removeAttribute("style");
  probe.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;inset-block-start:0;inset-inline-start:0";
  const s = getComputedStyle(probe);
  if (kind === "colour") {
    probe.style.backgroundColor = css;
    const c = colourOf(s.backgroundColor);
    return c && c[3] > 0 ? hexOf(c) : null;
  }
  if (kind === "fontWeight") {
    probe.style.fontWeight = css;
    return Number(s.fontWeight) || null;
  }
  if (kind === "fontSize") {
    probe.style.fontSize = css;
    return parseFloat(s.fontSize) || null;
  }
  probe.style.maxWidth = css;
  return s.maxWidth === "none" ? null : parseFloat(s.maxWidth);
};
var themeTokens = (theme) => {
  const byName = new Map(theme.vars.map((v) => [v.name, v.value]));
  const expand = (v, depth = 0) => depth > 10 ? v : v.replace(/var\(\s*(--[\w-]+)\s*\)/g, (m, n) => byName.has(n) ? expand(byName.get(n) ?? "", depth + 1) : m);
  const probe = document.createElement("div");
  probe.setAttribute("data-design-kit-ui", "probe");
  (document.getElementById("storybook-root") ?? document.body).append(probe);
  try {
    return theme.vars.flatMap((v) => {
      const g = groupOf(v.name);
      if (!g) return [];
      const css = expand(v.value);
      const value = readProbe(g.kind, probe, css);
      return value === null ? [] : [{ name: v.name.slice(2), kind: g.kind, ref: `var(${v.name})`, values: { "": value }, group: g.group, role: isRole(v.value), css }];
    });
  } finally {
    probe.remove();
  }
};
var readSystem = (storyTokens) => {
  const head = globalThis[CONFIG_KEY];
  const note = head && "error" in head ? head.error : void 0;
  const px2 = rootPx();
  unset = [];
  if (head && "vars" in head) {
    const tokens = themeTokens(head);
    if (tokens.length) return { source: head.source, from: head.from, themes: [], tokens };
  }
  if (head && "rules" in head) {
    const byTheme = {};
    for (const r2 of head.rules) {
      const theme = themeOf(r2.selector, r2.dark);
      if (theme !== null) Object.assign(byTheme[theme] ??= {}, r2.vars);
    }
    const r = readVars(byTheme, px2);
    if (r.tokens.length) return { source: "css", from: head.from, ...r };
  }
  if (head && "sets" in head) {
    const r = readFiles(head, px2);
    if (r.tokens.length) return { source: head.source, from: head.from, ...r };
  }
  if (isObj2(storyTokens)) {
    const r = readFiles({ sets: { "": storyTokens }, themes: [] }, px2);
    if (r.tokens.length) return { source: "story", from: "", ...r, note };
  }
  const vars = readVars(cssVars(), px2);
  if (vars.tokens.length >= 3) return { source: "css", from: "", ...vars, note };
  unset = [];
  const used = house();
  return { source: "house", from: "", themes: [], tokens: used, used, note };
};

// src/design-system/check.ts
var SAME_DE = 1;
var NEAR_DE = 5;
var NEAR_PX = 2;
var SAME_PX = 0.5;
var SAME_ALPHA = 0.02;
var valuesOf = (t) => Object.values(t.values);
var known = /* @__PURE__ */ new WeakMap();
var matchColour = (tokens, value) => {
  const seen = known.get(tokens) ?? /* @__PURE__ */ new Map();
  known.set(tokens, seen);
  const m = seen.get(value) ?? compare(tokens, value);
  seen.set(value, m);
  return m;
};
var compare = (tokens, value) => {
  const c = colourOf(value);
  if (!c) return { level: "ok" };
  let best = null;
  for (const t of tokens) {
    if (t.kind !== "colour") continue;
    for (const v of valuesOf(t)) {
      const k = colourOf(String(v));
      if (!k || Math.abs(k[3] - c[3]) > SAME_ALPHA) continue;
      const d = deltaE([c[0], c[1], c[2]], [k[0], k[1], k[2]]);
      if (!best || d < best.d) best = { t, v: String(v), d };
    }
  }
  if (!best) {
    for (const t of tokens)
      if (t.kind === "colour")
        for (const v of valuesOf(t)) {
          const k = colourOf(String(v));
          if (!k) continue;
          const d = deltaE([c[0], c[1], c[2]], [k[0], k[1], k[2]]) + Math.abs(k[3] - c[3]) * 100;
          if (!best || d < best.d) best = { t, v: String(v), d };
        }
  }
  if (!best) return { level: "ok" };
  const level = best.d < SAME_DE ? "ok" : best.d <= NEAR_DE ? "near" : "off";
  return { level, token: best.t, tokenValue: best.v };
};
var matchNumber = (tokens, kind, n, opts = {}) => {
  const unit = kind === "space" && tokens.find((t) => t.ref === "var(--spacing)")?.values[""];
  if (typeof unit === "number" && unit > 0 && Math.abs(n / unit * 2 - Math.round(n / unit * 2)) < 0.01) return { level: "ok" };
  let best = null;
  for (const t of tokens) {
    if (t.kind !== kind) continue;
    for (const v of valuesOf(t)) {
      if (typeof v !== "number") continue;
      const d = Math.abs(v - n);
      if (!best || d < best.d || d === best.d && t.name.length < best.t.name.length) best = { t, v, d };
    }
  }
  if (!best) return { level: "ok" };
  const level = best.d <= SAME_PX ? "ok" : !opts.exactOnly && best.d <= NEAR_PX ? "near" : "off";
  return { level, token: best.t, tokenValue: best.v };
};
var matchLineHeight = (tokens, px2, fontPx) => {
  const asPx = tokens.filter((t) => t.kind === "lineHeight").map((t) => ({ ...t, values: Object.fromEntries(Object.entries(t.values).map(([k, v]) => [k, typeof v === "number" && v < 4 ? Math.round(v * fontPx * 100) / 100 : v])) }));
  return matchNumber(asPx, "lineHeight", px2);
};
var firstFamily = (f) => (f.split(",")[0] ?? "").trim().replace(/^["']|["']$/g, "").toLowerCase();
var matchFamily = (tokens, family) => {
  const fams = tokens.filter((t) => t.kind === "fontFamily");
  if (!fams.length) return { level: "ok" };
  const mine = firstFamily(family);
  const hit = fams.find((t) => valuesOf(t).some((v) => firstFamily(String(v)) === mine));
  return hit ? { level: "ok", token: hit, tokenValue: valuesOf(hit)[0] } : { level: "off", token: fams[0], tokenValue: valuesOf(fams[0])[0] };
};
var themesWhereDifferent = (t, value) => {
  const same = (v) => typeof value === "number" ? v === value : String(v).toLowerCase() === String(value).toLowerCase();
  return Object.entries(t.values).filter(([theme, v]) => theme && !same(v)).map(([theme]) => theme);
};
var kindsIn = (tokens) => new Set(tokens.map((t) => t.kind));

// src/products/design-check/shared.ts
var LEVELS = ["broken", "off", "near", "theme"];
var EVT_SHOW = `${"storybook-design-kit"}/design-check/show`;
var EVT_OPEN = `${"storybook-design-kit"}/design-check/open`;
var EVT_CLOSE = `${"storybook-design-kit"}/design-check/close`;
var EVT_SYSTEM = `${"storybook-design-kit"}/design-check/system`;

// src/kit-ui/parts.ts
var KIT_PARTS = "[data-design-kit-ui], [data-dk-a11y], [data-dk-pick], [data-dk-content], [data-kit-layout-guides], [data-kit-sizes-overlay], [data-kit-edit-typing]";

// src/kit-ui/react.ts
var fiberOf = (el) => {
  try {
    const key = Object.keys(el).find((k) => k.startsWith("__reactFiber$"));
    return key ? el[key] ?? null : null;
  } catch {
    return null;
  }
};
var FRAME = /\((?:https?:\/\/[^/\s)]+)?(\/[^\s?):]+)(?:\?[^\s:)]*)?:\d+:\d+\)|at (?:https?:\/\/[^/\s]+)?(\/[^\s?:]+)(?:\?[^\s:]*)?:\d+:\d+$/;
var NOT_OURS = /node_modules|\/@fs\/|react-dom|react\.development|jsx-dev-runtime|\.vite\/deps/;
var fileOfFiber = (f, skip = NOT_OURS) => {
  const stack = f._debugStack?.stack;
  if (typeof stack === "string")
    for (const line of stack.split("\n").slice(1)) {
      const m = FRAME.exec(line.trim());
      const file = m?.[1] ?? m?.[2] ?? "";
      if (file && !skip.test(file)) return file;
    }
  return f._debugSource?.fileName ?? "";
};
var frameOf = (root) => {
  const out = /* @__PURE__ */ new Set();
  for (let el = root.firstElementChild; el && el.parentElement?.childElementCount === 1 && el.childElementCount === 1; el = el.firstElementChild) {
    const fiber = fiberOf(el);
    if (!fiber || !/\.stories\.|\/\.storybook[\w-]*\//.test(fileOfFiber(fiber))) break;
    out.add(el);
  }
  return out;
};

// src/design-system/rules.ts
var MAX_MATCHES = 15e4;
var SHORT = {
  color: ["color"],
  "background-color": ["background-color", "background"],
  "font-size": ["font-size", "font"],
  "line-height": ["line-height", "font"],
  "font-weight": ["font-weight", "font"],
  "font-family": ["font-family", "font"],
  "row-gap": ["row-gap", "gap"],
  "column-gap": ["column-gap", "gap"],
  "border-top-left-radius": ["border-top-left-radius", "border-radius"]
};
for (const side of ["top", "right", "bottom", "left"]) {
  const axis = side === "top" || side === "bottom" ? "block" : "inline";
  const at = side === "top" || side === "left" ? "start" : "end";
  SHORT[`padding-${side}`] = [`padding-${side}`, `padding-${axis}-${at}`, `padding-${axis}`, "padding"];
  SHORT[`margin-${side}`] = [`margin-${side}`, `margin-${axis}-${at}`, `margin-${axis}`, "margin"];
  SHORT[`border-${side}-color`] = [`border-${side}-color`, `border-${side}`, "border-color", "border"];
}
var WANTED = new Set(Object.values(SHORT).flat());
var SHORTHANDS = [...WANTED].filter((p) => /^(background|font|gap|border-radius|border|border-color|(padding|margin)(-(block|inline))?|border-(top|right|bottom|left))$/.test(p));
var INHERITED = /* @__PURE__ */ new Set(["color", "font-size", "line-height", "font-weight", "font-family"]);
var readRules = () => {
  const byProp = /* @__PURE__ */ new Map();
  let order = 0;
  const layers = /* @__PURE__ */ new Map();
  const layerOf = (name) => layers.get(name) ?? (layers.set(name, layers.size), layers.size - 1);
  const walk = (list, layer2 = Infinity, names = "") => {
    for (const r of Array.from(list)) {
      if (r instanceof CSSLayerStatementRule) r.nameList.forEach((n) => layerOf(names + n));
      else if (r instanceof CSSLayerBlockRule) walk(r.cssRules, layerOf(names + r.name), `${names}${r.name}.`);
      else if (r instanceof CSSMediaRule && !matchMedia(r.conditionText).matches) continue;
      else if (r instanceof CSSStyleRule) {
        order++;
        for (let i = 0; i < r.style.length; i++) {
          const prop = r.style[i] ?? "";
          const value = r.style.getPropertyValue(prop);
          if (!WANTED.has(prop) || !value) continue;
          const d = { sel: r.selectorText, value, important: r.style.getPropertyPriority(prop) === "important", layer: layer2, order, sheet: r.parentStyleSheet };
          (byProp.get(prop) ?? byProp.set(prop, []).get(prop))?.push(d);
        }
        for (const short of SHORTHANDS) {
          const v = r.style.getPropertyValue(short);
          if (v) (byProp.get(short) ?? byProp.set(short, []).get(short))?.push({ sel: r.selectorText, value: v, important: r.style.getPropertyPriority(short) === "important", layer: layer2, order, sheet: r.parentStyleSheet });
        }
      } else if ("cssRules" in r) walk(r.cssRules, layer2, names);
    }
  };
  for (const sheet of pageSheets()) walk(sheet.cssRules);
  return { byProp, budget: MAX_MATCHES };
};
var weights = /* @__PURE__ */ new Map();
var weightOf = (part2) => {
  const hit = weights.get(part2);
  if (hit !== void 0) return hit;
  const s = part2.replace(/:where\((?:[^()]|\([^()]*\))*\)/g, "").replace(/:(is|not|has)\(/g, " ");
  const n = (re) => (s.match(re) ?? []).length;
  const w = n(/#[\w-]/g) * 1e6 + (n(/\.[\w-]|\[/g) + n(/(^|[^:]):[\w-]/g)) * 1e3 + n(/(^|[\s>+~(])[a-z]/gi) + n(/::[\w-]/g);
  weights.set(part2, w);
  return w;
};
var strength = (el, sel) => {
  const parts = sel.split(/,(?![^()]*\))/);
  return parts.length === 1 ? weightOf(sel) : Math.max(...parts.filter((p) => el.matches(p)).map(weightOf));
};
var winning = (el, prop, rules) => {
  const style = el.style;
  for (const p of SHORT[prop] ?? [prop]) if (style?.getPropertyValue(p)) return "inline";
  let best = null;
  let held = 0;
  for (const p of SHORT[prop] ?? [prop])
    for (const d of rules.byProp.get(p) ?? []) {
      if (best?.important && !d.important) continue;
      if (rules.budget-- <= 0) return null;
      try {
        if (!el.matches(d.sel)) continue;
        const w = strength(el, d.sel);
        const wins = !best || d.important !== best.important ? !best || d.important : d.layer !== best.layer ? d.layer > best.layer !== d.important : w !== held ? w > held : d.order >= best.order;
        if (wins) [best, held] = [d, w];
      } catch {
      }
    }
  return best;
};
var declared = (el, prop, rules) => {
  const w = winning(el, prop, rules);
  if (w === "inline") {
    const style = el.style;
    for (const p of SHORT[prop] ?? [prop]) if (style.getPropertyValue(p)) return style.getPropertyValue(p);
    return null;
  }
  return w ? w.value : null;
};
var writtenAs = (el, prop, rules) => {
  for (let at = el; at; at = at.parentElement) {
    const v = declared(at, prop, rules);
    if (v !== null) return /var\(/.test(v) ? "token" : /^(inherit|currentcolor|initial|unset|revert)/i.test(v.trim()) ? null : "typed";
    if (!INHERITED.has(prop)) return null;
  }
  return null;
};

// src/products/design-check/scan.ts
var MAX_ELEMENTS2 = 3e3;
var px = (v) => parseFloat(v) || 0;
var isNotApp = (el) => Boolean(el.closest(KIT_PARTS));
var isAuto = (el, prop) => el.computedStyleMap?.().get(prop)?.toString() === "auto";
var scanScreen = (whole, root, rules) => {
  const sys = { ...whole, tokens: whole.tokens.filter((t) => !(t.kind === "space" && /icon/i.test(t.name))) };
  const kinds = kindsIn(sys.tokens);
  const groups = /* @__PURE__ */ new Map();
  const add = (el, level, prop, value, m, themes) => {
    const id = `${level}|${prop}|${value}`;
    const g = groups.get(id);
    if (g) {
      if (!g.els.includes(el)) g.els.push(el);
      return;
    }
    groups.set(id, {
      id,
      level,
      prop,
      value,
      // sizes read the way the value does (16px), weights and colours as they are
      ...m.token ? { token: m.token.name, tokenValue: typeof m.tokenValue === "number" && prop !== "fontWeight" ? `${Math.round(m.tokenValue * 100) / 100}px` : String(m.tokenValue ?? "") } : {},
      ...themes?.length ? { themes } : {},
      els: [el]
    });
  };
  const judge = (el, prop, css, value, m) => {
    if (m.level !== "ok") return add(el, m.level, prop, value, m);
    if (!rules || !m.token) return;
    const how = writtenAs(el, css, rules);
    if (how !== "typed") return;
    const themes = themesWhereDifferent(m.token, m.tokenValue ?? value);
    if (themes.length) add(el, "theme", prop, value, m, themes);
  };
  const colour = (el, prop, css, raw) => {
    const c = colourOf(raw);
    if (!c || c[3] === 0) return;
    const value = hexOf(c);
    judge(el, prop, css, value, matchColour(sys.tokens, value));
  };
  const size = (el, prop, css, kind, n, m) => {
    judge(el, prop, css, `${Math.round(n * 100) / 100}px`, m ?? matchNumber(sys.tokens, kind, n));
  };
  let count = 0;
  const frame = frameOf(root);
  for (const el of Array.from(root.querySelectorAll("*"))) {
    if (++count > MAX_ELEMENTS2) break;
    if (frame.has(el) || isNotApp(el) || el.closest("svg") !== null && el.tagName.toLowerCase() !== "svg") continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const s = getComputedStyle(el);
    if (s.visibility === "hidden" || s.display === "none" || s.opacity === "0") continue;
    if (el.tagName.toLowerCase() === "svg") {
      if (kinds.has("colour")) {
        const stroke = el.getAttribute("stroke");
        const fill = el.getAttribute("fill");
        if (stroke && stroke !== "none") colour(el, "icon", "stroke", s.stroke);
        else if (fill && fill !== "none") colour(el, "icon", "fill", s.fill);
      }
      continue;
    }
    const text = Array.from(el.childNodes).some((c) => c.nodeType === 3 && c.textContent?.trim());
    if (kinds.has("colour")) {
      if (text) colour(el, "text", "color", s.color);
      colour(el, "background", "background-color", s.backgroundColor);
      const seen = /* @__PURE__ */ new Set();
      for (const side of ["top", "right", "bottom", "left"])
        if (px(s.getPropertyValue(`border-${side}-width`)) > 0) {
          const v = s.getPropertyValue(`border-${side}-color`);
          if (!seen.has(v)) {
            seen.add(v);
            colour(el, "border", `border-${side}-color`, v);
          }
        }
    }
    if (kinds.has("space")) {
      for (const side of ["top", "right", "bottom", "left"]) {
        const v = px(s.getPropertyValue(`padding-${side}`));
        if (v <= 0) continue;
        const m = matchNumber(sys.tokens, "space", v);
        const withBorder = px(s.getPropertyValue(`border-${side}-width`));
        size(el, "padding", `padding-${side}`, "space", v, m.level !== "ok" && withBorder > 0 && matchNumber(sys.tokens, "space", v + withBorder).level === "ok" ? { level: "ok" } : m);
      }
      const ml = px(s.marginLeft);
      const mr = px(s.marginRight);
      const centred = ml > 0 && Math.abs(ml - mr) < 1;
      for (const side of ["top", "right", "bottom", "left"]) {
        if (centred && (side === "left" || side === "right")) continue;
        const v = px(s.getPropertyValue(`margin-${side}`));
        if (v > 0 && !isAuto(el, `margin-${side}`)) size(el, "margin", `margin-${side}`, "space", v);
      }
      if (/flex|grid/.test(s.display))
        for (const g of ["row-gap", "column-gap"]) {
          const v = px(s.getPropertyValue(g));
          if (v > 0) size(el, "gap", g, "space", v);
        }
    }
    if (kinds.has("radius") && !s.borderTopLeftRadius.includes("%")) {
      const v = px(s.borderTopLeftRadius);
      if (v > 0 && v < Math.min(r.width, r.height) / 2 - 1) size(el, "radius", "border-top-left-radius", "radius", v);
    }
    if (text) {
      const fs = px(s.fontSize);
      if (kinds.has("fontSize")) size(el, "fontSize", "font-size", "fontSize", fs);
      if (kinds.has("lineHeight") && s.lineHeight !== "normal") size(el, "lineHeight", "line-height", "lineHeight", px(s.lineHeight), matchLineHeight(sys.tokens, px(s.lineHeight), fs));
      if (kinds.has("fontWeight")) {
        const w = Number(s.fontWeight) || 400;
        judge(el, "fontWeight", "font-weight", String(w), matchNumber(sys.tokens, "fontWeight", w, { exactOnly: true }));
      }
      if (kinds.has("fontFamily")) judge(el, "fontFamily", "font-family", firstFamily(s.fontFamily), matchFamily(sys.tokens, s.fontFamily));
    }
  }
  return [...groups.values()];
};
var ICON_SETS = [
  [/(^|\s)lucide(\s|-|$)/, "Lucide"],
  [/(^|\s)feather(\s|-|$)/, "Feather"],
  [/(^|\s)tabler-icon/, "Tabler"],
  [/(^|\s)svg-inline--fa/, "Font Awesome"],
  [/MuiSvgIcon/, "Material"],
  [/(^|\s)bi(\s|-)/, "Bootstrap"],
  [/(^|\s)(ph|phosphor)(\s|-)/, "Phosphor"],
  [/(^|\s)remixicon|(^|\s)ri-/, "Remix"],
  [/(^|\s)iconify/, "Iconify"]
];
var iconSetOf = (el) => {
  const cls = `${el.getAttribute("class") ?? ""} ${el.parentElement?.getAttribute("class") ?? ""}`;
  if (el.tagName.toLowerCase() !== "svg") return /material-(symbols|icons)/.test(el.getAttribute("class") ?? "") ? "Material" : null;
  for (const [re, name] of ICON_SETS) if (re.test(cls)) return name;
  return null;
};
var iconIssues = (sys, root) => {
  const sets = /* @__PURE__ */ new Map();
  const sizes = sys.tokens.filter((t) => t.kind === "space" && /icon/i.test(t.name));
  const out = [];
  const bySize = /* @__PURE__ */ new Map();
  for (const el of Array.from(root.querySelectorAll("svg, .material-symbols-outlined, .material-icons, .material-symbols-rounded"))) {
    if (isNotApp(el) || el.parentElement?.closest("svg")) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8 || r.width > 96 || Math.abs(r.width - r.height) > 2) continue;
    const set = iconSetOf(el);
    if (set) (sets.get(set) ?? sets.set(set, []).get(set))?.push(el);
    if (sizes.length) {
      const m = matchNumber(sizes, "space", Math.round(r.width));
      if (m.level !== "ok") {
        const value = `${Math.round(r.width)}px`;
        const id = `${m.level}|iconSize|${value}`;
        const g = bySize.get(id) ?? { id, level: m.level, prop: "iconSize", value, token: m.token?.name, tokenValue: `${m.tokenValue}px`, els: [] };
        g.els.push(el);
        bySize.set(id, g);
      }
    }
  }
  if (sets.size > 1) {
    const ranked = [...sets.entries()].sort((a, b) => b[1].length - a[1].length);
    const [main] = ranked[0];
    for (const [name, els] of ranked.slice(1))
      out.push({ id: `off|iconSet|${name}`, level: "off", prop: "iconSet", value: name, token: main, tokenValue: String((sets.get(main) ?? []).length), els });
  }
  return [...out, ...bySize.values()];
};
var STATE = /:(hover|focus-visible|focus-within|focus|active)\b/g;
var STATE_PROPS = ["color", "background-color", "background", "border-color", "border-top-color", "border-bottom-color", "outline-color", "fill", "stroke"];
var PROP_OF = { color: "text", "background-color": "background", background: "background", "outline-color": "border", fill: "icon", stroke: "icon" };
var stateIssues = (sys, root, cssSystem) => {
  if (!sys.tokens.some((t) => t.kind === "colour")) return [];
  const groups = /* @__PURE__ */ new Map();
  let budget = MAX_MATCHES / 3;
  const walk = (list) => {
    for (const r of Array.from(list)) {
      if (r instanceof CSSStyleRule) {
        if (!/:(hover|focus|active)/.test(r.selectorText) || /data-kit|data-testid|#storybook|\.sb-/.test(r.selectorText)) continue;
        const decls = STATE_PROPS.map((p) => [p, r.style.getPropertyValue(p)]).filter(([, v]) => v);
        if (!decls.length) continue;
        for (const part2 of r.selectorText.split(",")) {
          const states = [...part2.matchAll(STATE)].map((m) => (m[1] ?? "").replace(/-.*/, ""));
          if (!states.length) continue;
          const state = states[0] === "active" ? "pressed" : states[0];
          const base = part2.replace(STATE, "").replace(/:not\(\s*\)/g, "").trim() || "*";
          let els = [];
          try {
            if (budget-- <= 0) return;
            els = Array.from(root.querySelectorAll(base)).filter((e) => !isNotApp(e)).slice(0, 40);
          } catch {
            continue;
          }
          if (!els.length) continue;
          for (const [prop, raw] of decls) {
            if (/var\(/.test(raw) || /^(inherit|currentcolor|transparent|initial|unset|none)$/i.test(raw.trim())) continue;
            const colourText = prop === "background" ? raw.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)|oklch\([^)]*\)/i)?.[0] ?? "" : raw;
            const c = colourOf(colourText);
            if (!c || c[3] === 0) continue;
            const value = hexOf(c);
            const m = matchColour(sys.tokens, value);
            const level = m.level !== "ok" ? m.level : cssSystem && m.token ? themesWhereDifferent(m.token, m.tokenValue ?? value).length ? "theme" : null : null;
            if (!level) continue;
            const where = PROP_OF[prop] ?? "border";
            const id = `${level}|${state}|${where}|${value}`;
            const g = groups.get(id) ?? {
              id,
              level,
              prop: where,
              state,
              value,
              ...m.token ? { token: m.token.name, tokenValue: String(m.tokenValue ?? "") } : {},
              ...level === "theme" && m.token ? { themes: themesWhereDifferent(m.token, m.tokenValue ?? value) } : {},
              els: []
            };
            for (const e of els) if (!g.els.includes(e)) g.els.push(e);
            groups.set(id, g);
          }
        }
      } else if ("cssRules" in r) walk(r.cssRules);
    }
  };
  for (const sheet of pageSheets()) walk(sheet.cssRules);
  return [...groups.values()];
};
var isComponent = (f) => f.prop === "copy" || f.prop === "look" || f.prop === "drawn";
var ordered = (found2) => [...found2].sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || Number(isComponent(b)) - Number(isComponent(a)) || b.els.length - a.els.length || a.id.localeCompare(b.id)).map((f, i) => ({ ...f, n: i + 1, count: f.els.length }));

// src/products/design-check/components.ts
var MAX_FIBERS = 2e4;
var LIBRARY = /node_modules|\/\.vite[\w-]*\/|\/deps\/|react-dom|react\.development|jsx-dev-runtime/;
var NOT_APP = /\.stories\.|\/\.storybook[\w-]*\//;
var BASIC = /^(Text|Box|Block|Flex|Grid|Container|Column|Row|[XYZHV]?Stack|Spacer|Pressable|Separator|Divider|Line|Slot|Paragraph|Heading|Label|Link|Fragment)$|(View|Image|Icon|Provider)$/;
var LOOK = /^(background(Color|Image)?|bg|border(Top|Bottom|Left|Right)?Color|border(TopLeft|TopRight|BottomLeft|BottomRight|Top|Bottom)?Radius)$/;
var LOOK_CLASS = /^(?:[\w-]+:)*!?(bg|rounded)(-|$)/;
var isType = (v) => typeof v === "function" || typeof v === "object" && v !== null && "$$typeof" in v;
var nameOf = (t) => {
  const c = t;
  return c?.displayName || (typeof t === "function" ? c?.name : "") || (c?.type ? nameOf(c.type) : c?.render ? nameOf(c.render) : "") || "";
};
var systemOf = (exported) => {
  const out = /* @__PURE__ */ new Map();
  const add = (v, name) => {
    if (!out.has(v)) out.set(v, name);
  };
  for (const [name, v] of Object.entries(exported)) {
    if (!/^[A-Z]/.test(name) || !v || typeof v !== "function" && typeof v !== "object") continue;
    if (isType(v)) add(v, name);
    for (const [part2, p] of Object.entries(v)) if (/^[A-Z]/.test(part2) && isType(p)) add(p, `${name}.${part2}`);
  }
  return out;
};
var each = (top, see) => {
  const todo = [top];
  for (let n = 0; todo.length && n < MAX_FIBERS; n++) {
    const f = todo.pop();
    if (see(f)) return true;
    if (f !== top && f.sibling) todo.push(f.sibling);
    if (f.child) todo.push(f.child);
  }
  return false;
};
var changedLook = (props) => {
  const style = [props.style].flat(3).filter((s) => s && typeof s === "object");
  const set = [props, ...style].flatMap((o) => Object.keys(o).filter((k) => o[k] != null && LOOK.test(k)));
  if (style.some((s) => s.color != null)) set.push("color");
  const classes = typeof props.className === "string" ? props.className.split(/\s+/).filter((c) => LOOK_CLASS.test(c)) : [];
  return [.../* @__PURE__ */ new Set([...set, ...classes])];
};
var componentHits = (top, system) => {
  const names = /* @__PURE__ */ new Set([...system.values()]);
  const systemName = (f) => system.get(f.elementType) ?? system.get(f.type);
  const insideSystem = (f) => {
    for (let o = f._debugOwner, i = 0; o && i < 60; o = o._debugOwner, i++) if (systemName(o)) return true;
    return false;
  };
  const fileOf = (f) => {
    const file = fileOfFiber(f, LIBRARY);
    return NOT_APP.test(file) ? "" : file;
  };
  const madeIn = (f) => {
    let file = "";
    each(f, (c) => {
      if (c !== f && c._debugOwner && (c._debugOwner === f || c._debugOwner === f.alternate)) file = fileOf(c);
      return Boolean(file);
    });
    return file;
  };
  const out = [];
  each(top, (f) => {
    const type = f.elementType ?? f.type;
    const plain = typeof type === "string" ? type : BASIC.test(systemName(f) ?? "") ? systemName(f) : "";
    if (plain && !/Text|Icon|Image|Label|Heading|Paragraph|Provider|^(svg|img|span|p|h\d|input|textarea|select)$/.test(plain)) {
      const file2 = fileOf(f);
      if (file2 && !insideSystem(f)) out.push({ prop: "drawn", name: plain, file: file2, what: "", fiber: f });
      return;
    }
    if (!isType(type)) return;
    const own = systemName(f);
    const name = own ?? nameOf(type);
    if (!name || BASIC.test(name) || !own && !names.has(name)) return;
    const file = fileOf(f);
    if (!file || insideSystem(f)) return;
    if (own) {
      const what = changedLook(f.memoizedProps ?? {});
      if (what.length) out.push({ prop: "look", name, file, what: what.join(", "), fiber: f });
      return;
    }
    const made = madeIn(f);
    if (made && !each(f, (c) => systemName(c) === name)) out.push({ prop: "copy", name, file: made, what: "", fiber: f });
  });
  const copies = new Set(out.filter((h) => h.prop === "copy").map((h) => h.fiber));
  const inCopy = (f) => Boolean(f._debugOwner && (copies.has(f._debugOwner) || f._debugOwner.alternate && copies.has(f._debugOwner.alternate)));
  return out.filter((h) => h.prop !== "drawn" || !inCopy(h.fiber));
};

// src/kit-ui/issues.ts
var addIssueCheck = (check) => {
  const page = globalThis;
  (page.__designKitIssues ??= []).push(check);
};

// src/products/design-check/words.ts
var W = {
  title: "Off the design system",
  system: "Compared with",
  source: {
    option: "",
    file: "",
    tailwind: "Tailwind config",
    story: "Story settings",
    css: "CSS variables",
    house: "This screen"
  },
  reading: "Reading\u2026",
  outline: "Outline issues on the screen",
  noIssues: "Everything on this screen is from the design system.",
  /** No system: nothing close to a value the screen uses more. */
  noSlips: "No value here is a slip off the ones this screen uses most.",
  /** No system: a value close to one the screen uses much more. */
  houseNear: "Almost a common value",
  iconSet: "Another icon set",
  seeAll: "See all",
  seeFewer: "See fewer",
  levels: {
    broken: "Broken link",
    off: "Not in the design system",
    near: "Almost a token",
    theme: "Won't follow the theme"
  },
  props: {
    copy: "Component",
    look: "Look",
    drawn: "Component",
    token: "Token",
    icon: "Icon colour",
    iconSet: "Icon set",
    iconSize: "Icon size",
    text: "Text colour",
    background: "Background",
    border: "Border",
    padding: "Padding",
    margin: "Margin",
    gap: "Gap",
    radius: "Corner radius",
    fontSize: "Text size",
    lineHeight: "Line height",
    fontWeight: "Font weight",
    fontFamily: "Font"
  },
  /** An issue's title. */
  name: (i) => i.prop === "copy" ? `Copy of ${i.value}` : i.prop === "look" ? `${i.value} with a changed look` : i.prop === "drawn" ? i.value === "button" ? "Button drawn by hand" : "Box drawn by hand" : i.prop === "iconSet" ? W.iconSet : i.common ? W.houseNear : W.levels[i.level],
  /** The line under an issue's title: where, the value, and the token it is or is closest to. */
  detail: (i) => {
    if (i.level === "broken") return `The CSS uses var(--${i.to}), which is set nowhere: what it styles is dropped`;
    if (i.prop === "copy") return `Made in ${i.token}. The design system has its own ${i.value}`;
    if (i.prop === "look") return `${i.tokenValue} set in ${i.token}`;
    if (i.prop === "drawn") return `In ${i.token}, not a design system component`;
    if (i.prop === "iconSet") return `Icons from ${i.value} next to ${i.tokenValue} from ${i.token}: one icon set per app`;
    const where = `${i.state ? `${W.states[i.state] ?? i.state} ${W.props[i.prop].toLowerCase()}` : W.props[i.prop]} ${i.value}`;
    if (i.common) return `${where}. Used more on this screen: ${i.tokenValue} (${i.common} places)`;
    const tok = i.token ? `${i.token}${i.tokenValue && i.tokenValue !== i.value ? ` (${i.tokenValue})` : ""}` : "";
    if (i.level === "off") return tok ? `${where}. Nearest: ${tok}` : where;
    if (i.level === "near") return `${where}. The token is ${tok}`;
    return `${where} is ${tok}, typed by hand: stays the same in ${(i.themes ?? []).map(W.themeName).join(", ")}`;
  },
  states: { hover: "Hover", focus: "Focus", pressed: "Pressed" },
  times: (n) => n > 1 ? `${n} places` : "",
  /** A theme's name as people say it: 'high-contrast' -> 'High contrast', '' -> 'Default'. */
  themeName: (t) => t ? (t.charAt(0).toUpperCase() + t.slice(1)).replace(/[-_]+/g, " ") : "Default"
};

// src/kit-ui/sizes.ts
var TEXT = { tiny: 11, small: 12, body: 13, title: 14, map: 18, page: 22, board: 28 };
var SPACE = { hair: 2, tiny: 4, small: 6, medium: 8, row: 10, card: 12, large: 16, section: 24, page: 48 };

// src/kit-ui/font.ts
var FAMILY = "Design Kit Sans";
var SCREEN_FONT = `"${FAMILY}", system-ui, sans-serif`;
if (typeof document !== "undefined" && document.fonts && ![...document.fonts].some((f) => f.family.includes(FAMILY)))
  for (const [weight, file] of [["400", "regular"], ["700", "bold"]])
    document.fonts.add(new FontFace(FAMILY, `url(./sb-common-assets/nunito-sans-${file}.woff2)`, { weight }));

// src/products/design-check/preview.ts
var open = false;
var story = { id: "" };
var MARK = "data-design-kit-ui";
var H = 18;
var layer = null;
var found = [];
var show = { outline: false, pick: null };
var clearMarks = () => {
  layer?.remove();
  layer = null;
};
var drawMarks = () => {
  clearMarks();
  if (!open) return;
  const picked = show.outline ? found : show.pick ? found.filter((f) => f.id === show.pick) : [];
  if (!picked.length) return;
  const isPicked = (n) => !show.pick || found.find((f) => f.id === show.pick)?.n === n;
  const c = KIT.design;
  const on = document.createElement("div");
  on.setAttribute(MARK, "design-check");
  Object.assign(on.style, { position: "absolute", inset: "0", pointerEvents: "none" });
  const first = /* @__PURE__ */ new Map();
  const chosen = show.pick ? found.find((f) => f.id === show.pick) : void 0;
  for (const el of chosen?.els ?? []) first.set(el, chosen?.n ?? 0);
  for (const f of picked) for (const el of f.els) if (!first.has(el)) first.set(el, f.n);
  const sx = window.scrollX;
  const sy = window.scrollY;
  const maxX = sx + document.documentElement.clientWidth;
  const tags = [];
  for (const [el, n] of first) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const box = document.createElement("div");
    Object.assign(box.style, {
      position: "absolute",
      left: `${r.left + sx}px`,
      top: `${r.top + sy}px`,
      width: `${r.width}px`,
      height: `${r.height}px`,
      outline: `2px solid ${c.issue}`,
      outlineOffset: "1px",
      zIndex: "2147483646"
    });
    const tag = document.createElement("div");
    tag.textContent = String(n);
    const w = 8 + String(n).length * 8;
    let x = Math.min(maxX - w - 4, r.right + sx - w + 4);
    let y = Math.max(sy + 4, r.top + sy - H / 2);
    for (let i = 0; i < 6 && tags.some((o) => x < o.r && x + w > o.l && y < o.b && y + H > o.t); i++) y += H + 2;
    tags.push({ l: x, t: y, r: x + w, b: y + H });
    x = Math.max(sx + 4, x);
    Object.assign(tag.style, {
      position: "absolute",
      left: `${x}px`,
      top: `${y}px`,
      minWidth: `${w}px`,
      height: `${H}px`,
      boxSizing: "border-box",
      padding: `0 ${SPACE.tiny}px`,
      background: c.issue,
      boxShadow: `0 0 0 1.5px ${c.issueText}`,
      color: c.issueText,
      font: `700 ${TEXT.tiny}px/${H}px ${SCREEN_FONT}`,
      textAlign: "center",
      zIndex: "2147483647"
    });
    if (!isPicked(n)) {
      box.style.opacity = "0.25";
      tag.style.opacity = "0.25";
    }
    on.append(box, tag);
  }
  document.body.append(on);
  layer = on;
};
var brokenIssues = (root) => {
  const byName = /* @__PURE__ */ new Map();
  for (const { name, sel } of unsetUses())
    try {
      for (const el of root.querySelectorAll(sel))
        if (!getComputedStyle(el).getPropertyValue(name)) (byName.get(name) ?? byName.set(name, /* @__PURE__ */ new Set()).get(name))?.add(el);
    } catch {
    }
  return [...byName].map(([name, els]) => ({ id: `broken|css|${name}`, level: "broken", prop: "token", value: "", to: name.replace(/^--/, ""), els: [...els].slice(0, 60) }));
};
var houseIssues = (used, root) => {
  const common = commonValues(used);
  if (!common.length) return [];
  const usesOf = new Map(common.map((c) => [`${c.kind}|${c.name}`, c.uses]));
  return scanScreen({ source: "house", from: "", themes: [], tokens: common }, root, null).filter((f) => f.level === "near").flatMap((f) => {
    const kind = KIND_OF[f.prop];
    const uses = usesOf.get(`${kind}|${f.token}`) ?? 0;
    return uses && f.els.length <= uses * RARE_SHARE ? [{ ...f, common: uses }] : [];
  });
};
var KIND_OF = { icon: "colour", text: "colour", background: "colour", border: "colour", padding: "space", margin: "space", gap: "space", radius: "radius", fontSize: "fontSize", lineHeight: "lineHeight", fontWeight: "fontWeight", fontFamily: "fontFamily" };
var elementOf = (f) => {
  for (let c = f; c; c = c.child) if (c.stateNode instanceof Element) return c.stateNode;
  return null;
};
var shortFile = (file) => file.split("/").slice(-2).join("/");
var isDrawn = (el) => {
  const s = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  if (!el.textContent?.trim() || r.height < 32 || r.width < 80 || parseFloat(s.borderTopLeftRadius) < 4) return null;
  if (r.width >= innerWidth * 0.95 && r.height >= innerHeight * 0.8) return null;
  const filled = !/^(transparent|rgba\(.*, 0\))$/.test(s.backgroundColor);
  if (!filled && parseFloat(s.borderTopWidth) < 1 && s.boxShadow === "none") return null;
  return el.matches("button, [role=button], a[href]") ? "button" : "box";
};
var componentIssues = (root) => {
  if (typeof story.components !== "function") return [];
  const first = [...root.querySelectorAll("*")].map(fiberOf).find(Boolean);
  let top = first;
  while (top?.return) top = top.return;
  const now = top?.stateNode?.current ?? top;
  if (!now) return [];
  const groups = /* @__PURE__ */ new Map();
  for (const h of componentHits(now, systemOf(story.components()))) {
    const el = elementOf(h.fiber);
    const r = el?.getBoundingClientRect();
    if (!el || !r?.width || !r.height || el.closest(KIT_PARTS)) continue;
    const drawn = h.prop === "drawn" ? isDrawn(el) : null;
    if (h.prop === "drawn" && !drawn) continue;
    if (h.prop === "look" && r.width >= innerWidth * 0.95 && r.height >= innerHeight * 0.8) continue;
    const value = drawn ?? h.name;
    const id = `off|${h.prop}|${value}|${h.file}|${h.what}`;
    const g = groups.get(id) ?? { id, level: "off", prop: h.prop, value, token: shortFile(h.file), tokenValue: h.what, els: [] };
    if (!g.els.includes(el)) g.els.push(el);
    groups.set(id, g);
  }
  return [...groups.values()];
};
var send = () => {
  if (!open) return;
  const r = readSystem(story.tokens);
  const root = document.getElementById("storybook-root") ?? document.body;
  found = ordered([
    ...componentIssues(root),
    ...iconIssues(r, root),
    ...r.source === "house" ? houseIssues(r.used ?? [], root) : [...scanScreen(r, root, r.source === "css" ? readRules() : null), ...stateIssues(r, root, r.source === "css"), ...brokenIssues(root)]
  ]);
  const issues = found.map(({ els: _els, ...i }) => i);
  const summary = { storyId: story.id, source: r.source, from: r.from, issues, ...r.note ? { note: r.note } : {} };
  addons.getChannel().emit(EVT_SYSTEM, summary);
  drawMarks();
};
var timer;
var later = (ms = 400) => {
  clearTimeout(timer);
  timer = setTimeout(send, ms);
};
var watcher = new MutationObserver(() => open && later());
var watch = (on) => {
  watcher.disconnect();
  if (!on) return;
  const root = document.getElementById("storybook-root");
  if (root) watcher.observe(root, { attributes: true, attributeFilter: ["class", "style"], subtree: true, childList: true, characterData: true });
  for (const el of [document.documentElement, document.body]) watcher.observe(el, { attributes: true, attributeFilter: ["class", "style", "data-theme", "data-mode", "data-kit-mode"] });
};
addEventListener("resize", () => open && drawMarks());
addEventListener("scroll", () => open && drawMarks(), true);
var listening = false;
var listen = () => {
  if (listening) return;
  try {
    const channel = addons.getChannel();
    channel.on(EVT_OPEN, () => {
      open = true;
      watch(true);
      requestAnimationFrame(send);
    });
    channel.on(EVT_CLOSE, () => {
      open = false;
      watch(false);
      clearMarks();
    });
    channel.on(EVT_SHOW, (s) => {
      show = { outline: Boolean(s?.outline), pick: s?.pick ?? null };
      drawMarks();
    });
    channel.on(STORY_RENDERED, () => open && later(300));
    addIssueCheck(
      () => new Promise((done) => {
        channel.once(EVT_SYSTEM, (s) => done(s.issues.map((i) => W.levels[i.level])));
        channel.emit(EVT_OPEN);
      })
    );
    listening = true;
  } catch {
  }
};
listen();
var decorators = [
  (fn, ctx) => {
    listen();
    story = { id: ctx.id, tokens: ctx.parameters?.designKit?.tokens, components: ctx.parameters?.designKit?.components };
    return fn();
  }
];
export {
  decorators
};
