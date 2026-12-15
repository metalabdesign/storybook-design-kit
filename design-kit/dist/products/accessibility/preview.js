// src/products/accessibility/preview.ts
import { addons } from "storybook/preview-api";

// src/kit-ui/issues.ts
var addIssueCheck = (check) => {
  const page = globalThis;
  (page.__designKitIssues ??= []).push(check);
};

// src/kit-ui/parts.ts
var KIT_PARTS = "[data-design-kit-ui], [data-dk-a11y], [data-dk-pick], [data-dk-content], [data-kit-layout-guides], [data-kit-sizes-overlay], [data-kit-edit-typing]";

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

// src/kit-ui/font.ts
var FAMILY = "Design Kit Sans";
var SCREEN_FONT = `"${FAMILY}", system-ui, sans-serif`;
if (typeof document !== "undefined" && document.fonts && ![...document.fonts].some((f) => f.family.includes(FAMILY)))
  for (const [weight, file] of [["400", "regular"], ["700", "bold"]])
    document.fonts.add(new FontFace(FAMILY, `url(./sb-common-assets/nunito-sans-${file}.woff2)`, { weight }));

// src/products/accessibility/marks.ts
var MARK = "data-dk-a11y";
var notTheApp = (el) => Boolean(el.closest(KIT_PARTS));
var LINES = "2147483646";
var EDGE = 4;
var BADGES = "2147483647";
var layer = () => {
  const el = document.createElement("div");
  el.setAttribute(MARK, "layer");
  Object.assign(el.style, { position: "absolute", inset: "0", pointerEvents: "none" });
  return el;
};
var taken = [];
var newRound = () => {
  taken.length = 0;
};
var outline = (on, r, text, tip) => {
  const c = KIT.a11y;
  const box = document.createElement("div");
  box.setAttribute(MARK, "box");
  Object.assign(box.style, {
    position: "absolute",
    left: `${r.left + window.scrollX}px`,
    top: `${r.top + window.scrollY}px`,
    width: `${r.width}px`,
    height: `${r.height}px`,
    outline: `2px solid ${c.problem}`,
    outlineOffset: "1px",
    borderRadius: `${CORNER.small}px`,
    zIndex: LINES
  });
  const label = document.createElement("span");
  label.setAttribute(MARK, "label");
  label.textContent = text;
  label.title = tip;
  const lw = Math.min(320, text.length * 7 + 14);
  const lh = 20;
  const x0 = Math.max(window.scrollX + EDGE, Math.min(r.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - lw - EDGE));
  const y0 = r.top + window.scrollY;
  const spots = [r.height + 5, -lh - 4, r.height - lh - 2, r.height + 5 + lh + 2];
  const dy = spots.find((d) => !taken.some((o) => x0 < o.right && x0 + lw > o.left && y0 + d < o.bottom && y0 + d + lh > o.top)) ?? r.height + 5;
  taken.push({ left: x0, top: y0 + dy, right: x0 + lw, bottom: y0 + dy + lh });
  Object.assign(label.style, {
    position: "absolute",
    left: `${x0}px`,
    top: `${y0 + dy}px`,
    zIndex: BADGES,
    padding: `${SPACE.hair}px ${SPACE.small}px`,
    borderRadius: `${CORNER.small}px`,
    background: c.problem,
    color: c.problemText,
    font: `600 ${TEXT.small}px/1.4 ${SCREEN_FONT}`,
    whiteSpace: "nowrap",
    maxWidth: "320px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    pointerEvents: "auto"
  });
  on.append(box, label);
};
var visibleRect = (el) => {
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  let { left, top, right, bottom } = r;
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    const s = getComputedStyle(p);
    if (/hidden|auto|scroll|clip/.test(`${s.overflow}${s.overflowX}${s.overflowY}`)) {
      const pr = p.getBoundingClientRect();
      left = Math.max(left, pr.left);
      top = Math.max(top, pr.top);
      right = Math.min(right, pr.right);
      bottom = Math.min(bottom, pr.bottom);
    }
  }
  if (right - left < 2 || bottom - top < 2) return null;
  return new DOMRect(left, top, right - left, bottom - top);
};
var overlaps = (a, b, gap) => a.left < b.right + gap && a.right + gap > b.left && a.top < b.bottom + gap && a.bottom + gap > b.top;
var placeMarkers = (items, bounds, gap = 2) => {
  const done = taken;
  const fit = (x, y, w, h) => {
    const l = Math.max(bounds.left, Math.min(bounds.right - w, x));
    const t = Math.max(bounds.top, Math.min(bounds.bottom - h, y));
    return { left: l, top: t, right: l + w, bottom: t + h };
  };
  return items.map(({ box: r, w, h }) => {
    const inset = Math.round(h * 0.35);
    const startX = r.left - inset;
    const step = w + gap;
    const topY = r.top - h / 2;
    const bottomY = r.bottom - h / 2;
    const across = Math.max(0, Math.floor((r.right - r.left + 2 * inset - w) / step));
    const cands = [];
    for (const y of [topY, bottomY]) for (let i = 0; i <= across; i++) cands.push([startX + i * step, y]);
    for (let i = 0; i <= across; i++) cands.push([startX + inset + i * step, r.top + gap], [startX + i * step, r.top - h - gap], [startX + i * step, r.bottom + gap]);
    for (let i = 1; i <= 2; i++) for (const y of [topY, bottomY]) cands.push([startX - i * step, y], [startX + (across + i) * step, y]);
    const near = cands.map((c, i) => ({ c, d: Math.hypot(c[0] - startX, c[1] - topY) + i * 1e-3 })).sort((a, b) => a.d - b.d).map((x) => x.c);
    let pick = null;
    for (const [x, y] of near) {
      const b = fit(x, y, w, h);
      if (!done.some((p) => overlaps(b, p, gap))) {
        pick = b;
        break;
      }
    }
    const first = cands[0];
    const out = pick ?? fit(first[0], first[1], w, h);
    done.push(out);
    return { x: out.left, y: out.top };
  });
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
  const hex2 = /^#([0-9a-f]{3,8})$/.exec(s);
  if (hex2) {
    let h = hex2[1] ?? "";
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
var lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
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

// src/kit-ui/sheets.ts
var pageSheets = (adopted = false) => [...Array.from(document.styleSheets), ...adopted ? document.adoptedStyleSheets : []].filter((s) => {
  if (s.ownerNode?.id?.startsWith("kit-")) return false;
  try {
    return Boolean(s.cssRules);
  } catch {
    return false;
  }
});

// src/products/accessibility/focus.ts
var TABBABLE = 'a[href], area[href], button, input:not([type="hidden"]), select, textarea, summary, audio[controls], video[controls], [contenteditable]:not([contenteditable="false"]), [tabindex]';
var tabStops = (root2, skip) => {
  const found = [];
  root2.querySelectorAll(TABBABLE).forEach((el, i) => {
    if (skip(el) || el.closest("[inert]") || el.matches(":disabled")) return;
    const attr = el.getAttribute("tabindex");
    const index = attr === null || attr.trim() === "" || Number.isNaN(parseInt(attr, 10)) ? 0 : parseInt(attr, 10);
    if (index < 0) return;
    if (!el.checkVisibility({ checkVisibilityCSS: true })) return;
    found.push({ el, index, order: i });
  });
  const groups = /* @__PURE__ */ new Map();
  for (const { el } of found)
    if (el instanceof HTMLInputElement && el.type === "radio" && el.name) {
      const key = `${el.form?.id ?? ""}|${el.name}`;
      groups.set(key, [...groups.get(key) ?? [], el]);
    }
  const left = /* @__PURE__ */ new Set();
  for (const radios of groups.values()) {
    const keep = radios.find((r) => r.checked) ?? radios[0];
    for (const r of radios) if (r !== keep) left.add(r);
  }
  return found.filter(({ el }) => !left.has(el)).sort((a, b) => (a.index > 0 ? a.index : Infinity) - (b.index > 0 ? b.index : Infinity) || a.order - b.order).map(({ el }) => el);
};
var MOST = 0.75;
var alphaOf = (colour) => {
  return colour === "transparent" ? 0 : parseRgba(colour)?.[3] ?? 1;
};
var boxOf = (r) => ({ left: r.left, top: r.top, right: r.right, bottom: r.bottom });
var areaOf = (b) => Math.max(0, b.right - b.left) * Math.max(0, b.bottom - b.top);
var overlapOf = (a, b) => areaOf({ left: Math.max(a.left, b.left), top: Math.max(a.top, b.top), right: Math.min(a.right, b.right), bottom: Math.min(a.bottom, b.bottom) });
var shown = (el) => el.checkVisibility({ checkVisibilityCSS: true, opacityProperty: true });
var screenBox = () => ({ left: 0, top: 0, right: document.documentElement.clientWidth, bottom: window.innerHeight });
var isScrim = (el, screen) => {
  const s = getComputedStyle(el);
  if (s.position !== "fixed" && s.position !== "absolute") return false;
  const a = alphaOf(s.backgroundColor);
  const blur = s.backdropFilter && s.backdropFilter !== "none";
  if (!(a > 0.04 && a < 0.95 || blur)) return false;
  if (!shown(el)) return false;
  return overlapOf(boxOf(el.getBoundingClientRect()), screen) >= areaOf(screen) * MOST;
};
var panelOn = (scrim, screen) => {
  const next = [];
  for (let n = scrim.nextElementSibling; n; n = n.nextElementSibling) next.push(n);
  for (const p of [...Array.from(scrim.children), ...next]) {
    if (!shown(p)) continue;
    const b = boxOf(p.getBoundingClientRect());
    const a = areaOf(b);
    if (a < areaOf(screen) * 0.03 || overlapOf(b, screen) < a * 0.5) continue;
    const solid = (e) => alphaOf(getComputedStyle(e).backgroundColor) >= 0.9;
    if (solid(p) || Array.from(p.children).some(solid)) return p;
  }
  return null;
};
var openSheet = (root2, skip) => {
  if (root2.ownerDocument.querySelector("dialog:modal")) return null;
  const screen = screenBox();
  const all = Array.from(root2.querySelectorAll("*")).filter((e) => !skip(e));
  const scrims = all.filter((e) => isScrim(e, screen));
  const cover = (panel) => [panel, ...scrims.filter((s) => panel.contains(s) || s.contains(panel) || s.parentElement === panel.parentElement)].map((e) => boxOf(e.getBoundingClientRect())).reduce((a, b) => ({ left: Math.min(a.left, b.left), top: Math.min(a.top, b.top), right: Math.max(a.right, b.right), bottom: Math.max(a.bottom, b.bottom) }));
  const dialogs = all.filter(
    (e) => (e.matches('[role="alertdialog"]') || e.matches('[role="dialog"][aria-modal="true"]')) && shown(e) && areaOf(boxOf(e.getBoundingClientRect())) > 0
  );
  const dialog = dialogs[dialogs.length - 1];
  if (dialog) return { panel: dialog, cover: cover(dialog) };
  for (const s of scrims.reverse()) {
    const panel = panelOn(s, screen);
    if (panel) return { panel, cover: cover(panel) };
  }
  return null;
};
var underSheet = (el, sheet) => {
  if (!sheet || sheet.panel.contains(el)) return false;
  const r = el.getBoundingClientRect();
  const x = (r.left + r.right) / 2;
  const y = (r.top + r.bottom) / 2;
  const c = sheet.cover;
  return x >= c.left && x <= c.right && y >= c.top && y <= c.bottom;
};
var STATE_ATTR = "data-dk-a11y-state";
var PSEUDO = [
  [/:hover(?![\w-])/g, "hover"],
  [/:active(?![\w-])/g, "press"],
  [/:focus-visible(?![\w-])/g, "focus"],
  [/:focus-within(?![\w-])/g, "focus-within"],
  [/:focus(?![\w-])/g, "focus"]
];
var PSEUDO_ANY = /:(hover|active|focus|focus-visible|focus-within)(?![\w-])/;
var swap = (text) => PSEUDO.reduce((s, [re, st]) => s.replace(re, `[${STATE_ATTR}~="${st}"]`), text);
var PSEUDO_ALL = new RegExp(PSEUDO_ANY.source, "g");
var copyRules = () => {
  const put = [];
  const copy = (at) => {
    for (let i = at.cssRules.length - 1; i >= 0; i--) {
      const r = at.cssRules[i];
      if (r && "cssRules" in r && "insertRule" in r) copy(r);
      if (!(r instanceof CSSStyleRule) || !PSEUDO_ANY.test(r.selectorText)) continue;
      try {
        const was = r.selectorText;
        at.insertRule(`${swap(was)} { ${r.style.cssText} }`, i + 1);
        put.push([at, i + 1, r, was]);
        r.selectorText = was.replace(PSEUDO_ALL, ":not(*)");
      } catch {
      }
    }
  };
  for (const sheet of pageSheets(true)) copy(sheet);
  return () => {
    for (const [at, i, rule, was] of put.reverse()) {
      at.deleteRule(i);
      rule.selectorText = was;
    }
  };
};
var settle = (el) => {
  for (const a of el.getAnimations({ subtree: true })) if (a instanceof CSSTransition) a.finish();
};
var browserRing = (mark) => {
  const style = document.createElement("style");
  style.setAttribute(mark, "ring");
  const on = `[${STATE_ATTR}~="ring"]`;
  style.textContent = `@layer design-kit-browser-ring {
  :where(:focus-visible) { outline: none; }
  :where(${on}) { outline: auto 1px Highlight; outline: auto 1px -webkit-focus-ring-color; }
  :where(:any-link${on}) { outline-offset: 1px; }
}`;
  document.head.prepend(style);
  return style;
};
var OWN = { hover: "hover", press: "hover press", focus: "focus" };
var PARENTS = { hover: "hover", press: "hover press", focus: "focus-within" };
var withState = (el, name, read, ring = false) => {
  const marked = [el];
  el.setAttribute(STATE_ATTR, ring ? `${OWN[name]} ring` : OWN[name]);
  for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
    p.setAttribute(STATE_ATTR, PARENTS[name]);
    marked.push(p);
  }
  try {
    settle(el);
    return read();
  } finally {
    for (const n of marked) n.removeAttribute(STATE_ATTR);
    settle(el);
  }
};
var takesFocus = (el) => el instanceof HTMLElement && (el.tabIndex >= 0 || el.hasAttribute("tabindex")) && !el.matches(":disabled") && !el.closest("[inert]");
var focusPass = (mark, fn) => stateSheet(() => {
  const ring = browserRing(mark);
  try {
    return fn((el, read) => takesFocus(el) ? withState(el, "focus", read, true) : null);
  } finally {
    ring.remove();
  }
});
var stateSheet = (fn) => {
  const running2 = new Set(document.getAnimations());
  const still = () => {
    for (const a of document.getAnimations()) if (a instanceof CSSTransition && !running2.has(a)) a.finish();
  };
  const takeOut = copyRules();
  try {
    still();
    return fn();
  } finally {
    takeOut();
    still();
  }
};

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

// src/products/accessibility/problems/colour.ts
var unlin = (v) => {
  const c = v <= 31308e-7 ? v * 12.92 : 1.055 * Math.max(v, 0) ** (1 / 2.4) - 0.055;
  return Math.round(Math.min(1, Math.max(0, c)) * 255);
};
var contrast = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
var over = (fg, alpha, bg) => [
  fg[0] * alpha + bg[0] * (1 - alpha),
  fg[1] * alpha + bg[1] * (1 - alpha),
  fg[2] * alpha + bg[2] * (1 - alpha)
];
var BLINDNESS = {
  protanopia: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-3882e-6, -0.048116, 1.051998]
  ],
  deuteranopia: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881]
  ],
  tritanopia: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [4733e-6, 0.691367, 0.3039]
  ]
};
var simulate = (rgb, kind) => {
  const l = rgb.map(lin);
  const m = BLINDNESS[kind];
  return m.map((row) => unlin(row[0] * l[0] + row[1] * l[1] + row[2] * l[2]));
};

