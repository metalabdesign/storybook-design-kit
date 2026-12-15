// src/products/edit/preview.ts
import { addons as addons2 } from "storybook/preview-api";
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

// src/design-system/tokens.ts
var colourOf = parseRgba;
var hex2 = (n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0");
var hexOf = (c) => `#${hex2(c[0])}${hex2(c[1])}${hex2(c[2])}${c[3] < 1 ? hex2(c[3] * 255) : ""}`;
var lengthPx = (v, rootPx3 = 16) => {
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v !== "string") return null;
  const m = /^\s*(-?\d*\.?\d+)\s*(px|rem)?\s*$/.exec(v);
  if (!m) return null;
  const n = parseFloat(m[1] ?? "");
  return m[2] === "rem" ? n * rootPx3 : n;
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
var normalise = (kind, value, rootPx3 = 16) => {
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
  return lengthPx(value, rootPx3);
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
var tokensOf = (leaves, theme, add, rootPx3) => {
  const find = (name) => leaves.get(name)?.raw;
  const one = (name, raw, type, t) => {
    const v = resolve(raw, find);
    const path = name.split(".");
    if ((type ?? "").toLowerCase() === "typography" || isObj(v) && ("fontSize" in v || "fontFamily" in v) && !("color" in v)) {
      if (isObj(v))
        for (const [k, x] of Object.entries(v)) {
          const kind2 = kindOf([...path, k], x, k);
          const n2 = kind2 ? normalise(kind2, x, rootPx3) : null;
          if (kind2 && n2 !== null) add(`${name}.${k}`, kind2, t, n2);
        }
      return;
    }
    const isShadow = /shadow/i.test(type ?? "") || isObj(v) && "offsetX" in v || Array.isArray(v) && isObj(v[0]) && "offsetX" in v[0];
    const value = isShadow ? shadowCss(v) : v;
    const kind = isShadow ? "shadow" : kindOf(path, value, type);
    const n = kind ? normalise(kind, value, rootPx3) : null;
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
var readFiles = (files, rootPx3 = 16) => {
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
      tokensOf(merged(th.sets.filter((s) => s in sets)), th.name, c.add, rootPx3);
    }
  } else {
    const themeSets = Object.keys(sets).filter((s) => s !== "" && isThemeName(s));
    const shared = Object.keys(sets).filter((s) => !themeSets.includes(s));
    if (themeSets.length) {
      for (const th of themeSets) {
        themes.add(th);
        tokensOf(merged([...shared, th]), th, c.add, rootPx3);
      }
    } else tokensOf(merged(shared), "", c.add, rootPx3);
  }
  const tokens = c.tokens();
  for (const t of tokens) for (const k of Object.keys(t.values)) if (k) themes.add(k);
  return { themes: [...themes], tokens };
};
var readVars = (byTheme, rootPx3 = 16) => {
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
      const n = kind ? normalise(kind, value, rootPx3) : null;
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
var allowed = (t, c) => {
  if (!c) return true;
  const group = t.group ?? t.kind ?? "";
  if (c.groups && !c.groups.includes(group)) return false;
  return !(c.roles?.includes(group) && !t.role);
};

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
var VAR_USE = /var\(\s*(--[\w-]+)\s*([,)])/g;
var cssVars = () => {
  const by = {};
  defined = /* @__PURE__ */ new Set();
  const uses = [];
  const put = (theme, style2, scope = "") => {
    for (let i = 0; i < style2.length; i++) {
      const n = style2[i] ?? "";
      if (!n.startsWith("--") || /^--(sb|dk|kit)-/.test(n)) continue;
      (by[theme] ??= {})[scope ? `--${scope}-${n.slice(2)}` : n] = style2.getPropertyValue(n).trim();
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
  for (const el2 of Array.from((document.getElementById("storybook-root") ?? document.body).querySelectorAll('[style*="--"]')))
    for (let i = 0; i < el2.style.length; i++) defined.add(el2.style[i] ?? "");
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
  const root3 = document.getElementById("storybook-root") ?? document.body;
  let n = 0;
  for (const el2 of Array.from(root3.querySelectorAll("*"))) {
    if (++n > MAX_ELEMENTS) break;
    const r = el2.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const s = getComputedStyle(el2);
    if (s.visibility === "hidden" || s.display === "none") continue;
    const text = Array.from(el2.childNodes).some((c) => c.nodeType === 3 && c.textContent?.trim());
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
var pageVars = () => readVars(cssVars(), rootPx()).tokens;
var readSystem = (storyTokens2) => {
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
  if (isObj2(storyTokens2)) {
    const r = readFiles({ sets: { "": storyTokens2 }, themes: [] }, px2);
    if (r.tokens.length) return { source: "story", from: "", ...r, note };
  }
  const vars = readVars(cssVars(), px2);
  if (vars.tokens.length >= 3) return { source: "css", from: "", ...vars, note };
  unset = [];
  const used = house();
  return { source: "house", from: "", themes: [], tokens: used, used, note };
};

// src/products/edit/notes-screen.ts
import { addons } from "storybook/preview-api";

// src/kit-ui/font.ts
var FAMILY = "Design Kit Sans";
var SCREEN_FONT = `"${FAMILY}", system-ui, sans-serif`;
if (typeof document !== "undefined" && document.fonts && ![...document.fonts].some((f) => f.family.includes(FAMILY)))
  for (const [weight, file] of [["400", "regular"], ["700", "bold"]])
    document.fonts.add(new FontFace(FAMILY, `url(./sb-common-assets/nunito-sans-${file}.woff2)`, { weight }));

// src/kit-ui/sizes.ts
var TEXT = { tiny: 11, small: 12, body: 13, title: 14, map: 18, page: 22, board: 28 };
var CORNER = { small: 4, medium: 6, card: 10, frame: 14, pill: 999 };
var SPACE = { hair: 2, tiny: 4, small: 6, medium: 8, row: 10, card: 12, large: 16, section: 24, page: 48 };

// src/kit-ui/notes.ts
var N = KIT.note;
var B = KIT.band;
var NOTES_CSS = `
* { box-sizing: border-box; }
button, textarea, select { font: inherit; color: inherit; margin: 0; }
:focus-visible { outline: 2px solid ${B.focus}; outline-offset: 1px; }
.pin { position: absolute; width: 26px; height: 26px; margin: -13px; padding: 0; display: flex; align-items: center; justify-content: center; border: 2px solid ${N.ring}; border-radius: 50% 50% 50% 0; background: ${N.pin}; color: ${N.text}; font: 700 ${TEXT.small}px/1 ${SCREEN_FONT}; cursor: pointer; box-shadow: 0 1px 4px color-mix(in srgb, ${B.bg} 40%, transparent); }
.pin.done { background: ${N.done}; }
.pin svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.box { position: fixed; width: 260px; padding: ${SPACE.row}px ${SPACE.card}px; border: 1px solid ${B.line}; border-radius: ${CORNER.card}px; background: ${B.bg}; color: ${B.text}; font: 400 ${TEXT.body}px/20px ${SCREEN_FONT}; overflow-wrap: anywhere; white-space: pre-wrap; box-shadow: 0 4px 16px color-mix(in srgb, ${B.bg} 35%, transparent); }
.box.peek { pointer-events: none; }
.box small { display: block; color: ${B.quiet}; font-size: ${TEXT.small}px; }
.box textarea { display: block; width: 100%; min-height: 32px; max-height: 160px; field-sizing: content; resize: none; padding: ${SPACE.tiny}px ${SPACE.medium}px; background: transparent; border: 1px solid ${B.line}; border-radius: ${CORNER.small}px; }
.box textarea::placeholder { color: ${B.quiet}; opacity: 1; }
.acts { display: flex; align-items: center; gap: ${SPACE.hair}px; margin-top: ${SPACE.medium}px; }
.acts select { height: 28px; margin-right: auto; background: ${B.bg}; border: 0; border-radius: ${CORNER.small}px; cursor: pointer; }
.acts button { height: 28px; padding: 0 ${SPACE.row}px; border: 0; border-radius: ${CORNER.pill}px; background: transparent; font-weight: 700; cursor: pointer; }
.acts button:hover { background: color-mix(in srgb, currentColor 12%, transparent); }
.acts button.go, .acts button.go:hover { background: ${B.accent}; color: ${B.bg}; }
`;

// src/products/edit/notes.ts
var NOTE_TAGS = ["Product", "Development", "Content", "Design"];
var MAX_NOTE = 1e3;
var EVT_NOTES_SHOW = `${"storybook-design-kit"}/edit/notes-show`;
var EVT_NOTE_PLACED = `${"storybook-design-kit"}/edit/note-placed`;
var EVT_NOTE_DO = `${"storybook-design-kit"}/edit/note-do`;

// src/products/edit/notes-screen.ts
var shown = { story: "", notes: [], placing: false, hidden: false, cursor: "", check: "" };
var draft = null;
var open = "";
var peek = "";
var el = (tag, props = {}, ...children) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
};
var host = el("div");
host.setAttribute("data-design-kit-ui", "notes");
host.style.cssText = "position:absolute;width:0;height:0;z-index:2147483647";
var pins = el("div");
var cursor = el("style");
host.attachShadow({ mode: "open" }).append(el("style", { textContent: NOTES_CSS }), pins);
var box = null;
var isNote = (e) => e.target === host;
var isPlacing = () => shown.placing;
var root = () => document.getElementById("storybook-root") ?? document.body;
var send = (op, story = shown.story) => addons.getChannel().emit(EVT_NOTE_DO, { story, op });
var place = () => {
  const r = root().getBoundingClientRect();
  host.hidden = !r.width || !r.height;
  host.style.left = `${r.left + scrollX}px`;
  host.style.top = `${r.top + scrollY}px`;
  for (const p of pins.querySelectorAll(".pin")) {
    p.style.left = `${Number(p.dataset.x) * r.width}px`;
    p.style.top = `${Number(p.dataset.y) * r.height}px`;
  }
  const at = draft ?? shown.notes.find((n) => n.id === (open || peek));
  if (!box || !at) return;
  const pin = { x: r.left + at.x * r.width, y: r.top + at.y * r.height };
  const gap = 13 + SPACE.small;
  const right = pin.x + gap + box.offsetWidth <= innerWidth - SPACE.medium;
  box.style.left = `${Math.max(SPACE.medium, right ? pin.x + gap : pin.x - gap - box.offsetWidth)}px`;
  box.style.top = `${Math.max(SPACE.medium, Math.min(pin.y - 13, innerHeight - box.offsetHeight - SPACE.medium))}px`;
};
var button = (textContent, onclick, className = "") => el("button", { type: "button", textContent, onclick, className });
var writeBox = () => {
  const text = el("textarea", { rows: 1, maxLength: MAX_NOTE, placeholder: "Write a note", ariaLabel: "Write a note" });
  text.onkeydown = (e) => {
    if (e.key !== "Enter" || e.shiftKey || e.isComposing) return;
    e.preventDefault();
    keep();
  };
  const tag = el("select", { ariaLabel: "For" }, ...["", ...NOTE_TAGS].map((value) => el("option", { value, textContent: value || "Anyone" })));
  return el("div", { className: "box" }, text, el("div", { className: "acts" }, tag, button("Cancel", () => close()), button("Add", keep, "go")));
};
var readBox = (n) => {
  const small = [n.tag, n.resolved ? "Resolved" : ""].filter(Boolean).join(" \xB7 ");
  const b = el("div", { className: open ? "box" : "box peek" }, n.text, ...small ? [el("small", { textContent: small })] : []);
  const act = (op) => () => {
    close();
    send(op);
  };
  if (open) b.append(el("div", { className: "acts" }, button(n.resolved ? "Reopen" : "Resolve", act({ op: "resolve", id: n.id, resolved: !n.resolved })), button("Delete", act({ op: "delete", id: n.id }))));
  return b;
};
var drawBox = () => {
  const note = shown.notes.find((n) => n.id === (open || peek));
  box?.remove();
  box = draft ? writeBox() : note ? readBox(note) : null;
  if (box) host.shadowRoot.append(box);
  place();
  if (draft) box?.querySelector("textarea")?.focus();
};
var drawPins = () => {
  const pin = (n, label, props) => {
    const b = el("button", { type: "button", className: "pin", textContent: label, ...props });
    Object.assign(b.dataset, { x: n.x, y: n.y });
    return b;
  };
  const look = (id) => () => {
    if (open || draft || peek === id) return;
    peek = id;
    drawBox();
  };
  const all = shown.notes.map((n, i) => {
    const b = pin(n, String(i + 1), {
      ariaLabel: `Note ${i + 1}`,
      onmouseenter: look(n.id),
      onmouseleave: look(""),
      onfocus: look(n.id),
      onblur: look(""),
      onclick: () => {
        keep();
        open = open === n.id ? "" : n.id;
        peek = "";
        drawBox();
      }
    });
    if (n.resolved) {
      b.classList.add("done");
      b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${shown.check}"/></svg>`;
    }
    return b;
  });
  if (draft) all.push(pin(draft, String(all.length + 1), { disabled: true }));
  pins.replaceChildren(...all);
  if (!host.isConnected) document.body.append(host);
  place();
};
var close = () => {
  draft = null;
  open = peek = "";
  drawPins();
  drawBox();
};
var keep = () => {
  if (!draft) return;
  const { story, x, y } = draft;
  const text = box?.querySelector("textarea")?.value.trim();
  const tag = box?.querySelector("select")?.value;
  close();
  if (text) send({ op: "add", note: { x, y, text, tag } }, story);
};
var placed = () => {
  shown = { ...shown, placing: false };
  cursor.remove();
  addons.getChannel().emit(EVT_NOTE_PLACED);
};
for (const kind of ["pointerdown", "mousedown", "click"])
  addEventListener(
    kind,
    (e) => {
      if (isNote(e)) return;
      if (shown.placing) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (kind !== "click") return;
        const r = root().getBoundingClientRect();
        const part2 = (n) => Math.min(1, Math.max(0, n));
        draft = { story: shown.story, x: part2((e.clientX - r.left) / r.width), y: part2((e.clientY - r.top) / r.height) };
        open = peek = "";
        placed();
        drawPins();
        drawBox();
      } else if (kind === "pointerdown" && draft) keep();
      else if (kind === "pointerdown" && open) close();
    },
    true
  );
addEventListener(
  "keydown",
  (e) => {
    if (e.key !== "Escape" || !(shown.placing || draft || open)) return;
    e.stopImmediatePropagation();
    if (shown.placing) placed();
    else close();
  },
  true
);
host.addEventListener("keydown", (e) => e.stopPropagation());
addEventListener("resize", place);
addEventListener("scroll", place, true);
var listenNotes = (channel) => {
  new ResizeObserver(place).observe(root());
  channel.on(EVT_NOTES_SHOW, (m) => {
    if (draft && (m.story !== draft.story || m.placing || m.hidden)) keep();
    if (m.story !== shown.story) open = peek = "";
    shown = m;
    cursor.textContent = `* { cursor: ${m.cursor} !important; }`;
    if (m.placing) document.head.append(cursor);
    else cursor.remove();
    drawPins();
    if (!draft) drawBox();
  });
};

// src/kit-ui/react.ts
var fiberOf = (el2) => {
  try {
    const key = Object.keys(el2).find((k) => k.startsWith("__reactFiber$"));
    return key ? el2[key] ?? null : null;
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

// src/products/edit/shared.ts
var FAMILY2 = {
  text: { starts: ["text"], themes: ["text-color", "color"] },
  size: { starts: ["text"], themes: ["text"] },
  weight: { starts: ["font"], themes: ["font-weight"] },
  background: { starts: ["bg"], themes: ["background-color", "color"] },
  radius: { starts: ["rounded"], themes: ["radius"] },
  padding: { starts: ["p", "px", "py", "pt", "pr", "pb", "pl", "ps", "pe"], themes: ["padding", "spacing"] },
  gap: { starts: ["gap", "gap-x", "gap-y"], themes: ["gap", "spacing"] }
};
var VARIANTS = /^((?:[\w-]+:)*!?)(.+)$/;
var nextClass = (prop, cls, ref) => {
  const family = FAMILY2[prop];
  const [, variants = "", body = ""] = VARIANTS.exec(cls) ?? [];
  const start = family?.starts.filter((s) => body.startsWith(`${s}-`) && !body.includes("/")).sort((a, b) => b.length - a.length)[0];
  if (!family || !start) return "";
  if (!ref) return cls;
  const name = /^var\(--([\w-]+)\)$/.exec(ref)?.[1] ?? "";
  const theme = family.themes.find((t) => name.startsWith(`${t}-`));
  return theme ? `${variants}${start}-${name.slice(theme.length + 1).replace(/_/g, ".")}` : "";
};
var EDIT_CONFIG_KEY = "__designKitEdit";
var EVT_PICKED = `${"storybook-design-kit"}/edit/picked`;
var CSS_OF = {
  style: [],
  text: ["color"],
  size: ["font-size"],
  weight: ["font-weight"],
  background: ["background-color"],
  padding: ["padding"],
  gap: ["gap"],
  radius: ["border-radius"]
};
var EVT_MODE = `${"storybook-design-kit"}/edit/mode`;
var EVT_TYPED = `${"storybook-design-kit"}/edit/typed`;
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

// src/kit-ui/texts.ts
var WHICH = "design-kit-which";

// src/products/edit/preview.ts
var HOVER = "data-kit-edit-hover";
var PICKED = "data-kit-edit-picked";
var EDITING = "data-kit-edit-typing";
var EDITABLE = "data-kit-edit-text";
var CSS_ID = "kit-edit-css";
var FRAME2 = "data-kit-edit-frame";
var on = false;
var storyId = "";
var waiting = [];
var styles = [];
var squash = (s) => s.replace(/\s+/g, " ").trim();
var root2 = () => document.getElementById("storybook-root") ?? document.body;
var textOf = (t) => {
  const el2 = t instanceof HTMLElement ? t : null;
  if (!el2 || !root2().contains(el2) || el2.closest('input, textarea, select, [contenteditable="true"]:not([' + EDITING + "])")) return null;
  return el2.childElementCount === 0 && squash(el2.textContent ?? "") ? el2 : null;
};
var style = () => {
  if (document.getElementById(CSS_ID)) return;
  const s = document.createElement("style");
  s.id = CSS_ID;
  s.textContent = `[${HOVER}] { outline: 1px solid ${KIT.outline} !important; }
[${EDITABLE}]:not([${PICKED}]):not([${EDITING}]) { text-decoration: underline dotted 1.5px currentColor !important; text-underline-offset: 4px !important; }
[${EDITING}] { outline: 2px solid ${KIT.band.accent} !important; outline-offset: 2px; cursor: text !important; }
[${PICKED}] { outline: 3px solid ${KIT.outline} !important; outline-offset: 2px; transition: none !important; }
html[${FRAME2}]::after { content: ''; position: fixed; inset: 0; z-index: 2147483645; pointer-events: none; box-shadow: inset 0 0 0 3px color-mix(in srgb, ${KIT.band.accent} 85%, transparent), inset 0 0 36px 4px color-mix(in srgb, ${KIT.band.accent} 30%, transparent); }`;
  document.head.append(s);
};
var showWaiting = () => {
  for (const { at, prop, css, swap } of styles) {
    const el2 = root2().querySelector(at);
    if (swap) el2?.classList.replace(swap[0], swap[1]);
    for (const p of CSS_OF[prop]) el2?.style.setProperty(p, css, "important");
  }
  if (!on || !waiting.length) return;
  for (const el2 of root2().querySelectorAll("*")) {
    if (el2.hasAttribute(EDITING)) continue;
    const to = (now) => {
      const words = squash(now ?? "");
      const hit = waiting.filter((x) => x.from === words);
      return (waiting.some((x) => x.to === words) ? hit.find((x) => x.at === pathOf(el2)) : hit[0])?.to;
    };
    const hint = to(el2.getAttribute("placeholder"));
    if (hint) el2.setAttribute("placeholder", hint);
    if (!el2.childElementCount) {
      const text = to(el2.textContent);
      if (text) setWords(el2, text);
      continue;
    }
    for (const n of el2.childNodes) {
      const text = n.nodeType === Node.TEXT_NODE ? to(n.nodeValue) : void 0;
      if (text) n.nodeValue = (n.nodeValue ?? "").replace(/\S[\s\S]*\S|\S/, () => text);
    }
  }
};
var editable = { story: "", texts: /* @__PURE__ */ new Set() };
var markEditable = () => {
  const texts = on && editable.story === storyId ? editable.texts : void 0;
  for (const el2 of root2().querySelectorAll("*")) el2.toggleAttribute(EDITABLE, Boolean(texts?.size && textOf(el2) && texts.has(squash(el2.textContent ?? ""))));
};
var setWords = (el2, words) => {
  const [first, ...more] = [...el2.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE && n.nodeValue?.trim());
  if (!first) {
    el2.textContent = words;
    return;
  }
  first.nodeValue = words;
  for (const n of more) n.nodeValue = "";
};
var typing = null;
var finish = (keep2) => {
  if (!typing) return;
  const { el: el2, from, nodes } = typing;
  typing = null;
  drawLayer();
  el2.removeAttribute(EDITING);
  el2.removeAttribute("contenteditable");
  const to = squash(el2.textContent ?? "");
  for (const [n, value] of nodes) n.nodeValue = value;
  el2.replaceChildren(...nodes.map(([n]) => n));
  if (!keep2 || !to || to === from) return;
  setWords(el2, to);
  addons2.getChannel().emit(EVT_TYPED, { from, to, at: pathOf(el2) });
};
var storyTokens;
var picked = null;
var OF_KIND = { style: "fontSize", text: "colour", size: "fontSize", weight: "fontWeight", background: "colour", padding: "space", gap: "space", radius: "radius" };
var px = (v) => parseFloat(v) || 0;
var themeValue = (t) => t.values[""] ?? Object.values(t.values)[0];
var rootPx2 = () => px(getComputedStyle(document.documentElement).fontSize) || 16;
var colourForms = (hex, tokens) => {
  const c = colourOf(hex);
  if (!c) return [];
  const rgb = [c[0], c[1], c[2]];
  const out = [hex, `${"rgb"}(${rgb.join(", ")})`, `${"rgb"}(${rgb.join(",")})`];
  if (/^#([0-9a-f])\1([0-9a-f])\2([0-9a-f])\3$/i.test(hex)) out.push(`#${hex[1]}${hex[3]}${hex[5]}`);
  if (c[0] + c[1] + c[2] === 765 && c[3] === 1) out.push("white");
  if (c[0] + c[1] + c[2] === 0 && c[3] === 1) out.push("black");
  for (const t of tokens) {
    const tc = colourOf(String(themeValue(t)));
    if (t.kind === "colour" && tc && hexOf(tc) === hex) out.push(t.ref);
  }
  return out;
};
var WEIGHT_NAMES = { 400: "normal", 700: "bold" };
var lengthForms = (n, kind, tokens) => {
  const out = kind === "fontWeight" ? [String(n), ...WEIGHT_NAMES[n] ? [WEIGHT_NAMES[n]] : []] : [`${n}px`, String(n), `${Math.round(n / rootPx2() * 1e3) / 1e3}rem`];
  for (const t of tokens) if (t.kind === kind && Number(themeValue(t)) === n) out.push(t.ref);
  return out;
};
var config = globalThis[EDIT_CONFIG_KEY] ?? { contract: null, textStyles: [] };
var optionsOf = (kind, tokens, house2) => tokens.filter((t) => !house2 && t.kind === kind && t.ref.startsWith("var(") && allowed(t, config.contract)).slice(0, 300).flatMap((t) => {
  const v = themeValue(t);
  const c = kind === "colour" ? colourOf(String(v)) : null;
  if (kind === "colour" ? !c : !Number.isFinite(Number(v))) return [];
  return [{ key: t.name, label: `${t.name} \xB7 ${c ? hexOf(c) : kind === "fontWeight" ? v : `${v}px`}`, css: t.css ?? t.ref, write: { str: t.ref } }];
});
var tokenOf = (forms, tokens) => (tokens.find((t) => forms.includes(t.ref) && allowed(t, config.contract)) ?? tokens.find((t) => forms.includes(t.ref)))?.name;
var rulesOf = (el2) => {
  const out = [];
  const walk = (rules) => {
    for (const r of rules) {
      if (r instanceof CSSStyleRule) {
        try {
          if (el2.matches(r.selectorText)) out.push(r);
        } catch {
        }
      } else if ("cssRules" in r) walk(r.cssRules);
    }
  };
  for (const sheet of pageSheets()) walk(sheet.cssRules);
  return out;
};
var PROBE = { colour: `${"rgb"}(1, 2, 3)`, fontWeight: "123" };
var ruleOf = (el2, rules, prop, forms) => {
  const name = CSS_OF[prop][0];
  const probe = PROBE[OF_KIND[prop]] ?? "77px";
  for (const r of rules) {
    const raw = r.style.getPropertyValue(name) || r.style.getPropertyValue(prop === "background" ? "background" : name);
    if (!raw || /^(inherit|initial|unset|revert|revert-layer)$/.test(raw)) continue;
    const was = r.style.cssText;
    r.style.setProperty(name, probe, r.style.getPropertyPriority(name));
    const wins = getComputedStyle(el2).getPropertyValue(name).split(" ").join("") === probe.split(" ").join("");
    r.style.cssText = was;
    const cls = [...el2.classList].find((c) => `.${CSS.escape(c)}` === r.selectorText);
    if (wins) return { selector: r.selectorText, forms: raw.includes("var(") ? [raw.trim()] : forms.filter((f) => !f.startsWith("var(")), ...cls ? { cls, classes: [...el2.classList], words: squash(el2.textContent ?? ""), also: waiting.filter((w) => w.to === squash(el2.textContent ?? "")).map((w) => w.from) } : {} };
  }
  return void 0;
};
var fitting = (prop, rule, options) => rule?.cls && nextClass(prop, rule.cls) ? options.filter((o) => nextClass(prop, rule.cls, o.write.str)) : options;
var TEXT_PART = /text|heading|title|paragraph|typography|label|caption/i;
var STYLE_PROP = ["textStyle", "variant", "size", "level", "fontSize"];
var nameOf = (t) => {
  const c = t;
  return !c || typeof c === "string" ? "" : c.displayName || c.name || nameOf(c.render ?? c.type ?? null);
};
var drawnBy = (el2) => {
  const out = [];
  let f = fiberOf(el2);
  for (let i = 0; f && i < 40; i++, f = f.return ?? null) {
    if (f.stateNode instanceof Element && f.stateNode !== el2 && f.stateNode.textContent !== el2.textContent) break;
    const name = nameOf(f.type).split(".").pop() ?? "";
    const file = TEXT_PART.test(name) ? fileOfFiber(f) : "";
    if (!file) continue;
    const props = Object.fromEntries(STYLE_PROP.flatMap((k) => ["string", "number"].includes(typeof f?.memoizedProps?.[k]) ? [[k, f.memoizedProps[k]]] : []));
    out.unshift({ name, props, file, line: f._debugSource?.lineNumber });
  }
  return out;
};
var textIdOf = (el2) => {
  const detail = {};
  el2.dispatchEvent(new CustomEvent(WHICH, { bubbles: true, composed: true, detail }));
  return detail.id;
};
var pathOf = (el2) => {
  const up = el2.parentElement;
  const own = `${CSS.escape(el2.localName)}:nth-child(${up ? [...up.children].indexOf(el2) + 1 : 1})`;
  return !up || up === root2() ? `:scope > ${own}` : `${pathOf(up)} > ${own}`;
};
var readPicked = (el2) => {
  const rules = rulesOf(el2);
  const sys = readSystem(storyTokens);
  const house2 = sys.source === "house";
  const inCss = sys.tokens.some((t) => t.ref.startsWith("var(")) ? sys.tokens : pageVars();
  const tokens = house2 ? [...sys.used ?? []].sort((a, b) => b.uses - a.uses) : inCss.length ? inCss : sys.tokens;
  const s = getComputedStyle(el2);
  const props = [];
  const colourProp = (prop, value) => {
    const c = colourOf(value);
    if (!c || c[3] === 0) return;
    const hex = hexOf(c);
    const forms = colourForms(hex, tokens);
    const rule = ruleOf(el2, rules, prop, forms);
    props.push({ prop, value: hex, token: house2 ? void 0 : tokenOf(forms, tokens), forms, rule, options: fitting(prop, rule, optionsOf("colour", tokens, house2)) });
  };
  const lengthProp = (prop, sides) => {
    const vals = sides.map((p) => px(s.getPropertyValue(p)));
    const n = vals[0] ?? 0;
    if (!n || new Set(vals).size > 1) return;
    const forms = lengthForms(n, OF_KIND[prop], tokens);
    const rule = ruleOf(el2, rules, prop, forms);
    props.push({ prop, value: prop === "weight" ? String(n) : `${n}px`, token: house2 ? void 0 : tokenOf(forms, tokens), forms, rule, options: fitting(prop, rule, optionsOf(OF_KIND[prop], tokens, house2)) });
  };
  const ownText = Array.from(el2.childNodes).some((c) => c.nodeType === 3 && c.textContent?.trim());
  if (ownText) {
    const composite = [...el2.classList].find((c) => config.textStyles.includes(c));
    const drawn = composite ? [] : drawnBy(el2);
    if (composite) {
      const words = squash(el2.textContent ?? "");
      const rule = { selector: `.${CSS.escape(composite)}`, forms: [composite], cls: composite, classes: [...el2.classList], words, also: waiting.filter((w) => w.to === words).map((w) => w.from) };
      props.push({ prop: "style", value: composite, token: composite, forms: [composite], rule, options: config.textStyles.map((n) => ({ key: n, label: n, css: "", write: { str: n, utility: true } })) });
    } else if (drawn.length) props.push({ prop: "style", value: "", forms: [squash(el2.textContent ?? "")], drawn, options: [] });
    colourProp("text", s.color);
    if (!config.contract?.composites) {
      lengthProp("size", ["font-size"]);
      lengthProp("weight", ["font-weight"]);
    }
  }
  colourProp("background", s.backgroundColor);
  lengthProp("padding", ["padding-top", "padding-right", "padding-bottom", "padding-left"]);
  if (/flex|grid/.test(s.display)) lengthProp("gap", ["row-gap", "column-gap"]);
  lengthProp("radius", ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius"]);
  return { story: storyId, at: pathOf(el2), textId: textIdOf(el2), props, source: sys.source };
};
var pick = (el2) => {
  picked?.removeAttribute(PICKED);
  picked = el2;
  el2?.setAttribute(PICKED, "");
  try {
    addons2.getChannel().emit(EVT_PICKED, el2 ? readPicked(el2) : null);
  } catch {
  }
};
var layer = null;
var drawLayer = () => {
  if (!on || typing) {
    layer?.remove();
    layer = null;
    return;
  }
  if (!layer) {
    layer = document.createElement("div");
    layer.setAttribute("data-design-kit-ui", "edit");
    layer.style.cssText = "position:fixed;inset:0;z-index:2147483646";
    layer.addEventListener("wheel", (e) => {
      if (e.ctrlKey || e.metaKey) return;
      for (let el2 = under(e); el2 && el2 !== document.documentElement; el2 = el2.parentElement) {
        const { overflowY, overflowX } = getComputedStyle(el2);
        if (/auto|scroll/.test(overflowY) && el2.scrollHeight > el2.clientHeight || /auto|scroll/.test(overflowX) && el2.scrollWidth > el2.clientWidth) {
          const before = [el2.scrollTop, el2.scrollLeft];
          el2.scrollBy(e.deltaX, e.deltaY);
          if (el2.scrollTop !== before[0] || el2.scrollLeft !== before[1]) return e.preventDefault();
        }
      }
    }, { passive: false });
    document.body.append(layer);
  }
};
var under = (e) => document.elementsFromPoint(e.clientX, e.clientY).find((el2) => el2 instanceof HTMLElement && el2 !== root2() && root2().contains(el2)) ?? null;
var clearHover = () => document.querySelectorAll(`[${HOVER}]`).forEach((n) => n.removeAttribute(HOVER));
addEventListener(
  "mousemove",
  (e) => {
    if (!on || typing) return;
    const el2 = isPlacing() || isNote(e) ? null : under(e);
    if (el2?.hasAttribute(HOVER)) return;
    clearHover();
    el2?.setAttribute(HOVER, "");
  },
  true
);
document.documentElement.addEventListener("mouseleave", clearHover);
for (const kind of ["click", "mousedown", "pointerdown", "submit"])
  addEventListener(
    kind,
    (e) => {
      if (!on || isNote(e)) return;
      if (typing && typing.el.contains(e.target)) {
        if (kind === "click" || kind === "submit") e.preventDefault();
        return e.stopImmediatePropagation();
      }
      if (typing && kind === "mousedown") finish(true);
      if (kind === "click" || kind === "submit") e.preventDefault();
      if (kind === "click" && !typing) pick(under(e));
      e.stopImmediatePropagation();
    },
    true
  );
addEventListener(
  "dblclick",
  (e) => {
    if (!on || isNote(e)) return;
    const el2 = textOf(under(e));
    if (!el2) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    finish(true);
    clearHover();
    typing = { el: el2, from: squash(el2.textContent ?? ""), nodes: [...el2.childNodes].map((n) => [n, n.nodeValue]) };
    drawLayer();
    el2.setAttribute(EDITING, "");
    el2.setAttribute("contenteditable", "plaintext-only");
    el2.focus();
    getSelection()?.selectAllChildren(el2);
  },
  true
);
addEventListener(
  "keydown",
  (e) => {
    if (isNote(e) || e.isComposing) return;
    if (!typing) {
      const what = on ? undoKey(e) : null;
      if (what) {
        e.preventDefault();
        addons2.getChannel().emit(EVT_UNDO, { redo: what === "redo" });
      } else if (on && e.key === "Escape") addons2.getChannel().emit(EVT_ESCAPE);
      return;
    }
    e.stopImmediatePropagation();
    if (e.key === " " && typing.el.closest("button, summary")) {
      e.preventDefault();
      document.execCommand("insertText", false, " ");
    } else if (e.key === "Enter") {
      e.preventDefault();
      finish(true);
    } else if (e.key === "Escape") {
      e.preventDefault();
      finish(false);
    }
  },
  true
);
addEventListener(
  "keyup",
  (e) => {
    if (!typing) return;
    if (e.key === " ") e.preventDefault();
    e.stopImmediatePropagation();
  },
  true
);
addEventListener("focusout", (e) => typing && e.target === typing.el && finish(true), true);
var listening = false;
var listen = () => {
  if (listening) return;
  try {
    const channel = addons2.getChannel();
    channel.on(EVT_MODE, (m) => {
      on = Boolean(m?.on);
      waiting = on ? m.texts : [];
      styles = on ? m.styles : [];
      document.documentElement.toggleAttribute(FRAME2, on);
      if (on) style();
      else {
        finish(false);
        clearHover();
        if (picked) pick(null);
      }
      showWaiting();
      markEditable();
      drawLayer();
    });
    channel.on(STORY_RENDERED, () => {
      requestAnimationFrame(() => (showWaiting(), markEditable()));
      if (picked && !picked.isConnected) pick(null);
    });
    listenNotes(channel);
    channel.on(EVT_EDITABLE, (m) => {
      editable = { story: m.story, texts: new Set(m.texts) };
      markEditable();
    });
    listening = true;
  } catch {
  }
};
listen();
var decorators = [
  (story, ctx) => {
    listen();
    storyId = ctx.id;
    storyTokens = ctx.parameters?.designKit?.tokens;
    return story();
  }
];
export {
  decorators
};
