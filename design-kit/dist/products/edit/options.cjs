"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/design-system/find.cjs
var require_find = __commonJS({
  "src/design-system/find.cjs"(exports2, module2) {
    "use strict";
    var fs = require("node:fs");
    var path = require("node:path");
    var { createRequire } = require("node:module");
    var SKIP = /* @__PURE__ */ new Set(["node_modules", "dist", "build", "out", "coverage", "storybook-static", ".git", ".next", ".nuxt", ".svelte-kit", ".turbo", ".cache"]);
    var MAX_ENTRIES = 6e3;
    var MAX_DEPTH = 6;
    var MAX_BYTES = 5 * 1024 * 1024;
    var TOKENISH = /"\$value"\s*:|"value"\s*:\s*[^{}[\]]*,\s*"type"\s*:|"type"\s*:\s*"[a-zA-Z]+"\s*,\s*"value"\s*:/g;
    var readJson = (file) => {
      try {
        if (fs.statSync(file).size > MAX_BYTES) return void 0;
        return JSON.parse(fs.readFileSync(file, "utf8"));
      } catch {
        return void 0;
      }
    };
    var score = (file) => {
      try {
        if (fs.statSync(file).size > MAX_BYTES) return 0;
        return (fs.readFileSync(file, "utf8").match(TOKENISH) || []).length;
      } catch {
        return 0;
      }
    };
    var themesOf = (list) => Array.isArray(list) ? list.filter((t) => t && typeof t.name === "string").map((t) => ({
      name: String(t.group ? `${t.name}` : t.name),
      sets: Object.entries(t.selectedTokenSets || {}).filter(([, v]) => v === "enabled" || v === "source").map(([k]) => k)
    })) : [];
    var fromFolder = (dir) => {
      const sets = {};
      let themes = [];
      const walk = (d, depth) => {
        if (depth > 4) return;
        let names;
        try {
          names = fs.readdirSync(d);
        } catch {
          return;
        }
        for (const n of names) {
          const p = path.join(d, n);
          let st;
          try {
            st = fs.lstatSync(p);
          } catch {
            continue;
          }
          if (st.isSymbolicLink()) continue;
          if (st.isDirectory()) walk(p, depth + 1);
          else if (n === "$themes.json") themes = themesOf(readJson(p));
          else if (n.endsWith(".json") && n !== "$metadata.json") {
            const j = readJson(p);
            if (j !== void 0) sets[path.relative(dir, p).replace(/\.json$/, "").split(path.sep).join("/")] = j;
          }
        }
      };
      walk(dir, 0);
      return { sets, themes };
    };
    var fromFile = (file) => {
      const j = readJson(file);
      if (j === void 0 || typeof j !== "object" || j === null) return void 0;
      if (Array.isArray(j.$themes) || j.$metadata) {
        const sets = {};
        for (const [k, v] of Object.entries(j)) if (!k.startsWith("$")) sets[k] = v;
        return { sets, themes: themesOf(j.$themes) };
      }
      return { sets: { "": j }, themes: [] };
    };
    var inside = (root, p) => {
      const r = path.relative(root, p);
      return r && !r.startsWith("..") && !path.isAbsolute(r);
    };
    var fromOption = (root, tokens) => {
      const p = path.resolve(root, String(tokens));
      if (!inside(root, p) && p !== root) return { error: `The tokens path ${tokens} is outside the project.` };
      if (!fs.existsSync(p)) return { error: `The tokens path ${tokens} was not found.` };
      const read = fs.statSync(p).isDirectory() ? fromFolder(p) : fromFile(p);
      return read ? { source: "option", from: path.relative(root, p) || ".", ...read } : { error: `The tokens file ${tokens} is not JSON.` };
    };
    var search = (root) => {
      let seen = 0;
      let best = null;
      let themed = null;
      const walk = (d, depth) => {
        if (depth > MAX_DEPTH || themed) return;
        let names;
        try {
          names = fs.readdirSync(d);
        } catch {
          return;
        }
        for (const n of names) {
          if (++seen > MAX_ENTRIES || themed) return;
          if (SKIP.has(n) || n.startsWith(".") && n !== ".tokens") continue;
          const p = path.join(d, n);
          let st;
          try {
            st = fs.lstatSync(p);
          } catch {
            continue;
          }
          if (st.isSymbolicLink()) continue;
          if (st.isDirectory()) walk(p, depth + 1);
          else if (n === "$themes.json") themed = d;
          else if (/token/i.test(n) && n.endsWith(".json") && n !== "package.json") {
            const s = score(p);
            if (s >= 3 && (!best || s > best.score)) best = { file: p, score: s };
          }
        }
      };
      walk(root, 0);
      if (themed) return { source: "file", from: path.relative(root, themed), ...fromFolder(themed) };
      if (best) {
        const read = fromFile(best.file);
        if (read) return { source: "file", from: path.relative(root, best.file), ...read };
      }
      return null;
    };
    var TAILWIND_KEYS = ["colors", "spacing", "borderRadius", "fontSize", "fontWeight", "fontFamily", "lineHeight", "letterSpacing", "boxShadow"];
    var fromTailwind = (root) => {
      const file = ["tailwind.config.js", "tailwind.config.cjs", "tailwind.config.mjs"].map((n) => path.join(root, n)).find((p) => fs.existsSync(p));
      if (!file) return null;
      try {
        const req = createRequire(path.join(root, "package.json"));
        const resolveConfig = req("tailwindcss/resolveConfig");
        const mod = req(file);
        const config = mod && mod.default ? mod.default : mod;
        const theme = (resolveConfig.default || resolveConfig)(config).theme || {};
        const picked = {};
        for (const k of TAILWIND_KEYS) if (theme[k]) picked[k] = theme[k];
        return { source: "tailwind", from: path.relative(root, file), sets: { "": JSON.parse(JSON.stringify(picked)) }, themes: [] };
      } catch {
        return null;
      }
    };
    var findTokens = (root, option) => {
      const tokens = option && typeof option === "object" && !Array.isArray(option) ? option.tokens : void 0;
      if (typeof tokens === "string" && tokens.trim()) return fromOption(root, tokens.trim());
      return search(root) || fromTailwind(root);
    };
    module2.exports = { findTokens, fromFile, fromFolder, fromOption, search, fromTailwind };
  }
});

