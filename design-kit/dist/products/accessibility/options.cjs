"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/products/accessibility/options.ts
var options_exports = {};
__export(options_exports, {
  readConfig: () => readConfig
});
module.exports = __toCommonJS(options_exports);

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
var ITEM_GLOBALS = [G_VISION, G_TEXT_SIZE, G_REFLOW, G_INVERT, G_SPACING, G_MOTION, G_FORCED, G_TAP, G_ORDER, G_RING];

// src/products/accessibility/options.ts
var isItem = (v) => ITEM_GLOBALS.includes(v);
var readConfig = (option) => {
  if (typeof option !== "object" || option === null || Array.isArray(option)) return null;
  const o = option;
  const config = {};
  const n = Number(o.minTextPx);
  if (Number.isFinite(n) && n > 0 && n < 100) config.minTextPx = n;
  if (Array.isArray(o.items)) {
    for (const v of o.items) if (!isItem(v)) console.warn(`[design-kit] accessibility: unknown item "${String(v)}" ignored`);
    config.items = o.items.filter(isItem);
  }
  if (o.axe === "story" || o.axe === "kit") config.axe = o.axe;
  if (o.advisory === true) config.advisory = true;
  return Object.keys(config).length ? config : null;
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  readConfig
});