// src/products/accessibility/problems/base.ts
var isOurs = notTheApp;
var scope = { el: null };
var probe = null;
var parsed = /* @__PURE__ */ new Map();
var parseColor = (value) => {
  const hit = parsed.get(value);
  if (hit !== void 0) return hit;
  let out = null;
  if (typeof value === "string" && !value.startsWith("var(")) {
    if (!probe || !probe.isConnected) {
      probe = document.createElement("i");
      probe.setAttribute("data-dk-a11y", "probe");
      probe.style.display = "none";
      document.body.append(probe);
    }
    probe.style.color = "";
    probe.style.color = value;
    if (probe.style.color) {
      const c = parseRgba(getComputedStyle(probe).color);
      if (c) out = { rgb: [c[0], c[1], c[2]], a: c[3] };
    }
  }
  parsed.set(value, out);
  return out;
};
var dropProbe = () => {
  probe?.remove();
  probe = null;
};
var ownText = (el) => Array.from(el.childNodes).some((n) => n.nodeType === 3 && (n.textContent ?? "").trim() !== "");
var describe = (el) => {
  const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
  const plain = el.tagName.toLowerCase();
  const WORDS = { svg: "icon", img: "image", div: "box", span: "text", a: "link" };
  const tag = el.getAttribute("role") ?? (plain === "div" || plain === "span" ? ownText(el) ? "text" : "box" : WORDS[plain] ?? plain);
  return text ? `${tag} "${text.length > 28 ? `${text.slice(0, 27)}\u2026` : text}"` : tag;
};
var INTERACTIVE = 'button,a[href],input:not([type=hidden]),select,textarea,[role=button],[role=link],[role=checkbox],[role=switch],[role=tab],[role=radio],[role=menuitem],[role=combobox],[role=slider],[role=option],[tabindex]:not([tabindex="-1"])';
var HEADING = "h1,h2,h3,h4,h5,h6,[role=heading]";
var IMAGE = "img,svg,[role=img]";
var textFrom = (n, depth = 0) => {
  if (depth > 12) return "";
  if (n.nodeType === 3) return n.textContent ?? "";
  if (n.nodeType !== 1) return "";
  const e = n;
  if (e.getAttribute("aria-hidden") === "true" || isOurs(e)) return "";
  const label = e.getAttribute("aria-label");
  if (label?.trim()) return label;
  if (e.tagName === "IMG") return e.getAttribute("alt") ?? "";
  if (e.tagName.toLowerCase() === "svg") return e.querySelector("title")?.textContent ?? "";
  return Array.from(e.childNodes).map((c) => textFrom(c, depth + 1)).join(" ");
};
var nameOf = (el) => {
  const by = el.getAttribute("aria-labelledby");
  if (by) {
    const t = by.split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? "").join(" ").trim();
    if (t) return t;
  }
  const label = el.getAttribute("aria-label")?.trim();
  if (label) return label;
  const tag = el.tagName.toLowerCase();
  if (tag === "input" || tag === "select" || tag === "textarea") {
    const t = Array.from(el.labels ?? []).map((l) => l.textContent ?? "").join(" ").trim();
    if (t) return t;
    const type = el.type;
    if (type === "submit" || type === "button") return el.value ?? "";
    return el.getAttribute("title")?.trim() || el.getAttribute("placeholder")?.trim() || "";
  }
  if (tag === "img") return el.getAttribute("alt")?.trim() ?? "";
  if (tag === "svg") {
    const t = el.querySelector("title")?.textContent?.trim();
    if (t) return t;
  }
  const content = textFrom(el).replace(/\s+/g, " ").trim();
  if (content) return content;
  return el.getAttribute("title")?.trim() ?? "";
};
var backdropOf = (el) => {
  const layers = [];
  for (let p = el; p; p = p.parentElement) {
    const s = getComputedStyle(p);
    if (s.backgroundImage && s.backgroundImage !== "none") return null;
    const c = parseColor(s.backgroundColor);
    if (c && c.a > 0) {
      layers.push({ rgb: c.rgb, a: c.a });
      if (c.a >= 1) break;
    }
    if (p === document.body) break;
  }
  let rgb = [255, 255, 255];
  for (const l of layers.reverse()) rgb = over(l.rgb, l.a, rgb);
  return rgb;
};
var fadedOut = (el) => {
  for (let p = el; p && p !== document.body && p !== scope.el; p = p.parentElement)
    if (Number(getComputedStyle(p).opacity) < 1 || p.getAttribute("aria-disabled") === "true" || p.hasAttribute("disabled")) return true;
  return false;
};
var ratioText = (n) => `${Math.floor(n * 10) / 10}:1`;
var propsOf = (el) => {
  try {
    const key = Object.keys(el).find((k) => k.startsWith("__reactProps$"));
    return key ? el[key] ?? null : null;
  } catch {
    return null;
  }
};
var short = (file) => file.replace(/^.*?\/(src|app|components|stories|lib|pages)\//, "$1/").replace(/^\/+/, "");
var fileOf = (el) => {
  let f = fiberOf(el);
  for (let i = 0; f && i < 40; i++) {
    const file = fileOfFiber(f);
    if (file && !/node_modules|\/\.vite[\w-]*\/|\/deps\//.test(file) && !/\.storybook[\w-]*\//.test(file)) return short(file);
    f = f._debugOwner ?? f.return ?? null;
  }
  return "";
};

// src/products/accessibility/problems/rules.ts
var words = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
var nameHasLabel = (name, visible) => {
  const v = words(visible);
  if (!v) return true;
  return ` ${words(name)} `.includes(` ${v} `) || words(name).includes(v);
};
var COLOUR_ONLY = /* @__PURE__ */ new Set(["color", "background-color", "fill", "stroke", "opacity", "border-color"]);
var lookDiff = (a, b) => [.../* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => a[k] !== b[k]);
var hasSecondCue = (diff) => diff.some((k) => !COLOUR_ONLY.has(k.replace(/^\d+:/, "")));
var focusTwins = (selector) => [":focus-within", ":focus-visible", ":focus"].map((f) => selector.replace(/:hover/g, f));
var hoverReveals = (selectorList) => selectorList.split(/,(?![^()]*\))/).map((s) => s.trim()).filter(
  (s) => /^[^\s>+~]*\s*[\s>+~]\s*[^\s>+~]/.test(s.slice(s.lastIndexOf(":hover") + 6)) && s.includes(":hover")
);
var partlyCut = (text, clip, axes = { x: true, y: true }, owner = text, slack = 1.5) => {
  const inside = owner.x < clip.x + clip.w && owner.x + owner.w > clip.x && owner.y < clip.y + clip.h && owner.y + owner.h > clip.y;
  if (!inside) return false;
  return axes.x && (text.x < clip.x - slack || text.x + text.w > clip.x + clip.w + slack) || axes.y && (text.y < clip.y - slack || text.y + text.h > clip.y + clip.h + slack);
};
var overlapping = (a, b, min = 4) => Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > min && Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > Math.max(min, Math.min(a.h, b.h) * 0.4);
var oddOne = (looks) => {
  if (looks.length < 3) return -1;
  const keys = looks.map((l) => JSON.stringify(Object.entries(l).sort()));
  const kinds = /* @__PURE__ */ new Map();
  keys.forEach((k, i) => kindsAdd(kinds, k, i));
  if (kinds.size !== 2) return -1;
  const one = [...kinds.values()].find((v) => v.length === 1);
  return one?.[0] ?? -1;
};
var kindsAdd = (m, k, i) => m.set(k, [...m.get(k) ?? [], i]);
var stateOf = (attrs) => {
  const vals = Object.values(attrs).filter((v) => v !== null);
  if (!vals.length) return "";
  return vals.some((v) => v !== "false") ? "on" : "off";
};
var cropBox = (b, clip, axes) => {
  const x = axes.x ? Math.max(b.x, clip.x) : b.x;
  const y = axes.y ? Math.max(b.y, clip.y) : b.y;
  const w = (axes.x ? Math.min(b.x + b.w, clip.x + clip.w) : b.x + b.w) - x;
  const h = (axes.y ? Math.min(b.y + b.h, clip.y + clip.h) : b.y + b.h) - y;
  return w > 0 && h > 0 ? { x, y, w, h } : null;
};

// src/products/accessibility/problems/checks-page.ts
var boxOf2 = (r) => ({ x: r.left, y: r.top, w: r.width, h: r.height });
var readingStops = (root2) => {
  const stops = [];
  const walk = (el) => {
    if (isOurs(el) || el.tagName === "SCRIPT" || el.tagName === "STYLE") return;
    if (el.getAttribute("aria-hidden") === "true" || el.hasAttribute("inert")) return;
    const cs = getComputedStyle(el);
    if (cs.display === "none") return;
    const take = () => {
      const r = el.getBoundingClientRect();
      if (r.width && r.height && cs.visibility !== "hidden") stops.push({ el, rect: r });
    };
    if (el.matches(HEADING) || el.matches(INTERACTIVE) || el.matches(IMAGE) && nameOf(el)) return take();
    if (ownText(el)) {
      take();
      if (!el.querySelector(`${INTERACTIVE},${HEADING},${IMAGE}`)) return;
    }
    for (const c of Array.from(el.children)) walk(c);
  };
  for (const c of Array.from(root2.children)) walk(c);
  return stops;
};
var orderHits = (root2, out) => {
  const stops = readingStops(root2);
  stops.forEach((s, i) => {
    const before = stops[i - 1];
    if (before && (fixedAbove(s.el) || fixedAbove(before.el))) return;
    const sameColumn = before && s.rect.left < before.rect.right - 4 && s.rect.right > before.rect.left + 4;
    if (before && sameColumn && s.rect.top < before.rect.top - 8)
      out.push({ check: "order", el: s.el, message: `Read number ${i + 1}, but it sits above number ${i}.`, what: describe(s.el) });
  });
  return stops.length;
};
var gapBetween = (a, b) => Math.hypot(Math.max(0, a.left - b.right, b.left - a.right), Math.max(0, a.top - b.bottom, b.top - a.bottom));
var closeHits = (targets, out) => {
  for (const t of targets) {
    if (t.r.width >= 44 && t.r.height >= 44) continue;
    let best = null;
    for (const o of targets) {
      if (o === t || o.el.contains(t.el) || t.el.contains(o.el)) continue;
      const gap = gapBetween(t.r, o.r);
      if (gap < 8 && (!best || gap < best.gap)) best = { el: o.el, gap };
    }
    if (best)
      out.push({
        check: "close",
        el: t.el,
        message: `A small target (${Math.round(t.r.width)} \xD7 ${Math.round(t.r.height)} px) only ${Math.round(best.gap)} px from ${describe(best.el)}. Keep 8 px between small targets.`,
        what: describe(t.el)
      });
  }
};
var ITEM = "a[href],button,[role=tab],[role=radio],[role=menuitemradio],[role=button],[role=link],[role=option],[role=switch]";
var GROUP = "nav,[role=tablist],[role=radiogroup],[role=toolbar],[role=menu],[role=group],[role=listbox],[role=navigation]";
var STATE = ["aria-selected", "aria-pressed", "aria-current", "aria-checked"];
var seen = (el) => {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden";
};
var isOff = (el) => el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true";
var attrsOf = (el) => Object.fromEntries(STATE.map((a) => [a, el.getAttribute(a)]));
var restLookOf = (item) => {
  const sets = /* @__PURE__ */ new Map();
  const put = (k, v) => sets.set(k, (sets.get(k) ?? /* @__PURE__ */ new Set()).add(v));
  const focused = item.matches(":focus-visible,:focus");
  for (const el of [item, ...Array.from(item.querySelectorAll("*")).slice(0, 14)]) {
    const s = getComputedStyle(el);
    put("color", s.color);
    put("opacity", s.opacity);
    put("background-color", s.backgroundColor);
    put("bg-fill", alphaOf(s.backgroundColor) === 0 ? "none" : "filled");
    put("font-weight", s.fontWeight);
    put("font-style", s.fontStyle);
    put("text-decoration", s.textDecorationLine);
    for (const side of ["top", "right", "bottom", "left"]) {
      const w = parseFloat(s.getPropertyValue(`border-${side}-width`)) || 0;
      put(`border-${side}`, s.getPropertyValue(`border-${side}-style`) === "none" || w === 0 ? "none" : `${w}`);
    }
    put("border-color", s.borderTopColor);
    if (!focused) put("shadow", s.boxShadow === "none" ? "none" : "some");
    if (el.closest("svg")) {
      put("fill", s.fill);
      put("stroke", s.stroke);
      put("fill-mode", s.fill === "none" ? "none" : "paint");
      put("stroke-mode", s.stroke === "none" ? "none" : "paint");
    }
  }
  const out = {};
  for (const [k, v] of sets) out[k] = [...v].sort().join(" ; ");
  return out;
};
var textOf = (el) => (el.textContent ?? "").replace(/\s+/g, " ").trim();
var itemGroups = (root2, usable) => {
  const groups = [];
  const have = /* @__PURE__ */ new Set();
  const add = (items) => {
    if (items.length < 2 || items.length > 14 || items.some((i) => have.has(i))) return;
    items.forEach((i) => have.add(i));
    groups.push(items);
  };
  const keep = (list) => {
    const tag = (e) => `${e.tagName}|${e.getAttribute("role") ?? ""}`;
    const counts = /* @__PURE__ */ new Map();
    list.forEach((e) => counts.set(tag(e), (counts.get(tag(e)) ?? 0) + 1));
    const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    return list.filter((e) => tag(e) === top);
  };
  for (const box of Array.from(root2.querySelectorAll(GROUP))) {
    if (isOurs(box) || !seen(box)) continue;
    add(keep(Array.from(box.querySelectorAll(ITEM)).filter((e) => !e.parentElement?.closest(ITEM) && usable(e))));
  }
  for (const el of Array.from(root2.querySelectorAll(STATE.map((a) => `[${a}]`).join(",")))) {
    const parent = el.parentElement;
    if (!parent || isOurs(el) || have.has(el)) continue;
    add(keep(Array.from(parent.children).filter((e) => e.matches(ITEM) && usable(e))));
  }
  return groups;
};
var selectedHits = (root2, out) => {
  for (const items of itemGroups(root2, (e) => !isOurs(e) && seen(e) && !isOff(e))) {
    if (items.some((i) => i.matches("input") || i.querySelector("input[type=radio],input[type=checkbox]"))) continue;
    const looks = items.map(restLookOf);
    const states = items.map((i) => stateOf(attrsOf(i)));
    let sel = oddOne(looks);
    if (sel < 0) {
      const on = states.map((s, i) => s === "on" ? i : -1).filter((i) => i >= 0);
      if (on.length === 1 && items.length === 2) sel = on[0] ?? -1;
    }
    if (sel < 0) continue;
    const item = items[sel];
    const mine = looks[sel];
    const other = looks[looks.findIndex((_, i) => i !== sel)];
    if (!item || !mine || !other) continue;
    const diff = lookDiff(mine, other);
    if (!diff.length) continue;
    if (!states.some(Boolean) && !item.closest("[role=tablist],[role=radiogroup],[role=listbox]") && (!item.closest("nav,[role=navigation]") || sel === items.length - 1 && diff.includes("bg-fill"))) continue;
    const words2 = textOf(item).slice(0, 24);
    if (!hasSecondCue(diff))
      out.push({ check: "selected", el: item, message: `"${words2}" looks selected only by colour. Add weight, an underline, an icon or a border (WCAG 1.4.1).`, what: describe(item) });
    if (states[sel] !== "on")
      out.push({
        check: "selected",
        el: item,
        message: `"${words2}" looks selected, but the code does not say so. Add aria-selected, aria-pressed, aria-current or aria-checked (WCAG 4.1.2).`,
        what: describe(item)
      });
  }
};
var disabledHits = (root2, out) => {
  const faded = (el) => {
    let o = 1;
    for (let p = el; p && p !== root2; p = p.parentElement) o *= Number(getComputedStyle(p).opacity);
    return o;
  };
  for (const items of itemGroups(root2, (e) => !isOurs(e) && seen(e))) {
    if (items.length < 2) continue;
    const said = items.map(isOff);
    const op = items.map(faded);
    const top = Math.max(...op);
    items.forEach((item, i) => {
      if (said[i] || top - (op[i] ?? 1) < 0.25) return;
      if (stateOf(attrsOf(item)) === "on") return;
      out.push({
        check: "disabled",
        el: item,
        message: `"${textOf(item).slice(0, 24)}" looks off, but the code does not say so. Add disabled or aria-disabled="true" (WCAG 4.1.2).`,
        what: describe(item)
      });
    });
  }
};
var norm = (s) => s.replace(/\s+/g, " ").trim();
var eachRule = (fn) => {
  const walk = (rules) => {
    for (const r of Array.from(rules)) {
      fn(r);
      if ("cssRules" in r && r.cssRules) walk(r.cssRules);
    }
  };
  for (const sh of pageSheets(true)) walk(sh.cssRules);
};
var REVEAL = ["display", "visibility", "opacity", "height", "max-height", "width", "clip-path", "transform"];
var reveals = (st) => {
  const v = (p) => st.getPropertyValue(p).trim();
  return v("display") !== "" && v("display") !== "none" || v("visibility") === "visible" || v("opacity") !== "" && Number(v("opacity")) > 0 || REVEAL.some((p) => !["display", "visibility", "opacity"].includes(p) && v(p) !== "" && !/^0(px)?$/.test(v(p)));
};
var ruleCache = null;
var hoverRules = () => {
  const all = [];
  let count = 0;
  eachRule((r) => {
    count++;
    if (r instanceof CSSStyleRule) all.push(r);
  });
  const key = `${document.styleSheets.length}:${count}`;
  if (ruleCache?.key === key) return ruleCache.rules;
  const known = /* @__PURE__ */ new Set();
  for (const r of all) for (const sel of r.selectorText.split(/,(?![^()]*\))/)) known.add(norm(sel));
  const rules = [];
  for (const r of all) {
    if (!r.selectorText.includes(":hover") || !reveals(r.style)) continue;
    for (const part2 of hoverReveals(r.selectorText)) rules.push({ part: norm(part2), twin: focusTwins(norm(part2)).some((t) => known.has(norm(t))) });
  }
  ruleCache = { key, rules };
  return rules;
};
var hiddenNow = (el) => {
  const s = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  return s.display === "none" || s.visibility === "hidden" || Number(s.opacity) === 0 || r.width === 0 || r.height === 0;
};
var focusable = (el) => el.matches(`${INTERACTIVE},[tabindex]`) || Boolean(el.querySelector(INTERACTIVE));
var HOVER_PROPS = ["onMouseEnter", "onMouseOver", "onPointerEnter", "onHoverIn"];
var hoverFocusHits = (root2, out) => {
  const done = /* @__PURE__ */ new Set();
  for (const { part: part2, twin } of hoverRules()) {
    const subject = norm(part2.slice(0, part2.lastIndexOf(":hover")));
    let shown2 = [];
    try {
      shown2 = Array.from(root2.querySelectorAll(norm(part2.replace(/:hover/g, ""))));
    } catch {
      continue;
    }
    for (const t of shown2) {
      if (isOurs(t) || !hiddenNow(t)) continue;
      let trigger = null;
      try {
        trigger = subject ? t.closest(subject) : null;
      } catch {
        trigger = null;
      }
      trigger ??= t.previousElementSibling ?? t.parentElement;
      if (!trigger || done.has(trigger)) continue;
      done.add(trigger);
      const words2 = (t.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 24);
      out.push({
        check: "hoverfocus",
        el: trigger,
        message: twin ? `Shows ${words2 ? `"${words2}"` : "content"} on hover and on focus, in style rules only, so Escape cannot close it. Check by hand (WCAG 1.4.13).` : `Shows ${words2 ? `"${words2}"` : "content"} only on hover: the keyboard cannot bring it up. Check by hand (WCAG 1.4.13).`,
        what: describe(trigger)
      });
    }
  }
  for (const el of Array.from(root2.querySelectorAll("*"))) {
    if (isOurs(el) || done.has(el)) continue;
    const props = propsOf(el);
    if (!props || !HOVER_PROPS.some((k) => typeof props[k] === "function")) continue;
    if (focusable(el) || el.closest(INTERACTIVE)) continue;
    done.add(el);
    out.push({
      check: "hoverfocus",
      el,
      message: "Reacts to the pointer on something the keyboard cannot reach. If it shows content, make it show on focus too. Check by hand (WCAG 1.4.13).",
      what: describe(el)
    });
  }
};
var CLIP_WORDS = {
  size: "at 200% text size (WCAG 1.4.4)",
  spacing: "with text spacing on (WCAG 1.4.12)",
  long: "with long text (WCAG 1.4.4)"
};
var clipModesOf = (globals2) => {
  const out = [];
  if ((Number(globals2.textSize ?? 1) || 1) >= 2) out.push("size");
  if (globals2.textSpacing === "on") out.push("spacing");
  if (globals2.pretendLength === "long") out.push("long");
  return out;
};
var lineBoxes = (el) => {
  const out = [];
  for (const n of Array.from(el.childNodes)) {
    if (n.nodeType !== 3 || !(n.textContent ?? "").trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(n);
    for (const q of Array.from(range.getClientRects())) if (q.width > 0 && q.height > 0) out.push(boxOf2(q));
  }
  return out;
};
var unionOf = (b) => {
  if (!b.length) return null;
  const x = Math.min(...b.map((o) => o.x));
  const y = Math.min(...b.map((o) => o.y));
  return { x, y, w: Math.max(...b.map((o) => o.x + o.w)) - x, h: Math.max(...b.map((o) => o.y + o.h)) - y };
};
var CLIPS = /hidden|clip/;
var fixedAbove = (el) => {
  for (let p = el; p && p !== document.body; p = p.parentElement) if (/fixed|sticky/.test(getComputedStyle(p).position)) return true;
  return false;
};
var clippedHits = (top, modes, out) => {
  if (!modes.length) return;
  const when = modes.map((m) => CLIP_WORDS[m]).join(" and ");
  const texts = [];
  const reported = /* @__PURE__ */ new Set();
  for (const el of Array.from(top.querySelectorAll("*")).slice(0, 4e3)) {
    if (isOurs(el) || el.closest("svg") || el.closest('[aria-hidden="true"]')) continue;
    if (!ownText(el)) continue;
    const s = getComputedStyle(el);
    if (s.display === "none" || s.visibility === "hidden") continue;
    const lines = lineBoxes(el);
    const text = unionOf(lines);
    if (!text) continue;
    let visible = lines;
    let flagged = false;
    for (let p = el; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
      if (isOurs(p)) break;
      const ps = getComputedStyle(p);
      const axes = { x: CLIPS.test(ps.overflowX), y: CLIPS.test(ps.overflowY) };
      if (!axes.x && !axes.y) continue;
      const r = p.getBoundingClientRect();
      const px = (v) => parseFloat(v) || 0;
      const bl = px(ps.borderLeftWidth);
      const br = px(ps.borderRightWidth);
      const bt = px(ps.borderTopWidth);
      const bb = px(ps.borderBottomWidth);
      const clip = { x: r.left + bl, y: r.top + bt, w: r.width - bl - br, h: r.height - bt - bb };
      if (clip.w <= 2 || clip.h <= 2) {
        visible = [];
        break;
      }
      if (!flagged && !reported.has(p) && partlyCut(text, clip, axes, boxOf2(el.getBoundingClientRect()))) {
        reported.add(p);
        flagged = true;
        const shown2 = (el.textContent ?? "").replace(/\s+/g, " ").trim();
        out.push({
          check: "clipped",
          el,
          message: `"${shown2.slice(0, 24)}${shown2.length > 24 ? "\u2026" : ""}" is ${s.textOverflow === "ellipsis" || ps.textOverflow === "ellipsis" ? "shortened" : "cut off"} ${when}.`,
          what: describe(el)
        });
      }
      visible = visible.map((l) => cropBox(l, clip, axes)).filter((l) => l !== null);
    }
    if (texts.length < 250 && visible.length) texts.push({ el, lines: visible });
  }
  for (let j = 1; j < texts.length; j++) {
    const b = texts[j];
    if (!b || reported.has(b.el) || fixedAbove(b.el)) continue;
    for (let i = 0; i < j; i++) {
      const a = texts[i];
      if (!a || a.el.contains(b.el) || b.el.contains(a.el) || fixedAbove(a.el)) continue;
      if (a.lines.some((l) => b.lines.some((m) => overlapping(l, m)))) {
        reported.add(b.el);
        out.push({ check: "clipped", el: b.el, message: `This text overlaps ${describe(a.el)} ${when}.`, what: describe(b.el) });
        break;
      }
    }
  }
};
var behindSheetHits = (top, out) => {
  const sheet = openSheet(top, isOurs);
  if (!sheet) return;
  const behind = tabStops(top, isOurs).filter((el) => !sheet.panel.contains(el) && !el.closest('[aria-hidden="true"]'));
  const first = behind[0];
  if (!first) return;
  const n = behind.length;
  const label = first.getAttribute("aria-label")?.trim();
  const shown2 = describe(first);
  const firstWords = label && !shown2.includes('"') ? `${shown2} "${label}"` : shown2;
  out.push({
    check: "behindsheet",
    el: sheet.panel,
    message: `The keyboard can reach ${n} thing${n === 1 ? "" : "s"} behind this sheet, first ${firstWords}. Make the rest of the page inert while it is open (WCAG 2.4.3).`,
    what: describe(sheet.panel)
  });
};

// src/products/accessibility/problems/list.ts
var CHECKS = [
  { key: "contrast", part: "problems", title: "Text contrast", axe: true },
  { key: "names", part: "problems", title: "Missing names", axe: true },
  { key: "headings", part: "problems", title: "Heading order", axe: true },
  { key: "order", part: "problems", title: "Reading order" },
  { key: "placeholder", part: "problems", title: "Placeholder as label" },
  { key: "labelname", part: "problems", title: "Label in name" },
  { key: "nontext", part: "problems", title: "Icon and border contrast" },
  { key: "cbconfuse", part: "problems", title: "Colour blindness" },
  { key: "coloralone", part: "problems", title: "Colour alone" },
  { key: "smalltext", part: "problems", title: "Small text" },
  { key: "target24", part: "problems", title: "Target size 24 px", axe: true },
  { key: "close", part: "problems", title: "Targets too close" },
  { key: "hoverfocus", part: "problems", title: "Content on hover or focus" },
  { key: "clipped", part: "problems", title: "Cut-off text" },
  { key: "behindsheet", part: "problems", title: "The keyboard can reach what's behind the sheet" },
  { key: "more", part: "problems", title: "Other WCAG rules", axe: true },
  { key: "aaa", part: "problems", title: "Contrast AAA (stricter)", note: true, axe: true },
  { key: "review", part: "problems", title: "Contrast to check by eye", note: true, axe: true },
  { key: "focus", part: "states", title: "Focus ring" },
  { key: "statecontrast", part: "states", title: "Contrast in states" },
  { key: "selected", part: "states", title: "Selected state" },
  { key: "disabled", part: "states", title: "Disabled state" },
  { key: "looks", part: "states", title: "Hover, pressed and disabled looks" }
];
var infoOf = (key) => CHECKS.find((c) => c.key === key) ?? CHECKS[0];
var advice = { kitChecks: false };
var isNote = (key) => infoOf(key).note === true || advice.kitChecks && !infoOf(key).axe;
var listOrder = (found) => {
  const rank = (k) => {
    const i = CHECKS.findIndex((c) => c.key === k);
    const info = infoOf(k);
    return (isNote(k) ? 2e3 : info.part === "states" ? 1e3 : 0) + i;
  };
  return found.map((f, i) => ({ f, i })).sort((a, b) => rank(a.f.check) - rank(b.f.check) || a.i - b.i).map((x) => x.f);
};
var MIN_TEXT_PX = 14;

// src/products/accessibility/shared.ts
var G_VISION = "vision";
var G_TEXT_SIZE = "textSize";
var G_REFLOW = "reflow";
var G_INVERT = "smartInvert";
var G_SPACING = "textSpacing";
var G_MOTION = "reducedMotion";
var G_FORCED = "forcedColours";
var G_TAP = "tapTargets";
var G_ORDER = "focusOrder";
var G_RING = "noFocusRing";
var TEXT_MIN = 80;
var TEXT_MAX = 200;
var textPercent = (v) => Math.min(TEXT_MAX, Math.max(TEXT_MIN, Math.round((Number(v ?? 1) || 1) * 100 / 10) * 10));
var VISION = ["protanopia", "deuteranopia", "tritanopia", "achromatopsia", "blurred"];
var isVision = (v) => typeof v === "string" && VISION.includes(v);
var MIN_TARGET = 44;
var EVT_PROBLEMS_OPEN = "design-kit/a11y/problems-open";
var EVT_PROBLEMS_CLOSE = "design-kit/a11y/problems-close";
var EVT_PROBLEMS = "design-kit/a11y/problems";
var EVT_PROBLEMS_SHOW = "design-kit/a11y/problems-show";
var itemOn = (config2, global) => !config2?.items || config2.items.includes(global);
var CONFIG_KEY = "__designKitAccessibility";

// src/products/accessibility/problems/axe.ts
var RULE_CHECK = {
  "color-contrast": "contrast",
  "color-contrast-enhanced": "aaa",
  "heading-order": "headings",
  "page-has-heading-one": "headings",
  "empty-heading": "headings",
  "target-size": "target24",
  "button-name": "names",
  "link-name": "names",
  "image-alt": "names",
  "input-image-alt": "names",
  "input-button-name": "names",
  "svg-img-alt": "names",
  "role-img-alt": "names",
  "area-alt": "names",
  "object-alt": "names",
  "select-name": "names",
  label: "names",
  "aria-command-name": "names",
  "aria-input-field-name": "names",
  "aria-toggle-field-name": "names",
  "aria-meter-name": "names",
  "aria-progressbar-name": "names",
  "aria-tooltip-name": "names",
  "aria-treeitem-name": "names",
  "aria-dialog-name": "names",
  "frame-title": "names",
  "summary-name": "names"
};
var PAGE_RULES = ["document-title", "html-has-lang", "html-lang-valid", "html-xml-lang-mismatch", "valid-lang", "bypass", "region", "landmark-one-main", "meta-viewport", "meta-viewport-large", "meta-refresh", "skip-link"];
var axeOptions = (screen) => ({
  runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] },
  rules: {
    ...Object.fromEntries(PAGE_RULES.map((id) => [id, { enabled: false }])),
    "color-contrast-enhanced": { enabled: true },
    "page-has-heading-one": { enabled: screen }
  },
  resultTypes: ["violations", "incomplete"]
});
var ADDON_EXCLUDE = [".sb-wrapper", "#storybook-docs", "#storybook-highlights-root"];
var ADDON_OFF_RULES = ["region"];
var storyAxe = (a11y, exclude) => {
  const context = { include: document.body, exclude: [...ADDON_EXCLUDE, ...exclude] };
  const given = a11y.context;
  if (given !== void 0) {
    const parts = typeof given === "object" && given !== null ? given : {};
    if (parts.include !== void 0) context.include = parts.include;
    else if (parts.exclude === void 0) context.include = given;
    if (parts.exclude !== void 0) context.exclude = context.exclude.concat(parts.exclude);
  }
  const config2 = { ...a11y.config, rules: [...ADDON_OFF_RULES.map((id) => ({ id, enabled: false })), ...a11y.config?.rules ?? []] };
  const options = a11y.options ?? {};
  const off = Object.fromEntries(config2.rules.filter((r) => r.id && r.enabled === false).map((r) => [r.id, { enabled: false }]));
  const run2 = options.runOnly ? { ...options, rules: { ...off, ...options.rules } } : { ...options };
  return { context, config: config2, options: { ...run2, resultTypes: ["violations", "incomplete"] } };
};
var REVIEW_WHY = {
  bgImage: "The text sits on a picture, so its contrast could not be measured",
  imgNode: "The text sits on a picture, so its contrast could not be measured",
  bgGradient: "The text sits on a gradient, so its contrast could not be measured",
  bgOverlap: "Something on the screen covers this text, so its contrast could not be measured",
  elmPartiallyObscured: "Something on the screen partly covers this text, so its contrast could not be measured",
  elmPartiallyObscuring: "This text partly covers something else, so its contrast could not be measured",
  fgAlpha: "The text colour is see-through, so its contrast could not be measured",
  pseudoContent: "A decoration sits behind the text, so its contrast could not be measured"
};
var contrastOf = (n) => n.any?.[0]?.data ?? {};
var ratio = (r) => `${Math.floor((r ?? 0) * 100) / 100}:1`;
var needs = (c) => (c.expectedContrastRatio ?? "").replace(/:1$/, "") || "4.5";
var firstLine = (n) => [...n.any ?? [], ...n.all ?? [], ...n.none ?? []].map((c) => c.message).find(Boolean) ?? "";
var sentence = (s) => {
  const t = s.trim().replace(/\s+/g, " ");
  return t ? `${t[0]?.toUpperCase()}${t.slice(1)}${/[.!?]$/.test(t) ? "" : "."}` : "";
};
var messageOf = (rule, n, check) => {
  if (check === "contrast") return `Text contrast ${ratio(contrastOf(n).contrastRatio)}. It needs ${needs(contrastOf(n))}:1 (WCAG 1.4.3).`;
  if (check === "aaa") return `Contrast ${ratio(contrastOf(n).contrastRatio)}. Passes AA, but AAA (stricter) asks for ${needs(contrastOf(n))}:1.`;
  if (check === "review") return `${REVIEW_WHY[contrastOf(n).messageKey ?? ""] ?? "The contrast could not be measured"}. Check it by eye (WCAG 1.4.3).`;
  if (rule.id === "page-has-heading-one") return "This screen has no level 1 heading.";
  if (rule.id === "heading-order") return "Heading levels should only go up one at a time.";
  if (rule.id === "empty-heading") return "This heading has no text.";
  if (rule.id === "target-size") return `${sentence(firstLine(n))} Targets need 24 \xD7 24 px, or room around them (WCAG 2.5.8).`;
  if (check === "names") return `${sentence(rule.help)} ${sentence(firstLine(n))}`.trim();
  return `${sentence(rule.help)} ${sentence(firstLine(n))}`.trim();
};
var hitsFromAxe = (result, find) => {
  const out = [];
  const groups = /* @__PURE__ */ new Map();
  const add = (rule, check) => {
    for (const n of rule.nodes) {
      const el = find(n.target);
      if (!el) continue;
      const hit = { check, el, message: messageOf(rule, n, check) };
      if (check !== "contrast" && check !== "aaa") {
        out.push(hit);
        continue;
      }
      const c = contrastOf(n);
      const key = `${check}|${c.fgColor}|${c.bgColor}|${c.fontSize}|${c.fontWeight}`;
      const had = groups.get(key);
      if (had) had.more++;
      else groups.set(key, { hit, more: 0 });
    }
  };
  for (const rule of result.violations) add(rule, RULE_CHECK[rule.id] ?? "more");
  for (const rule of result.incomplete)
    if (rule.id === "color-contrast") add({ ...rule, nodes: rule.nodes.filter((n) => contrastOf(n).messageKey in REVIEW_WHY) }, "review");
  for (const { hit, more } of groups.values())
    out.push(more ? { ...hit, message: `${hit.message} The same for ${more} more text${more === 1 ? "" : "s"} with these colours.` } : hit);
  return out;
};