// src/design-system/theme-css.cjs
var require_theme_css = __commonJS({
  "src/design-system/theme-css.cjs"(exports2, module2) {
    "use strict";
    var fs = require("node:fs");
    var path = require("node:path");
    var MAX_FILES = 60;
    var MAX_BYTES = 2 * 1024 * 1024;
    var inside = (root, p) => {
      const r = path.relative(root, p);
      return !r.startsWith("..") && !path.isAbsolute(r);
    };
    var read = (file) => {
      try {
        return fs.statSync(file).size > MAX_BYTES ? null : fs.readFileSync(file, "utf8");
      } catch {
        return null;
      }
    };
    var bare = (css) => css.replace(/\/\*[\s\S]*?\*\//g, (m) => " ".repeat(m.length));
    var blockAt = (css, open) => {
      let depth = 0;
      for (let i = open; i < css.length; i++) {
        if (css[i] === "{") depth++;
        else if (css[i] === "}" && --depth === 0) return css.slice(open + 1, i);
      }
      return css.slice(open + 1);
    };
    var declarations = (block) => {
      let own = block;
      while (/\{[^{}]*\}/.test(own)) own = own.replace(/\{[^{}]*\}/g, (m) => ";".repeat(m.length));
      return [...own.matchAll(/(--[\w-]+(?:-\*)?)\s*:\s*([^;]+?)\s*(?:;|$)/g)].map((m) => [m[1], m[2]]);
    };
    var readThemeCss = (root, files) => {
      const base = path.resolve(root);
      const vars = /* @__PURE__ */ new Map();
      const utilities = /* @__PURE__ */ new Map();
      const seen = /* @__PURE__ */ new Set();
      const missing = [];
      const visit = (file) => {
        if (seen.has(file) || seen.size >= MAX_FILES) return;
        seen.add(file);
        const text = read(file);
        if (text === null) return void missing.push(path.relative(base, file));
        const css = bare(text);
        for (const m of css.matchAll(/@import\s+(?:url\(\s*)?['"]([^'"]+)['"][^;]*;|@theme\b[^{;]*\{|@utility\s+([\w-]+)\s*\{/g)) {
          if (m[1] !== void 0) {
            if (!/^\.\.?\//.test(m[1])) continue;
            const next = path.resolve(path.dirname(file), m[1]);
            if (inside(base, next)) visit(next);
          } else if (m[2] !== void 0) {
            const block = blockAt(css, (m.index ?? 0) + m[0].length - 1).replace(/\{[^{}]*\}/g, ";");
            utilities.set(m[2], [...block.matchAll(/(?:^|[;{\s])([a-z][\w-]*)\s*:/g)].map((d) => d[1]));
          } else
            for (const [name, value] of declarations(blockAt(css, (m.index ?? 0) + m[0].length - 1))) {
              if (value === "initial") {
                const ns = name.endsWith("-*") ? name.slice(0, -1) : null;
                for (const k of [...vars.keys()]) if (ns ? k.startsWith(ns) : k === name) vars.delete(k);
                continue;
              }
              if (!name.endsWith("-*")) vars.set(name, value);
            }
        }
      };
      for (const f of files) {
        const p = path.resolve(base, String(f));
        if (!inside(base, p)) return { error: `The tokens file ${f} is outside the project.` };
        visit(p);
      }
      if (missing.length && !vars.size) return { error: `The tokens file ${missing[0]} was not found.` };
      return {
        source: "tailwind",
        from: files.join(", "),
        vars: [...vars].map(([name, value]) => ({ name, value })),
        utilities: [...utilities].map(([name, sets]) => ({ name, sets }))
      };
    };
    module2.exports = { readThemeCss };
  }
});

// src/design-system/sources.cjs
var require_sources = __commonJS({
  "src/design-system/sources.cjs"(exports2, module2) {
    "use strict";
    var fs = require("node:fs");
    var path = require("node:path");
    var { findTokens, fromOption } = require_find();
    var { readThemeCss } = require_theme_css();
    var MAX_FILES = 60;
    var inside = (root, p) => {
      const r = path.relative(root, p);
      return !r.startsWith("..") && !path.isAbsolute(r);
    };
    var readDtcg = (root, files) => {
      const sets = {};
      const themes = [];
      for (const f of files) {
        const read = fromOption(root, f);
        if (read.error) return read;
        for (const [name, set] of Object.entries(read.sets)) sets[name || read.from] = set;
        themes.push(...read.themes);
      }
      return { source: "option", from: files.join(", "), sets, themes };
    };
    var readCssVars = (root, files) => {
      const base = path.resolve(root);
      const rules = [];
      const seen = /* @__PURE__ */ new Set();
      const visit = (file) => {
        if (seen.has(file) || seen.size >= MAX_FILES) return;
        seen.add(file);
        let text;
        try {
          text = fs.readFileSync(file, "utf8");
        } catch {
          return;
        }
        const css = text.replace(/\/\*[\s\S]*?\*\//g, (m) => " ".repeat(m.length));
        for (const m of css.matchAll(/@import\s+(?:url\(\s*)?['"](\.\.?\/[^'"]+)['"]/g)) {
          const next = path.resolve(path.dirname(file), m[1]);
          if (inside(base, next)) visit(next);
        }
        const open = [];
        let from = 0;
        for (let i = 0; i < css.length; i++) {
          if (css[i] === "{") {
            open.push({ prelude: css.slice(from, i).trim(), start: i + 1 });
            from = i + 1;
          } else if (css[i] === "}") {
            const block = open.pop();
            from = i + 1;
            if (!block || block.prelude.startsWith("@")) continue;
            let own = css.slice(block.start, i);
            while (/\{[^{}]*\}/.test(own)) own = own.replace(/\{[^{}]*\}/g, ";");
            const vars = Object.fromEntries([...own.matchAll(/(--[\w-]+)\s*:\s*([^;]+?)\s*(?:;|$)/g)].map((d) => [d[1], d[2]]));
            if (!Object.keys(vars).length) continue;
            const dark = open.some((o) => /^@media\b.*prefers-color-scheme:\s*dark/.test(o.prelude));
            rules.push({ selector: block.prelude, dark, vars });
          } else if (css[i] === ";" && !open.length) from = i + 1;
        }
      };
      for (const f of files) {
        const p = path.resolve(base, f);
        if (!inside(base, p)) return { error: `The tokens file ${f} is outside the project.` };
        if (!fs.existsSync(p)) return { error: `The tokens file ${f} was not found.` };
        visit(p);
      }
      return { source: "css", from: files.join(", "), rules };
    };
    var SOURCES = { dtcg: readDtcg, "css-vars": readCssVars, tailwind: readThemeCss };
    var readSource2 = (root, tokens) => {
      if (typeof tokens === "string" && tokens.trim()) return findTokens(root, { tokens: tokens.trim() });
      if (tokens && typeof tokens === "object" && !Array.isArray(tokens)) {
        const read = SOURCES[tokens.kind];
        if (!read) return { error: `The token source "${tokens.kind}" is not one the kit reads (${Object.keys(SOURCES).join(", ")}).` };
        const files = Array.isArray(tokens.files) ? tokens.files.filter((f) => typeof f === "string" && f.trim()) : [];
        return files.length ? read(root, files) : { error: "tokens.files lists no files." };
      }
      return findTokens(root, void 0);
    };
    module2.exports = { readSource: readSource2, SOURCES };
  }
});

// src/products/edit/options.ts
var options_exports = {};
__export(options_exports, {
  WRITES: () => WRITES,
  readConfig: () => readConfig,
  readEditConfig: () => readEditConfig,
  readWrite: () => readWrite
});
module.exports = __toCommonJS(options_exports);
var import_sources = __toESM(require_sources(), 1);

// src/design-system/contract.ts
var textStylesOf = (utilities, c) => c?.composites ? utilities.filter((u) => u.name.startsWith(c.composites) && u.sets.includes("font-size")).map((u) => u.name) : [];
var readContract = (option) => {
  if (typeof option !== "object" || option === null || Array.isArray(option)) return null;
  const o = option;
  const strings = (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string") : void 0;
  const c = {};
  const groups = strings(o.groups);
  const roles = strings(o.roles);
  if (groups) c.groups = groups;
  if (roles) c.roles = roles;
  if (typeof o.composites === "string" && o.composites) c.composites = o.composites;
  return Object.keys(c).length ? c : null;
};

// src/products/edit/options.ts
var isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var readConfig = (option, root = process.cwd()) => (0, import_sources.readSource)(root, isObj(option) ? option.tokens : void 0);
var WRITES = ["auto", "class", "css", "style"];
var readWrite = (option) => {
  const w = isObj(option) ? option.write : void 0;
  return WRITES.includes(w) ? w : "auto";
};
var readEditConfig = (option, found = readConfig(option)) => {
  const contract = readContract(isObj(option) ? option.contract : void 0);
  const textStyles = found && "utilities" in found ? textStylesOf(found.utilities, contract) : [];
  return { contract, textStyles };
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  WRITES,
  readConfig,
  readEditConfig,
  readWrite
});
