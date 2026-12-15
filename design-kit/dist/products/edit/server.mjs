import { createRequire as __kitRequire } from 'node:module'; const require = __kitRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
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

// src/design-system/find.cjs
var require_find = __commonJS({
  "src/design-system/find.cjs"(exports, module) {
    "use strict";
    var fs = __require("node:fs");
    var path = __require("node:path");
    var { createRequire: createRequire2 } = __require("node:module");
    var SKIP3 = /* @__PURE__ */ new Set(["node_modules", "dist", "build", "out", "coverage", "storybook-static", ".git", ".next", ".nuxt", ".svelte-kit", ".turbo", ".cache"]);
    var MAX_ENTRIES = 6e3;
    var MAX_DEPTH = 6;
    var MAX_BYTES2 = 5 * 1024 * 1024;
    var TOKENISH = /"\$value"\s*:|"value"\s*:\s*[^{}[\]]*,\s*"type"\s*:|"type"\s*:\s*"[a-zA-Z]+"\s*,\s*"value"\s*:/g;
    var readJson = (file) => {
      try {
        if (fs.statSync(file).size > MAX_BYTES2) return void 0;
        return JSON.parse(fs.readFileSync(file, "utf8"));
      } catch {
        return void 0;
      }
    };
    var score = (file) => {
      try {
        if (fs.statSync(file).size > MAX_BYTES2) return 0;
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
      const walk2 = (d, depth) => {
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
          if (st.isDirectory()) walk2(p, depth + 1);
          else if (n === "$themes.json") themes = themesOf(readJson(p));
          else if (n.endsWith(".json") && n !== "$metadata.json") {
            const j = readJson(p);
            if (j !== void 0) sets[path.relative(dir, p).replace(/\.json$/, "").split(path.sep).join("/")] = j;
          }
        }
      };
      walk2(dir, 0);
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
      const walk2 = (d, depth) => {
        if (depth > MAX_DEPTH || themed) return;
        let names;
        try {
          names = fs.readdirSync(d);
        } catch {
          return;
        }
        for (const n of names) {
          if (++seen > MAX_ENTRIES || themed) return;
          if (SKIP3.has(n) || n.startsWith(".") && n !== ".tokens") continue;
          const p = path.join(d, n);
          let st;
          try {
            st = fs.lstatSync(p);
          } catch {
            continue;
          }
          if (st.isSymbolicLink()) continue;
          if (st.isDirectory()) walk2(p, depth + 1);
          else if (n === "$themes.json") themed = d;
          else if (/token/i.test(n) && n.endsWith(".json") && n !== "package.json") {
            const s = score(p);
            if (s >= 3 && (!best || s > best.score)) best = { file: p, score: s };
          }
        }
      };
      walk2(root, 0);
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
        const req = createRequire2(path.join(root, "package.json"));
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
    module.exports = { findTokens, fromFile, fromFolder, fromOption, search, fromTailwind };
  }
});

// src/design-system/theme-css.cjs
var require_theme_css = __commonJS({
  "src/design-system/theme-css.cjs"(exports, module) {
    "use strict";
    var fs = __require("node:fs");
    var path = __require("node:path");
    var MAX_FILES = 60;
    var MAX_BYTES2 = 2 * 1024 * 1024;
    var inside = (root, p) => {
      const r = path.relative(root, p);
      return !r.startsWith("..") && !path.isAbsolute(r);
    };
    var read = (file) => {
      try {
        return fs.statSync(file).size > MAX_BYTES2 ? null : fs.readFileSync(file, "utf8");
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
      const base2 = path.resolve(root);
      const vars = /* @__PURE__ */ new Map();
      const utilities = /* @__PURE__ */ new Map();
      const seen = /* @__PURE__ */ new Set();
      const missing = [];
      const visit = (file) => {
        if (seen.has(file) || seen.size >= MAX_FILES) return;
        seen.add(file);
        const text = read(file);
        if (text === null) return void missing.push(path.relative(base2, file));
        const css = bare(text);
        for (const m of css.matchAll(/@import\s+(?:url\(\s*)?['"]([^'"]+)['"][^;]*;|@theme\b[^{;]*\{|@utility\s+([\w-]+)\s*\{/g)) {
          if (m[1] !== void 0) {
            if (!/^\.\.?\//.test(m[1])) continue;
            const next = path.resolve(path.dirname(file), m[1]);
            if (inside(base2, next)) visit(next);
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
        const p = path.resolve(base2, String(f));
        if (!inside(base2, p)) return { error: `The tokens file ${f} is outside the project.` };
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
    module.exports = { readThemeCss };
  }
});

// src/design-system/sources.cjs
var require_sources = __commonJS({
  "src/design-system/sources.cjs"(exports, module) {
    "use strict";
    var fs = __require("node:fs");
    var path = __require("node:path");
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
      const base2 = path.resolve(root);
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
          if (inside(base2, next)) visit(next);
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
        const p = path.resolve(base2, f);
        if (!inside(base2, p)) return { error: `The tokens file ${f} is outside the project.` };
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
    module.exports = { readSource: readSource2, SOURCES };
  }
});

// src/products/edit/node/save.mjs
import { chmodSync, lstatSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { dirname as dirname3, join as join4, relative as relative3, resolve as resolve3, sep as sep3 } from "node:path";
import { fileURLToPath } from "node:url";

// src/products/edit/node/csf.mjs
import { createRequire } from "node:module";
import { join } from "node:path";
var ts;
var tryLoad = (dir) => {
  try {
    const t = createRequire(join(dir, "noop.js"))("typescript");
    return typeof t?.createSourceFile === "function" ? t : void 0;
  } catch {
    return void 0;
  }
};
var ready = (projectDir, kitDir) => {
  ts ??= tryLoad(projectDir) ?? tryLoad(kitDir);
  return Boolean(ts);
};
var tsApi = () => ts;
var EditError = class extends Error {
};
var parse = (source) => ts.createSourceFile("story.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
var assertParses = (source) => {
  const out = ts.transpileModule(source, {
    reportDiagnostics: true,
    fileName: "story.tsx",
    compilerOptions: { jsx: ts.JsxEmit.Preserve, target: ts.ScriptTarget.ESNext }
  });
  const bad = out.diagnostics?.find((d) => d.category === ts.DiagnosticCategory.Error);
  if (bad)
    throw new EditError(`The edit would break the file: ${ts.flattenDiagnosticMessageText(bad.messageText, " ")}`);
};
var unwrap = (node) => {
  let n = node;
  while (ts.isParenthesizedExpression(n) || ts.isAsExpression(n) || ts.isSatisfiesExpression(n) || ts.isNonNullExpression(n))
    n = n.expression;
  return n;
};
var storyObject = (sf, exportName) => {
  for (const st of sf.statements) {
    if (!ts.isVariableStatement(st))
      continue;
    for (const decl of st.declarationList.declarations) {
      if (!ts.isIdentifier(decl.name) || decl.name.text !== exportName)
        continue;
      if (!decl.initializer)
        throw new EditError(`${exportName} has no value.`);
      let inner = unwrap(decl.initializer);
      if (ts.isCallExpression(inner) && ts.isPropertyAccessExpression(inner.expression) && /^(story|extend)$/.test(inner.expression.name.text) && inner.arguments.length === 1)
        inner = unwrap(inner.arguments[0]);
      if (ts.isObjectLiteralExpression(inner))
        return inner;
      throw new EditError(`${exportName} is not a plain object or meta.story({ ... }) (it is built by code), so Storybook cannot edit it. Edit the file by hand.`);
    }
  }
  throw new EditError(`The story export ${exportName} is not in this file as "export const ${exportName} = {...}".`);
};
var propName = (p) => p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : void 0;
var findProp = (obj, name) => {
  let found;
  for (const p of obj.properties)
    if (propName(p) === name)
      found = p;
  return found;
};
var splice = (source, from, to, text) => source.slice(0, from) + text + source.slice(to);
var IDENT = /^[A-Za-z_$][\w$]*$/;
var keyText = (k) => IDENT.test(k) ? k : `'${k.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
var toSource = (value, indent = "", depth = 0) => {
  if (value === null)
    return "null";
  switch (typeof value) {
    case "string":
      return `'${value.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, "\\n").replace(/\r/g, "\\r")}'`;
    case "number":
      if (!Number.isFinite(value))
        throw new EditError("A number that is not finite cannot be saved.");
      return String(value);
    case "boolean":
      return String(value);
    case "object": {
      if (depth > 6)
        throw new EditError("A value nested too deep cannot be saved.");
      const inner = `${indent}  `;
      if (Array.isArray(value)) {
        if (!value.length)
          return "[]";
        const items2 = value.map((v) => toSource(v, inner, depth + 1));
        const one2 = `[${items2.join(", ")}]`;
        return one2.length <= 60 && !one2.includes("\n") ? one2 : `[
${items2.map((i) => `${inner}${i}`).join(",\n")}
${indent}]`;
      }
      const entries = Object.entries(value).filter(([, v]) => v !== void 0);
      if (!entries.length)
        return "{}";
      const items = entries.map(([k, v]) => `${keyText(k)}: ${toSource(v, inner, depth + 1)}`);
      const one = `{ ${items.join(", ")} }`;
      return one.length <= 60 && !one.includes("\n") ? one : `{
${items.map((i) => `${inner}${i}`).join(",\n")}
${indent}}`;
    }
    default:
      throw new EditError(`A ${typeof value} cannot be saved into a stories file.`);
  }
};
var lineIndent = (source, pos) => {
  const start = source.lastIndexOf("\n", pos - 1) + 1;
  return /^[ \t]*/.exec(source.slice(start, pos))?.[0] ?? "";
};
var upsert = (source, sf, obj, name, valueText) => {
  const existing = findProp(obj, name);
  if (existing) {
    if (!ts.isPropertyAssignment(existing))
      throw new EditError(`"${name}" is written in a form Storybook cannot edit (shorthand or method).`);
    return splice(source, existing.initializer.getStart(sf), existing.initializer.getEnd(), valueText);
  }
  const props = obj.properties;
  const prop = `${keyText(name)}: ${valueText}`;
  if (!props.length)
    return splice(source, obj.getStart(sf), obj.getEnd(), `{ ${prop} }`);
  const first = props[0];
  const last = props[props.length - 1];
  const multiline = source.slice(obj.getStart(sf), first.getStart(sf)).includes("\n");
  const afterLast = source.slice(last.getEnd(), obj.getEnd());
  const comma = /^\s*,/.exec(afterLast);
  const at = comma ? last.getEnd() + comma[0].length : last.getEnd();
  if (multiline) {
    const pad = lineIndent(source, first.getStart(sf));
    return comma ? splice(source, at, at, `
${pad}${prop},`) : splice(source, at, at, `,
${pad}${prop}`);
  }
  return comma ? splice(source, at, at, ` ${prop},`) : splice(source, at, at, `, ${prop}`);
};
var removeProp = (source, sf, obj, name) => {
  const p = findProp(obj, name);
  if (!p)
    return source;
  const props = obj.properties;
  const index = props.indexOf(p);
  const start = p.getStart(sf);
  let end = p.getEnd();
  const after = /^\s*,/.exec(source.slice(end, obj.getEnd()));
  if (props.length === 1)
    return splice(source, obj.getStart(sf), obj.getEnd(), "{}");
  if (!after && !source.slice(obj.getStart(sf), obj.getEnd()).includes("\n"))
    return splice(source, props[index - 1].getEnd(), end, "");
  if (after)
    end += after[0].length;
  const lineStart = source.lastIndexOf("\n", start - 1) + 1;
  const lineEnd = source.indexOf("\n", end);
  const alone = !source.slice(lineStart, start).trim() && lineEnd >= 0 && !source.slice(end, lineEnd).trim();
  let out = alone ? splice(source, lineStart, lineEnd + 1, "") : splice(source, start, end, "");
  if (!after) {
    const prev = props[index - 1];
    const comma = /^\s*,/.exec(source.slice(prev.getEnd(), start));
    if (comma)
      out = splice(out, prev.getEnd() + comma[0].length - 1, prev.getEnd() + comma[0].length, "");
  }
  return out;
};
var setStoryArgsLf = (source, exportName, set, remove = []) => {
  let text = source;
  const keys = Object.keys(set);
  if (!keys.length && !remove.length)
    throw new EditError("No args to save.");
  const argsObject = (src) => {
    const sf = parse(src);
    const story = storyObject(sf, exportName);
    const prop = findProp(story, "args");
    if (!prop)
      return { sf, story, args: void 0 };
    if (!ts.isPropertyAssignment(prop))
      throw new EditError("args is written in a form Storybook cannot edit.");
    const inner = unwrap(prop.initializer);
    if (!ts.isObjectLiteralExpression(inner))
      throw new EditError("args is not a plain object (it is built by code), so Storybook cannot edit it. Edit the file by hand.");
    return { sf, story, args: inner };
  };
  const first = argsObject(text);
  if (!first.args) {
    if (!keys.length)
      return text;
    const pad = lineIndent(text, first.story.getStart(first.sf));
    const body = toSource(Object.fromEntries(keys.map((k) => [k, set[k]])), pad);
    text = upsert(text, first.sf, first.story, "args", body);
  } else {
    for (const k of keys) {
      const { sf, args } = argsObject(text);
      text = upsert(text, sf, args, k, toSource(set[k], lineIndent(text, args.getStart(sf))));
    }
    for (const k of remove) {
      const { sf, args } = argsObject(text);
      text = removeProp(text, sf, args, k);
    }
  }
  assertParses(text);
  return text;
};
var setStoryTagsLf = (source, exportName, change) => {
  const sf = parse(source);
  const story = storyObject(sf, exportName);
  const prop = findProp(story, "tags");
  let text;
  if (!prop) {
    const next = change([]);
    if (!next.length)
      return source;
    text = upsert(source, sf, story, "tags", toSource(next));
  } else {
    if (!ts.isPropertyAssignment(prop))
      throw new EditError("tags is written in a form Storybook cannot edit.");
    const list = unwrap(prop.initializer);
    if (!ts.isArrayLiteralExpression(list))
      throw new EditError("tags is not a plain list, so Storybook cannot edit it. Edit the file by hand.");
    const current = [];
    for (const el of list.elements) {
      if (!ts.isStringLiteral(el) && !ts.isNoSubstitutionTemplateLiteral(el))
        throw new EditError("tags holds something that is not a plain string.");
      current.push(el.text);
    }
    const next = change([...current]);
    if (next.join("\0") === current.join("\0"))
      return source;
    const parts = next.map((t) => {
      const at = current.indexOf(t);
      const el = at >= 0 ? list.elements[at] : void 0;
      return el ? source.slice(el.getStart(sf), el.getEnd()) : toSource(t);
    });
    const multiline = source.slice(list.getStart(sf), list.getEnd()).includes("\n");
    const pad = lineIndent(source, list.getStart(sf));
    const body = multiline && parts.length > 1 ? `[
${parts.map((x) => `${pad}  ${x}`).join(",\n")}
${pad}]` : `[${parts.join(", ")}]`;
    text = splice(source, list.getStart(sf), list.getEnd(), body);
  }
  assertParses(text);
  return text;
};
var keepLineEnds = (write) => (source, ...rest) => {
  if (!source.includes("\r\n")) return write(source, ...rest);
  const out = write(source.replace(/\r\n/g, "\n"), ...rest);
  return out.replace(/\r?\n/g, "\r\n");
};
var setStoryArgs = keepLineEnds(setStoryArgsLf);
var setStoryTags = keepLineEnds(setStoryTagsLf);

// src/products/edit/node/markup.mjs
var squash = (s) => s.replace(/\s+/g, " ").trim();
var MARKUP = /\.(?:vue|svelte|html)$/;
var TAG = /<!--[\s\S]*?-->|<(script|style)\b(?:"[^"]*"|'[^']*'|[^'">])*>[\s\S]*?<\/\1\s*>|<\/?[a-zA-Z](?:"[^"]*"|'[^']*'|\{(?:[^{}]|\{[^{}]*\})*\}|[^'">{])*>/g;
var SIGNS = { "<": "&lt;", ">": "&gt;", "{": "&#123;", "}": "&#125;", "@": "&#64;", "`": "&#96;", "\\": "&#92;" };
var safe = (s) => s.replace(/&/g, "&amp;").replace(/[<>{}@`\\]/g, (c) => SIGNS[c]);
var locateMarkup = (source, from, to, splice2, display) => {
  const want = squash(from);
  const hits = [];
  const text = (start, end) => {
    const run = source.slice(start, end);
    if (squash(run) !== want) return;
    const body = run.trim();
    const at = start + run.indexOf(body);
    const sp = splice2(body, to);
    hits.push({ start: at + sp.start, end: at + sp.end, with: safe(sp.text), use: null });
  };
  let last = 0;
  for (const m of source.matchAll(TAG)) {
    text(last, m.index);
    last = m.index + m[0].length;
    if (m[0].startsWith("<!--") || m[1]) continue;
    for (const a of m[0].matchAll(/\s([\w-]+)=("|')([\s\S]*?)\2/g)) {
      if (squash(a[3]) !== want || !display.has(a[1].toLowerCase())) continue;
      const at = m.index + a.index + a[0].length - 1 - a[3].length;
      hits.push({ start: at, end: at + a[3].length, with: safe(to).replace(/"/g, "&quot;").replace(/'/g, "&#39;"), use: null });
    }
  }
  text(last, source.length);
  return hits;
};
var scriptsOf = (source) => [...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/g)].map((m) => [m.index + m[0].indexOf(">") + 1, m[1]]);

// src/products/edit/node/text.mjs
import { readdirSync } from "node:fs";
import { dirname, extname, join as join2, relative, resolve, sep } from "node:path";
var DISPLAY = /* @__PURE__ */ new Set(["label", "title", "text", "children", "description", "placeholder", "aria-label", "arialabel", "alt", "hint", "subtitle", "heading", "header", "message", "caption", "body", "eyebrow", "unit", "centertext", "action", "cta", "name", "summary", "content"]);
var NON_DISPLAY = /* @__PURE__ */ new Set(["variant", "size", "tone", "icontone", "to", "href", "id", "key", "classname", "style", "testid", "type", "name", "value", "icon", "role", "target", "rel", "src", "srcset", "htmlfor", "for", "color", "align", "direction", "position", "as", "lang", "dir", "autocomplete", "inputmode", "pattern", "accept", "method", "action", "ref", "kind", "status", "mode", "layout"]);
var isSetting = (name) => {
  const n = name.toLowerCase();
  if (n.startsWith("data-")) return true;
  if (n.startsWith("aria-")) return n !== "aria-label" && n !== "aria-description" && n !== "aria-placeholder";
  return NON_DISPLAY.has(n);
};
var LISTS = /* @__PURE__ */ new Set(["lines", "items", "paragraphs", "labels", "texts", "steps", "bullets"]);
var squash2 = (s) => s.replace(/\s+/g, " ").trim();
var LOCK_VALUE_PART = "Part of this text is a value from the code. Change only the words around it.";
var wordsOf = (s) => Array.from(s.matchAll(/\S+/g), (m) => ({ text: m[0], start: m.index ?? 0, end: (m.index ?? 0) + m[0].length }));
var spliceWords = (body, to) => {
  const o = wordsOf(body);
  const n = to.split(/\s+/).filter(Boolean);
  let p = 0;
  while (p < o.length && p < n.length && o[p]?.text === n[p]) p++;
  let q = 0;
  while (q < o.length - p && q < n.length - p && o[o.length - 1 - q]?.text === n[n.length - 1 - q]) q++;
  const mo = o.slice(p, o.length - q);
  const mn = n.slice(p, n.length - q);
  const first = mo[0];
  const last = mo[mo.length - 1];
  if (!first || !last) {
    if (!mn.length) return { start: 0, end: 0, text: "" };
    const prev = o[p - 1];
    if (prev) return { start: prev.end, end: prev.end, text: ` ${mn.join(" ")}` };
    const at = o[0]?.start ?? 0;
    return { start: at, end: at, text: `${mn.join(" ")} ` };
  }
  if (!mn.length) {
    const prev = o[p - 1];
    if (prev) return { start: prev.end, end: last.end, text: "" };
    return { start: first.start, end: o[p + mo.length]?.start ?? last.end, text: "" };
  }
  const text = mn.map((w, i) => i < mn.length - 1 ? w + (i < mo.length - 1 ? body.slice(mo[i]?.end, mo[i + 1]?.start) : " ") : w).join("");
  return { start: first.start, end: last.end, text };
};
var fitTemplate = (parts, shown) => {
  const letters = parts.join("").replace(/[^\p{L}\p{N}]/gu, "").length;
  if (letters < 3 || shown.length < parts.join("").length) return null;
  const first = parts[0] ?? "";
  const last = parts[parts.length - 1] ?? "";
  if (!shown.startsWith(first)) return null;
  const out = [[0, first.length]];
  let cursor = first.length;
  const tailAt = shown.length - last.length;
  for (let k = 1; k < parts.length - 1; k++) {
    const p = parts[k] ?? "";
    const at = shown.indexOf(p, cursor);
    if (at < 0 || at + p.length > tailAt) return null;
    out.push([at, at + p.length]);
    cursor = at + p.length;
  }
  if (tailAt < cursor || !shown.endsWith(last)) return null;
  out.push([tailAt, shown.length]);
  return out;
};
var locateText = (source, from, to) => {
  const ts2 = tsApi();
  const sf = ts2.createSourceFile("file.tsx", source, ts2.ScriptTarget.Latest, true, ts2.ScriptKind.TSX);
  const hits = [];
  const unwrapped = (n) => {
    let x = n;
    while (x.parent && (ts2.isParenthesizedExpression(x.parent) || ts2.isAsExpression(x.parent) || (ts2.isSatisfiesExpression?.(x.parent) ?? false))) x = x.parent;
    return x;
  };
  const defaultName = sf.statements.find((st) => ts2.isExportAssignment(st) && !st.isExportEquals)?.expression;
  const isCsf = !!defaultName && (ts2.isObjectLiteralExpression(unwrappedInner(defaultName)) || ts2.isIdentifier(defaultName) || ts2.isCallExpression(defaultName));
  function unwrappedInner(e) {
    let x = e;
    while (ts2.isParenthesizedExpression(x) || ts2.isAsExpression(x) || (ts2.isSatisfiesExpression?.(x) ?? false)) x = x.expression;
    return x;
  }
  const isStoryObject = (obj) => {
    const at = unwrapped(obj);
    const up = at.parent;
    if (!up) return false;
    if (ts2.isExportAssignment(up)) return true;
    if (ts2.isCallExpression(up) && up.arguments[0] === at && ts2.isPropertyAccessExpression(up.expression) && /^(story|meta|extend)$/.test(up.expression.name.text)) return true;
    if (ts2.isVariableDeclaration(up) && up.initializer === at && ts2.isIdentifier(up.name)) {
      if (defaultName && ts2.isIdentifier(defaultName) && defaultName.text === up.name.text) return true;
      const exported = up.parent?.parent && ts2.isVariableStatement(up.parent.parent) && up.parent.parent.modifiers?.some((m) => m.kind === ts2.SyntaxKind.ExportKeyword);
      return !!exported && isCsf;
    }
    return false;
  };
  const storySetting = (prop) => {
    let key = prop;
    for (let obj = prop.parent; obj && ts2.isObjectLiteralExpression(obj); ) {
      if (isStoryObject(obj)) {
        const name = key.name.getText(sf).replace(/^['"]|['"]$/g, "");
        return name === "args" ? null : name;
      }
      const holder = unwrapped(obj).parent;
      if (!holder || !ts2.isPropertyAssignment(holder)) return null;
      key = holder;
      obj = holder.parent;
    }
    return null;
  };
  const placeOf = (node) => {
    let at = node;
    let up = at.parent;
    const through = (u, child) => ts2.isParenthesizedExpression(u) || ts2.isAsExpression(u) || ts2.isNonNullExpression(u) || ts2.isConditionalExpression(u) && u.condition !== child || ts2.isBinaryExpression(u) && [ts2.SyntaxKind.AmpersandAmpersandToken, ts2.SyntaxKind.BarBarToken, ts2.SyntaxKind.QuestionQuestionToken].includes(u.operatorToken.kind) && (u.right === child || u.operatorToken.kind !== ts2.SyntaxKind.AmpersandAmpersandToken);
    while (up && through(up, at)) {
      at = up;
      up = up.parent;
    }
    if (up && ts2.isJsxExpression(up)) {
      at = up;
      up = up.parent;
    }
    if (!up) return "a value";
    if (ts2.isJsxElement(up) || ts2.isJsxFragment(up)) return null;
    const named = (name) => DISPLAY.has(name.toLowerCase()) ? null : name;
    if (ts2.isJsxAttribute(up)) return isSetting(up.name.getText(sf)) ? up.name.getText(sf) : null;
    if (ts2.isArrayLiteralExpression(up)) {
      const holder = up.parent && ts2.isJsxExpression(up.parent) ? up.parent.parent : up.parent;
      if (holder && ts2.isJsxAttribute(holder) && LISTS.has(holder.name.getText(sf).toLowerCase())) return null;
      return "a value";
    }
    if (ts2.isPropertyAssignment(up)) {
      if (up.initializer !== at) return "a key";
      const setting = storySetting(up);
      return setting ? `the story's ${setting}` : named(up.name.getText(sf).replace(/^['"]|['"]$/g, ""));
    }
    if (ts2.isBinaryExpression(up) || ts2.isCaseClause(up)) return "a comparison";
    return "a value";
  };
  const want = squash2(from);
  const isMarkup = (node) => {
    const up = node.parent;
    if (!up || !(ts2.isNoSubstitutionTemplateLiteral(node) || ts2.isTemplateExpression(node))) return false;
    return ts2.isTaggedTemplateExpression(up) && /^(html|svg)$/.test(up.tag.getText(sf)) || ts2.isPropertyAssignment(up) && up.name.getText(sf) === "template";
  };
  const visit = (node) => {
    const parent = node.parent;
    if (isMarkup(node)) {
      const start = node.getStart(sf) + 1;
      let body = source.slice(start, node.getEnd() - 1);
      const values = node.templateSpans ?? [];
      for (const v of values) body = body.slice(0, v.expression.getStart(sf) - start) + "".repeat(v.expression.getEnd() - v.expression.getStart(sf)) + body.slice(v.expression.getEnd() - start);
      for (const h of locateMarkup(body, from, to, spliceWords, DISPLAY)) hits.push({ ...h, start: h.start + start, end: h.end + start });
      for (const v of values) visit(v.expression);
      return;
    }
    const inModuleSpecifier = parent && (ts2.isImportDeclaration(parent) || ts2.isExportDeclaration(parent) || ts2.isExternalModuleReference(parent));
    if ((ts2.isStringLiteral(node) || ts2.isNoSubstitutionTemplateLiteral(node)) && !inModuleSpecifier) {
      if (node.text === from) {
        const inAttr = parent && ts2.isJsxAttribute(parent);
        const quote = source[node.getStart(sf)];
        let next;
        if (inAttr) next = /["]/.test(to) ? `{${JSON.stringify(to)}}` : `"${to}"`;
        else if (ts2.isNoSubstitutionTemplateLiteral(node)) next = `\`${to.replace(/[\\`]|\$\{/g, (m) => `\\${m}`)}\``;
        else if (quote === "'") next = `'${to.replace(/[\\']/g, (m) => `\\${m}`)}'`;
        else next = JSON.stringify(to);
        hits.push({ start: node.getStart(sf), end: node.getEnd(), with: next, use: placeOf(node) });
      }
    } else if (ts2.isTemplateExpression(node) && !inModuleSpecifier) {
      const pieces = [node.head, ...node.templateSpans.map((sp) => sp.literal)];
      const parts = pieces.map((p) => p.text);
      const at = pieces.every((p) => p.rawText === p.text) ? fitTemplate(parts, want) : null;
      if (at) {
        const use = placeOf(node);
        let i = 0;
        while (i < want.length && i < to.length && want[i] === to[i]) i++;
        let k = 0;
        while (k < want.length - i && k < to.length - i && want[want.length - 1 - k] === to[to.length - 1 - k]) k++;
        const j = want.length - k;
        const added = to.slice(i, to.length - k);
        const home = at.findIndex(([a, b]) => i >= a && j <= b);
        const piece = pieces[home];
        const range = at[home];
        if (!piece || !range) hits.push({ start: 0, end: 0, with: "", use, blocked: LOCK_VALUE_PART });
        else {
          const textStart = piece.getStart(sf) + 1;
          const esc = added.replace(/[\\`]|\$\{/g, (m) => `\\${m}`);
          hits.push({ start: textStart + (i - range[0]), end: textStart + (j - range[0]), with: esc, use });
        }
      }
    } else if (ts2.isJsxText(node)) {
      if (squash2(node.text) === want) {
        const raw = node.getText(sf);
        const lead = raw.length - raw.trimStart().length;
        const body = raw.trim();
        const at = node.getStart(sf) + lead;
        if (/[{}<>&]/.test(to)) hits.push({ start: at, end: at + body.length, with: `{${JSON.stringify(to)}}`, use: null });
        else {
          const sp = spliceWords(body, to);
          hits.push({ start: at + sp.start, end: at + sp.end, with: sp.text, use: null });
        }
      }
    }
    ts2.forEachChild(node, visit);
  };
  visit(sf);
  return hits;
};
var locateIn = (file, source, from, to) => MARKUP.test(file) ? [...locateMarkup(source, from, to, spliceWords, DISPLAY), ...scriptsOf(source).flatMap(([at, code]) => locateText(code, from, to).map((h) => ({ ...h, start: h.start + at, end: h.end + at })))] : locateText(source, from, to);
var EXTS = [".tsx", ".ts", ".jsx", ".js", ".mjs"];
var componentPathOf = (storySource, storyFile) => {
  const ts2 = tsApi();
  const sf = ts2.createSourceFile("story.tsx", storySource, ts2.ScriptTarget.Latest, true, ts2.ScriptKind.TSX);
  let name;
  const find = (node) => {
    if (!name && ts2.isPropertyAssignment(node) && node.name.getText(sf) === "component" && ts2.isIdentifier(node.initializer)) name = node.initializer.text;
    ts2.forEachChild(node, find);
  };
  find(sf);
  if (!name) return null;
  for (const st of sf.statements) {
    if (!ts2.isImportDeclaration(st) || !ts2.isStringLiteral(st.moduleSpecifier)) continue;
    const c = st.importClause;
    const has = c && (c.name?.text === name || c.namedBindings && ts2.isNamedImports(c.namedBindings) && c.namedBindings.elements.some((e) => e.name.text === name));
    if (!has) continue;
    const spec = st.moduleSpecifier.text;
    if (!spec.startsWith(".")) return null;
    const base2 = resolve(dirname(storyFile), spec);
    return extname(base2) ? [base2] : [...EXTS.map((e) => base2 + e), ...EXTS.map((e) => join2(base2, `index${e}`))];
  }
  return null;
};
var elementPathsOf = (storySource, storyFile) => {
  const ts2 = tsApi();
  const sf = ts2.createSourceFile("story.tsx", storySource, ts2.ScriptTarget.Latest, true, ts2.ScriptKind.TSX);
  let tag = "";
  const find = (node) => {
    if (!tag && ts2.isPropertyAssignment(node) && node.name.getText(sf) === "component" && ts2.isStringLiteral(node.initializer)) tag = node.initializer.text;
    ts2.forEachChild(node, find);
  };
  find(sf);
  const specs = sf.statements.filter((st) => ts2.isImportDeclaration(st) && ts2.isStringLiteral(st.moduleSpecifier) && st.moduleSpecifier.text.startsWith(".")).map((st) => resolve(dirname(storyFile), st.moduleSpecifier.text));
  return { tag, paths: tag ? specs.flatMap((base2) => extname(base2) ? [base2, `${base2.slice(0, -extname(base2).length)}.ts`] : EXTS.map((e) => base2 + e)) : [] };
};
var SKIP = /^(\..*|node_modules|dist|build|storybook-static|coverage)$/;
var LOOK = /\.(?:[cm]?[jt]sx?|json|vue|svelte|html)$/;
var codeFiles = (root, max = 2e4) => {
  const out = [];
  const walk2 = (dir) => {
    let list = [];
    try {
      list = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of list) {
      if (out.length >= max) return;
      if (e.isSymbolicLink()) continue;
      const p = join2(dir, e.name);
      if (e.isDirectory()) {
        if (!SKIP.test(e.name)) walk2(p);
      } else if (LOOK.test(e.name)) out.push(p);
    }
  };
  walk2(root);
  return out;
};
var whereTyped = (root, from, readText2, files = codeFiles(root)) => {
  const found = [];
  for (const p of files) {
    if (readText2(p)?.includes(from)) found.push(relative(root, p).split(sep).join("/"));
    if (found.length >= 3) break;
  }
  return found;
};
var TRANSLATION = /(^|[/\\])(locales?|i18n|translations?|lang|messages|copy)([/\\]|$)|\.(json)$/i;
var whyNot = (where, storyFile) => {
  const others = where.filter((f2) => f2 !== storyFile);
  if (!others.length) return "Made by the code";
  const f = others[0];
  if (TRANSLATION.test(f)) return `Typed in a translation or content file: ${f}`;
  return `Typed in ${f}, outside this screen`;
};
var placeText = (files, from, to, elsewhere) => {
  if (!from.trim()) return { ok: false, error: "There is no text to change." };
  if (/[\r\n]/.test(to)) return { ok: false, error: "The new text has to stay on one line." };
  const found = files.flatMap(([file2, source2]) => locateIn(file2, source2, from, to).map((h2) => ({ file: file2, source: source2, h: h2 })));
  const shown = found.filter((x) => !x.h.use?.startsWith("the story's "));
  const all = shown.length ? shown : found;
  if (all.length > 1) return { ok: false, error: `Typed in ${all.length} places` };
  if (!all.length) return { ok: false, error: elsewhere() };
  const [{ file, source, h }] = all;
  if (h.blocked) return { ok: false, error: h.blocked };
  if (h.use !== null) return { ok: false, error: `Also used as ${h.use.startsWith("a ") ? h.use : `a setting (${h.use})`} in the code` };
  return { ok: true, file, text: source.slice(0, h.start) + h.with + source.slice(h.end) };
};

// src/products/edit/shared.ts
var STYLE_PROPS = ["style", "text", "size", "weight", "background", "padding", "gap", "radius"];
var FAMILY = {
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
  const family = FAMILY[prop];
  const [, variants = "", body = ""] = VARIANTS.exec(cls) ?? [];
  const start = family?.starts.filter((s) => body.startsWith(`${s}-`) && !body.includes("/")).sort((a, b) => b.length - a.length)[0];
  if (!family || !start) return "";
  if (!ref) return cls;
  const name = /^var\(--([\w-]+)\)$/.exec(ref)?.[1] ?? "";
  const theme = family.themes.find((t) => name.startsWith(`${t}-`));
  return theme ? `${variants}${start}-${name.slice(theme.length + 1).replace(/_/g, ".")}` : "";
};
var swapClass = (cls, to) => `${VARIANTS.exec(cls)?.[1] ?? ""}${to}`;
var EVT_STYLE_CHECK = `${"storybook-design-kit"}/edit/style-check`;
var EVT_STYLE_ANSWER = `${"storybook-design-kit"}/edit/style-answer`;
var EVT_SAVE = `${"storybook-design-kit"}/edit/save`;
var EVT_SAVED = `${"storybook-design-kit"}/edit/saved`;
var EVT_TEXT_CHECK = `${"storybook-design-kit"}/edit/text-check`;
var EVT_TEXT_ANSWER = `${"storybook-design-kit"}/edit/text-answer`;
var EVT_LOCKS_CHECK = `${"storybook-design-kit"}/edit/locks-check`;
var EVT_LOCKS = `${"storybook-design-kit"}/edit/locks`;
var withStatus = (tags, status) => [...tags.filter((t) => !t.startsWith("status:")), ...status ? [`status:${status}`] : []];

// src/products/edit/node/style.mjs
import { readdirSync as readdirSync2 } from "node:fs";
import { dirname as dirname2, join as join3, relative as relative2, resolve as resolve2, sep as sep2 } from "node:path";
var JS_NAMES = {
  text: ["color"],
  size: ["fontSize"],
  weight: ["fontWeight"],
  background: ["backgroundColor", "background", "bg"],
  padding: ["padding", "p"],
  gap: ["gap", "rowGap", "columnGap"],
  radius: ["borderRadius", "radius", "rounded"]
};
var CSS_NAMES = {
  text: ["color"],
  size: ["font-size"],
  weight: ["font-weight"],
  background: ["background-color", "background"],
  padding: ["padding"],
  gap: ["gap", "row-gap", "column-gap"],
  radius: ["border-radius"]
};
var CSS_FILE = /\.(css|scss|sass|less)$/;
var low = (s) => String(s).trim().toLowerCase();
var isForm = (forms, v) => forms.some((f) => low(f) === low(v));
var locateStyleJs = (source, prop, forms, write) => {
  const ts2 = tsApi();
  const names = new Set(JS_NAMES[prop] ?? []);
  const sf = ts2.createSourceFile("file.tsx", source, ts2.ScriptTarget.Latest, true, ts2.ScriptKind.TSX);
  const hits = [];
  const quoted = (node, inAttr) => {
    if (inAttr) return `"${write.str.replace(/"/g, "&quot;")}"`;
    return source[node.getStart(sf)] === "'" ? `'${write.str.replace(/[\\']/g, (m) => `\\${m}`)}'` : JSON.stringify(write.str);
  };
  const take = (init2, inAttr) => {
    if (!init2) return;
    if (ts2.isJsxExpression(init2)) return take(init2.expression, false);
    if (ts2.isParenthesizedExpression(init2) || ts2.isAsExpression(init2)) return take(init2.expression, inAttr);
    if ((ts2.isStringLiteral(init2) || ts2.isNoSubstitutionTemplateLiteral(init2)) && isForm(forms, init2.text))
      hits.push({ start: init2.getStart(sf), end: init2.getEnd(), with: quoted(init2, inAttr) });
  };
  const nameOf = (n) => ts2.isIdentifier(n) || ts2.isStringLiteral(n) ? n.text : ts2.isJsxNamespacedName?.(n) ? "" : n.getText(sf);
  const visit = (node) => {
    if (ts2.isPropertyAssignment(node) && names.has(nameOf(node.name))) take(node.initializer, false);
    else if (ts2.isJsxAttribute(node) && names.has(nameOf(node.name))) take(node.initializer, true);
    ts2.forEachChild(node, visit);
  };
  visit(sf);
  return hits;
};
var locateStyleCss = (source, prop, forms, write) => {
  const hits = [];
  for (const name of CSS_NAMES[prop] ?? []) {
    const re = new RegExp(`(^|[;{\\s])${name.replace(/-/g, "\\-")}\\s*:\\s*([^;{}!]+?)\\s*(!important\\s*)?(?=;|}|$)`, "gm");
    for (const m of source.matchAll(re)) {
      const value = m[2] ?? "";
      if (!isForm(forms, value)) continue;
      const start = (m.index ?? 0) + m[0].indexOf(value, (m[1] ?? "").length + name.length);
      hits.push({ start, end: start + value.length, with: write.str });
    }
  }
  return hits;
};
var plain = (selector) => selector.replace(/\s*([>+~,])\s*/g, "$1").replace(/\s+/g, " ").replace(/'/g, '"').trim().toLowerCase();
var locateRule = (source, prop, rule, write) => {
  const css = source.replace(/\/\*[\s\S]*?\*\/|"[^"\n]*[{}][^"\n]*"|'[^'\n]*[{}][^'\n]*'/g, (m) => " ".repeat(m.length));
  const hits = [];
  const open = [];
  let from = 0;
  for (let i = 0; i < css.length; i++) {
    if (css[i] === "{") {
      open.push({ name: css.slice(from, i).trim(), start: i + 1 });
      from = i + 1;
    } else if (css[i] === "}") {
      const block = open.pop();
      if (block && plain(block.name) === plain(rule.selector) && open.every((o) => o.name.startsWith("@"))) {
        let own = css.slice(block.start, i);
        while (own.includes("{") && own.includes("}")) own = own.replace(/\{[^{}]*\}/g, (m) => ";".repeat(m.length));
        for (const h of locateStyleCss(own, prop, rule.forms, write)) hits.push({ ...h, start: h.start + block.start, end: h.end + block.start });
      }
      from = i + 1;
    } else if (css[i] === ";") from = i + 1;
  }
  return hits;
};
var parses = (text) => {
  const ts2 = tsApi();
  const sf = ts2.createSourceFile("file.tsx", text, ts2.ScriptTarget.Latest, true, ts2.ScriptKind.TSX);
  return !(sf.parseDiagnostics ?? []).length;
};
var placeStyle = (files, prop, forms, write, elsewhere) => {
  if (!forms.length) return { ok: false, why: "Set by the code" };
  const all = files.flatMap(
    ([key2, source2]) => (CSS_FILE.test(key2) ? locateStyleCss : locateStyleJs)(source2, prop, forms, write).map((h2) => ({ key: key2, source: source2, h: h2 }))
  );
  if (all.length > 1) return { ok: false, why: `Typed in ${all.length} places` };
  if (!all.length) return { ok: false, why: elsewhere() };
  const [{ key, source, h }] = all;
  const text = source.slice(0, h.start) + h.with + source.slice(h.end);
  if (!CSS_FILE.test(key) && !parses(text)) return { ok: false, why: "Would break the code" };
  return { ok: true, file: key, text };
};
var SKIP2 = /^(\..*|node_modules|dist|build|storybook-static|coverage)$/;
var CODE = /\.(?:[cm]?[jt]sx?|css|scss|sass|less|json)$/;
var walk = (root, each, max = 2e4) => {
  let seen = 0;
  const go = (dir) => {
    let list = [];
    try {
      list = readdirSync2(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of list) {
      if (seen > max) return;
      if (e.isSymbolicLink()) continue;
      const p = join3(dir, e.name);
      if (e.isDirectory()) {
        if (!SKIP2.test(e.name)) go(p);
      } else if (CODE.test(e.name)) {
        seen++;
        if (each(p) === false) return;
      }
    }
  };
  go(root);
};
var TOKENS_FILE = /(^|[/\\])(tokens?|theme|themes|design-?system|ds)([/\\.]|$)/i;
var ruleInProject = (root, prop, rule, write, readText2) => {
  const out = [];
  walk(root, (p) => {
    if (CSS_FILE.test(p)) for (const h of locateRule(readText2(p) ?? "", prop, rule, write)) out.push([p, h]);
  });
  return out;
};
var inDesignSystem = (root, file) => TOKENS_FILE.test(relative2(root, file).split(sep2).join("/"));
var whyStyle = (root, prop, forms, readText2, mine) => {
  const found = [];
  const probe = { str: "x" };
  walk(root, (p) => {
    const rel = relative2(root, p).split(sep2).join("/");
    if (mine.includes(rel)) return;
    const t = readText2(p);
    if (!t) return;
    const lowered = t.toLowerCase();
    if (!forms.some((f2) => String(f2).length > 1 && lowered.includes(low(f2)))) return;
    const hits = CSS_FILE.test(p) ? locateStyleCss(t, prop, forms, probe) : /\.json$/.test(p) ? [] : locateStyleJs(t, prop, forms, probe);
    if (hits.length || /\.json$/.test(p) && TOKENS_FILE.test(rel)) found.push(rel);
    if (found.length >= 6) return false;
  });
  const f = found.find((x) => TOKENS_FILE.test(x)) ?? found.find((x) => CSS_FILE.test(x)) ?? found[0];
  if (!f) return "Set by a library or the code";
  if (TOKENS_FILE.test(f)) return "Set in the design system";
  return `Set in ${f}, outside this screen`;
};
var noExt = (p) => p.replace(/\.(?:[cm]?[jt]sx?)$/, "").replace(/[/\\]index$/, "");
var importTarget = (root, readText2) => {
  let subpaths = {};
  try {
    subpaths = JSON.parse(readText2(join3(root, "package.json")) ?? "{}").imports ?? {};
  } catch {
  }
  return (from, spec) => {
    if (spec.startsWith(".")) return resolve2(dirname2(from), spec);
    for (const [key, to] of Object.entries(subpaths)) {
      if (typeof to !== "string") continue;
      const star = key.indexOf("*");
      if (star < 0 ? spec === key : spec.startsWith(key.slice(0, star)) && spec.endsWith(key.slice(star + 1)))
        return resolve2(root, star < 0 ? to : to.replaceAll("*", spec.slice(star, spec.length - (key.length - star - 1))));
    }
    return null;
  };
};
var IMPORTS = /(?:from\s+|import\s*\(\s*|import\s+|require\s*\(\s*|@import\s+(?:url\()?)['"]([.#][^'"]+)['"]/g;
var importersOf = (root, file, readText2, except = []) => {
  const target = CSS_FILE.test(file) ? file : noExt(file);
  const to = importTarget(root, readText2);
  let n = 0;
  walk(root, (p) => {
    if (p === file || except.includes(p) || !/\.(?:[cm]?[jt]sx?|css|scss|less)$/.test(p)) return;
    const t = readText2(p);
    if (!t) return;
    for (const m of t.matchAll(IMPORTS)) {
      const abs = to(p, m[1] ?? "");
      if (abs && (CSS_FILE.test(file) ? abs : noExt(abs)) === target) {
        n++;
        break;
      }
    }
  });
  return n;
};
var CODE_EXT = ["", ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", "/index.ts", "/index.tsx", "/index.js", "/index.jsx"];
var importClosure = (root, file, readText2, max = 2e3) => {
  const to = importTarget(root, readText2);
  const seen = /* @__PURE__ */ new Set();
  const visit = (p) => {
    if (seen.has(p) || seen.size >= max) return;
    const t = readText2(p);
    if (t === null || t === void 0) return;
    seen.add(p);
    for (const m of t.matchAll(IMPORTS)) {
      const abs = to(p, m[1] ?? "");
      const hit = abs && CODE_EXT.map((ext) => abs + ext).find((c) => !CSS_FILE.test(c) && readText2(c) != null);
      if (hit) visit(hit);
    }
  };
  visit(file);
  return seen;
};
var cssOf = (source, file) => [...source.matchAll(/import\s+(?:[\w*{}\s,]+\s+from\s+)?['"](\.{1,2}\/[^'"]+\.(?:css|scss|sass|less))['"]/g)].map((m) => resolve2(dirname2(file), m[1] ?? ""));

// src/products/edit/node/classes.mjs
var CODE2 = /\.[cm]?[jt]sx?$/;
var squash3 = (s) => s.replace(/\s+/g, " ").trim();
var wordsAfter = (source, start, end) => {
  const attr = /\bclass(?:Name)?=(\{?)(?:\w+\()?\s*$/.exec(source.slice(Math.max(0, start - 60), start));
  if (!attr) return "";
  const rest = attr[1] ? /^[^{}]*\}([\s\S]*)/.exec(source.slice(end, end + 3e3))?.[1] : source.slice(end, end + 3e3);
  const tag = /^(?:"[^"]*"|'[^']*'|\{(?:[^{}]|\{[^{}]*\})*\}|[^"'<>{}])*?(\/?)>([^<{]*)/.exec(rest ?? "");
  return tag && !tag[1] ? squash3(tag[2]) : "";
};
var listsOf = (source, rule) => [...source.matchAll(/(["'`])((?:(?!\1)[^\\\n])*)\1/g)].flatMap((m) => {
  const names = m[2].split(/\s+/).filter(Boolean);
  if (!names.includes(rule.cls) || !names.every((n) => rule.classes.includes(n))) return [];
  const at = m.index + 1 + m[2].search(new RegExp(`(?<!\\S)${rule.cls.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?!\\S)`));
  const words = wordsAfter(source, m.index, m.index + m[0].length);
  if (words && rule.words && ![rule.words, ...rule.also ?? []].some((w) => w.startsWith(words))) return [];
  return [{ at, size: names.length, words }];
});
var base = (cls) => cls.replace(/^(?:[\w-]+:)*!?/, "");
var classFor = (prop, cls, write, textStyles) => {
  if (prop === "style") return write?.utility ? textStyles.includes(write.str) ? swapClass(cls, write.str) : "" : cls;
  return write ? nextClass(prop, cls, write.str) : cls;
};
var placeClass = (files, prop, rule, write, textStyles = []) => {
  if (!rule?.cls || !(prop === "style" ? textStyles.includes(base(rule.cls)) : nextClass(prop, rule.cls))) return null;
  const to = classFor(prop, rule.cls, write, textStyles);
  if (!to) return { ok: false, why: "Not in the Tailwind theme" };
  let hits = files.flatMap(([key2, source2]) => listsOf(source2, rule).map((h) => ({ ...h, key: key2, source: source2 })));
  if (hits.length > 1 && rule.words) {
    const same = hits.filter((h) => h.words === rule.words);
    if (same.length) hits = same;
  }
  const most = Math.max(...hits.map((h) => h.size));
  hits = hits.filter((h) => h.size === most);
  if (hits.length !== 1) return { ok: false, why: hits.length ? `Typed in ${hits.length} places` : "Set by a library or the code" };
  const [{ key, source, at }] = hits;
  const text = source.slice(0, at) + to + source.slice(at + rule.cls.length);
  return CODE2.test(key) && !parses(text) ? { ok: false, why: "Would break the code" } : { ok: true, file: key, text, to };
};

// src/products/edit/node/component.mjs
var PROPS = ["textStyle", "variant", "size", "level", "fontSize"];
var literal = (ts2, attr, sf) => {
  const init2 = attr.initializer;
  const v = init2 && ts2.isJsxExpression(init2) ? init2.expression : init2;
  return v && (ts2.isStringLiteral(v) || ts2.isNumericLiteral(v)) ? { value: v.text, code: init2.getText(sf) } : null;
};
var tagsOf = (source, name) => {
  const ts2 = tsApi();
  const sf = ts2.createSourceFile("file.tsx", source, ts2.ScriptTarget.Latest, true, ts2.ScriptKind.TSX);
  const out = [];
  const visit = (n) => {
    if ((ts2.isJsxOpeningElement(n) || ts2.isJsxSelfClosingElement(n)) && n.tagName.getText(sf) === name) {
      const attrs = n.attributes.properties.filter((a) => ts2.isJsxAttribute(a));
      out.push({
        line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1,
        text: ts2.isJsxOpeningElement(n) ? n.parent.children.map((c) => c.getText(sf)).join(" ").replace(/\s+/g, " ").trim() : "",
        after: n.tagName.getEnd(),
        spread: attrs.length < n.attributes.properties.length,
        attrs: new Map(attrs.map((a) => [a.name.getText(sf), { start: a.initializer?.getStart(sf), end: a.initializer?.getEnd(), lit: literal(ts2, a, sf) }]))
      });
    }
    ts2.forEachChild(n, visit);
  };
  visit(sf);
  return out;
};
var stylesOf = (name, props, sources) => {
  const by = new Map(PROPS.map((p) => [p, /* @__PURE__ */ new Map()]));
  for (const source of sources)
    if (source.includes(`<${name}`)) {
      for (const t of tagsOf(source, name)) for (const p of PROPS) if (t.attrs.get(p)?.lit) by.get(p).set(t.attrs.get(p).lit.value, t.attrs.get(p).lit.code);
    }
  const own = PROPS.filter((p) => p in props);
  const [prop, codes] = [...by].find(([p, c]) => c.size > 1 && (!own.length || own.includes(p))) ?? [];
  return prop ? { prop, codes } : null;
};
var placeTextStyle = (drawn, words, to, open, sources) => {
  for (const d of drawn) {
    const file = open(d.file);
    const styles = file && stylesOf(d.name, d.props, sources());
    if (!styles) continue;
    const { prop, codes } = styles;
    const now = d.props[prop] === void 0 ? "" : String(d.props[prop]);
    let tags = tagsOf(file[1], d.name).filter((t) => now ? t.attrs.get(prop)?.lit?.value === now : !t.attrs.has(prop) && !t.spread);
    if (d.line) tags = tags.filter((t) => t.line === d.line);
    if (tags.length > 1) tags = tags.filter((t) => t.text === words);
    if (tags.length !== 1) continue;
    const at = tags[0].attrs.get(prop);
    const names = [...codes.keys()].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
    if (to !== void 0 && !codes.has(to)) return { ok: false, why: `The project has no ${d.name} with this style` };
    const code = codes.get(to ?? names[0]);
    const [start, end, put] = at ? [at.start, at.end, code] : [tags[0].after, tags[0].after, ` ${prop}=${code}`];
    return { ok: true, key: file[0], text: file[1].slice(0, start) + put + file[1].slice(end), now: now || "Default", styles: names };
  }
  return { ok: false, why: "Set by a library or the code" };
};

// src/products/edit/node/save.mjs
var STORY_FILE = /\.(?:[cm]?[jt]sx?)$/;
var TEXTS = new RegExp(`${STORY_FILE.source}|${MARKUP.source}`);
var EDITABLE = /\.(?:[cm]?[jt]sx?|css|scss|sass|less)$/;
var isLink = (p) => {
  try {
    return lstatSync(p).isSymbolicLink();
  } catch {
    return false;
  }
};
var storyFileOf = (root, importPath, kinds = STORY_FILE) => {
  const base2 = resolve3(root);
  const file = resolve3(base2, importPath);
  const rel = relative3(base2, file);
  if (!kinds.test(file) || rel.startsWith("..") || !file.startsWith(base2 + sep3) || rel.split(sep3).includes("node_modules"))
    return null;
  let p = base2;
  for (const part of rel.split(sep3)) {
    p = join4(p, part);
    if (isLink(p))
      return null;
  }
  return file;
};
var textFiles = (storyKey, got, texts, read, root) => {
  const out = [[storyKey, got]];
  for (const abs of componentPathOf(got.text, got.file) ?? []) {
    const key = `./${relative3(root, abs).split(sep3).join("/")}`;
    const comp = texts.get(key) ?? read(key);
    if (comp) {
      out.push([key, comp]);
      break;
    }
  }
  return out;
};
var markupFiles = (files, got, texts, read, root) => {
  const open = (abs) => {
    const key = `./${relative3(root, abs).split(sep3).join("/")}`;
    const f = texts.get(key) ?? read(key, TEXTS);
    return f && !files.some(([k]) => k === key) ? [key, f] : null;
  };
  const { tag, paths } = elementPathsOf(got.text, got.file);
  const drawn = paths.map(open).find((f) => f && (f[1].text.includes(`'${tag}'`) || f[1].text.includes(`"${tag}"`)));
  const all = drawn ? [...files, drawn] : files;
  const html = all.flatMap(([, f]) => [...f.text.matchAll(/\btemplateUrl:\s*['"`](\.[^'"`]+)['"`]/g)].map((m) => open(resolve3(dirname3(f.file), m[1]))));
  return [...all, ...html.filter(Boolean)];
};
var placeTextChange = (c, e, texts, read, root, readAny, all) => {
  const got = texts.get(e.importPath) ?? read(e.importPath);
  if (!got) return { ok: false, error: "This story's file is outside the project or behind a link." };
  const files = markupFiles(textFiles(e.importPath, got, texts, (k) => read(k, TEXTS), root), got, texts, read, root);
  const placed = placeText(files.map(([k, f]) => [k, f.text]), c.from, c.to, () => whyNot(whereTyped(root, c.from, readAny, all).filter((f) => !files.some(([k]) => k === `./${f}`)), e.importPath.replace(/^\.\//, "")));
  if (!placed.ok) return placed;
  const file = files.find(([k]) => k === placed.file)?.[1].file;
  return { ok: true, key: placed.file, file, text: placed.text };
};
var CSS_FILE2 = /\.(?:css|scss|sass|less)$/;
var SAFE_VALUE = /^var\(--[\w-]+\)$/;
var writable = { refs: null, textStyles: [], sizes: true, write: "auto" };
var setWritable = (w) => {
  writable = { refs: w.refs ?? null, textStyles: w.textStyles ?? [], sizes: w.sizes !== false, write: WRITERS[w.write] ? w.write : "auto" };
};
var WRITERS = {
  auto: { rule: true, classes: true, files: () => true },
  class: { rule: false, classes: true, files: () => false },
  css: { rule: true, classes: false, files: (key) => CSS_FILE2.test(key) },
  style: { rule: false, classes: false, files: (key) => STORY_FILE.test(key) }
};
var refused = (c) => {
  if (c.drawn) return "";
  if (!writable.sizes && (c.prop === "size" || c.prop === "weight")) return "Text size and weight change only as a text style.";
  const str = String(c.write?.str ?? "");
  if (c.write?.utility) return c.prop === "style" && writable.textStyles.includes(str) ? "" : "This text style is not one the kit writes.";
  return SAFE_VALUE.test(str) && (!writable.refs || writable.refs.includes(str)) ? "" : "This value is not one the kit writes.";
};
var keyOf = (root, abs) => `./${relative3(root, abs).split(sep3).join("/")}`;
var placeStyleChange = (c, e, texts, read, root, readAny) => {
  const got = texts.get(e.importPath) ?? read(e.importPath);
  if (!got) return { ok: false, level: "locked", why: "This story's file is outside the project or behind a link." };
  if (c.drawn) {
    const open = (file3) => {
      const key = keyOf(root, file3.startsWith(resolve3(root) + sep3) ? file3 : join4(root, file3));
      const f = texts.get(key) ?? read(key);
      return f ? [key, f.text] : null;
    };
    let all;
    const sources = () => all ??= codeFiles(root).filter((p2) => /\.[jt]sx$/.test(p2)).map((p2) => readAny(p2) ?? "");
    const p = placeTextStyle(c.drawn, c.forms?.[0] ?? "", c.write?.str, open, sources);
    if (!p.ok) return { ok: false, level: "locked", why: p.why };
    const { file: file2 } = texts.get(p.key) ?? read(p.key);
    const reach2 = p.key === e.importPath ? 0 : importersOf(root, file2, readAny, [got.file]);
    return { ...p, level: reach2 ? "warn" : "safe", file: file2, reach: reach2 };
  }
  const writer = WRITERS[writable.write];
  if (c.rule && writer.rule) {
    const now = (p) => texts.get(keyOf(root, p))?.text ?? readAny(p);
    const hits = ruleInProject(root, c.prop, c.rule, c.write ?? { str: "" }, now);
    if (hits.length > 1) return { ok: false, level: "locked", why: `Typed in ${hits.length} places` };
    if (hits.length) {
      const [file2, h] = hits[0];
      const key = keyOf(root, file2);
      if (inDesignSystem(root, file2)) return { ok: false, level: "locked", why: "Set in the design system" };
      const css = texts.get(key) ?? read(key, EDITABLE);
      if (!css) return { ok: false, level: "locked", why: "Its style sheet is outside the project or behind a link" };
      return { ok: true, level: "warn", key, file: css.file, text: css.text.slice(0, h.start) + h.with + css.text.slice(h.end), reach: 0, selector: c.rule.selector };
    }
  }
  const files = textFiles(e.importPath, got, texts, read, root);
  if (c.rule?.cls && writer.classes) {
    const write = c.write?.utility || SAFE_VALUE.test(c.write?.str) ? c.write : void 0;
    const where = (list) => placeClass(list.map(([k, f]) => [k, f.text]), c.prop, c.rule, write, writable.textStyles);
    const reached = importClosure(root, got.file, readAny);
    const rest = codeFiles(root).flatMap((abs) => {
      if (!reached.has(abs)) return [];
      const key = keyOf(root, abs);
      if (files.some(([k]) => k === key)) return [];
      const f = texts.get(key) ?? read(key, TEXTS);
      return f ? [[key, f]] : [];
    });
    const p = where([...files, ...rest]);
    if (p && !p.ok) return { ok: false, level: "locked", why: p.why };
    if (p) {
      const { file: file2 } = texts.get(p.file) ?? read(p.file, TEXTS);
      const reach2 = p.file === e.importPath ? 0 : importersOf(root, file2, readAny, [got.file]);
      return { ok: true, level: reach2 ? "warn" : "safe", key: p.file, file: file2, text: p.text, reach: reach2, to: p.to };
    }
  }
  for (const [, f] of [...files])
    for (const abs of cssOf(f.text, f.file)) {
      const key = keyOf(root, abs);
      const css = texts.get(key) ?? read(key, EDITABLE);
      if (css && !files.some(([k]) => k === key)) files.push([key, css]);
    }
  if (/"(react-native|expo)"/.test(readAny(join4(root, "package.json")) ?? "")) {
    for (const f of [...files]) if (STORY_FILE.test(f[0])) files.splice(files.indexOf(f), 1);
  }
  for (const f of [...files]) if (!writer.files(f[0])) files.splice(files.indexOf(f), 1);
  if (!files.length) return { ok: false, level: "locked", why: writable.write === "class" ? "Not set by a Tailwind class" : `Not written as ${writable.write === "css" ? "CSS" : "a style value"}` };
  const mine = files.map(([k]) => k.replace(/^\.\//, ""));
  const placed = placeStyle(files.map(([k, f]) => [k, f.text]), c.prop, c.forms ?? [], c.write ?? { str: "" }, () => whyStyle(root, c.prop, c.forms ?? [], readAny, mine));
  if (!placed.ok) return { ok: false, level: "locked", why: placed.why };
  const file = files.find(([k]) => k === placed.file)?.[1].file;
  if (placed.file === e.importPath) return { ok: true, level: "safe", key: placed.file, file, text: placed.text, reach: 0 };
  const reach = importersOf(root, file, readAny, [got.file]);
  return { ok: true, level: reach ? "warn" : "safe", key: placed.file, file, text: placed.text, reach };
};
var inOrder = (changes) => {
  const texts = changes.filter((c) => c.kind === "text");
  const sorted = [];
  const last = [];
  while (texts.length) {
    const free = texts.findIndex((c2) => !texts.some((o) => o !== c2 && o.from === c2.to));
    const [c] = texts.splice(Math.max(free, 0), 1);
    if (free >= 0) sorted.push(c);
    else {
      const own = `${c.to} (kit ${last.length})`;
      sorted.push({ ...c, to: own });
      last.push({ ...c, from: own });
    }
  }
  const first = changes.findIndex((c) => c.kind === "text");
  return changes.flatMap((c, i) => i === first ? [...sorted, ...last] : c.kind === "text" ? [] : [c]);
};
var applyChanges = (changes, entryOf, read, root = ".", readAny = () => null) => {
  const texts = /* @__PURE__ */ new Map();
  const classes = /* @__PURE__ */ new Map();
  for (const c of inOrder(changes)) {
    const e = entryOf(c.story);
    if (!e)
      throw Object.assign(new EditError("This story is not in Storybook's story list."), { story: c.story });
    if (c.kind === "style") {
      const why = refused(c);
      if (why) throw Object.assign(new EditError(why), { story: c.story });
      const of = c.rule?.cls ? `${c.story}|${c.rule.words}|${c.rule.classes.join(" ")}` : "";
      const now = classes.get(of) ?? c.rule?.classes;
      const also = changes.flatMap((x) => x.kind !== "text" ? [] : x.from === c.rule?.words ? [x.to] : x.to === c.rule?.words ? [x.from] : []);
      const placed = placeStyleChange(of ? { ...c, rule: { ...c.rule, classes: now, also } } : c, e, texts, read, root, readAny);
      if (placed.to) classes.set(of, now.map((n) => n === c.rule.cls ? placed.to : n));
      if (!placed.ok) throw Object.assign(new EditError(placed.why), { story: c.story });
      if (placed.level === "warn" && !c.confirmed) throw Object.assign(new EditError("This change reaches other screens; it was not confirmed."), { story: c.story });
      texts.set(placed.key, { file: placed.file, text: placed.text });
      continue;
    }
    if (c.kind === "text") {
      const placed = placeTextChange(c, e, texts, read, root, readAny);
      if (!placed.ok) throw Object.assign(new EditError(placed.error), { story: c.story });
      texts.set(placed.key, { file: placed.file, text: placed.text });
      continue;
    }
    const got = texts.get(e.importPath) ?? read(e.importPath);
    if (!got)
      throw Object.assign(new EditError("This story's file is outside the project or behind a link, so it is not written."), { story: c.story });
    try {
      let t = got.text;
      if (c.kind === "status")
        t = setStoryTags(t, e.exportName, (tags) => withStatus(tags, c.status));
      else
        t = setStoryArgs(t, e.exportName, c.set, c.remove);
      texts.set(e.importPath, { file: got.file, text: t });
    } catch (err) {
      throw Object.assign(err instanceof EditError ? err : new EditError(String(err?.message ?? err)), { story: c.story });
    }
  }
  return texts;
};
var writeSafely = (file, text) => {
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  let mode;
  try {
    mode = statSync(file).mode & 511;
  } catch {
  }
  writeFileSync(tmp, text, mode === void 0 ? "utf8" : { encoding: "utf8", mode });
  if (mode !== void 0) chmodSync(tmp, mode);
  renameSync(tmp, file);
};
var reader = (root) => (key, kinds) => {
  const file = storyFileOf(root, key, kinds);
  if (!file) return null;
  try {
    return { file, text: readFileSync(file, "utf8") };
  } catch {
    return null;
  }
};
var readAnyFile = (p) => {
  try {
    return readFileSync(p, "utf8");
  } catch {
    return null;
  }
};
var storyEntries = async (port) => {
  const res = await fetch(`http://localhost:${port ?? 6006}/index.json`);
  const index = await res.json();
  return new Map(Object.values(index.entries ?? {}).filter((e) => e.type === "story").map((e) => [e.id, e]));
};
var checkText = async ({ root, port, story, from, to }) => {
  if (!ready(root, dirname3(fileURLToPath(import.meta.url)))) return { ok: false, error: "No TypeScript compiler in this project, so its code can't be read." };
  try {
    const e = (await storyEntries(port)).get(story);
    if (!e) return { ok: false, error: "This story is not in Storybook's story list." };
    const placed = placeTextChange({ kind: "text", story, from, to }, e, /* @__PURE__ */ new Map(), reader(root), root, readAnyFile);
    return placed.ok ? { ok: true, file: placed.key.replace(/^\.\//, "") } : placed;
  } catch (err) {
    return { ok: false, error: String(err?.message ?? err) };
  }
};
var checkTexts = async ({ root, port, story, texts }) => {
  const why = {};
  if (!ready(root, dirname3(fileURLToPath(import.meta.url)))) return Object.fromEntries(texts.map((t) => [t, "No TypeScript compiler in this project, so its code can't be read."]));
  try {
    const e = (await storyEntries(port)).get(story);
    if (!e) return why;
    const once = (fn) => {
      const seen = /* @__PURE__ */ new Map();
      return (k, ...more) => (seen.has(k) ? seen : seen.set(k, fn(k, ...more))).get(k);
    };
    const [read, readAny, all] = [once(reader(root)), once(readAnyFile), codeFiles(root)];
    for (const text of texts) {
      const placed = placeTextChange({ from: text, to: text }, e, /* @__PURE__ */ new Map(), read, root, readAny, all);
      why[text] = placed.ok ? "" : placed.error;
      await new Promise((next) => setImmediate(next));
    }
  } catch {
  }
  return why;
};
var checkStyle = async ({ root, port, story, prop, forms, rule, drawn }) => {
  if (!ready(root, dirname3(fileURLToPath(import.meta.url)))) return { level: "locked", why: "No TypeScript compiler in this project, so its code can't be read." };
  try {
    const e = (await storyEntries(port)).get(story);
    if (!e) return { level: "locked", why: "This story is not in Storybook's story list." };
    const p = placeStyleChange({ kind: "style", story, prop, forms, rule, drawn, write: drawn ? void 0 : { str: "x" } }, e, /* @__PURE__ */ new Map(), reader(root), root, readAnyFile);
    return p.ok ? { level: p.level, file: p.key.replace(/^\.\//, ""), reach: p.reach, selector: p.selector, now: p.now, styles: p.styles } : { level: "locked", why: p.why };
  } catch (err) {
    return { level: "locked", why: String(err?.message ?? err) };
  }
};
var saveChanges = async ({ root, port, changes }) => {
  const kitDir = dirname3(fileURLToPath(import.meta.url));
  if (!changes.length)
    return { ok: true, files: [] };
  if (!ready(root, kitDir))
    return { ok: false, error: "No TypeScript compiler in this project, so its stories files can't be edited." };
  try {
    const entries = await storyEntries(port);
    const texts = applyChanges(changes, (s) => entries.get(s), reader(root), root, readAnyFile);
    for (const { file, text } of texts.values())
      writeSafely(file, text);
    return { ok: true, files: [...texts.keys()] };
  } catch (err) {
    return { ok: false, error: String(err?.message ?? err), story: err.story };
  }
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
var textStylesOf = (utilities, c) => c?.composites ? utilities.filter((u) => u.name.startsWith(c.composites) && u.sets.includes("font-size")).map((u) => u.name) : [];
var writable2 = (theme, c) => ({
  refs: theme.vars.flatMap((v) => {
    const g = groupOf(v.name);
    return g && allowed({ group: g.group, role: isRole(v.value) }, c) ? [`var(${v.name})`] : [];
  }),
  textStyles: textStylesOf(theme.utilities, c)
});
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
var import_sources = __toESM(require_sources(), 1);
var isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var readConfig = (option, root = process.cwd()) => (0, import_sources.readSource)(root, isObj(option) ? option.tokens : void 0);
var WRITES = ["auto", "class", "css", "style"];
var readWrite = (option) => {
  const w = isObj(option) ? option.write : void 0;
  return WRITES.includes(w) ? w : "auto";
};

// src/products/edit/node/notes.mjs
import { lstatSync as lstatSync2, mkdirSync, readFileSync as readFileSync2 } from "node:fs";
import { dirname as dirname4, join as join5, relative as relative4, resolve as resolve4, sep as sep4 } from "node:path";

// src/products/edit/notes.ts
var NOTE_TAGS = ["Product", "Development", "Content", "Design"];
var NOTES_DIR = "design/edits/notes";
var MAX_NOTE = 1e3;
var safeId = (id) => {
  if (/^[A-Za-z0-9_-]{1,160}$/.test(id)) return id;
  let n = 0;
  for (const c of id) n = Math.imul(n, 31) + (c.codePointAt(0) ?? 0) >>> 0;
  return `${id.replace(/[^\p{L}\p{M}\p{N}_-]/gu, "_").slice(0, 60)}-${n.toString(36)}`;
};
var notesFileOf = (story) => `${NOTES_DIR}/${safeId(story)}.json`;
var clamp01 = (n) => typeof n === "number" && Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : null;
var parseNotes = (text, story) => {
  try {
    const raw = JSON.parse(text || "{}");
    const notes = (Array.isArray(raw.notes) ? raw.notes : []).flatMap((n) => {
      const o = n;
      if (!o || typeof o.id !== "string" || typeof o.text !== "string") return [];
      return [{ id: o.id, x: clamp01(o.x) ?? 0.5, y: clamp01(o.y) ?? 0.5, text: o.text, tag: typeof o.tag === "string" ? o.tag : "", resolved: o.resolved === true, created: typeof o.created === "string" ? o.created : "" }];
    });
    return { story, notes };
  } catch {
    return { story, notes: [] };
  }
};
var readable = (text) => {
  try {
    const raw = JSON.parse(text || "{}");
    if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return null;
    if (raw.notes === void 0) return raw;
    if (!Array.isArray(raw.notes)) return null;
    const whole = raw.notes.every((n) => typeof n === "object" && n !== null && typeof n.id === "string" && typeof n.text === "string");
    return whole ? raw : null;
  } catch {
    return null;
  }
};
var applyNoteOp = (existing, story, req, now = /* @__PURE__ */ new Date()) => {
  const raw = readable(existing);
  if (!raw) return { ok: false, error: `The notes file is broken (${notesFileOf(story)}). Fix or delete it to add notes again.` };
  const notes = [...raw.notes ?? []];
  const r = req;
  if (!r || typeof r !== "object") return { ok: false, error: "The note request is empty." };
  if (r.op === "add") {
    const n = r.note;
    const text2 = typeof n?.text === "string" ? n.text.trim() : "";
    const x = clamp01(n?.x);
    const y = clamp01(n?.y);
    if (!text2) return { ok: false, error: "The note has no text." };
    if (text2.length > MAX_NOTE) return { ok: false, error: `A note can be ${MAX_NOTE} characters at most.` };
    if (x === null || y === null) return { ok: false, error: "The note has no spot on the screen." };
    const tag = typeof n?.tag === "string" && NOTE_TAGS.includes(n.tag) ? n.tag : "";
    notes.push({ id: `n${now.getTime().toString(36)}${notes.length}`, x, y, text: text2, tag, resolved: false, created: now.toISOString() });
  } else if (r.op === "resolve" || r.op === "delete") {
    const id = r.id;
    const at = notes.findIndex((o) => o.id === id);
    if (at < 0) return { ok: false, error: "This note is not in the file any more." };
    if (r.op === "resolve") notes[at] = { ...notes[at], resolved: r.resolved !== false };
    else notes.splice(at, 1);
  } else return { ok: false, error: "Unknown note action." };
  const text = `${JSON.stringify({ ...raw, story, notes }, null, 2)}
`;
  return { ok: true, text, file: parseNotes(text, story) };
};
var EVT_NOTES_ASK = `${"storybook-design-kit"}/edit/notes-ask`;
var EVT_NOTES = `${"storybook-design-kit"}/edit/notes`;

// src/products/edit/node/notes.mjs
var MAX_BYTES = 512 * 1024;
var isLink2 = (p) => {
  try {
    return lstatSync2(p).isSymbolicLink();
  } catch {
    return false;
  }
};
var notesPathOf = (root, story) => {
  if (typeof story !== "string" || !story || story.length > 200) return null;
  const base2 = resolve4(root);
  const file = resolve4(base2, notesFileOf(story));
  const dir = resolve4(base2, NOTES_DIR);
  if (dirname4(file) !== dir || !file.startsWith(dir + sep4)) return null;
  let p = base2;
  for (const part of relative4(base2, file).split(sep4)) {
    p = join5(p, part);
    if (isLink2(p)) return null;
  }
  return file;
};
var readText = (file) => {
  try {
    const t = readFileSync2(file, "utf8");
    return t.length > MAX_BYTES ? null : t;
  } catch (e) {
    return e?.code === "ENOENT" ? "" : null;
  }
};
var notesOf = (root, story, op) => {
  const file = notesPathOf(root, story);
  if (!file) return { notes: [], error: "This story cannot have a notes file." };
  const text = readText(file);
  if (text === null) return { notes: [], error: `The notes file could not be read (${relative4(resolve4(root), file)}).` };
  if (!op) return { notes: parseNotes(text, story).notes };
  const r = applyNoteOp(text, story, op);
  if (!r.ok) return { notes: parseNotes(text, story).notes, error: r.error };
  mkdirSync(dirname4(file), { recursive: true });
  writeSafely(file, r.text);
  return { notes: r.file.notes };
};

// src/products/edit/server.ts
var init = (channel, { root, port, settings }) => {
  const contract = readContract(typeof settings === "object" && settings ? settings.contract : void 0);
  const found = readConfig(settings, root);
  setWritable({ ...found && "vars" in found ? writable2(found, contract) : {}, sizes: !contract?.composites, write: readWrite(settings) });
  channel.on(EVT_SAVE, async (data) => {
    const req = data ?? {};
    const changes = Array.isArray(req.changes) ? req.changes : [];
    channel.emit(EVT_SAVED, { id: Number(req.id) || 0, ...await saveChanges({ root, port, changes }) });
  });
  channel.on(EVT_TEXT_CHECK, async (data) => {
    const q = data ?? {};
    if (typeof q.story !== "string" || typeof q.from !== "string" || typeof q.to !== "string") return;
    channel.emit(EVT_TEXT_ANSWER, { id: Number(q.id) || 0, ...await checkText({ root, port, story: q.story, from: q.from, to: q.to }) });
  });
  channel.on(EVT_LOCKS_CHECK, async (data) => {
    const q = data ?? {};
    if (typeof q.story !== "string" || !Array.isArray(q.texts)) return;
    const texts = q.texts.filter((t) => typeof t === "string").slice(0, 200);
    channel.emit(EVT_LOCKS, { story: q.story, why: await checkTexts({ root, port, story: q.story, texts }) });
  });
  channel.on(EVT_NOTES_ASK, (data) => {
    const q = data ?? {};
    if (typeof q.story !== "string") return;
    channel.emit(EVT_NOTES, { id: Number(q.id) || 0, story: q.story, ...notesOf(root, q.story, q.op) });
  });
  channel.on(EVT_STYLE_CHECK, async (data) => {
    const q = data ?? {};
    if (typeof q.story !== "string" || !STYLE_PROPS.includes(q.prop) || !Array.isArray(q.forms)) return;
    const strings = (list) => Array.isArray(list) ? list.filter((f) => typeof f === "string").slice(0, 20) : [];
    const forms = strings(q.forms);
    const rule = typeof q.rule?.selector === "string" ? { selector: q.rule.selector, forms: strings(q.rule.forms), ...typeof q.rule.cls === "string" ? { cls: q.rule.cls, classes: Array.isArray(q.rule.classes) ? q.rule.classes.map(String) : [], words: String(q.rule.words ?? ""), also: strings(q.rule.also) } : {} } : void 0;
    const drawn = Array.isArray(q.drawn) ? q.drawn.filter((d) => typeof d?.name === "string" && typeof d.file === "string" && d.props).slice(0, 10) : void 0;
    channel.emit(EVT_STYLE_ANSWER, { id: Number(q.id) || 0, prop: q.prop, ...await checkStyle({ root, port, story: q.story, prop: q.prop, forms, rule, drawn }) });
  });
};
export {
  init
};