// src/products/accessibility/problems/look.ts
var SAME_DELTA_E = 2;
var SAME_OPACITY = 0.03;
var SAME_WIDTH = 0.5;
var CLEAR = { rgb: [0, 0, 0], a: 0 };
var WHITE = [255, 255, 255];
var BLACK = [0, 0, 0];
var colourDiffers = (x, y) => {
  const a = x ?? CLEAR;
  const b = y ?? CLEAR;
  return [WHITE, BLACK].some((back) => deltaE(over(a.rgb, a.a, back), over(b.rgb, b.a, back)) >= SAME_DELTA_E);
};
var edgeDiffers = (a, b) => {
  if (!a || !b) return Boolean(a) !== Boolean(b);
  return Math.abs(a.w - b.w) >= SAME_WIDTH || colourDiffers(a.c, b.c);
};
var lookChanges = (a, b) => {
  const out = [];
  if (a.outline || b.outline) {
    if (edgeDiffers(a.outline, b.outline)) out.push("outline");
  }
  if (a.borders.some((e, i) => edgeDiffers(e, b.borders[i] ?? null))) out.push("border");
  if (colourDiffers(a.bg, b.bg)) out.push("background");
  if (a.bgImage !== b.bgImage) out.push("background");
  if (colourDiffers(a.color, b.color)) out.push("text colour");
  if (a.paint !== b.paint) out.push("icon colour");
  if (a.shadow !== b.shadow) out.push("shadow");
  if (Math.abs(a.opacity - b.opacity) >= SAME_OPACITY) out.push("opacity");
  if (a.transform !== b.transform) out.push("transform");
  if (a.deco !== b.deco) out.push("underline");
  if (a.filter !== b.filter) out.push("filter");
  return out;
};
var probesChange = (a, b) => {
  const out = /* @__PURE__ */ new Set();
  a.forEach((l, i) => {
    const m = b[i];
    if (m) for (const c of lookChanges(l, m)) out.add(c);
  });
  return [...out];
};
var ringShadows = (value) => {
  if (!value || value === "none") return [];
  const out = [];
  let depth = 0;
  let from = 0;
  const layers = [];
  for (let i = 0; i <= value.length; i++) {
    const ch2 = value[i];
    if (ch2 === "(") depth++;
    else if (ch2 === ")") depth--;
    else if (ch2 === "," && depth === 0 || i === value.length) {
      layers.push(value.slice(from, i).trim());
      from = i + 1;
    }
  }
  for (const layer2 of layers) {
    if (/\binset\b/.test(layer2)) continue;
    const m = /rgba?\(([^)]+)\)/.exec(layer2);
    if (!m) continue;
    const n = (m[1] ?? "").split(/[\s,/]+/).filter(Boolean).map(Number);
    const rest = layer2.replace(m[0], "").trim().split(/\s+/).map((t) => parseFloat(t));
    const [x, y, blur, spread] = rest;
    if (x === 0 && y === 0 && !blur && (spread ?? 0) >= 1)
      out.push({
        c: { rgb: [n[0] ?? 0, n[1] ?? 0, n[2] ?? 0], a: n.length > 3 ? n[3] ?? 1 : 1 },
        spread: spread ?? 0
      });
  }
  return out;
};
var ringContrast = (focus, rest, outside, inside) => {
  const ratios = [];
  const on = (c, back) => contrast(over(c.rgb, c.a, back), back);
  if (focus.outline && edgeDiffers(focus.outline, rest.outline))
    ratios.push(on(focus.outline.c, focus.outline.offset < 0 ? inside : outside));
  if (focus.shadow !== rest.shadow) for (const r of ringShadows(focus.shadow)) ratios.push(on(r.c, outside));
  return ratios.length ? Math.max(...ratios) : null;
};
var needFor = (size, weight) => size >= 24 || size >= 18.66 && weight >= 700 ? 3 : 4.5;

// src/products/accessibility/problems/checks-states.ts
var MAX_CONTROLS = 80;
var PROBE_BELOW = 12;
var PROBE_ABOVE = 3;
var settle2 = (el) => {
  for (const a of el.getAnimations({ subtree: true })) if (a instanceof CSSTransition) a.finish();
};
var colourOf = (v) => {
  const c = parseColor(v);
  return c && c.a > 0 ? { rgb: c.rgb, a: c.a } : null;
};
var edge = (style, width, colour) => {
  const w = parseFloat(width);
  return /^(none|hidden)$/.test(style) || !(w > 0) ? null : { w, c: colourOf(colour) ?? { rgb: [0, 0, 0], a: 0 } };
};
var lookOf = (el) => {
  const s = getComputedStyle(el);
  const o = edge(s.outlineStyle, s.outlineWidth, s.outlineColor);
  const svg = el.namespaceURI === "http://www.w3.org/2000/svg";
  return {
    outline: o && { ...o, offset: parseFloat(s.outlineOffset) || 0 },
    borders: [
      edge(s.borderTopStyle, s.borderTopWidth, s.borderTopColor),
      edge(s.borderRightStyle, s.borderRightWidth, s.borderRightColor),
      edge(s.borderBottomStyle, s.borderBottomWidth, s.borderBottomColor),
      edge(s.borderLeftStyle, s.borderLeftWidth, s.borderLeftColor)
    ],
    bg: colourOf(s.backgroundColor),
    bgImage: s.backgroundImage,
    color: colourOf(s.color),
    paint: svg ? `${s.fill}|${s.stroke}` : "",
    shadow: s.boxShadow,
    opacity: parseFloat(s.opacity),
    transform: s.transform,
    deco: s.textDecorationLine,
    filter: s.filter
  };
};
var probeNodes = (el) => {
  const up = [];
  for (let p = el.parentElement, i = 0; p && p !== document.body && i < PROBE_ABOVE; p = p.parentElement, i++) up.push(p);
  return [el, ...up, ...Array.from(el.querySelectorAll("*")).slice(0, PROBE_BELOW)];
};
var probe2 = (nodes) => nodes.map(lookOf);
var withDisabled = (el, off, fn) => {
  const aria = el.hasAttribute("aria-disabled") && !el.hasAttribute("disabled");
  const attr = aria ? "aria-disabled" : "disabled";
  const was = el.getAttribute(attr);
  if (off) {
    if (aria) el.setAttribute(attr, "false");
    else el.removeAttribute(attr);
  } else el.setAttribute(attr, aria ? "true" : "");
  try {
    settle2(el);
    return fn();
  } finally {
    if (was === null) el.removeAttribute(attr);
    else el.setAttribute(attr, was);
    settle2(el);
  }
};
var FORM = "input,select,textarea";
var BUTTONISH = "button,[role=button],[role=tab],[role=switch],[role=menuitem],[role=option],summary";
var JS_HOVER = /^on(Mouse|Pointer)(Enter|Over|Move)$|^onHover(In|Out)?$/;
var JS_PRESS = /^on(MouseDown|PointerDown|TouchStart|PressIn)$/;
var inScript = (el, names) => {
  for (let p = el, i = 0; p && i < 3; p = p.parentElement, i++) {
    const props = propsOf(p);
    if (props && Object.keys(props).some((k) => names.test(k) && typeof props[k] === "function")) return true;
  }
  return false;
};
var textHolders = (el) => [el, ...Array.from(el.querySelectorAll("*")).slice(0, 20)].filter((n) => ownText(n) && !isOurs(n));
var textRatio = (n) => {
  const s = getComputedStyle(n);
  const fg = parseColor(s.color);
  const bg = backdropOf(n);
  if (!fg || !bg || fg.a === 0) return null;
  return { ratio: contrast(over(fg.rgb, fg.a, bg), bg), need: needFor(parseFloat(s.fontSize), Number(s.fontWeight)) };
};
var stateHits = (controls, out) => {
  const groups = /* @__PURE__ */ new Map();
  for (const el of controls) {
    if (isOurs(el)) continue;
    const key = [
      el.localName,
      el.getAttribute("role") ?? "",
      el.getAttribute("type") ?? "",
      String(el.className),
      el.getAttribute("style") ?? "",
      el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true"
    ].join("|");
    const g = groups.get(key);
    if (g) g.n++;
    else if (groups.size < MAX_CONTROLS) groups.set(key, { el, n: 1 });
  }
  if (!groups.size) return;
  const offTags = new Set(Array.from(document.querySelectorAll(':disabled, [aria-disabled="true"]')).map((e) => e.localName));
  focusPass("data-dk-a11y", (asFocused) => {
    for (const { el, n } of groups.values()) {
      const more = n > 1 ? ` The same for ${n - 1} more like it.` : "";
      const what = describe(el);
      const add = (check, message) => out.push({ check, el, message: message + more, what });
      const off = el.disabled || el.getAttribute("aria-disabled") === "true";
      const nodes = probeNodes(el);
      const rest = probe2(nodes);
      const restText = textHolders(el).map((t) => [t, textRatio(t)]);
      if (!off) {
        const noun = el.matches(FORM) ? "field" : el.matches("a[href],[role=link]") ? "link" : "control";
        const read = () => ({ look: probe2(nodes), behind: backdropOf(el.parentElement ?? el), own: backdropOf(el) });
        const byRules = withState(el, "focus", read);
        const seen2 = probesChange(rest, byRules.look).length ? byRules : asFocused(el, read);
        if (seen2 && !probesChange(rest, seen2.look).length) add("focus", `No visible focus: nothing changes when this ${noun} has keyboard focus. Needs a ring (WCAG 2.4.7).`);
        else if (seen2 && seen2.behind && seen2.own) {
          const r = ringContrast(seen2.look[0], rest[0], seen2.behind, seen2.own);
          if (r !== null && r < 3) add("focus", `Focus ring too faint: ${ratioText(r)} against what is behind it. It needs 3:1 (WCAG 1.4.11).`);
        }
        const states = [
          ["hover", "under the pointer"],
          ["press", "when pressed"],
          ["focus", "with focus"]
        ];
        for (const [name, words2] of states) {
          const bad = withState(
            el,
            name,
            () => restText.map(([t, was]) => [t, was, textRatio(t)]).find(([, was, now]) => was && now && was.ratio >= was.need && now.ratio < now.need)
          );
          if (bad?.[2]) {
            add("statecontrast", `Text is ${ratioText(bad[2].ratio)} ${words2}. It needs ${bad[2].need}:1 (WCAG 1.4.3).`);
            break;
          }
        }
        if (!el.matches(FORM)) {
          const hover = withState(el, "hover", () => probe2(nodes));
          if (!probesChange(rest, hover).length && !inScript(el, JS_HOVER)) add("looks", "No hover state: it looks the same under the pointer. Not a WCAG rule.");
          if (el.matches(BUTTONISH)) {
            const press = withState(el, "press", () => probe2(nodes));
            if (!probesChange(rest, press).length && !inScript(el, JS_PRESS)) add("looks", "Pressed looks the same as rest: nothing changes while it is pressed. Not a WCAG rule.");
          }
        }
      }
      const aria = el.hasAttribute("aria-disabled") && !el.hasAttribute("disabled");
      if ((aria || el.matches("button,input,select,textarea")) && (off || offTags.has(el.localName))) {
        const other = withDisabled(el, off, () => probe2(nodes));
        if (!probesChange(rest, other).length)
          add(
            "looks",
            `Disabled looks the same as enabled: ${off ? "this control is off and looks on" : "its off look is the same as on"}. Not a WCAG rule (off controls are exempt from contrast).`
          );
      }
    }
  });
};

// src/products/accessibility/problems/out-of-view.ts
var COVERED = ["bgOverlap", "elmPartiallyObscured", "elmPartiallyObscuring"];
var hex = (rgb) => `#${rgb.slice(0, 3).map((n) => Math.round(n).toString(16).padStart(2, "0")).join("")}`;
var scrolledAway = (el) => {
  const all = el.getBoundingClientRect();
  const seen2 = visibleRect(el);
  return !seen2 || seen2.height < all.height - 1 || seen2.width < all.width - 1;
};
var measureOutOfView = (result, find) => {
  const low = [];
  const keep = (n) => {
    const data = n.any?.[0]?.data;
    const el = COVERED.includes(data?.messageKey ?? "") ? find(n.target) : null;
    if (!el || !scrolledAway(el)) return true;
    const m = fadedOut(el) ? null : textRatio(el);
    const fg = parseColor(getComputedStyle(el).color);
    const bg = backdropOf(el);
    if (!m || !fg || !bg) {
      if (data) data.messageKey = bg ? "fgAlpha" : "bgImage";
      return true;
    }
    if (m.ratio >= m.need) return false;
    const s = getComputedStyle(el);
    const size = parseFloat(s.fontSize);
    const found = { fgColor: hex(fg.rgb), bgColor: hex(bg), contrastRatio: m.ratio, expectedContrastRatio: `${m.need}:1`, fontSize: `${(size * 72 / 96).toFixed(1)}pt (${size}px)`, fontWeight: Number(s.fontWeight) >= 700 ? "bold" : "normal" };
    low.push({ target: n.target, any: [{ data: found }] });
    return false;
  };
  const incomplete = result.incomplete.map((r) => r.id === "color-contrast" ? { ...r, nodes: r.nodes.filter(keep) } : r);
  const had = result.violations.some((r) => r.id === "color-contrast");
  const violations = result.violations.map((r) => r.id === "color-contrast" ? { ...r, nodes: [...r.nodes, ...low] } : r);
  return { violations: had || !low.length ? violations : [{ id: "color-contrast", help: "", nodes: low }, ...violations], incomplete };
};

// src/products/accessibility/problems/checks-element.ts
var FIELD = "input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=range]):not([type=file]),textarea";
var placeholderHits = (el, out) => {
  if (!el.matches(FIELD) || !(el.getAttribute("placeholder") ?? "").trim()) return;
  const f = el;
  const named = (el.getAttribute("aria-label") ?? "").trim() || (el.getAttribute("title") ?? "").trim() || Array.from(f.labels ?? []).some((l) => (l.textContent ?? "").trim()) || (el.getAttribute("aria-labelledby") ?? "").split(/\s+/).some((id) => (document.getElementById(id)?.textContent ?? "").trim());
  if (named) return;
  out.push({ check: "placeholder", el, message: `The only label is the hint "${el.getAttribute("placeholder")}", which disappears when you type.`, what: describe(el) });
};
var FIELD_TAGS = /^(input|select|textarea)$/;
var visibleOf = (el) => {
  const tag = el.tagName.toLowerCase();
  if (tag === "input" && /^(submit|button|reset)$/.test(el.type)) return el.value ?? "";
  if (FIELD_TAGS.test(tag))
    return Array.from(el.labels ?? []).map((l) => l.innerText ?? "").join(" ");
  return el.innerText ?? "";
};
var SAID = "button:not([role=combobox]),a[href],input:not([type=hidden]),select,textarea,[role=button],[role=link],[role=checkbox],[role=switch],[role=tab],[role=radio],[role=menuitem]";
var labelNameHits = (el, out) => {
  if (!el.matches(SAID) || el.getAttribute("aria-hidden") === "true") return;
  const by = (el.getAttribute("aria-labelledby") ?? "").split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? "").join(" ").trim();
  const name = by || (el.getAttribute("aria-label") ?? "").trim();
  if (!name) return;
  const visible = visibleOf(el).replace(/\s+/g, " ").trim();
  if (nameHasLabel(name, visible)) return;
  out.push({
    check: "labelname",
    el,
    message: `Shows "${visible.slice(0, 28)}" but is named "${name.slice(0, 28)}". The name should contain the words you see (WCAG 2.5.3).`,
    what: describe(el)
  });
};
var FORM_CONTROL = "input:not([type=hidden]),textarea,select,[role=checkbox],[role=switch],[role=radio],[role=combobox],[role=textbox]";
var edgesOf = (s) => ["top", "right", "bottom", "left"].flatMap((side) => {
  const c = parseFloat(s.getPropertyValue(`border-${side}-width`)) > 0 && s.getPropertyValue(`border-${side}-style`) !== "none" ? parseColor(s.getPropertyValue(`border-${side}-color`)) : null;
  return c && c.a > 0 ? [c] : [];
});
var boxRound = (el, rect) => {
  for (let p = el.parentElement, i = 0; p && i < 3 && p.getBoundingClientRect().height <= rect.height + 40; p = p.parentElement, i++) if (edgesOf(getComputedStyle(p)).length) return p;
  return null;
};
var SHAPES = "path,circle,ellipse,rect,line,polyline,polygon,text";
var nonTextHits = (el, s, rect, out) => {
  if (fadedOut(el)) return;
  const parentBg = el.parentElement ? backdropOf(el.parentElement) : null;
  if (!parentBg) return;
  if (el.matches(FORM_CONTROL)) {
    let edges = edgesOf(s);
    let behind = parentBg;
    const box = edges.length ? null : boxRound(el, rect);
    if (box) {
      edges = edgesOf(getComputedStyle(box));
      behind = box.parentElement ? backdropOf(box.parentElement) : null;
    }
    if (!behind) return;
    const on = behind;
    const fill = parseColor(s.backgroundColor);
    const marks = edges.length ? edges.map((e) => over(e.rgb, e.a, on)) : fill && fill.a > 0.5 ? [fill.rgb] : [];
    if (!marks.length) return;
    const ratio2 = Math.max(...marks.map((m) => contrast(m, on)));
    if (ratio2 < 3)
      out.push({ check: "nontext", el, message: `The ${edges.length ? "border" : "shape"} of this field or toggle is ${ratioText(ratio2)} against what is behind it. It needs 3:1.`, what: describe(el) });
    return;
  }
  if (el.tagName.toLowerCase() === "svg" && !el.parentElement?.closest("svg") && rect.width <= 48 && rect.height <= 48) {
    if (!el.closest(INTERACTIVE) && !nameOf(el)) return;
    const shapes = Array.from(el.querySelectorAll(SHAPES));
    const paints = (shapes.length ? shapes.map((x) => getComputedStyle(x)) : [s]).flatMap((x) => [x.fill, x.stroke]).filter((v) => v && v !== "none");
    const colours = paints.map(parseColor);
    if (!colours.length || colours.includes(null) || el.querySelector("image")) return;
    const ratio2 = Math.max(...colours.flatMap((c) => c ? [contrast(over(c.rgb, c.a, parentBg), parentBg)] : []));
    if (ratio2 < 3) out.push({ check: "nontext", el, message: `This icon is ${ratioText(ratio2)} against what is behind it. It needs 3:1.`, what: describe(el) });
  }
};
var pillOf = (el, s, rect) => {
  const bg = parseColor(s.backgroundColor);
  if (!bg || bg.a < 0.9 || fadedOut(el)) return null;
  const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
  if (!/\p{L}{2}/u.test(text) || text.length > 28 || rect.height > 40 || rect.width > 260 || rect.height < 16) return null;
  const radius = Math.max(parseFloat(s.borderTopLeftRadius) || 0, parseFloat(s.borderBottomRightRadius) || 0);
  if (radius < Math.min(rect.height / 2 - 2, 8)) return null;
  if (el.matches("button,input,textarea,select,a")) return null;
  return { el, rgb: bg.rgb, text };
};
var NAMES2 = {
  protanopia: "protanopia (red-blind)",
  deuteranopia: "deuteranopia (green-blind)",
  tritanopia: "tritanopia (blue-blind)"
};
var pillHits = (pills, out) => {
  const list = pills.slice(0, 40);
  const done = /* @__PURE__ */ new Set();
  for (let j = 1; j < list.length; j++) {
    const b = list[j];
    if (!b) continue;
    for (let i = 0; i < j; i++) {
      const a = list[i];
      if (!a || a.el.contains(b.el) || b.el.contains(a.el)) continue;
      if (deltaE(a.rgb, b.rgb) < 12) continue;
      if (a.text === b.text) {
        if (!done.has(b.el)) {
          done.add(b.el);
          out.push({ check: "coloralone", el: b.el, message: `Two "${b.text}" pieces differ only by colour. Add a word or an icon to tell them apart.`, what: describe(b.el) });
        }
        continue;
      }
      const kinds = Object.keys(BLINDNESS).filter((k) => deltaE(simulate(a.rgb, k), simulate(b.rgb, k)) < 10);
      if (kinds.length && !done.has(b.el)) {
        done.add(b.el);
        out.push({ check: "cbconfuse", el: b.el, message: `"${a.text}" and "${b.text}" look nearly the same with ${kinds.map((k) => NAMES2[k]).join(" and ")}.`, what: describe(b.el) });
      }
    }
  }
};
var RED = (c) => Boolean(c && c.a > 0.5 && c.rgb[0] >= 150 && c.rgb[1] <= 100 && c.rgb[2] <= 100);
var LINK = "a[href],button,[role=link],[role=button]";
var colourAloneHits = (el, s, out) => {
  if (el.matches("a[href],[role=link]") && !el.matches("button")) {
    const block = el.parentElement;
    const around = Array.from(block?.childNodes ?? []).filter((n) => !(n instanceof Element) || !n.matches(LINK) && !n.querySelector(LINK)).map((n) => n.textContent ?? "").join("").trim();
    if (block && around.length > 12 && !/underline/.test(s.textDecorationLine) && Number(s.fontWeight) < 600 && s.display.startsWith("inline"))
      out.push({ check: "coloralone", el, message: "A link in a sentence with no underline: it is told apart by colour alone.", what: describe(el) });
    return;
  }
  if (el.matches("input:not([type=hidden]),textarea,select,[role=textbox]")) {
    const edge2 = parseColor(s.borderTopColor);
    if (!RED(edge2) || !(parseFloat(s.borderTopWidth) > 0)) return;
    const box = el.closest("[role=group],div,fieldset")?.parentElement ?? el.parentElement;
    const hasWords = Array.from(box?.querySelectorAll("*") ?? []).some(
      (n) => !n.contains(el) && !el.contains(n) && ownText(n) && (RED(parseColor(getComputedStyle(n).color)) || n.matches("[role=alert]"))
    );
    if (!hasWords && !el.getAttribute("aria-describedby"))
      out.push({ check: "coloralone", el, message: "This field is marked as wrong with a red border only. Add a message or an icon.", what: describe(el) });
  }
};
var smallTextHits = (el, s, min, out) => {
  const size = parseFloat(s.fontSize);
  if (!(size >= 1) || size >= min) return;
  if (s.visibility === "hidden" || parseFloat(s.opacity) === 0) return;
  if (!ownText(el) || !visibleRect(el)) return;
  out.push({ check: "smalltext", el, message: `This text is ${Math.round(size * 10) / 10} px, under the ${min} px minimum.`, what: describe(el) });
};

// src/products/accessibility/problems/ids.ts
var KIT2 = KIT_PARTS;
var stepOf = (el) => {
  const tag = el.localName;
  const id = el.getAttribute("id");
  if (id) return `${tag}#${id}`;
  const testId = el.getAttribute("data-testid");
  const cls = String(el.getAttribute("class") ?? "");
  const twin = (o) => (
    // The kit's own parts (a screen's end line, a layer) come and go: never counted.
    !o.matches(KIT2) && o.localName === tag && (testId ? o.getAttribute("data-testid") === testId : String(o.getAttribute("class") ?? "") === cls)
  );
  const twins = el.parentElement ? Array.from(el.parentElement.children).filter(twin) : [el];
  return `${tag}${testId ? `[${testId}]` : `.${cls}`}:${twins.indexOf(el)}`;
};
var elementPath = (el) => {
  const steps = [];
  for (let n = el; n && n !== n.ownerDocument.body; n = n.parentElement) {
    const step = stepOf(n);
    steps.push(step);
    if (step.includes("#")) break;
  }
  return steps.reverse().join(">");
};
var hashOf = (text) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
};
var findingIds = () => {
  const seen2 = /* @__PURE__ */ new Map();
  return (check, el, message) => {
    const base = `${check}-${hashOf(`${el ? elementPath(el) : ""}|${message.replace(/\d+(\.\d+)?/g, "#")}`)}`;
    const n = seen2.get(base) ?? 0;
    seen2.set(base, n + 1);
    return n ? `${base}-${n + 1}` : base;
  };
};

// src/products/accessibility/problems/scan.ts
var MAX_ELEMENTS = 5e3;
var isShown = (el) => {
  let box = el;
  while (box.parentElement && getComputedStyle(box).display === "contents") box = box.parentElement;
  if (!box.checkVisibility({ visibilityProperty: true, contentVisibilityAuto: true })) return false;
  if (box !== el) return true;
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return false;
  return !(r.right <= 0 || r.bottom <= 0 || r.left >= window.innerWidth);
};
var ownHits = (root2, options) => {
  scope.el = root2;
  try {
    const hits = [];
    const all = Array.from(root2.querySelectorAll("*")).slice(0, MAX_ELEMENTS);
    const targets = [];
    const controls = [];
    const pills = [];
    for (const el of all) {
      if (isOurs(el) || el.closest('[aria-hidden="true"]')) continue;
      const s = getComputedStyle(el);
      if (s.display === "none") continue;
      const rect = el.getBoundingClientRect();
      if (s.display === "contents" || !rect.width || !rect.height || s.visibility === "hidden") continue;
      nonTextHits(el, s, rect, hits);
      colourAloneHits(el, s, hits);
      const pill = pillOf(el, s, rect);
      if (pill) pills.push(pill);
      placeholderHits(el, hits);
      labelNameHits(el, hits);
      smallTextHits(el, s, options.minTextPx, hits);
      if (el.matches(INTERACTIVE) && !el.closest("[inert]")) {
        targets.push({ el, r: rect });
        controls.push(el);
      }
    }
    closeHits(targets, hits);
    selectedHits(root2, hits);
    disabledHits(root2, hits);
    hoverFocusHits(root2, hits);
    clippedHits(root2, options.clip, hits);
    behindSheetHits(root2, hits);
    pillHits(pills, hits);
    stateHits(controls, hits);
    orderHits(root2, hits);
    return hits;
  } finally {
    scope.el = null;
    dropProbe();
  }
};
var finish = (root2, hits) => {
  const kept = listOrder(hits.filter((h) => h.el === root2 || isShown(h.el)));
  const idOf = findingIds();
  return kept.map((h, i) => ({ id: idOf(h.check, h.el, h.message), n: i + 1, check: h.check, message: h.message, what: h.what || describe(h.el), file: fileOf(h.el), el: h.el }));
};

// src/products/accessibility/views/problems.ts
var problems = {
  open: false,
  outline: false,
  pick: null,
  options: { screen: false, minTextPx: 14, clip: [] },
  /** The story's `parameters.a11y` when axe follows the story (kit option axe: 'story'), else null: the kit's own scope. */
  story: null,
  /** The page changed (or the settings did) since the last scan. */
  dirty: true,
  /** Told after each scan that found something different. */
  onResult: (_list, _error) => {
  },
  /** Asks the preview to draw again (axe answers later than the kit's own checks). */
  redraw: () => {
  }
};
var axeLoad = null;
var loadAxe = () => axeLoad ??= import("axe-core").then((m) => {
  const mod = m;
  const axe = mod.default?.run ? mod.default : mod.run ? mod : window.axe;
  if (!axe) throw new Error("the accessibility checker (axe-core) did not load");
  return axe;
});
var OVERLAYS = '[data-dk-a11y]:not(style, [data-dk-a11y="vision"]), [data-design-kit-ui], [data-kit-layout-guides], [data-kit-sizes-overlay]';
var HIDE_ID = "kit-a11y-axe-hide";
var hideOverlays = (on) => {
  document.getElementById(HIDE_ID)?.remove();
  if (!on) return;
  const style = document.createElement("style");
  style.id = HIDE_ID;
  style.textContent = `:is(${OVERLAYS}):not(:focus-within) { display: none !important; }`;
  document.head.append(style);
};
var queue = Promise.resolve();
var NOTHING = { violations: [], incomplete: [] };
var runAxe = (root2, screen, story) => {
  const next = queue.then(async () => {
    if (story?.disable) return NOTHING;
    const axe = await loadAxe();
    const kitParts = KIT_PARTS.split(",").map((s) => s.trim());
    axe.reset?.();
    const settings = story ? storyAxe(story, kitParts) : null;
    if (settings) axe.configure?.(settings.config);
    hideOverlays(true);
    try {
      return settings ? await axe.run(settings.context, settings.options) : await axe.run({ include: [root2], exclude: kitParts }, axeOptions(screen));
    } finally {
      hideOverlays(false);
    }
  });
  queue = next.catch(() => {
  });
  return next;
};
var findTarget = (target) => {
  let scope2 = document;
  let el = null;
  for (const step of target) {
    const sel = Array.isArray(step) ? step : [step];
    for (const s of sel) {
      el = scope2.querySelector(String(s));
      if (!el) return null;
      if (el.shadowRoot) scope2 = el.shadowRoot;
    }
  }
  return el;
};
var H = 20;
var widthOf = (n) => Math.max(H, String(n).length * 7 + 12);
var REST = 1500;
var problemsView = {
  global: "",
  screenOnly: true,
  key: () => problems.open ? "on" : "",
  start: () => {
    let on = null;
    let found = [];
    let sent = "";
    let round = 0;
    let last = -REST;
    let later;
    const send = (error) => {
      const list = found.map(({ el: _el, ...p }) => p);
      const sig = JSON.stringify([list, error]);
      if (sig !== sent) {
        sent = sig;
        problems.onResult(list, error);
      }
    };
    return {
      apply: (root2) => {
        const wait = last + REST - performance.now();
        if (problems.dirty && wait > 0) {
          window.clearTimeout(later);
          later = window.setTimeout(problems.redraw, wait);
        } else if (problems.dirty) {
          problems.dirty = false;
          last = performance.now();
          const mine = ++round;
          try {
            const own = ownHits(root2, problems.options);
            runAxe(root2, problems.options.screen, problems.story).then(
              (result) => {
                if (mine !== round) return;
                found = finish(root2, [...own, ...hitsFromAxe(measureOutOfView(result, findTarget), findTarget)]);
                send();
                problems.redraw();
              },
              (e) => {
                if (mine !== round) return;
                found = finish(root2, own);
                send(`${e instanceof Error ? e.message : String(e)}. Only the kit's own checks ran`);
                problems.redraw();
              }
            );
          } catch (e) {
            found = [];
            send(e instanceof Error ? e.message : String(e));
          }
        }
        on?.remove();
        on = null;
        const shown2 = problems.outline ? found : problems.pick ? found.filter((f) => f.id === problems.pick) : [];
        const faded = (f) => Boolean(problems.pick) && f.id !== problems.pick;
        if (!shown2.length) return;
        on = layer();
        const c = KIT.a11y;
        const sx = window.scrollX;
        const sy = window.scrollY;
        const boxes = [];
        for (const f of shown2) {
          const r = visibleRect(f.el);
          if (r) boxes.push({ f, r });
        }
        for (const { f, r } of boxes) {
          const box = document.createElement("div");
          box.setAttribute(MARK, "problem");
          Object.assign(box.style, {
            position: "absolute",
            left: `${r.left + sx}px`,
            top: `${r.top + sy}px`,
            width: `${r.width}px`,
            height: `${r.height}px`,
            outline: `2px solid ${c.problem}`,
            outlineOffset: "1px",
            borderRadius: `${CORNER.small}px`,
            zIndex: LINES,
            opacity: faded(f) ? "0.25" : "1"
          });
          on.append(box);
        }
        const edge2 = EDGE;
        const spots = placeMarkers(
          boxes.map(({ f, r }) => ({ box: { left: r.left + sx, top: r.top + sy, right: r.right + sx, bottom: r.bottom + sy }, w: widthOf(f.n), h: H })),
          { left: sx + edge2, top: sy + edge2, right: sx + document.documentElement.clientWidth - edge2, bottom: sy + window.innerHeight - edge2 }
        );
        boxes.forEach(({ f }, i) => {
          const at = spots[i];
          const badge = document.createElement("div");
          badge.setAttribute(MARK, "problem-number");
          badge.textContent = String(f.n);
          Object.assign(badge.style, {
            position: "absolute",
            left: `${at.x}px`,
            top: `${at.y}px`,
            width: `${widthOf(f.n)}px`,
            height: `${H}px`,
            boxSizing: "border-box",
            // A tag with square corners: issues read apart from focus order's round badges, and come first.
            borderRadius: `${CORNER.small}px`,
            background: c.problem,
            boxShadow: `0 0 0 1.5px ${c.problemText}`,
            color: c.problemText,
            font: `700 ${TEXT.small}px/20px ${SCREEN_FONT}`,
            textAlign: "center",
            zIndex: BADGES,
            opacity: faded(f) ? "0.25" : "1"
          });
          on?.append(badge);
        });
        document.body.append(on);
      },
      undo: () => {
        on?.remove();
        on = null;
        found = [];
        sent = "";
        round++;
        window.clearTimeout(later);
        problems.dirty = true;
      }
    };
  }
};

// src/products/accessibility/words.ts
var W = {
  simulate: "Simulate",
  highlight: "Highlight on the screen",
  worksOn: "Works on a screen, a map or a component",
  singleScreen: "Works on a single screen",
  vision: "Vision",
  visionItems: [
    ["none", "Normal"],
    ["protanopia", "Protanopia"],
    ["deuteranopia", "Deuteranopia"],
    ["tritanopia", "Tritanopia"],
    ["achromatopsia", "Achromatopsia"],
    ["blurred", "Blurred"]
  ],
  textSize: "Text size",
  reflow: "Smallest screen",
  reflowOffThree: "Off while 3 sizes is on",
  invert: "Smart invert",
  spacing: "Text spacing",
  motion: "Reduced motion",
  forced: "Forced colours",
  tap: `Tap targets under ${MIN_TARGET} px`,
  order: "Focus order",
  ring: "No focus ring",
  // on the screen
  tapTip: `Tap target under ${MIN_TARGET} \xD7 ${MIN_TARGET} px`,
  cantReach: "Can't reach",
  cantReachTip: "Looks pressable, but the Tab key can't reach it: no tabindex, and not a button, link or field",
  ringTip: "Focused with the keyboard, nothing about its outline, shadow or border changes",
  // Accessibility issues
  problems: "Accessibility issues",
  outlineProblems: "Outline issues on the screen",
  checking: "Checking the screen",
  noProblems: "No issues found",
  seeAll: "See all",
  seeFewer: "See fewer",
  statesPart: "States",
  notesPart: "Stricter notes",
  advicePart: "Advice: stricter notes and the kit\u2019s own checks",
  stopped: (why) => `The check stopped: ${why}`
};

// src/products/accessibility/views/focus-order.ts
var stopsOf = (root2) => {
  const sheet = openSheet(root2, notTheApp);
  return tabStops(root2, notTheApp).filter((el) => !underSheet(el, sheet));
};
var PRESS_ROLES = /^(button|link|tab|checkbox|switch|radio|menuitem|menuitemcheckbox|menuitemradio|option)$/;
var ROVING = '[role="tablist"], [role="radiogroup"], [role="menu"], [role="menubar"], [role="listbox"]';
var looksPressable = (el) => PRESS_ROLES.test(el.getAttribute("role") ?? "") || getComputedStyle(el).cursor === "pointer";
var unreachable = (root2, stops) => {
  const stopSet = new Set(stops);
  const out = [];
  const sheet = openSheet(root2, notTheApp);
  const skipped = (el) => notTheApp(el) || underSheet(el, sheet) || el.closest("[inert]") || el.closest('[aria-hidden="true"]') || el.matches(':disabled, [aria-disabled="true"]') || !el.checkVisibility({ checkVisibilityCSS: true });
  for (const el of Array.from(root2.querySelectorAll("*"))) {
    if (stopSet.has(el) || !looksPressable(el) || skipped(el)) continue;
    if (stops.some((stop) => stop.contains(el) || el.contains(stop))) continue;
    if (el.getAttribute("tabindex") === "-1" && el.closest(ROVING)) continue;
    const parent = el.parentElement;
    if (parent && parent !== root2 && looksPressable(parent) && !skipped(parent) && !stopSet.has(parent)) continue;
    out.push(el);
  }
  return out;
};
var H2 = 18;
var widthOf2 = (n) => Math.max(H2, String(n).length * 7 + 10);
var focusOrder = {
  global: G_ORDER,
  screenOnly: true,
  key: (g) => g[G_ORDER] === "on" ? "on" : "",
  start: () => {
    let on = null;
    return {
      apply: (root2) => {
        on?.remove();
        on = layer();
        const ink = KIT.a11y.focusInk;
        const stops = stopsOf(root2);
        const edge2 = EDGE;
        const wanted2 = [];
        stops.forEach((el, i) => {
          const r = visibleRect(el);
          if (r) wanted2.push({ n: i + 1, box: r, w: widthOf2(i + 1) });
        });
        const sx = window.scrollX;
        const sy = window.scrollY;
        const spots = placeMarkers(
          wanted2.map((p) => ({ box: { left: p.box.left + sx, top: p.box.top + sy, right: p.box.right + sx, bottom: p.box.bottom + sy }, w: p.w, h: H2 })),
          { left: sx + edge2, top: sy + edge2, right: sx + document.documentElement.clientWidth - edge2, bottom: sy + window.innerHeight - edge2 }
        );
        const points = wanted2.map((p, i) => {
          const at = spots[i];
          return { n: p.n, w: p.w, x: at.x + p.w / 2, y: at.y + H2 / 2 };
        });
        const ns = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(ns, "svg");
        svg.setAttribute(MARK, "lines");
        Object.assign(svg.style, {
          position: "absolute",
          left: "0",
          top: "0",
          width: `${Math.max(document.documentElement.scrollWidth, window.innerWidth)}px`,
          height: `${Math.max(document.documentElement.scrollHeight, window.innerHeight)}px`,
          overflow: "visible",
          pointerEvents: "none",
          zIndex: LINES
        });
        if (points.length > 1) {
          const line = document.createElementNS(ns, "polyline");
          line.setAttribute("points", points.map((p) => `${p.x},${p.y}`).join(" "));
          line.setAttribute("fill", "none");
          line.setAttribute("stroke", ink);
          line.setAttribute("stroke-opacity", "0.45");
          line.setAttribute("stroke-width", "1");
          line.setAttribute("stroke-dasharray", "4 3");
          line.setAttribute("stroke-linejoin", "round");
          svg.append(line);
        }
        on.append(svg);
        const lost = unreachable(root2, stops);
        for (const el of lost) {
          const r = visibleRect(el);
          if (r) outline(on, r, W.cantReach, W.cantReachTip);
        }
        for (const p of points) {
          const badge = document.createElement("div");
          badge.setAttribute(MARK, "badge");
          badge.textContent = String(p.n);
          Object.assign(badge.style, {
            position: "absolute",
            left: `${p.x}px`,
            top: `${p.y}px`,
            transform: "translate(-50%, -50%)",
            width: `${p.w}px`,
            height: `${H2}px`,
            boxSizing: "border-box",
            borderRadius: `${H2 / 2}px`,
            background: KIT.a11y.focusBadge,
            border: `1.5px solid ${ink}`,
            boxShadow: `0 0 0 1.5px ${KIT.a11y.focusBadge}`,
            color: ink,
            font: `600 ${TEXT.tiny}px/15px ${SCREEN_FONT}`,
            textAlign: "center",
            zIndex: BADGES
          });
          on.append(badge);
        }
        document.body.append(on);
      },
      undo: () => {
        on?.remove();
        on = null;
      }
    };
  }
};

// src/products/accessibility/views/focus-ring.ts
var RING_PROPS = [
  "outlineStyle",
  "outlineWidth",
  "outlineColor",
  "outlineOffset",
  "boxShadow",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor",
  "borderTopWidth",
  "borderRightWidth",
  "borderBottomWidth",
  "borderLeftWidth",
  "borderTopStyle",
  "borderRightStyle",
  "borderBottomStyle",
  "borderLeftStyle"
];
var signature = (nodes) => nodes.map((n) => {
  const s = getComputedStyle(n);
  return RING_PROPS.map((p) => s[p]).join(",");
}).join("|");
var ringNodes = (el) => {
  const nodes = [el];
  let up = el.parentElement;
  for (let i = 0; i < 3 && up && up !== document.body; i++, up = up.parentElement) nodes.push(up);
  nodes.push(...Array.from(el.querySelectorAll("*")).slice(0, 40));
  return nodes;
};
var focusRing = {
  global: G_RING,
  screenOnly: true,
  key: (g) => g[G_RING] === "on" ? "on" : "",
  start: () => {
    let on = null;
    return {
      apply: (root2) => {
        on?.remove();
        on = layer();
        const stops = stopsOf(root2);
        const still = document.createElement("style");
        still.setAttribute(MARK, "style");
        still.textContent = "*, *::before, *::after { transition: none !important; animation: none !important; }";
        document.head.append(still);
        const flagged = [];
        try {
          focusPass(MARK, (asFocused) => {
            for (const el of stops) {
              const nodes = ringNodes(el);
              const before = signature(nodes);
              const focused = asFocused(el, () => signature(nodes));
              if (focused !== null && focused === before) flagged.push(el);
            }
          });
        } finally {
          still.remove();
        }
        for (const el of flagged) {
          const r = visibleRect(el);
          if (r) outline(on, r, W.ring, W.ringTip);
        }
        document.body.append(on);
      },
      undo: () => {
        on?.remove();
        on = null;
      }
    };
  }
};

// src/products/accessibility/views/view.ts
var sheetView = (global, attr, css) => ({
  global,
  key: (g) => g[global] === "on" ? "on" : "",
  start: () => {
    let style = null;
    return {
      apply: (root2) => {
        if (style) return;
        style = document.createElement("style");
        style.setAttribute("data-dk-a11y", "style");
        style.textContent = css(root2.id ? `#${root2.id}` : "body");
        document.head.append(style);
        document.documentElement.setAttribute(attr, "");
      },
      undo: () => {
        style?.remove();
        style = null;
        document.documentElement.removeAttribute(attr);
      }
    };
  }
});

// src/products/accessibility/views/simulate.ts
var bare = () => [document.documentElement, document.body].every((e) => alphaOf(getComputedStyle(e).backgroundColor) === 0);
var smartInvert = sheetView(
  G_INVERT,
  "data-dk-smart-invert",
  (r) => `html[data-dk-smart-invert] { --dk-invert: invert(1) hue-rotate(180deg); filter: var(--dk-invert);${bare() ? " background-color: Canvas;" : ""} }
html[data-dk-smart-invert] body > :is(${KIT_PARTS}), html[data-dk-smart-invert] ${r} :is(img, picture, video, svg image, canvas) { filter: invert(1) hue-rotate(180deg); }`
);
var textSpacing = sheetView(
  G_SPACING,
  "data-dk-text-spacing",
  (r) => `html[data-dk-text-spacing] ${r} *:not(svg, svg *) { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
html[data-dk-text-spacing] ${r} p { margin-bottom: 2em !important; }`
);
var reducedMotion = sheetView(
  G_MOTION,
  "data-dk-reduced-motion",
  (r) => `html[data-dk-reduced-motion] ${r} *, html[data-dk-reduced-motion] ${r} *::before, html[data-dk-reduced-motion] ${r} *::after {
  animation-duration: 0.001ms !important; animation-delay: 0s !important; animation-iteration-count: 1 !important;
  transition-duration: 0.001ms !important; transition-delay: 0s !important; scroll-behavior: auto !important; }`
);
var forcedColours = sheetView(G_FORCED, "data-dk-forced-colours", (r) => {
  const c = KIT.a11y.forced;
  const f = `html[data-dk-forced-colours] ${r}`;
  return `${f}, ${f} *, ${f} *::before, ${f} *::after { background-color: ${c.bg} !important; background-image: none !important; color: ${c.text} !important; border-color: ${c.text} !important; box-shadow: none !important; text-shadow: none !important; text-decoration-color: currentColor !important; }
${f} :is(a[href], a[href] *) { color: ${c.link} !important; }
${f} :is(:disabled, [aria-disabled="true"], :disabled *, [aria-disabled="true"] *) { color: ${c.disabled} !important; border-color: ${c.disabled} !important; }
${f} :focus-visible { outline-color: ${c.focus} !important; }
${f} svg { color: ${c.text} !important; }`;
});

// src/products/accessibility/views/tap-targets.ts
var TAPPABLE = 'button, a[href], [role="button"], [role="link"], [role="checkbox"], [role="switch"], [role="tab"], input, select, textarea';
var tapTargets = {
  global: G_TAP,
  key: (g) => g[G_TAP] === "on" ? "on" : "",
  start: () => {
    let on = null;
    return {
      apply: (root2) => {
        on?.remove();
        on = layer();
        const sheet = openSheet(root2, notTheApp);
        for (const el of Array.from(root2.querySelectorAll(TAPPABLE))) {
          if (notTheApp(el) || underSheet(el, sheet)) continue;
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height || r.width >= MIN_TARGET && r.height >= MIN_TARGET) continue;
          outline(on, r, `${Math.round(r.width)} \xD7 ${Math.round(r.height)}`, W.tapTip);
        }
        document.body.append(on);
      },
      undo: () => {
        on?.remove();
        on = null;
      }
    };
  }
};

// src/products/accessibility/views/text-size.ts
var textSize = {
  global: G_TEXT_SIZE,
  key: (g) => textPercent(g[G_TEXT_SIZE]) === 100 ? "" : String(textPercent(g[G_TEXT_SIZE])),
  start: (g) => {
    const scale = textPercent(g[G_TEXT_SIZE]) / 100;
    const set = /* @__PURE__ */ new Map();
    const undo = () => {
      for (const [el, { was, now }] of set) {
        if (el.style.fontSize === now[0]) el.style.fontSize = was[0];
        if (el.style.lineHeight === now[1]) el.style.lineHeight = was[1];
      }
      set.clear();
    };
    return {
      apply: (root2) => {
        undo();
        const sizes = /* @__PURE__ */ new Map();
        const walk = document.createTreeWalker(root2, NodeFilter.SHOW_TEXT, {
          acceptNode: (n) => n.nodeValue?.trim() && !n.parentElement?.closest("[data-dk-a11y]") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
        });
        for (let n = walk.nextNode(); n; n = walk.nextNode()) {
          const el = n.parentElement;
          if (!el || sizes.has(el)) continue;
          const cs = getComputedStyle(el);
          sizes.set(el, [`${parseFloat(cs.fontSize) * scale}px`, cs.lineHeight.endsWith("px") ? `${parseFloat(cs.lineHeight) * scale}px` : ""]);
        }
        for (const [el, [fs, lh]] of sizes) {
          const was = [el.style.fontSize, el.style.lineHeight];
          el.style.fontSize = fs;
          if (lh) el.style.lineHeight = lh;
          set.set(el, { was, now: [el.style.fontSize, el.style.lineHeight] });
        }
      },
      undo
    };
  }
};

// src/products/accessibility/views/vision.ts
var ADDON_FILTERS = "storybook-a11y-vision-filters";
var MATRIX = {
  protanopia: "0.567, 0.433, 0, 0, 0 0.558, 0.442, 0, 0, 0 0, 0.242, 0.758, 0, 0 0, 0, 0, 1, 0",
  deuteranopia: "0.625, 0.375, 0, 0, 0 0.7, 0.3, 0, 0, 0 0, 0.3, 0.7, 0, 0 0, 0, 0, 1, 0",
  tritanopia: "0.95, 0.05, 0, 0, 0 0, 0.433, 0.567, 0, 0 0, 0.475, 0.525, 0, 0 0, 0, 0, 1, 0",
  achromatopsia: "0.299, 0.587, 0.114, 0, 0 0.299, 0.587, 0.114, 0, 0 0.299, 0.587, 0.114, 0, 0 0, 0, 0, 1, 0"
};
var vision = {
  global: G_VISION,
  key: (g) => isVision(g[G_VISION]) ? String(g[G_VISION]) : "",
  start: (g) => {
    const v = String(g[G_VISION]);
    let defs = null;
    let was = null;
    const html = document.documentElement;
    return {
      apply: () => {
        if (was !== null || document.getElementById(ADDON_FILTERS)) return;
        if (v !== "blurred") {
          defs = document.createElement("div");
          defs.setAttribute("data-dk-a11y", "vision");
          defs.setAttribute("aria-hidden", "true");
          defs.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
          defs.innerHTML = `<svg width="0" height="0" focusable="false"><filter id="dk-a11y-vision-${v}"><feColorMatrix in="SourceGraphic" type="matrix" values="${MATRIX[v]}"/></filter></svg>`;
          document.body.append(defs);
        }
        was = html.style.filter;
        html.style.filter = `var(--dk-invert,) ${was} ${v === "blurred" ? "blur(2px)" : `url("#dk-a11y-vision-${v}")`}`.trim();
      },
      undo: () => {
        if (was !== null) html.style.filter = was;
        was = null;
        defs?.remove();
        defs = null;
      }
    };
  }
};

// src/products/accessibility/views/index.ts
var VIEWS = [textSize, textSpacing, smartInvert, reducedMotion, forcedColours, vision, tapTargets, focusOrder, focusRing, problemsView];

// src/products/accessibility/preview.ts
var STORY_ROOT = "#storybook-root";
var MAP_TAG = "kind:map";
var globalTypes = {
  [G_VISION]: { name: "Vision", description: "Accessibility: protanopia, deuteranopia, tritanopia, achromatopsia or blurred." },
  [G_TEXT_SIZE]: { name: "Text size", description: "Accessibility: bigger text, like the phone\u2019s large-text setting (0.8 to 2)." },
  [G_REFLOW]: { name: "Smallest screen", description: "Accessibility: on shows the story at 320 x 568 (WCAG 1.4.10)." },
  [G_INVERT]: { name: "Smart invert", description: "Accessibility: on or off." },
  [G_SPACING]: { name: "Text spacing", description: "Accessibility: on or off (WCAG 1.4.12)." },
  [G_MOTION]: { name: "Reduced motion", description: "Accessibility: on or off." },
  [G_FORCED]: { name: "Forced colours", description: "Accessibility: on or off." },
  [G_TAP]: { name: "Tap targets", description: "Accessibility: outline tap targets under 44 px." },
  [G_ORDER]: { name: "Focus order", description: "Accessibility: number what the Tab key reaches, in order." },
  [G_RING]: { name: "No focus ring", description: "Accessibility: outline what the Tab key reaches but shows no focus ring." }
};
var initialGlobals = {
  [G_TEXT_SIZE]: "1",
  [G_REFLOW]: "off",
  [G_INVERT]: "off",
  [G_SPACING]: "off",
  [G_MOTION]: "off",
  [G_FORCED]: "off",
  [G_TAP]: "off",
  [G_ORDER]: "off",
  [G_RING]: "off"
};
var inMapScreen = () => {
  try {
    const frame = window.frameElement;
    return Boolean(frame && frame.id !== "storybook-preview-iframe");
  } catch {
    return false;
  }
};
var globals = {};
var storyId = "";
var config = window[CONFIG_KEY];
advice.kitChecks = config?.advisory === true;
var minTextPx = (() => {
  const n = Number(config?.minTextPx);
  return n > 0 ? n : MIN_TEXT_PX;
})();
var onMap = false;
var docs = false;
var running = /* @__PURE__ */ new Map();
var timer;
var observer = null;
var root = () => document.querySelector(STORY_ROOT) ?? document.body;
var isOurs2 = (r) => {
  const n = r.target instanceof Element ? r.target : r.target.parentElement;
  const moved = [...Array.from(r.addedNodes), ...Array.from(r.removedNodes)];
  return Boolean(n && notTheApp(n)) || moved.length > 0 && moved.every((a) => a instanceof Element && a.matches(KIT_PARTS));
};
var watch = () => {
  if (observer) return;
  observer = new MutationObserver((records) => {
    if (records.some((r) => !isOurs2(r))) {
      problems.dirty = true;
      schedule();
    }
  });
  observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class", "style", "hidden", "open", "aria-hidden", "disabled"] });
};
var unwatch = () => {
  observer?.disconnect();
  observer = null;
};
var wanted = (v) => {
  if (docs || onMap) return "";
  if (v.screenOnly && inMapScreen()) return "";
  return v.key(globals);
};
var run = () => {
  since = 0;
  for (const [v, r] of running)
    if (wanted(v) !== r.key) {
      r.run.undo();
      running.delete(v);
    }
  for (const v of VIEWS) {
    if (v.global && !itemOn(config, v.global)) continue;
    const key = wanted(v);
    if (key && !running.has(v)) running.set(v, { key, run: v.start(globals) });
  }
  if (!running.size) return unwatch();
  const el = root();
  newRound();
  for (const v of VIEWS) running.get(v)?.run.apply(el);
  observer?.takeRecords();
  watch();
};
var since = 0;
function schedule() {
  window.clearTimeout(timer);
  since ||= Date.now();
  timer = window.setTimeout(run, Math.max(0, Math.min(150, since + 1e3 - Date.now())));
}
var stopAll = () => {
  window.clearTimeout(timer);
  for (const r of running.values()) r.run.undo();
  running.clear();
  unwatch();
};
var decorators = [
  (story, context) => {
    globals = context.globals;
    onMap = Boolean(context.tags?.includes(MAP_TAG));
    docs = context.viewMode === "docs";
    storyId = context.id ?? "";
    problems.options = { screen: context.parameters?.layout === "fullscreen", minTextPx, clip: clipModesOf(globals) };
    problems.story = config?.axe === "story" ? context.parameters?.a11y ?? {} : null;
    problems.dirty = true;
    return story();
  }
];
var ch = (() => {
  try {
    return addons.getChannel();
  } catch {
    return void 0;
  }
})();
if (ch) {
  const dirty = () => {
    problems.dirty = true;
    schedule();
  };
  ch.on("storyRendered", dirty);
  ch.on("docsRendered", () => (docs = true, schedule()));
  ch.on("storyChanged", stopAll);
  ch.on("globalsUpdated", (e) => {
    if (e?.globals) {
      globals = e.globals;
      problems.options = { ...problems.options, clip: clipModesOf(globals) };
    }
    dirty();
  });
  problems.redraw = schedule;
  problems.onResult = (list, error) => ch.emit(EVT_PROBLEMS, { storyId, problems: list, ...error ? { error } : {} });
  ch.on(EVT_PROBLEMS_OPEN, () => {
    problems.open = true;
    dirty();
  });
  addIssueCheck(
    () => new Promise((done) => {
      ch.once(EVT_PROBLEMS, (p) => done(p.problems.filter((x) => !isNote(x.check)).map((x) => infoOf(x.check).title)));
      ch.emit(EVT_PROBLEMS_OPEN);
    })
  );
  ch.on(EVT_PROBLEMS_CLOSE, () => {
    problems.open = false;
    schedule();
  });
  ch.on(EVT_PROBLEMS_SHOW, (show) => {
    problems.outline = Boolean(show?.outline);
    problems.pick = show?.pick ?? null;
    schedule();
  });
}
window.addEventListener("resize", () => {
  problems.dirty = true;
  schedule();
});
window.addEventListener("scroll", () => running.size && schedule(), true);
export {
  decorators,
  globalTypes,
  initialGlobals
};
