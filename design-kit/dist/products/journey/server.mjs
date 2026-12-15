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
var __export = (target2, all) => {
  for (var name in all)
    __defProp(target2, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target2) => (target2 = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target2, "default", { value: mod, enumerable: true }) : target2,
  mod
));

// src/products/journey/node/reader/project.cjs
var require_project = __commonJS({
  "src/products/journey/node/reader/project.cjs"(exports, module) {
    "use strict";
    var fs = __require("fs");
    var path = __require("path");
    var SKIP_FILES = /(\.stories\.|\.test\.|\.spec\.|__tests__|__mocks__|__stories__|\/testing\/|\/tests?\/|\/e2e\/|\/storybook\/)/;
    var ROUTER_PKG = /node_modules\/(@types\/)?(react-router|react-router-dom|react-router-native|@remix-run\/router|next|expo-router|@react-navigation\/[a-z-]+|@tanstack\/react-router|@tanstack\/router-core|history|wouter)\//;
    var OUTSIDE_PKG = /(\/lib\.dom\.d\.ts|node_modules\/(@types\/)?(react-native|expo-linking|expo-web-browser)\/)/;
    var OUTSIDE_FNS = /* @__PURE__ */ new Set(["open", "assign", "openURL", "openSettings", "openBrowserAsync", "openAuthSessionAsync"]);
    function findTypeScript(root, explicit) {
      if (explicit && typeof explicit === "object") return explicit;
      if (explicit) return __require(path.resolve(explicit));
      for (const from of [root, __dirname]) {
        try {
          const p = __require.resolve("typescript", { paths: [from] });
          const ts2 = __require(p);
          if (ts2.createProgram) return ts2;
        } catch {
        }
      }
      throw new Error("No TypeScript with a script API found (need 5.x or 6.x).");
    }
    function workspaceSourcePaths(root, existing, packageDirs) {
      const paths = { ...existing || {} };
      for (let dir = root; dir !== path.dirname(dir); dir = path.dirname(dir)) {
        const nm = path.join(dir, "node_modules");
        if (!fs.existsSync(nm)) continue;
        const names = fs.readdirSync(nm).flatMap((n) => n.startsWith("@") ? safeList2(path.join(nm, n)).map((m) => `${n}/${m}`) : [n]);
        for (const name of names) {
          const link = path.join(nm, name);
          let real;
          try {
            if (!fs.lstatSync(link).isSymbolicLink()) continue;
            real = fs.realpathSync(link);
          } catch {
            continue;
          }
          if (real.includes("node_modules")) continue;
          packageDirs.add(real);
          if (paths[name] || !fs.existsSync(path.join(real, "src"))) continue;
          const hasTypes = (() => {
            try {
              const pj = JSON.parse(fs.readFileSync(path.join(real, "package.json"), "utf8"));
              const t = pj.types || pj.typings;
              return t && fs.existsSync(path.join(real, t));
            } catch {
              return false;
            }
          })();
          if (hasTypes) continue;
          paths[name] = [path.join(real, "src/index.ts"), path.join(real, "src/index.tsx")];
          paths[`${name}/*`] = [path.join(real, "src/*/index.ts"), path.join(real, "src/*"), path.join(real, "src/*.ts")];
        }
      }
      return paths;
    }
    var safeList2 = (d) => {
      try {
        return fs.readdirSync(d);
      } catch {
        return [];
      }
    };
    var JS_OPTIONS = { allowJs: true, jsx: "preserve", module: "esnext", moduleResolution: "bundler", target: "esnext" };
    var BUILT = ["**/node_modules", "dist", "build", "out", "coverage", "storybook-static"];
    var jsConfig = (ts2, root) => {
      const own = ts2.readConfigFile(path.join(root, "jsconfig.json"), ts2.sys.readFile).config || {};
      return { exclude: BUILT, ...own, compilerOptions: { ...JS_OPTIONS, ...own.compilerOptions } };
    };
    function readConfig(ts2, file, seen = /* @__PURE__ */ new Set()) {
      if (seen.has(file) || !fs.existsSync(file)) return [];
      seen.add(file);
      const p = ts2.parseJsonConfigFileContent(ts2.readConfigFile(file, ts2.sys.readFile).config || {}, ts2.sys, path.dirname(file), void 0, file);
      const refs = p.fileNames.length ? [] : (p.projectReferences || []).flatMap((r) => readConfig(ts2, ts2.resolveProjectReferencePath(r), seen));
      return refs.length ? refs : [p];
    }
    function loadProject(root, tsPath) {
      root = path.resolve(root);
      const ts2 = findTypeScript(root, tsPath);
      const configs = fs.existsSync(path.join(root, "tsconfig.json")) ? ["tsconfig.json"] : safeList2(root).filter((f) => /^tsconfig.*\.json$/.test(f)).sort();
      const parsed = configs.length ? configs.flatMap((c) => readConfig(ts2, path.join(root, c))) : [ts2.parseJsonConfigFileContent(jsConfig(ts2, root), ts2.sys, root)];
      const cfg = parsed.find((p) => p.options.paths) || parsed[0];
      let rootNames = [...new Set(parsed.flatMap((p) => p.fileNames))];
      if (!rootNames.length) rootNames = ts2.sys.readDirectory(root, [".ts", ".tsx", ".js", ".jsx"], BUILT, ["**/*"]);
      const options = { ...cfg.options, allowJs: true, noEmit: true, skipLibCheck: true, composite: false, declaration: false };
      const packageDirs = /* @__PURE__ */ new Set();
      options.paths = workspaceSourcePaths(root, cfg.options.paths, packageDirs);
      if (!options.baseUrl && Object.keys(options.paths).length) options.baseUrl = cfg.options.pathsBasePath || root;
      const program = ts2.createProgram({ rootNames, options });
      const checker = program.getTypeChecker();
      const dirs = [root, ...packageDirs].map((d) => d + "/");
      const inProject = (name) => {
        const d = dirs.find((x) => name.startsWith(x));
        return !!d && !SKIP_FILES.test(name.slice(d.length - 1));
      };
      const files = program.getSourceFiles().filter((f) => !f.isDeclarationFile && !f.fileName.includes("/node_modules/") && inProject(f.fileName));
      return makeContext(ts2, program, checker, files, root);
    }
    function makeContext(ts2, program, checker, files, root) {
      const cx = { ts: ts2, program, checker, files, root };
      cx.rel = (f) => path.relative(root, f);
      cx.where = (n) => {
        const sf = n.getSourceFile();
        return `${cx.rel(sf.fileName)}:${sf.getLineAndCharacterOfPosition(n.getStart()).line + 1}`;
      };
      cx.fileOf = (n) => n && n.getSourceFile && n.getSourceFile().fileName.replace(/\\/g, "/");
      cx.inRouter = (n) => !!n && ROUTER_PKG.test(cx.fileOf(n));
      cx.isOutsideFn = (d) => {
        if (!d || !OUTSIDE_PKG.test(cx.fileOf(d)) || !d.name || !OUTSIDE_FNS.has(d.name.getText())) return false;
        if (/lib\.dom/.test(cx.fileOf(d))) return !!d.parent && ts2.isInterfaceDeclaration(d.parent) && /^(Window|Location)$/.test(d.parent.name.text);
        return true;
      };
      cx.isOwnCode = (n) => !!n && !n.getSourceFile().isDeclarationFile && !cx.fileOf(n).includes("/node_modules/");
      cx.strip = (e) => {
        while (e && (ts2.isParenthesizedExpression(e) || ts2.isAsExpression(e) || ts2.isNonNullExpression(e) || ts2.isTypeAssertionExpression(e) || ts2.isSatisfiesExpression && ts2.isSatisfiesExpression(e))) e = e.expression;
        return e;
      };
      cx.resolveSym = (s) => {
        try {
          return s && s.flags & ts2.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s;
        } catch {
          return s;
        }
      };
      cx.declOfSym = (s) => {
        s = cx.resolveSym(s);
        return s && s.declarations && s.declarations[0];
      };
      cx.declOf = (node) => {
        try {
          return cx.declOfSym(checker.getSymbolAtLocation(node));
        } catch {
          return void 0;
        }
      };
      cx.isFn = (n) => !!n && (ts2.isFunctionDeclaration(n) || ts2.isFunctionExpression(n) || ts2.isArrowFunction(n) || ts2.isMethodDeclaration(n));
      cx.signature = (call) => {
        try {
          return checker.getResolvedSignature(call);
        } catch {
          return void 0;
        }
      };
      cx.jsxAttr = (el, ...names) => el.attributes.properties.find((p) => ts2.isJsxAttribute(p) && names.includes(p.name.getText()));
      cx.jsxValue = (attr2) => attr2 && attr2.initializer ? ts2.isJsxExpression(attr2.initializer) ? attr2.initializer.expression : attr2.initializer : void 0;
      cx.prop = (obj, ...names) => obj.properties.find((p) => p.name && names.includes(p.name.getText().replace(/['"]/g, "")));
      cx.propValue = (p) => !p ? void 0 : ts2.isPropertyAssignment(p) ? p.initializer : ts2.isShorthandPropertyAssignment(p) ? p.name : ts2.isMethodDeclaration(p) ? p : void 0;
      cx.hasPackage = (name) => {
        try {
          __require.resolve(`${name}/package.json`, { paths: [root] });
          return true;
        } catch {
          return false;
        }
      };
      return cx;
    }
    module.exports = { loadProject };
  }
});

// src/products/journey/node/reader/values.cjs
var require_values = __commonJS({
  "src/products/journey/node/reader/values.cjs"(exports, module) {
    "use strict";
    var MAX_DEPTH2 = 18;
    var MAX_LITERALS = 4;
    var OBJECT_TARGET_KEYS = ["pathname", "to", "path", "href", "name", "screen", "route"];
    function createResolver(cx) {
      const { ts: ts2, checker } = cx;
      const empty = () => ({ values: /* @__PURE__ */ new Set(), params: [] });
      const merge = (out, r) => {
        r.values.forEach((v) => out.values.add(v));
        out.params.push(...r.params);
        return out;
      };
      const pick = (r) => r.values.size ? [...r.values] : [":x"];
      function literalTypes(e) {
        let ty;
        try {
          ty = checker.getTypeAtLocation(e);
        } catch {
          return null;
        }
        const parts2 = ty.isUnion() ? ty.types : [ty];
        const lits = parts2.filter((x) => x.isStringLiteral && x.isStringLiteral());
        if (!lits.length || lits.length !== parts2.length) return null;
        return lits.length <= MAX_LITERALS ? lits.map((x) => x.value) : [];
      }
      let read = null;
      function evaluate(e, env, depth = 0) {
        const out = empty();
        e = cx.strip(e);
        if (!e || depth > MAX_DEPTH2) return out;
        const next = (x, en = env) => evaluate(x, en, depth + 1);
        if (ts2.isStringLiteral(e) || ts2.isNoSubstitutionTemplateLiteral(e)) {
          out.values.add(e.text);
          return out;
        }
        if (ts2.isPropertyAccessExpression(e) || ts2.isElementAccessExpression(e)) {
          try {
            const c = checker.getConstantValue(e);
            if (typeof c === "string" || typeof c === "number") {
              out.values.add(String(c));
              return out;
            }
          } catch {
          }
        }
        if (ts2.isIdentifier(e) || ts2.isPropertyAccessExpression(e)) {
          const r = fromReference(e, env, depth);
          if (read && !(r && r.values.size)) {
            const ask = read;
            read = null;
            const own = ask(e);
            read = ask;
            if (own.length) {
              own.forEach((v) => out.values.add(v));
              return out;
            }
          }
          if (r) return r;
        }
        if (ts2.isTemplateExpression(e)) {
          let combos = [e.head.text];
          for (const span of e.templateSpans) {
            const r = next(span.expression);
            out.params.push(...r.params);
            combos = combos.flatMap((c) => pick(r).map((v) => c + v + span.literal.text)).slice(0, 24);
          }
          combos.forEach((c) => out.values.add(c));
          return out;
        }
        if (ts2.isBinaryExpression(e)) {
          const op = e.operatorToken.kind;
          if (op === ts2.SyntaxKind.PlusToken) {
            const a = next(e.left), b = next(e.right);
            out.params.push(...a.params, ...b.params);
            for (const x of pick(a)) for (const y of pick(b)) out.values.add(x + y);
            return out;
          }
          if (op === ts2.SyntaxKind.QuestionQuestionToken || op === ts2.SyntaxKind.BarBarToken) return merge(merge(out, next(e.left)), next(e.right));
        }
        if (ts2.isConditionalExpression(e)) return merge(merge(out, next(e.whenTrue)), next(e.whenFalse));
        if (ts2.isArrayLiteralExpression(e)) {
          let combos = [""];
          for (const el of e.elements) {
            const r = next(el);
            out.params.push(...r.params);
            combos = combos.flatMap((c) => pick(r).map((v) => c && !c.endsWith("/") && !v.startsWith("/") ? `${c}/${v}` : c + v)).slice(0, 24);
          }
          combos.forEach((c) => out.values.add(c));
          return out;
        }
        if (ts2.isObjectLiteralExpression(e)) {
          for (const k of OBJECT_TARGET_KEYS) {
            const p = cx.prop(e, k);
            if (p) return merge(out, next(cx.propValue(p)));
          }
          return out;
        }
        if (ts2.isCallExpression(e)) return fromCall(e, env, depth);
        const lits = literalTypes(e);
        if (lits) lits.forEach((v) => out.values.add(v));
        return out;
      }
      function fromReference(e, env, depth) {
        const out = empty();
        const next = (x, en = env) => evaluate(x, en, depth + 1);
        if (ts2.isPropertyAccessExpression(e)) {
          const base = cx.strip(e.expression);
          if (ts2.isIdentifier(base)) {
            const bd = cx.declOf(base);
            if (bd && (ts2.isParameter(bd) || ts2.isBindingElement(bd))) {
              const r = fromParameterProp(bd, e.name.text, env, depth);
              if (r) return r;
            }
          }
        }
        const d = cx.declOf(ts2.isIdentifier(e) ? e : e.name);
        if (!d) return null;
        if (ts2.isParameter(d)) return fromParameterProp(d, null, env, depth);
        if (ts2.isBindingElement(d)) {
          const key2 = (d.propertyName || d.name).getText();
          let root = d.parent;
          while (root && !(ts2.isParameter(root) || ts2.isVariableDeclaration(root))) root = root.parent;
          if (!root) return null;
          if (ts2.isParameter(root)) return fromParameterProp(root, key2, env, depth);
          if (root.initializer) return valueOfProp(root.initializer, key2, env, depth);
          return null;
        }
        if ((ts2.isVariableDeclaration(d) || ts2.isPropertyAssignment(d) || ts2.isEnumMember(d) || ts2.isPropertyDeclaration(d)) && d.initializer) {
          const sameScope = ts2.isVariableDeclaration(d) ? env : null;
          return next(d.initializer, sameScope);
        }
        if (ts2.isShorthandPropertyAssignment(d)) return next(d.name);
        return ts2.isIdentifier(e) ? out : null;
      }
      function fromParameterProp(param, key2, env, depth) {
        if (ts2.isBindingElement(param)) {
          const k = (param.propertyName || param.name).getText();
          let root = param.parent;
          while (root && !ts2.isParameter(root)) root = root.parent;
          if (!root) return null;
          return fromParameterProp(root, key2 ? `${k}.${key2}` : k, env, depth);
        }
        const fn = param.parent;
        if (!cx.isFn(fn)) return null;
        if (env && env.has(param)) {
          const a = env.get(param);
          if (!a.expr) return empty();
          return key2 ? valueOfProp(a.expr, key2, a.env, depth) : evaluate(a.expr, a.env, depth + 1);
        }
        const r = empty();
        r.params.push({ fn, index: fn.parameters.indexOf(param), prop: key2 || void 0 });
        return r;
      }
      function valueOfProp(objExpr, key2, env, depth) {
        const o = cx.strip(objExpr);
        const [first, ...rest] = key2.split(".");
        if (o && ts2.isObjectLiteralExpression(o)) {
          const p = cx.prop(o, first);
          if (!p) return empty();
          const v = cx.propValue(p);
          return rest.length ? valueOfProp(v, rest.join("."), env, depth + 1) : evaluate(v, env, depth + 1);
        }
        if (o && ts2.isIdentifier(o)) {
          const d = cx.declOf(o);
          if (d && ts2.isParameter(d)) return fromParameterProp(d, key2, env, depth);
          if (d && ts2.isVariableDeclaration(d) && d.initializer) return valueOfProp(d.initializer, key2, env, depth + 1);
        }
        return empty();
      }
      function returnsOf(fn) {
        if (!fn.body) return [];
        if (!ts2.isBlock(fn.body)) return [fn.body];
        const out = [];
        const walk2 = (n) => {
          if (ts2.isReturnStatement(n) && n.expression) out.push(n.expression);
          if (!cx.isFn(n)) ts2.forEachChild(n, walk2);
        };
        ts2.forEachChild(fn.body, walk2);
        return out;
      }
      function fromCall(call, env, depth) {
        const out = empty();
        const sig = cx.signature(call);
        let d = sig && sig.declaration;
        if (d && cx.isFn(d) && cx.isOwnCode(d) && d.body) {
          const inner = new Map(env || []);
          d.parameters.forEach((p, i) => inner.set(p, { expr: call.arguments[i], env }));
          for (const r of returnsOf(d)) merge(out, evaluate(r, inner, depth + 1));
          return out;
        }
        if (ts2.isPropertyAccessExpression(call.expression) && ["replace", "replaceAll", "concat", "trim", "toLowerCase"].includes(call.expression.name.text)) {
          const method = call.expression.name.text;
          const base = evaluate(call.expression.expression, env, depth + 1);
          const args2 = call.arguments.map((a) => {
            const r = evaluate(a, env, depth + 1);
            return r.values.size === 1 ? [...r.values][0] : null;
          });
          if ((method === "replace" || method === "replaceAll") && typeof args2[0] === "string" && typeof args2[1] === "string") {
            return { values: new Set([...base.values].map((v) => v.split(args2[0]).join(args2[1]))), params: base.params };
          }
          if (method === "concat" && args2.every((x) => typeof x === "string")) return { values: new Set([...base.values].map((v) => v + args2.join(""))), params: base.params };
          return base;
        }
        let returnsString = false;
        try {
          returnsString = !!sig && /string/.test(checker.typeToString(checker.getReturnTypeOfSignature(sig)));
        } catch {
        }
        const args = call.arguments.map((a) => evaluate(a, env, depth + 1));
        args.forEach((r) => out.params.push(...r.params));
        const firstPath = args.findIndex((r) => [...r.values].some((v) => v.startsWith("/")));
        if (returnsString && firstPath >= 0) {
          const base = [...args[firstPath].values].filter((v) => v.startsWith("/"));
          if (base.some((v) => v.includes(":")) || args.length === 1) base.forEach((v) => out.values.add(v));
          else for (const b of base) out.values.add([b, ...args.slice(firstPath + 1).map((r) => pick(r)[0])].join("/").replace(/\/+/g, "/"));
        }
        return out;
      }
      const evaluateWith = (e, reader2) => {
        const before = read;
        read = reader2;
        try {
          return evaluate(e, null, 0);
        } finally {
          read = before;
        }
      };
      return { evaluate: (e, reader2 = null) => evaluateWith(e, reader2), returnsOf };
    }
    module.exports = { createResolver };
  }
});

// src/products/journey/node/reader/code-index.cjs
var require_code_index = __commonJS({
  "src/products/journey/node/reader/code-index.cjs"(exports, module) {
    "use strict";
    var BACK = /* @__PURE__ */ new Set(["goBack", "back", "pop", "popToTop", "dismiss", "dismissAll"]);
    var NOT_MOVES = /* @__PURE__ */ new Set(["setOptions", "setParams", "addListener", "removeListener", "isFocused", "canGoBack", "getParent", "getState", "getId", "preload", "prefetch", "refresh", "toggleDrawer", "openDrawer", "closeDrawer", "jumpTo", "emit", "subscribe", "listen", "block", "createHref", "useBlocker", "setGlobalState"]);
    var ACTION_BACK = /^(StackActions|CommonActions)\.(pop|popToTop|goBack)\b/;
    var NOT_MOVE_NAMES = /^(use|create|get|is|has|match|resolve|parse|generate|build|extract|format|compile|split|join|to[A-Z])/;
    function indexCode(cx) {
      const { ts: ts2, checker, files } = cx;
      const callsByDecl = /* @__PURE__ */ new Map();
      const refsByDecl = /* @__PURE__ */ new Map();
      const nav = [];
      const outside2 = [];
      const back = [];
      const add = (m, k, v) => {
        let a = m.get(k);
        if (!a) m.set(k, a = []);
        a.push(v);
      };
      for (const f of files) {
        const visit = (n) => {
          if (ts2.isCallExpression(n)) {
            const sig = cx.signature(n);
            const d = sig && sig.declaration;
            if (d) {
              add(callsByDecl, d, n);
              const calleeName = ts2.isPropertyAccessExpression(n.expression) ? n.expression.name.text : ts2.isIdentifier(n.expression) ? n.expression.text : "";
              const firstArg = n.arguments[0] ? n.arguments[0].getText() : "";
              if (cx.inRouter(d) && NOT_MOVES.has(calleeName)) {
              } else if (cx.inRouter(d) && calleeName === "dispatch" && /^(DrawerActions)\./.test(firstArg)) {
              } else if (cx.inRouter(d) && calleeName === "dispatch" && ACTION_BACK.test(firstArg)) back.push(n);
              else if (cx.inRouter(d) && BACK.has(calleeName) && !n.arguments.length) back.push(n);
              else if (n.arguments.length && /^-\d/.test(n.arguments[0].getText()) && cx.inRouter(d)) back.push(n);
              else if (n.arguments.length && cx.inRouter(d) && !NOT_MOVE_NAMES.test(calleeName)) {
                let rt = "";
                try {
                  rt = checker.typeToString(checker.getReturnTypeOfSignature(sig));
                } catch {
                }
                if (!/^string\b/.test(rt)) nav.push({ at: n, expr: n.arguments[0] });
              }
              if (cx.isOutsideFn(d)) outside2.push({ at: n, expr: n.arguments[0], settings: !n.arguments.length });
            }
          } else if (ts2.isJsxOpeningElement(n) || ts2.isJsxSelfClosingElement(n)) {
            const tag = n.tagName;
            if (ts2.isIdentifier(tag) && /^[a-z]/.test(tag.text)) {
              const v = cx.jsxValue(cx.jsxAttr(n, "href"));
              if (v) outside2.push({ at: n, expr: v, onlyExternal: true });
            } else {
              const d = cx.declOf(ts2.isPropertyAccessExpression(tag) ? tag.name : tag);
              if (cx.inRouter(d)) {
                const v = cx.jsxValue(cx.jsxAttr(n, "to", "href"));
                if (v) nav.push({ at: n, expr: v });
              } else {
                const v = cx.jsxValue(cx.jsxAttr(n, "href"));
                if (v) outside2.push({ at: n, expr: v, onlyExternal: true });
              }
            }
          } else if (ts2.isBinaryExpression(n) && n.operatorToken.kind === ts2.SyntaxKind.EqualsToken && ts2.isPropertyAccessExpression(n.left)) {
            const left = n.left;
            if (left.name.text === "href" || left.name.text === "location") {
              let t = "";
              try {
                t = checker.typeToString(checker.getTypeAtLocation(left.name.text === "href" ? left.expression : left));
              } catch {
              }
              if (/^Location$/.test(t)) outside2.push({ at: n, expr: n.right });
            }
          } else if (ts2.isIdentifier(n)) {
            const p = n.parent;
            const isOwnName = p && p.name === n && (ts2.isVariableDeclaration(p) || ts2.isFunctionDeclaration(p) || ts2.isClassDeclaration(p) || ts2.isParameter(p) || ts2.isPropertyAssignment(p) || ts2.isBindingElement(p) || ts2.isMethodDeclaration(p));
            if (!isOwnName) {
              const d = cx.declOf(n);
              if (d && cx.isOwnCode(d)) add(refsByDecl, d, n);
            }
          }
          ts2.forEachChild(n, visit);
        };
        visit(f);
      }
      return { callsByDecl, refsByDecl, nav, outside: outside2, back };
    }
    module.exports = { indexCode };
  }
});

// src/products/journey/node/reader/routes.cjs
var require_routes = __commonJS({
  "src/products/journey/node/reader/routes.cjs"(exports, module) {
    "use strict";
    var fs = __require("fs");
    var path = __require("path");
    function readRoutes(cx, idx, resolver) {
      const { ts: ts2, checker } = cx;
      const routes = [];
      const values = (e) => [...resolver.evaluate(e).values];
      const join18 = (prefix, p) => {
        if (p === void 0 || p === null) return prefix || "/";
        if (p.startsWith("/")) return p;
        const base = (prefix || "").replace(/\/\*?$/, "");
        return `${base}/${p}`.replace(/\/+/g, "/");
      };
      function moduleSymbol(spec, fromFile) {
        const r = ts2.resolveModuleName(spec, fromFile, cx.program.getCompilerOptions(), ts2.sys);
        const f = r.resolvedModule && cx.program.getSourceFile(r.resolvedModule.resolvedFileName);
        return f && checker.getSymbolAtLocation(f);
      }
      function exportDecl(spec, fromFile, names) {
        const ms = moduleSymbol(spec, fromFile);
        if (!ms) return null;
        const exps = checker.getExportsOfModule(ms);
        for (const n of names) {
          const x = exps.find((e) => e.name === n);
          if (x) {
            const d = cx.declOfSym(x);
            if (d) return d;
          }
        }
        return null;
      }
      function fromLoader(node, names) {
        let spec, picked;
        const walk2 = (n) => {
          if (ts2.isCallExpression(n) && (n.expression.kind === ts2.SyntaxKind.ImportKeyword || ts2.isIdentifier(n.expression) && n.expression.text === "require") && n.arguments[0] && ts2.isStringLiteralLike(n.arguments[0])) spec = n.arguments[0].text;
          if (ts2.isPropertyAccessExpression(n) && n.name.text !== "then" && n.name.text !== "default" && !picked && /^[A-Z]/.test(n.name.text)) picked = n.name.text;
          ts2.forEachChild(n, walk2);
        };
        walk2(node);
        if (!spec) return null;
        return exportDecl(spec, node.getSourceFile().fileName, picked ? [picked, "default"] : names);
      }
      function pageOf(expr) {
        expr = cx.strip(expr);
        if (!expr) return null;
        if ((ts2.isArrowFunction(expr) || ts2.isFunctionExpression(expr)) && !ts2.isBlock(expr.body)) {
          const inner = cx.strip(expr.body);
          if (ts2.isJsxElement(inner) || ts2.isJsxSelfClosingElement(inner) || ts2.isIdentifier(inner) || ts2.isPropertyAccessExpression(inner)) expr = inner;
          else {
            const l = fromLoader(expr, ["default", "Component"]);
            if (l) return { decl: l };
          }
        }
        let el = expr;
        while (ts2.isJsxElement(el)) {
          const kids = el.children.filter((c) => ts2.isJsxElement(c) || ts2.isJsxSelfClosingElement(c));
          if (kids.length !== 1) break;
          el = kids[0];
        }
        const opening = ts2.isJsxElement(el) ? el.openingElement : ts2.isJsxSelfClosingElement(el) ? el : null;
        const tag = opening ? opening.tagName : el;
        let d = cx.declOf(ts2.isPropertyAccessExpression(tag) && opening ? tag.name : tag);
        if (opening && cx.inRouter(d)) {
          const to = cx.jsxValue(cx.jsxAttr(opening, "to", "href"));
          return { redirect: to ? values(to) : ["?"] };
        }
        d = realComponent(d);
        return d && cx.isOwnCode(d) ? { decl: d } : null;
      }
      function realComponent(d, depth = 0) {
        if (!d || depth > 6) return d;
        if (ts2.isExportAssignment(d)) {
          const e = cx.strip(d.expression);
          const dd = ts2.isIdentifier(e) ? cx.declOf(e) : null;
          return dd ? realComponent(dd, depth + 1) : d;
        }
        if (!ts2.isVariableDeclaration(d) || !d.initializer) return d;
        const init2 = cx.strip(d.initializer);
        const l = fromLoader(init2, ["default", "Component"]);
        if (l) return realComponent(l, depth + 1);
        if (ts2.isIdentifier(init2) || ts2.isPropertyAccessExpression(init2)) {
          const dd = cx.declOf(init2);
          return dd && dd !== d && cx.isOwnCode(dd) ? realComponent(dd, depth + 1) : d;
        }
        if (ts2.isCallExpression(init2)) {
          let found = null;
          const walk2 = (n) => {
            if (found) return;
            if (ts2.isCallExpression(n)) {
              for (const a of n.arguments) {
                const x = cx.strip(a);
                if (ts2.isIdentifier(x)) {
                  const dd = cx.declOf(x);
                  if (dd && cx.isOwnCode(dd) && (cx.isFn(dd) || ts2.isClassDeclaration(dd) || ts2.isVariableDeclaration(dd))) {
                    found = dd;
                    return;
                  }
                }
              }
              walk2(n.expression);
            }
          };
          walk2(init2);
          if (found && found !== d) return realComponent(found, depth + 1);
        }
        return d;
      }
      const componentFn = (d) => cx.isFn(d) ? d : ts2.isVariableDeclaration(d) && d.initializer && cx.isFn(cx.strip(d.initializer)) ? cx.strip(d.initializer) : null;
      function redirectTargets(decl) {
        const fn = componentFn(decl);
        if (!fn || !fn.body) return null;
        const rets = resolver.returnsOf(fn);
        if (!rets.length) return null;
        const targets = [];
        for (const r of rets) {
          const e = cx.strip(r);
          if (e.kind === ts2.SyntaxKind.NullKeyword) continue;
          const op = ts2.isJsxSelfClosingElement(e) ? e : ts2.isJsxElement(e) && e.children.every((c) => ts2.isJsxText(c) && !c.text.trim()) ? e.openingElement : null;
          if (!op || !cx.inRouter(cx.declOf(op.tagName))) return null;
          const to = cx.jsxValue(cx.jsxAttr(op, "to", "href"));
          if (!to) return null;
          targets.push(...values(to));
        }
        return targets.length ? targets : null;
      }
      function push(p, page, kind, via, node = null, dir = null) {
        if (!page) return;
        if (page.redirect) return routes.push({ path: p, decl: null, kind: "redirect", redirectTo: page.redirect, via, node });
        const rt = kind === "screen" ? redirectTargets(page.decl) : null;
        routes.push(rt ? { path: p, decl: page.decl, kind: "redirect", redirectTo: rt, via, node, dir } : { path: p, decl: page.decl, kind, via, node, dir });
      }
      const parentRoute = /* @__PURE__ */ new Map();
      const listedIn = /* @__PURE__ */ new Set();
      const ROUTE_ELEMENT_KEYS = ["element", "Component", "component", "lazy", "getComponent"];
      const JSX_ELEMENT_ATTRS = ["element", "component", "Component", "render"];
      const isRouteObject = (n) => ts2.isObjectLiteralExpression(n) && (!!(cx.prop(n, "path") || cx.prop(n, "index")) && !!(ROUTE_ELEMENT_KEYS.some((k) => cx.prop(n, k)) || cx.prop(n, "children")) || !!cx.prop(n, "children") && ROUTE_ELEMENT_KEYS.some((k) => cx.prop(n, k)));
      const isRouteJsx = (n) => (ts2.isJsxSelfClosingElement(n) || ts2.isJsxOpeningElement(n)) && !!cx.jsxAttr(n, "path") && !!cx.jsxAttr(n, ...JSX_ELEMENT_ATTRS);
      const ownPaths = (r) => {
        const pv = ts2.isObjectLiteralExpression(r) ? cx.propValue(cx.prop(r, "path")) : cx.jsxValue(cx.jsxAttr(r, "path"));
        if (!pv) return [null];
        const v = values(pv);
        return v.length ? v : [":x"];
      };
      const fullMemo = /* @__PURE__ */ new Map();
      function fullPaths(r, depth = 0) {
        if (fullMemo.has(r)) return fullMemo.get(r);
        fullMemo.set(r, ownPaths(r).map((p) => join18("", p || "")));
        const start = ts2.isJsxOpeningElement(r) ? r.parent : r;
        const mounts = climb(start, depth, /* @__PURE__ */ new Set(), r);
        const res = [...new Set((mounts.length ? mounts : [""]).flatMap((pre) => ownPaths(r).map((p) => p === null ? pre || "/" : join18(pre, p))))].slice(0, 8);
        fullMemo.set(r, res);
        return res;
      }
      function usesOfFunction(fn) {
        const holder = ts2.isVariableDeclaration(fn.parent) ? fn.parent : fn;
        const calls = idx.callsByDecl.get(fn) || [];
        const refs = (idx.refsByDecl.get(holder) || []).filter((r) => !(ts2.isCallExpression(r.parent) && r.parent.expression === r)).map((r) => ts2.isJsxOpeningElement(r.parent) ? r.parent.parent : r);
        return calls.concat(refs);
      }
      function climb(n, depth, seen, child) {
        const under = (parent, inChildren) => {
          if (child && (!parentRoute.has(child) || inChildren && !listedIn.has(child))) parentRoute.set(child, parent);
          if (child && inChildren) listedIn.add(child);
          return fullPaths(parent, depth + 1);
        };
        if (depth > 10 || seen.has(n)) return [];
        seen.add(n);
        for (let p = n.parent; p; p = p.parent) {
          if (ts2.isPropertyAssignment(p) && ts2.isObjectLiteralExpression(p.parent)) {
            const key2 = p.name.getText();
            if ((key2 === "children" || ROUTE_ELEMENT_KEYS.includes(key2)) && isRouteObject(p.parent)) return under(p.parent, key2 === "children");
            return [];
          }
          if (ts2.isJsxAttribute(p) && JSX_ELEMENT_ATTRS.includes(p.name.getText()) && isRouteJsx(p.parent.parent)) return under(p.parent.parent);
          if (ts2.isJsxElement(p) && isRouteJsx(p.openingElement)) return under(p.openingElement, true);
          if (cx.isFn(p)) {
            if (ts2.isCallExpression(p.parent) && p.parent.arguments.includes(p)) continue;
            return [...new Set(usesOfFunction(p).flatMap((u) => climb(u, depth + 1, seen, child)))];
          }
          if (ts2.isVariableDeclaration(p)) return [...new Set((idx.refsByDecl.get(p) || []).flatMap((u) => climb(u, depth + 1, seen, child)))];
          if (ts2.isSourceFile(p) || ts2.isClassDeclaration(p)) return [];
        }
        return [];
      }
      for (const f of cx.files) {
        const visit = (n) => {
          if (isRouteObject(n)) {
            const elKey = ROUTE_ELEMENT_KEYS.map((k) => cx.prop(n, k)).find(Boolean);
            if (elKey) {
              const ch = cx.strip(cx.propValue(cx.prop(n, "children")));
              const hasChildren = !!ch && !(ts2.isArrayLiteralExpression(ch) && ch.elements.length === 0) && !ts2.isJsxElement(ch);
              const v = cx.propValue(elKey);
              const lazy = elKey.name.getText() === "lazy" ? fromLoader(v, ["Component", "default"]) : null;
              const page = lazy ? { decl: lazy } : pageOf(v);
              for (const p of fullPaths(n)) push(p || "/", page, hasChildren ? "layout" : "screen", "route object", n);
            }
          } else if (isRouteJsx(n)) {
            const nested = ts2.isJsxOpeningElement(n) && n.parent.children.some((c) => ts2.isJsxElement(c) && isRouteJsx(c.openingElement) || ts2.isJsxSelfClosingElement(c) && isRouteJsx(c));
            const page = pageOf(cx.jsxValue(cx.jsxAttr(n, ...JSX_ELEMENT_ATTRS)));
            for (const p of fullPaths(n)) push(p || "/", page, nested ? "layout" : "screen", "<Route>", n);
          }
          ts2.forEachChild(n, visit);
        };
        visit(f);
      }
      for (const dir of ["app", "src/app", "pages", "src/pages"].map((d) => path.join(cx.root, d))) {
        if (!fs.existsSync(dir)) continue;
        const inDir = cx.files.filter((f) => f.fileName.startsWith(dir + "/") && /\.(tsx|ts|jsx|js)$/.test(f.fileName));
        const expo = cx.hasPackage("expo-router") && inDir.some((f) => /\/_layout\.(tsx|jsx|ts|js)$/.test(f.fileName));
        const nextApp = cx.hasPackage("next") && inDir.some((f) => /\/page\.(tsx|jsx|ts|js)$/.test(f.fileName));
        const nextPages = cx.hasPackage("next") && /\/pages$/.test(dir) && !nextApp;
        if (!expo && !nextApp && !nextPages) continue;
        for (const f of inDir) {
          let r = path.relative(dir, f.fileName).replace(/\.(tsx|ts|jsx|js)$/, "");
          const base = path.basename(r);
          if (nextApp && base !== "page") continue;
          if (base === "_layout" || nextApp && base === "layout") {
            const lm = checker.getSymbolAtLocation(f);
            const ld = lm && checker.getExportsOfModule(lm).find((x) => x.name === "default");
            const d2 = ld && cx.declOfSym(ld);
            if (d2) routes.push({ path: "", decl: d2, kind: "layout", via: "layout file", dir: path.dirname(f.fileName) });
            continue;
          }
          if (/^[_+]/.test(base) || /(^|\/)api(\/|$)/.test(r) || /(^|\/)(components|hooks|utils|lib|_components)\//.test(r)) continue;
          if (nextApp) r = path.dirname(r);
          const addr = "/" + r.split("/").filter((s) => s && s !== "." && s !== "index" && !/^\(.*\)$/.test(s) && !s.startsWith("@")).map((s) => s.replace(/^\[\[?\.\.\.(.+?)\]?\]$/, "*").replace(/^\[(.+)\]$/, ":$1")).join("/");
          const ms = checker.getSymbolAtLocation(f);
          const def = ms && checker.getExportsOfModule(ms).find((x) => x.name === "default");
          const d = def && cx.declOfSym(def);
          if (d) push(addr.replace(/\/+$/, "") || "/", { decl: d }, "screen", expo ? "expo folders" : "next folders", null, path.dirname(f.fileName));
        }
      }
      function isNavigatorScreen(n) {
        const tag = n.tagName;
        if (cx.inRouter(cx.declOf(ts2.isPropertyAccessExpression(tag) ? tag.name : tag))) return true;
        let t;
        try {
          t = checker.getContextualType(n.attributes);
        } catch {
        }
        if (!t) return false;
        const shapes = t.isUnion && t.isUnion() ? t.types : [t];
        const has = (k) => shapes.some((x) => x.getProperty && x.getProperty(k));
        return has("name") && has("getComponent") && (has("component") || has("children"));
      }
      function screenTableEntries(obj) {
        const out = [];
        for (const p of obj.properties) {
          if (!p.name) continue;
          const names = ts2.isComputedPropertyName(p.name) ? values(p.name.expression) : [p.name.getText().replace(/['"]/g, "")];
          let v = cx.strip(cx.propValue(p));
          if (v && ts2.isCallExpression(v) && v.arguments[0] && ts2.isObjectLiteralExpression(cx.strip(v.arguments[0]))) v = cx.strip(v.arguments[0]);
          if (v && ts2.isObjectLiteralExpression(v)) v = cx.propValue(cx.prop(v, "screen", "component", "getComponent"));
          for (const nm of names) out.push([nm, v]);
        }
        return out;
      }
      function objectsFor(e, depth = 0) {
        e = cx.strip(e);
        if (!e || depth > 4) return [];
        if (ts2.isObjectLiteralExpression(e)) return [e];
        if (!ts2.isIdentifier(e)) return [];
        const d = cx.declOf(e);
        if (d && ts2.isVariableDeclaration(d) && d.initializer) return objectsFor(d.initializer, depth + 1);
        if (d && ts2.isParameter(d) && cx.isFn(d.parent)) {
          const fn = d.parent, i = fn.parameters.indexOf(d);
          const calls = (idx.callsByDecl.get(fn) || []).concat(ts2.isVariableDeclaration(fn.parent) ? idx.callsByDecl.get(fn.parent) || [] : []);
          return calls.flatMap((c) => objectsFor(c.arguments[i], depth + 1));
        }
        return [];
      }
      function loopedTable(el) {
        const nameExpr = cx.strip(cx.jsxValue(cx.jsxAttr(el, "name")));
        const d = nameExpr && ts2.isIdentifier(nameExpr) ? cx.declOf(nameExpr) : null;
        if (!d || !ts2.isBindingElement(d) || !ts2.isArrayBindingPattern(d.parent)) return null;
        let fn = d.parent;
        while (fn && !cx.isFn(fn)) fn = fn.parent;
        const loop = fn && fn.parent;
        if (!loop || !ts2.isCallExpression(loop) || !ts2.isPropertyAccessExpression(loop.expression)) return null;
        const source = cx.strip(loop.expression.expression);
        const tableExpr = source && ts2.isCallExpression(source) ? source.arguments[0] : null;
        return tableExpr ? objectsFor(tableExpr).flatMap(screenTableEntries) : null;
      }
      for (const f of cx.files) {
        const visit = (n) => {
          if ((ts2.isJsxSelfClosingElement(n) || ts2.isJsxOpeningElement(n)) && cx.jsxAttr(n, "name") && isNavigatorScreen(n)) {
            const table = loopedTable(n);
            if (table) for (const [nm, v] of table) push(nm, pageOf(v), "screen", "react-navigation");
            else {
              const c = cx.jsxAttr(n, "component", "getComponent");
              let page = c ? pageOf(cx.jsxValue(c)) : null;
              if (!page && ts2.isJsxOpeningElement(n)) {
                const kid = n.parent.children.find((k) => ts2.isJsxExpression(k) && k.expression);
                if (kid) page = pageOf(kid.expression);
              }
              for (const v of values(cx.jsxValue(cx.jsxAttr(n, "name")))) push(v, page, "screen", "react-navigation");
            }
          }
          if (ts2.isCallExpression(n) && n.arguments[0] && ts2.isObjectLiteralExpression(n.arguments[0])) {
            const sig = cx.signature(n);
            const sc = sig && cx.inRouter(sig.declaration) && cx.prop(n.arguments[0], "screens");
            for (const o of sc ? objectsFor(cx.propValue(sc)) : []) for (const [nm, v] of screenTableEntries(o)) push(nm, pageOf(v), "screen", "react-navigation");
          }
          ts2.forEachChild(n, visit);
        };
        visit(f);
      }
      const aliases2 = /* @__PURE__ */ new Map();
      function readLinking(obj, prefix) {
        const sc = cx.prop(obj, "screens");
        const so = sc && cx.strip(cx.propValue(sc));
        if (!so || !ts2.isObjectLiteralExpression(so)) return;
        for (const p of so.properties) {
          if (!p.name) continue;
          const names = ts2.isComputedPropertyName(p.name) ? values(p.name.expression) : [p.name.getText().replace(/['"]/g, "")];
          const v = cx.strip(cx.propValue(p));
          if (!v) continue;
          let own = null, exact = false;
          if (ts2.isObjectLiteralExpression(v)) {
            const pp = cx.prop(v, "path");
            own = pp ? values(cx.propValue(pp))[0] : null;
            exact = !!cx.prop(v, "exact");
          } else own = values(v)[0];
          const full = own == null ? prefix : exact || !prefix ? own : `${prefix}/${own}`;
          if (own != null) for (const nm of names) {
            if (!aliases2.has(nm)) aliases2.set(nm, []);
            aliases2.get(nm).push("/" + String(full).replace(/^\/+/, ""));
          }
          if (ts2.isObjectLiteralExpression(v)) readLinking(v, full);
        }
      }
      for (const f of cx.files) {
        const visit = (n) => {
          if (ts2.isObjectLiteralExpression(n) && cx.prop(n, "screens")) {
            let ct;
            try {
              ct = checker.getContextualType(n);
            } catch {
            }
            const ps = ct && ct.getProperty && ct.getProperty("screens");
            if (ps && cx.inRouter(ps.declarations && ps.declarations[0])) {
              readLinking(n, "");
              return;
            }
          }
          ts2.forEachChild(n, visit);
        };
        visit(f);
      }
      const named = new Set(routes.filter((r) => r.via === "react-navigation").map((r) => r.path));
      if (named.size) for (const f of cx.files) {
        const visit = (n) => {
          if (ts2.isObjectLiteralExpression(n) && n.properties.length >= 3) {
            const valuesOf = (e) => {
              e = cx.strip(e);
              return e && ts2.isArrayLiteralExpression(e) ? e.elements.flatMap(valuesOf) : values(e);
            };
            const pairs = n.properties.filter((p) => p.name && ts2.isPropertyAssignment(p)).map((p) => [p.name.getText().replace(/['"]/g, ""), valuesOf(p.initializer)]);
            const hits = pairs.filter(([k, v]) => named.has(k) && v.length && v.every((x) => x.startsWith("/")));
            if (hits.length >= 3 && hits.length >= pairs.length * 0.6) for (const [k, v] of hits) {
              if (!aliases2.has(k)) aliases2.set(k, []);
              aliases2.get(k).push(...v);
            }
          }
          ts2.forEachChild(n, visit);
        };
        visit(f);
      }
      for (const r of [...routes]) if (r.via === "react-navigation" && aliases2.has(r.path)) for (const a of aliases2.get(r.path)) routes.push({ ...r, path: a, via: "linking table" });
      const layoutChildren = /* @__PURE__ */ new Map();
      const screensByNode = /* @__PURE__ */ new Map();
      for (const r of routes) if (r.kind === "screen" && r.decl && r.node) screensByNode.set(r.node, r.decl);
      for (const l of routes.filter((x) => x.kind === "layout" && x.decl)) {
        const kids = /* @__PURE__ */ new Set();
        if (l.node) for (const [node, decl] of screensByNode) {
          for (let p = parentRoute.get(node); p; p = parentRoute.get(p)) if (p === l.node) {
            kids.add(decl);
            break;
          }
        }
        if (l.dir) {
          for (const r of routes) if (r.kind === "screen" && r.decl && r.dir && (r.dir === l.dir || r.dir.startsWith(l.dir + "/"))) kids.add(r.decl);
        }
        if (kids.size) {
          const prev = layoutChildren.get(l.decl) || /* @__PURE__ */ new Set();
          kids.forEach((k) => prev.add(k));
          layoutChildren.set(l.decl, prev);
        }
      }
      routes.layoutChildren = layoutChildren;
      return routes;
    }
    module.exports = { readRoutes };
  }
});

// src/products/journey/node/reader/views.cjs
var require_views = __commonJS({
  "src/products/journey/node/reader/views.cjs"(exports, module) {
    "use strict";
    var MIN_OPTIONS = 3;
    function readViewSwitches(cx, idx, resolver) {
      const { ts: ts2 } = cx;
      const switches = /* @__PURE__ */ new Map();
      const topOf2 = (n) => {
        let o = n;
        while (o.parent && !ts2.isSourceFile(o.parent)) o = o.parent;
        return ts2.isVariableStatement(o) ? o.declarationList.declarations[0] : o;
      };
      function keyOf2(e) {
        e = cx.strip(e);
        if (!e) return null;
        if (ts2.isPropertyAccessExpression(e)) {
          const base = cx.strip(e.expression);
          if (ts2.isPropertyAccessExpression(base) && base.name.text === "state") return e.name.text;
          if (ts2.isPropertyAccessExpression(base) && base.name.text === "props") return `props:${e.name.text}`;
          return null;
        }
        if (ts2.isIdentifier(e)) {
          const d = cx.declOf(e);
          if (!d) return null;
          if (ts2.isBindingElement(d)) {
            const init2 = d.parent && d.parent.parent && d.parent.parent.initializer;
            if (init2 && ts2.isPropertyAccessExpression(cx.strip(init2)) && cx.strip(init2).name.text === "state") return (d.propertyName || d.name).getText();
            if (init2 && ts2.isPropertyAccessExpression(cx.strip(init2)) && cx.strip(init2).name.text === "props") return `props:${(d.propertyName || d.name).getText()}`;
            if (ts2.isArrayBindingPattern(d.parent) && d.parent.elements[0] === d && init2 && ts2.isCallExpression(init2)) return `hook:${d.name.getText()}`;
          }
        }
        return null;
      }
      const firstComponent = (node) => {
        let found = null;
        const walk2 = (n) => {
          if (found) return;
          if (ts2.isJsxSelfClosingElement(n) || ts2.isJsxOpeningElement(n)) {
            const tag = n.tagName;
            if (!(ts2.isIdentifier(tag) && /^[a-z]/.test(tag.text))) {
              const d = cx.declOf(ts2.isPropertyAccessExpression(tag) ? tag.name : tag);
              if (d && cx.isOwnCode(d)) {
                found = d;
                return;
              }
            }
          }
          if (!cx.isFn(n)) ts2.forEachChild(n, walk2);
        };
        walk2(node);
        return found;
      };
      const add = (owner, key2, valueExpr, branch) => {
        const comp = firstComponent(branch);
        if (!comp) return;
        const id = `${cx.where(owner)}#${key2}`;
        if (!switches.has(id)) switches.set(id, { owner, key: key2, options: /* @__PURE__ */ new Map() });
        for (const v of resolver.evaluate(valueExpr).values) if (!switches.get(id).options.has(v)) switches.get(id).options.set(v, comp);
      };
      for (const f of cx.files) {
        const visit = (n) => {
          if (ts2.isSwitchStatement(n)) {
            const key2 = keyOf2(n.expression);
            if (key2) {
              for (const c of n.caseBlock.clauses) if (ts2.isCaseClause(c)) add(topOf2(n), key2, c.expression, c);
            }
          }
          if (ts2.isIfStatement(n) && ts2.isBinaryExpression(n.expression) && [ts2.SyntaxKind.EqualsEqualsEqualsToken, ts2.SyntaxKind.EqualsEqualsToken].includes(n.expression.operatorToken.kind)) {
            const { left, right } = n.expression;
            const key2 = keyOf2(left) || keyOf2(right);
            if (key2) add(topOf2(n), key2, keyOf2(left) ? right : left, n.thenStatement);
          }
          if (ts2.isConditionalExpression(n) && ts2.isBinaryExpression(cx.strip(n.condition))) {
            const b = cx.strip(n.condition);
            const key2 = keyOf2(b.left) || keyOf2(b.right);
            if (key2) add(topOf2(n), key2, keyOf2(b.left) ? b.right : b.left, n.whenTrue);
          }
          ts2.forEachChild(n, visit);
        };
        visit(f);
      }
      const routes = [];
      const moves = [];
      for (const sw of switches.values()) {
        const comps = new Set(sw.options.values());
        if (comps.size < MIN_OPTIONS) continue;
        const name = (v) => `view:${sw.key.replace(/^(hook|props):/, "")}=${v}`;
        const stateKey = sw.key.replace(/^props:/, "");
        for (const [v, d] of sw.options) routes.push({ path: name(v), decl: d, kind: "screen", via: "view switch" });
        const setters = [];
        const visit = (n) => {
          if (ts2.isObjectLiteralExpression(n) && ts2.isCallExpression(n.parent)) {
            const p = cx.prop(n, stateKey);
            if (p) setters.push({ node: n.parent, expr: cx.propValue(p) });
          }
          if (sw.key.startsWith("hook:") && ts2.isCallExpression(n) && n.arguments[0]) {
            const d = cx.declOf(n.expression);
            if (d && ts2.isBindingElement(d) && ts2.isArrayBindingPattern(d.parent) && d.parent.elements[1] === d && d.parent.elements[0].name && `hook:${d.parent.elements[0].name.getText()}` === sw.key) setters.push({ node: n, expr: n.arguments[0] });
          }
          ts2.forEachChild(n, visit);
        };
        if (sw.key.startsWith("props:")) {
          const ownerDecl = ts2.isClassDeclaration(sw.owner) || ts2.isFunctionDeclaration(sw.owner) || ts2.isVariableDeclaration(sw.owner) ? sw.owner : null;
          const parents = new Set((idx.refsByDecl.get(ownerDecl) || []).filter((r) => ts2.isJsxOpeningElement(r.parent) || ts2.isJsxSelfClosingElement(r.parent)).map(topOf2));
          parents.forEach((p) => visit(p));
        } else visit(sw.owner);
        for (const s of setters) {
          const targets = [...resolver.evaluate(s.expr).values].filter((v) => sw.options.has(v));
          if (!targets.length) continue;
          const start = startScreens(s.node, sw);
          moves.push({ at: s.node, values: targets.map(name), kind: "page", fromDecls: start.decls, fromSites: start.sites });
        }
      }
      return { routes, moves, switches: [...switches.values()].filter((s) => new Set(s.options.values()).size >= MIN_OPTIONS).length };
      function startScreens(node, sw) {
        const comps = new Set(sw.options.values());
        const out = /* @__PURE__ */ new Set();
        const sites = [];
        for (let p = node.parent, i = 0; p && i < 8; p = p.parent, i++) {
          if (ts2.isJsxAttribute(p)) {
            const el = p.parent.parent;
            const d = cx.declOf(ts2.isPropertyAccessExpression(el.tagName) ? el.tagName.name : el.tagName);
            if (d && comps.has(d)) out.add(d);
            break;
          }
          if (ts2.isClassDeclaration(p) || ts2.isSourceFile(p)) break;
        }
        let fn = node;
        while (fn && !(cx.isFn(fn) || ts2.isPropertyDeclaration(fn))) fn = fn.parent;
        let holder = fn;
        while (holder && holder.parent && (ts2.isCallExpression(holder.parent) || ts2.isParenthesizedExpression(holder.parent))) holder = holder.parent;
        const nameNode = holder && holder.parent && (ts2.isPropertyDeclaration(holder.parent) || ts2.isVariableDeclaration(holder.parent)) ? holder.parent.name : fn && (ts2.isMethodDeclaration(fn) || ts2.isPropertyDeclaration(fn) || ts2.isFunctionDeclaration(fn)) ? fn.name : null;
        if (nameNode) {
          const methodName = nameNode.getText();
          const look = (n) => {
            if (ts2.isJsxAttribute(n) && n.initializer) {
              const v = cx.jsxValue(n);
              const txt = v && v.getText();
              if (txt && (txt === `this.${methodName}` || txt === methodName || txt.includes(`this.${methodName}(`) || txt.includes(`${methodName}(`))) {
                const el = n.parent.parent;
                const d = cx.declOf(ts2.isPropertyAccessExpression(el.tagName) ? el.tagName.name : el.tagName);
                if (d && comps.has(d)) out.add(d);
              }
            }
            ts2.forEachChild(n, look);
          };
          look(sw.owner);
        }
        return { decls: out, sites };
      }
    }
    module.exports = { readViewSwitches };
  }
});

// src/products/journey/node/reader/match.cjs
var require_match = __commonJS({
  "src/products/journey/node/reader/match.cjs"(exports, module) {
    "use strict";
    function createMatcher(routes) {
      const clean2 = (p) => p.split(/[?#]/)[0].replace(/\/\([^/)]*\)/g, "").replace(/^\([^/)]*\)\/?/, "").replace(/\/+$/, "") || "/";
      const segs = (p) => clean2(p).split("/").filter(Boolean);
      const table = routes.filter((r) => r.kind !== "layout").map((r) => ({ r, s: segs(r.path), named: !r.path.startsWith("/") && !r.path.includes("/") && /^[A-Za-z]/.test(r.path) }));
      const isParam = (x) => x.startsWith(":") || x.startsWith("$") || /^\[.*\]$/.test(x);
      const unknown = (x) => x === ":x" || x.includes(":x");
      function score(v, s) {
        let total = 0;
        const last = s[s.length - 1];
        const catchAll = last === "*" || last && last.startsWith("*");
        const rs = catchAll ? s.slice(0, -1) : s.filter((x, i) => !(x.endsWith("?") && i >= v.length));
        if (catchAll ? v.length < rs.length : v.length !== rs.length) return null;
        for (let i = 0; i < rs.length; i++) {
          const a = v[i], b = rs[i].replace(/\?$/, "");
          if (a === b) total += 3;
          else if (isParam(b) && !unknown(a)) total += isParam(a) ? 2 : 1;
          else if (isParam(b) && unknown(a)) total += 1;
          else if (unknown(a)) return null;
          else return null;
        }
        return catchAll ? total - 2 : total + 1;
      }
      function candidates(value) {
        const v = segs(value);
        const relative14 = !value.startsWith("/") && !value.startsWith("(");
        const out = [];
        for (const t of table) {
          if (t.named) {
            if (relative14 && value === t.r.path) out.push({ t, sc: 100 });
            continue;
          }
          let sc = score(v, t.s);
          if (sc === null && relative14 && t.s.length > v.length) sc = score(v, t.s.slice(t.s.length - v.length));
          if (sc !== null) out.push({ t, sc, catchAll: (t.s[t.s.length - 1] || "").startsWith("*") });
        }
        return out;
      }
      function match(value, depth = 0) {
        if (value === "?") return { placeholder: "target unknown" };
        const c = candidates(value);
        if (!c.length) return { placeholder: value };
        const best2 = Math.max(...c.map((x) => x.sc));
        const top = c.filter((x) => x.sc === best2);
        if (top.every((x) => x.catchAll)) return { placeholder: `${value} (only a catch-all route)` };
        const targets = new Set(top.map((x) => x.t.r.decl || `redirect:${x.t.r.path}`));
        const samePath = new Set(top.map((x) => x.t.r.path)).size === 1 && top.every((x) => x.t.named);
        if (targets.size > 1 && !samePath) return { placeholder: `${value} (ambiguous)` };
        const r = top[0].t.r;
        if (r.kind === "redirect") {
          if (depth > 3) return { placeholder: `${value} (redirect loop)` };
          const outs = r.redirectTo.map((x) => match(x, depth + 1)).filter((m) => m.decl);
          const targets2 = new Set(outs.map((m) => m.decl));
          return targets2.size === 1 ? outs[0] : { placeholder: `${value} (redirects to one of ${r.redirectTo.length})` };
        }
        return { decl: r.decl };
      }
      return { match };
    }
    module.exports = { createMatcher };
  }
});

// src/products/journey/node/reader/pieces.cjs
var require_pieces = __commonJS({
  "src/products/journey/node/reader/pieces.cjs"(exports, module) {
    "use strict";
    var SHARED_MIN = 6;
    function createPieces(cx, idx) {
      const { ts: ts2 } = cx;
      const short = (t, n = 60) => String(t).replace(/\s+/g, " ").trim().slice(0, n);
      const isUndef = (e) => !e || e.kind === ts2.SyntaxKind.NullKeyword || e.getText() === "undefined";
      function fnOf(d, depth = 0) {
        if (!d || depth > 5) return null;
        if (cx.isFn(d)) return d;
        if (ts2.isVariableDeclaration(d) && d.initializer) return fnOf(cx.strip(d.initializer), depth + 1);
        if (ts2.isCallExpression(d)) {
          const a = d.arguments.find((x) => cx.isFn(cx.strip(x)) || ts2.isCallExpression(cx.strip(x)));
          return a ? fnOf(cx.strip(a), depth + 1) : null;
        }
        if (ts2.isClassDeclaration(d)) return d.members.find((m) => m.name && m.name.getText() === "render") || null;
        if (ts2.isExportAssignment(d)) return fnOf(cx.declOf(cx.strip(d.expression)) || cx.strip(d.expression), depth + 1);
        return null;
      }
      const declOfCallee = (expr) => cx.declOf(ts2.isPropertyAccessExpression(expr) ? expr.name : expr);
      const ownFn = (expr) => {
        const d = declOfCallee(expr);
        return d && cx.isOwnCode(d) ? fnOf(d) : null;
      };
      const ownPiece = (tag) => {
        const d = declOfCallee(tag);
        return d && cx.isOwnCode(d) && !cx.inRouter(d) ? fnOf(d) : null;
      };
      const filesUsing = /* @__PURE__ */ new Map();
      function isShared(fn) {
        if (!filesUsing.has(fn)) {
          const p = fn.parent;
          const decl = ts2.isFunctionDeclaration(fn) ? fn : p && ts2.isVariableDeclaration(p) ? p : p && p.parent && ts2.isVariableDeclaration(p.parent) ? p.parent : null;
          filesUsing.set(fn, new Set((decl ? idx.refsByDecl.get(decl) || [] : []).map((r) => r.getSourceFile().fileName)).size);
        }
        return filesUsing.get(fn) >= SHARED_MIN;
      }
      const pieceName = (fn) => fn.name ? fn.name.getText() : fn.parent && fn.parent.name ? fn.parent.name.getText() : fn.parent && fn.parent.parent && fn.parent.parent.name ? fn.parent.parent.name.getText() : "piece";
      const hasJsx = (n) => {
        let y = false;
        const w = (x) => {
          if (y) return;
          if (ts2.isJsxElement(x) || ts2.isJsxSelfClosingElement(x) || ts2.isJsxFragment(x)) y = true;
          else if (!cx.isFn(x)) ts2.forEachChild(x, w);
        };
        w(n);
        return y;
      };
      const firstTag = (n) => {
        let t = null;
        const w = (x) => {
          if (t) return;
          if (ts2.isJsxOpeningElement(x) || ts2.isJsxSelfClosingElement(x)) t = x.tagName.getText();
          else ts2.forEachChild(x, w);
        };
        w(n);
        return t;
      };
      const LABELS = ["label", "title", "text", "accessibilityLabel", "aria-label", "helpLabel"];
      function labelOf(el) {
        const textOf = (e) => {
          e = cx.strip(e);
          if (!e) return null;
          if (ts2.isStringLiteralLike(e)) return e.text;
          if (ts2.isTaggedTemplateExpression(e)) return e.template.getText().replace(/^`|`$/g, "");
          if (ts2.isCallExpression(e) && e.arguments[0] && ts2.isStringLiteralLike(e.arguments[0])) return e.arguments[0].text;
          return null;
        };
        for (const a of LABELS) {
          const t = textOf(cx.jsxValue(cx.jsxAttr(el, a)));
          if (t) return short(t, 40);
        }
        const words3 = [];
        const w = (n, d) => {
          if (words3.length > 2 || d > 3) return;
          if (ts2.isJsxText(n) && n.text.trim()) words3.push(n.text.trim());
          else if (ts2.isJsxExpression(n) && n.expression) {
            const t = textOf(n.expression);
            if (t) words3.push(t);
          } else if (ts2.isJsxElement(n)) n.children.forEach((k) => w(k, d + 1));
          else if (ts2.isJsxSelfClosingElement(n)) {
            const t = labelOf(n);
            if (t) words3.push(t);
          }
        };
        if (ts2.isJsxOpeningElement(el)) el.parent.children.forEach((k) => w(k, 0));
        return words3.length ? short(words3.join(" "), 40) : null;
      }
      return { short, isUndef, fnOf, declOfCallee, ownFn, ownPiece, isShared, pieceName, hasJsx, firstTag, labelOf };
    }
    module.exports = { createPieces };
  }
});

// src/products/journey/node/reader/follow.cjs
var require_follow = __commonJS({
  "src/products/journey/node/reader/follow.cjs"(exports, module) {
    "use strict";
    var OPENS = /\.(open|show|present|expand)$/;
    var CLOSES = /\.(close|dismiss|hide|collapse)$/;
    var MAX_STEPS2 = 12;
    var PROPS = /^(props|this\.props)$/;
    var LIST_CALL = /^(map|forEach|flatMap)$/;
    var SAME_ITEMS = /^(filter|sort|toSorted|slice|reverse|toReversed)$/;
    var ROUTER_BACK = /^(back|goBack|pop|dismiss)$/;
    function createFollower(cx, k, pieces) {
      const { ts: ts2 } = cx;
      const { idx, resolver, routes, matcher, nameOf: nameOf2, navAt, backAt, outsideAt } = k;
      const { short, isUndef, fnOf, declOfCallee } = pieces;
      const newOut = () => ({ pages: /* @__PURE__ */ new Set(), data: [], notInMap: [], lost: [], back: false, outside: false, opens: false, closes: false, pageSpecific: false, via: [], fromData: false, hidden: false, automatic: false });
      const keyOf2 = (d) => (d.propertyName || d.name).getText();
      function ownsSetting(d, env) {
        if (!env.owner) return true;
        if (!d) return true;
        let p = d;
        while (p && !ts2.isParameter(p)) {
          if (ts2.isVariableDeclaration(p) || cx.isFn(p)) break;
          p = p.parent;
        }
        if (p && ts2.isParameter(p)) return p.parent === env.owner;
        if (p && ts2.isVariableDeclaration(p) && p.initializer && /^(props|this\.props)$/.test(cx.strip(p.initializer).getText())) {
          let f = p.parent;
          while (f && !cx.isFn(f)) f = f.parent;
          return f === env.owner;
        }
        return false;
      }
      const settingName = (e) => ts2.isIdentifier(e) ? e.text : ts2.isPropertyAccessExpression(e) && PROPS.test(e.expression.getText()) ? e.name.text : null;
      function fromEnv(name, env, out, via = true) {
        const v = env.get(name);
        if (out) {
          if (v.fromPage) out.pageSpecific = true;
          if (via && v.attr) out.via.push(v.attr);
        }
        return v;
      }
      const holderOf = (d) => {
        let p = d.parent;
        while (p && !ts2.isParameter(p) && !ts2.isVariableDeclaration(p)) p = p.parent;
        return p;
      };
      const listCallOf = (paramDecl) => {
        const cb = paramDecl && ts2.isParameter(paramDecl) ? paramDecl.parent : null;
        const call = cb && cb.parent;
        return call && ts2.isCallExpression(call) && ts2.isPropertyAccessExpression(call.expression) && LIST_CALL.test(call.expression.name.text) ? call : null;
      };
      const argOf = (d, env) => d && env.args && ts2.isParameter(d) ? env.args.get(d) : null;
      const shorthandValue = (d) => {
        try {
          return cx.declOfSym(cx.checker.getShorthandAssignmentValueSymbol(d));
        } catch {
          return d;
        }
      };
      function callReturns(call, env, out, depth) {
        const fd = declOfCallee(call.expression);
        const fn = fd && cx.isOwnCode(fd) ? fnOf(fd) : null;
        if (!fn || !fn.parameters) return null;
        const callEnv = /* @__PURE__ */ new Map();
        callEnv.owner = fn;
        fn.parameters.forEach((p, i) => {
          const arg = call.arguments[i];
          if (!arg) return;
          if (ts2.isIdentifier(p.name)) callEnv.set(p.name.text, { expr: arg, env, fromPage: true, attr: null });
          if (ts2.isObjectBindingPattern(p.name)) {
            const o = objectsOf(arg, env, out, depth + 1)[0];
            for (const el of p.name.elements) {
              const q = o && cx.prop(o.obj, keyOf2(el));
              if (q) callEnv.set(el.name.getText(), { expr: cx.propValue(q), env, fromPage: true, attr: null });
            }
          }
        });
        const rets = [];
        if (fn.body && !ts2.isBlock(fn.body)) rets.push(fn.body);
        else {
          const w = (n) => {
            if (ts2.isReturnStatement(n) && n.expression) rets.push(n.expression);
            if (!cx.isFn(n) || n === fn) ts2.forEachChild(n, w);
          };
          w(fn);
        }
        return { rets, env: callEnv };
      }
      function fromReturn(fn, key2) {
        const pick = (o) => {
          const p = cx.prop(o, key2);
          if (!p) return null;
          if (ts2.isShorthandPropertyAssignment(p)) return fnOf(shorthandValue(p));
          const v = cx.propValue(p);
          return cx.isFn(v) ? v : fnOf(cx.declOf(v));
        };
        if (fn.body && !ts2.isBlock(fn.body) && ts2.isObjectLiteralExpression(cx.strip(fn.body))) return pick(cx.strip(fn.body));
        let found = null;
        const w = (n) => {
          if (found) return;
          if (ts2.isReturnStatement(n) && n.expression && ts2.isObjectLiteralExpression(cx.strip(n.expression))) found = pick(cx.strip(n.expression));
          if (!cx.isFn(n) || n === fn) ts2.forEachChild(n, w);
        };
        w(fn);
        return found;
      }
      const fieldOf = (objs, key2) => objs.map((o) => ({ q: cx.prop(o.obj, key2), env: o.env })).filter((x) => x.q).map((x) => ({ expr: cx.propValue(x.q), env: x.env }));
      const VISIBLE_ATTR = /^(open|visible|isOpen|isVisible|show|opened|presented)$/;
      const popupMemo = /* @__PURE__ */ new Map();
      function controlsVisibility(setterDecl) {
        if (popupMemo.has(setterDecl)) return popupMemo.get(setterDecl);
        const pattern2 = setterDecl.parent, valueEl = pattern2 && ts2.isArrayBindingPattern(pattern2) ? pattern2.elements[0] : null;
        let yes = false;
        if (valueEl && ts2.isBindingElement(valueEl)) for (const r of idx.refsByDecl.get(valueEl) || []) {
          let p = r.parent;
          for (let i = 0; p && i < 4 && !yes; i++, p = p.parent) if (ts2.isJsxAttribute(p) && VISIBLE_ATTR.test(p.name.getText())) yes = true;
          if (yes) break;
        }
        popupMemo.set(setterDecl, yes);
        return yes;
      }
      function popupCall(n) {
        const callee = cx.strip(n.expression);
        const arg = n.arguments[0] ? n.arguments[0].getText() : "";
        if (ts2.isPropertyAccessExpression(callee)) {
          const recv = cx.declOf(ts2.isPropertyAccessExpression(callee.expression) ? callee.expression.name : callee.expression);
          if (recv && cx.isOwnCode(recv)) {
            if (OPENS.test(callee.getText())) return "open";
            if (CLOSES.test(callee.getText())) return "close";
          }
          return null;
        }
        const d = ts2.isIdentifier(callee) ? cx.declOf(callee) : null;
        if (d && ts2.isBindingElement(d) && ts2.isArrayBindingPattern(d.parent) && d.parent.elements[1] === d && controlsVisibility(d)) return /^(true|!)/.test(arg) ? "open" : arg === "false" ? "close" : "open";
        return null;
      }
      function objectsOf(expr, env, out, depth = 0) {
        const e = cx.strip(expr);
        if (!e || depth > MAX_STEPS2) return [];
        if (ts2.isObjectLiteralExpression(e)) return [{ obj: e, env }];
        if (ts2.isConditionalExpression(e)) return [...objectsOf(e.whenTrue, env, out, depth + 1), ...objectsOf(e.whenFalse, env, out, depth + 1)];
        const name = settingName(e);
        const d = ts2.isIdentifier(e) ? cx.declOf(e) : null;
        if (name && env.has(name) && (ts2.isPropertyAccessExpression(e) || (!d || ts2.isParameter(d) || ts2.isBindingElement(d)) && ownsSetting(d, env))) {
          const v = fromEnv(name, env, out);
          return objectsOf(v.expr, v.env, out, depth + 1);
        }
        const arg = argOf(d, env);
        if (arg) return objectsOf(arg.expr, arg.env, out, depth + 1);
        const list2 = listCallOf(d);
        if (list2) return d.parent.parameters[0] === d ? arraysOf(list2.expression.expression, env, out, depth + 1).flatMap((arr) => arr.elements.flatMap((el) => objectsOf(el, arr.env, out, depth + 1))) : [];
        if (d && ts2.isVariableDeclaration(d) && d.initializer && cx.isOwnCode(d)) return objectsOf(d.initializer, env, out, depth + 1);
        if (d && ts2.isBindingElement(d)) {
          const p = holderOf(d);
          if (p && ts2.isVariableDeclaration(p) && p.initializer) return fieldOf(objectsOf(p.initializer, env, out, depth + 1), keyOf2(d)).flatMap((f) => objectsOf(f.expr, f.env, out, depth + 1));
        }
        if (ts2.isPropertyAccessExpression(e) && !name) return fieldOf(objectsOf(e.expression, env, out, depth + 1), e.name.text).flatMap((f) => objectsOf(f.expr, f.env, out, depth + 1));
        if (ts2.isCallExpression(e) && /(^|\.)use(Context)?$/.test(e.expression.getText()) && e.arguments[0]) return providedValues(e.arguments[0], out, depth);
        if (ts2.isCallExpression(e)) {
          const c = callReturns(e, env, out, depth);
          if (c) return c.rets.flatMap((r) => objectsOf(r, c.env, out, depth + 1));
        }
        return [];
      }
      function providedValues(ctxExpr, out, depth) {
        const cd = cx.declOf(cx.strip(ctxExpr));
        if (!cd || !cx.isOwnCode(cd)) return [];
        const res = [];
        for (const r of idx.refsByDecl.get(cd) || []) {
          const el = ts2.isPropertyAccessExpression(r.parent) && r.parent.name.text === "Provider" ? r.parent.parent : r.parent;
          if (el && (ts2.isJsxOpeningElement(el) || ts2.isJsxSelfClosingElement(el))) {
            const v = cx.jsxAttr(el, "value");
            if (v) res.push(...objectsOf(cx.jsxValue(v), /* @__PURE__ */ new Map(), out, depth + 1));
          }
        }
        return res;
      }
      function arraysOf(expr, env, out, depth = 0) {
        const e = cx.strip(expr);
        if (!e || depth > MAX_STEPS2) return [];
        if (ts2.isArrayLiteralExpression(e)) return [Object.assign(e, { env })];
        const name = settingName(e);
        if (name && env.has(name) && (ts2.isPropertyAccessExpression(e) || ownsSetting(cx.declOf(e), env))) {
          const v = fromEnv(name, env, out, false);
          return arraysOf(v.expr, v.env, out, depth + 1);
        }
        const d = ts2.isIdentifier(e) ? cx.declOf(e) : null;
        const arg = argOf(d, env);
        if (arg) return arraysOf(arg.expr, arg.env, out, depth + 1);
        if (d && ts2.isVariableDeclaration(d) && d.initializer) return arraysOf(d.initializer, env, out, depth + 1);
        if (ts2.isConditionalExpression(e)) return [...arraysOf(e.whenTrue, env, out, depth + 1), ...arraysOf(e.whenFalse, env, out, depth + 1)];
        if (ts2.isPropertyAccessExpression(e)) return fieldOf(objectsOf(e.expression, env, out, depth + 1), e.name.text).flatMap((f) => arraysOf(f.expr, f.env, out, depth + 1));
        if (ts2.isCallExpression(e)) {
          const callee = e.expression;
          if (ts2.isPropertyAccessExpression(callee) && SAME_ITEMS.test(callee.name.text)) return arraysOf(callee.expression, env, out, depth + 1);
          if (/(^|\.)useMemo$/.test(callee.getText()) && e.arguments[0] && cx.isFn(e.arguments[0])) return resolver.returnsOf(e.arguments[0]).flatMap((r) => arraysOf(r, env, out, depth + 1));
          const c = callReturns(e, env, out, depth);
          if (c) return c.rets.flatMap((r) => arraysOf(r, c.env, out, depth + 1));
        }
        return [];
      }
      function itemValues(e, env, out, depth) {
        if (!ts2.isPropertyAccessExpression(e) || depth > 6) return [];
        return fieldOf(objectsOf(e.expression, env, out, depth), e.name.text).flatMap((f) => [...resolver.evaluate(f.expr).values]).filter((v) => v && !/^(\?|:x)$/.test(v));
      }
      function addressOf2(expr, env, out, depth = 0) {
        const e = cx.strip(expr);
        if (!e || depth > 6) return [];
        const plain = [...resolver.evaluate(e).values].filter((v) => v !== "?" && !/^:x$/.test(v));
        const full = depth < 4 && (!plain.some(Boolean) || plain.some((v) => v.includes(":x"))) ? [...resolver.evaluate(e, (x) => itemValues(x, env, out, depth + 1)).values].filter((v) => v && !v.includes(":x")) : [];
        const filled = (v) => full.some((f) => new RegExp(`^${v.split(":x").map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("[^/]+")}$`).test(f));
        const direct = [.../* @__PURE__ */ new Set([...full, ...plain.filter((v) => !(full.length && v.includes(":x") && filled(v)))])];
        if (direct.length) return direct;
        if (ts2.isConditionalExpression(e)) return [...addressOf2(e.whenTrue, env, out, depth + 1), ...addressOf2(e.whenFalse, env, out, depth + 1)];
        const name = settingName(e);
        if (name) {
          let d = ts2.isIdentifier(e) ? cx.declOf(e) : null;
          if (d && ts2.isShorthandPropertyAssignment(d)) d = shorthandValue(d);
          if (env.has(name) && (ts2.isPropertyAccessExpression(e) || (!d || ts2.isBindingElement(d) || ts2.isParameter(d)) && ownsSetting(d, env))) {
            const v = fromEnv(name, env, out, false);
            return addressOf2(v.expr, v.env, out, depth + 1);
          }
        }
        if (ts2.isObjectLiteralExpression(e)) {
          const q = cx.prop(e, "pathname", "path", "href", "to", "screen", "name");
          return q ? addressOf2(cx.propValue(q), env, out, depth + 1) : [];
        }
        if (ts2.isCallExpression(e)) {
          const c = callReturns(e, env, out, depth);
          if (c) return c.rets.flatMap((r) => addressOf2(r, c.env, out, depth + 1));
        }
        if (ts2.isPropertyAccessExpression(e)) {
          const base = settingName(cx.strip(e.expression));
          if (base && env.has(base) && isUndef(cx.strip(env.get(base).expr))) return [];
          const vals = fieldOf(objectsOf(e.expression, env, out), e.name.text).flatMap((f) => addressOf2(f.expr, f.env, out, depth + 1));
          if (vals.length) return vals;
        }
        return direct;
      }
      function pagesLike(v) {
        const segs = (p) => p.split(/[?#]/)[0].replace(/\/\([^/)]*\)/g, "").split("/").filter(Boolean);
        const vs = segs(v);
        if (!vs.some((x) => !x.includes(":x"))) return [];
        const names = /* @__PURE__ */ new Set();
        for (const r of routes) if (r.kind === "screen" && r.decl && r.path.startsWith("/")) {
          const rs = segs(r.path);
          const fits2 = rs.length === vs.length && rs.every((x, i) => x === vs[i] || vs[i].includes(":x") || x.startsWith(":") || x.startsWith("["));
          if (fits2 && rs.some((x, i) => x === vs[i])) names.add(nameOf2(r.decl));
        }
        return [...names];
      }
      function addAddress(values, out) {
        for (const v of values) {
          if (/^([a-z][a-z+.-]*:|\/\/)/i.test(v)) {
            out.outside = true;
            continue;
          }
          if (v.startsWith("#")) continue;
          const m = matcher.match(v);
          if (m.decl) {
            out.pages.add(nameOf2(m.decl));
            continue;
          }
          const can = v.includes(":x") ? pagesLike(v) : [];
          if (can.length === 1) out.pages.add(can[0]);
          else if (can.length > 1) out.lost.push(`the address ${v} fits ${can.length} pages (${can.slice(0, 3).join(", ")}\u2026); which one comes at runtime`);
          else if (v === "?" || /:x|target unknown/.test(m.placeholder || v)) out.data.push(v);
          else out.notInMap.push(v);
        }
      }
      function lookup(e, env, out) {
        e = cx.strip(e);
        if (!e) return null;
        if (cx.isFn(e)) return { fn: e, env };
        const lostAs = (why) => ({ lost: `"${short(e.getText(), 30)}" ${why}` });
        let propName = ts2.isPropertyAccessExpression(e) && PROPS.test(e.expression.getText()) ? e.name.text : null;
        if (!propName && ts2.isPropertyAccessExpression(e)) {
          const base = cx.strip(e.expression);
          const baseName = settingName(base);
          if (baseName && env.has(baseName) && isUndef(cx.strip(env.get(baseName).expr))) return { nothing: true, hidden: true };
          const objs = objectsOf(base, env, out);
          if (objs.length) {
            const many = fieldOf(objs, e.name.text);
            return many.length ? { many } : { nothing: true };
          }
          const bd = ts2.isIdentifier(base) ? cx.declOf(base) : null;
          if (bd && (ts2.isParameter(bd) || ts2.isBindingElement(bd)) && !env.has(base.text)) {
            const p = ts2.isParameter(bd) ? bd : holderOf(bd);
            if (p && ts2.isParameter(p)) return { nothing: true };
            if (p && p.initializer && ts2.isCallExpression(cx.strip(p.initializer))) return lostAs(`comes from app-wide state (${short(cx.strip(p.initializer).expression.getText(), 30)})`);
          }
          if (bd && ts2.isVariableDeclaration(bd) && bd.initializer && ts2.isCallExpression(cx.strip(bd.initializer))) {
            const callee = cx.strip(bd.initializer).expression;
            const hook = fnOf(cx.declOf(callee));
            if (/^use[A-Z]/.test(callee.getText().split(".").pop()) && !hook) return lostAs(`comes from app-wide state (${short(callee.getText(), 30)})`);
            if (cx.isOwnCode(cx.declOf(callee) || callee) && CLOSES.test("." + e.name.text)) return { closes: true };
            if (cx.isOwnCode(cx.declOf(callee) || callee) && OPENS.test("." + e.name.text)) return { opens: true };
            if (!hook || !cx.isOwnCode(hook)) return { library: true };
            const member = fromReturn(hook, e.name.text);
            return member ? { fn: member, env: /* @__PURE__ */ new Map() } : { wholeHook: hook, name: e.getText() };
          }
        }
        if (!ts2.isIdentifier(e) && !ts2.isPropertyAccessExpression(e)) return ts2.isCallExpression(e) ? { body: e, env } : lostAs("is not something the kit can open");
        let d = cx.declOf(ts2.isPropertyAccessExpression(e) ? e.name : e);
        if (ts2.isIdentifier(e) && e.parent && ts2.isShorthandPropertyAssignment(e.parent)) d = shorthandValue(e.parent);
        if (!propName && d && ts2.isBindingElement(d)) {
          if (ts2.isArrayBindingPattern(d.parent)) return { library: true };
          const p = holderOf(d);
          const init2 = p && ts2.isVariableDeclaration(p) && p.initializer ? cx.strip(p.initializer) : null;
          if (init2 && ts2.isCallExpression(init2)) {
            const hookDecl = cx.declOf(init2.expression);
            if (hookDecl && cx.inRouter(hookDecl) && ROUTER_BACK.test(keyOf2(d))) return { back: true };
            if (hookDecl && !cx.isOwnCode(hookDecl)) return { library: true };
            const hook = fnOf(hookDecl);
            if (hook) {
              const member = fromReturn(hook, keyOf2(d));
              return member ? { fn: member, env: /* @__PURE__ */ new Map() } : { wholeHook: hook, name: e.getText() };
            }
            return lostAs(`comes from app-wide state (${short(init2.expression.getText(), 30)})`);
          }
          if (p && (ts2.isParameter(p) || init2 && /props$/.test(init2.getText()))) propName = keyOf2(d);
          else if (init2) {
            const many = fieldOf(objectsOf(init2, env, out), keyOf2(d));
            return many.length ? { many } : lostAs(`is taken out of ${short(init2.getText(), 30)}, which the kit cannot read`);
          }
        }
        if (!propName && d && ts2.isParameter(d) && ts2.isIdentifier(d.name) && env.has(d.name.text) && ownsSetting(d, env)) propName = d.name.text;
        if (propName) {
          if (!env.has(propName)) return { nothing: true };
          const v = fromEnv(propName, env, out);
          return lookup(v.expr, v.env, out);
        }
        if (d && cx.isOwnCode(d)) {
          const f = fnOf(d);
          if (f) return { fn: f, env };
          if (ts2.isVariableDeclaration(d) && d.initializer) {
            const init2 = cx.strip(d.initializer);
            if (ts2.isIdentifier(init2) || ts2.isPropertyAccessExpression(init2) || ts2.isConditionalExpression(init2) || ts2.isBinaryExpression(init2)) return { many: [{ expr: init2, env }] };
          }
          if (ts2.isVariableDeclaration(d)) return { library: true };
        }
        if (d && !cx.isOwnCode(d)) return { library: true };
        if (!d) return lostAs("is something the kit cannot see");
        return lostAs("is not something the kit can open");
      }
      function follow(h, env, out, seen = /* @__PURE__ */ new Set(), depth = 0) {
        const e = cx.strip(h);
        if (isUndef(e)) return;
        if (ts2.isConditionalExpression(e)) {
          follow(e.whenTrue, env, out, seen, depth);
          follow(e.whenFalse, env, out, seen, depth);
          return;
        }
        if (ts2.isBinaryExpression(e) && /^(\?\?|\|\||&&)$/.test(e.operatorToken.getText())) {
          follow(e.right, env, out, seen, depth);
          if (e.operatorToken.getText() !== "&&") follow(e.left, env, out, seen, depth);
          return;
        }
        const list2 = ts2.isPropertyAccessExpression(e) && ts2.isIdentifier(e.expression) ? listCallOf(cx.declOf(e.expression)) : null;
        if (list2) {
          const arrs = arraysOf(list2.expression.expression, env, out);
          if (!arrs.length) {
            out.lost.push(`"${short(e.getText(), 30)}" comes from a list the kit cannot read (${short(list2.expression.expression.getText(), 30)})`);
            return;
          }
          for (const arr of arrs) for (const el of arr.elements) for (const f of fieldOf(objectsOf(el, arr.env, out), e.name.text)) follow(f.expr, f.env, out, seen, depth + 1);
          return;
        }
        if (depth > 12) return;
        const r = lookup(e, env, out);
        if (!r) return;
        if (r.wholeHook) {
          if (seen.has(r.wholeHook)) return;
          seen.add(r.wholeHook);
          const inner = newOut();
          scanBody(r.wholeHook, /* @__PURE__ */ new Map(), inner, seen, depth + 1);
          if (inner.pages.size > 1) {
            out.lost.push(`"${short(r.name, 30)}" comes from a hook that can go to ${inner.pages.size} pages (${[...inner.pages].slice(0, 3).join(", ")}\u2026); the kit can't tell which this one uses`);
            return;
          }
          for (const k2 of ["back", "outside", "opens", "closes"]) out[k2] = out[k2] || inner[k2];
          inner.pages.forEach((p) => out.pages.add(p));
          out.data.push(...inner.data);
          out.lost.push(...inner.lost);
          out.notInMap.push(...inner.notInMap);
          return;
        }
        if (r.hidden) out.hidden = true;
        if (r.library || r.nothing) return;
        if (r.lost) return void out.lost.push(r.lost);
        if (r.closes) return void (out.closes = true);
        if (r.back) return void (out.back = true);
        if (r.opens) return void (out.opens = true);
        if (r.body) return scanBody(r.body, r.env, out, seen, depth);
        if (r.many) {
          for (const m of r.many) follow(m.expr, m.env, out, seen, depth + 1);
          return;
        }
        if (seen.has(r.fn) || depth > 8) return;
        seen.add(r.fn);
        scanBody(r.fn, r.env, out, seen, depth);
      }
      function scanBody(node, env, out, seen, depth) {
        const w = (n) => {
          if (navAt.has(n)) {
            const vals = addressOf2(navAt.get(n), env, out);
            if (vals.length) addAddress(vals, out);
            else out.data.push(cx.where(n));
          } else if (backAt.has(n)) out.back = true;
          else if (outsideAt.has(n)) out.outside = true;
          else if (ts2.isCallExpression(n)) {
            const t = n.expression.getText();
            const arg = n.arguments[0] ? n.arguments[0].getText() : "";
            const pop = popupCall(n);
            if (pop === "open") out.opens = true;
            if (pop === "close") out.closes = true;
            const callee = cx.strip(n.expression);
            const d = declOfCallee(callee);
            const helper = d && cx.isOwnCode(d) && !ts2.isBindingElement(d) ? fnOf(d) : null;
            if (helper && n.arguments.length && !seen.has(n)) {
              seen.add(n);
              const c = callReturns(n, env, out, depth);
              scanBody(helper, c ? c.env : /* @__PURE__ */ new Map(), out, seen, depth + 1);
            } else if (d && cx.isOwnCode(d) && (fnOf(d) || ts2.isBindingElement(d)) || !d && ts2.isIdentifier(callee) && env.has(callee.text) || /^props\./.test(t)) follow(callee, env, out, seen, depth + 1);
          }
          ts2.forEachChild(n, w);
        };
        w(node);
      }
      function verdict(o) {
        if (o.fromData) return { kind: "\u26A0 needs data", why: "which screen shows here comes from data (server content)" };
        if (o.pages.size) return { kind: "page", to: [...o.pages], ...o.lost.length || o.data.length ? { partly: o.lost[0] || "part of the address comes at runtime" } : {} };
        if (o.outside) return { kind: "outside" };
        if (o.back) return { kind: "back" };
        if (o.opens && o.closes) return { kind: "opens / closes pop-up" };
        if (o.opens) return { kind: "opens pop-up" };
        if (o.closes) return { kind: "closes pop-up" };
        if (o.notInMap.length) return { kind: "\u26A0 not in sitemap", why: o.notInMap[0] };
        if (o.data.length) return { kind: "\u26A0 needs data", why: "the address comes at runtime" };
        if (o.lost.length) return { kind: "\u26A0 kit couldn't follow", why: o.lost[0] };
        return { kind: "action" };
      }
      const leadsSomewhere = (o) => {
        const v = verdict(o).kind;
        return v !== "action" && !v.startsWith("\u26A0");
      };
      return { newOut, follow, objectsOf, addressOf: addressOf2, addAddress, verdict, leadsSomewhere };
    }
    module.exports = { createFollower };
  }
});

// src/products/journey/node/reader/walk.cjs
var require_walk = __commonJS({
  "src/products/journey/node/reader/walk.cjs"(exports, module) {
    "use strict";
    var ON_ANY = /^on[A-Z]/;
    var PASSIVE = /^on(Layout|Scroll\w*|Momentum\w*|ContentSizeChange|Focus|Blur|Load\w*|ViewableItemsChanged|EndReached|Refresh|Measure\w*|Animation\w*|Transition\w*|Change|Key\w*|Mouse\w*|Pointer\w*|Hover\w*|Touch\w*|Drag\w*|Error|Success|Ready|Mount|Unmount|Render\w*|State\w*|Index\w*|Height\w*|Width\w*|Size\w*)$/;
    var EFFECT = /(^|\.)use(Effect|LayoutEffect|FocusEffect|IsomorphicLayoutEffect)$/;
    function createWalker(cx, pieces, follower, layoutsAbove) {
      const { ts: ts2 } = cx;
      const { short, isUndef, declOfCallee, ownFn, ownPiece, isShared, pieceName, hasJsx, firstTag, labelOf } = pieces;
      const { newOut, follow, objectsOf, addressOf: addressOf2, addAddress, verdict, leadsSomewhere } = follower;
      const shared = /* @__PURE__ */ new Map();
      function forwarded(attr2) {
        let v = cx.strip(cx.jsxValue(attr2));
        if (v && ts2.isConditionalExpression(v)) v = isUndef(cx.strip(v.whenTrue)) ? cx.strip(v.whenFalse) : cx.strip(v.whenTrue);
        if (v && ts2.isBinaryExpression(v)) v = cx.strip(v.left);
        if (!v) return false;
        if (/^(props|this\.props)\./.test(v.getText())) return true;
        const d = ts2.isIdentifier(v) || ts2.isPropertyAccessExpression(v) ? declOfCallee(v) : null;
        if (!d) return false;
        if (ts2.isParameter(d)) return true;
        if (!ts2.isBindingElement(d)) return false;
        let p = d.parent;
        while (p && !ts2.isParameter(p) && !ts2.isVariableDeclaration(p)) p = p.parent;
        return !!p && ts2.isParameter(p);
      }
      function isFnValue(v) {
        v = cx.strip(v);
        if (!v) return false;
        if (cx.isFn(v)) return !hasJsx(v);
        if (!ts2.isIdentifier(v) && !ts2.isPropertyAccessExpression(v)) return false;
        try {
          const t = cx.checker.getTypeAtLocation(v);
          return t.getCallSignatures().length > 0 && !/Element|ReactNode|JSX/.test(cx.checker.typeToString(t));
        } catch {
          return false;
        }
      }
      function settingsFor(el, env, fromPage, owner) {
        const kid = /* @__PURE__ */ new Map();
        kid.owner = owner;
        const put2 = (name, expr, e, attr2) => {
          if (!kid.has(name)) kid.set(name, { expr, env: e, fromPage, attr: attr2 });
        };
        for (const a of el.attributes.properties) {
          if (ts2.isJsxAttribute(a)) {
            kid.set(a.name.getText(), { expr: cx.jsxValue(a) || a, env, fromPage, attr: a });
            continue;
          }
          if (!ts2.isJsxSpreadAttribute(a)) continue;
          for (const o of objectsOf(a.expression, env, null)) for (const q of o.obj.properties) {
            if (q.name) put2(q.name.getText(), cx.propValue(q), o.env, null);
            if (ts2.isSpreadAssignment(q)) {
              for (const o2 of objectsOf(q.expression, o.env, null)) for (const q2 of o2.obj.properties) if (q2.name) put2(q2.name.getText(), cx.propValue(q2), o2.env, null);
            }
          }
          const se = cx.strip(a.expression);
          const sd = se && ts2.isIdentifier(se) ? cx.declOf(se) : null;
          const isParam = sd && ts2.isParameter(sd);
          const isRest = sd && ts2.isBindingElement(sd) && sd.dotDotDotToken;
          if (isParam || isRest) {
            const taken = isRest ? new Set(sd.parent.elements.filter((x) => x !== sd).map((x) => (x.propertyName || x.name).getText())) : /* @__PURE__ */ new Set();
            for (const [k, v] of env) if (!kid.has(k) && !taken.has(k)) kid.set(k, v);
          }
        }
        return kid;
      }
      const inside = (a, b) => {
        for (let p = a; p; p = p.parent) if (p === b) return true;
        return false;
      };
      function onScreen(call) {
        for (let p = call.parent, from = call; p; from = p, p = p.parent) {
          if (ts2.isJsxExpression(p)) return !ts2.isJsxAttribute(p.parent);
          if (ts2.isConditionalExpression(p) ? p.condition === from : ts2.isCallExpression(p) ? !p.arguments.includes(from) || !/\.(map|flatMap)$/.test(p.expression.getText()) : !(ts2.isParenthesizedExpression(p) || ts2.isBinaryExpression(p) || ts2.isReturnStatement(p) || ts2.isBlock(p) || ts2.isIfStatement(p) || cx.isFn(p))) return false;
        }
        return false;
      }
      function withArgs(env, fn, call) {
        const inner = new Map(env);
        inner.owner = env.owner;
        inner.args = new Map(env.args || []);
        fn.parameters.forEach((p, i) => {
          if (call.arguments[i]) inner.args.set(p, { expr: call.arguments[i], env });
        });
        return inner;
      }
      const numbers = /* @__PURE__ */ new Map(), envNumbers = /* @__PURE__ */ new WeakMap();
      const numberOf = (key2) => {
        if (!numbers.has(key2)) numbers.set(key2, numbers.size);
        return numbers.get(key2);
      };
      const scopes = /* @__PURE__ */ new Map();
      const scopeOf = (n) => {
        let p = n;
        while (p && !cx.isFn(p)) p = p.parent;
        if (!scopes.has(p)) scopes.set(p, scopes.size);
        return scopes.get(p);
      };
      function envNumber(env) {
        if (!env) return -1;
        if (!envNumbers.has(env)) {
          envNumbers.set(env, -2);
          const one = (v) => v && v.expr ? `${scopeOf(v.expr.parent)}:${v.expr.getText()}:${envNumber(v.env)}:${!!v.fromPage}` : "";
          const given = [...env].map(([name, v]) => `${name}=${one(v)}`).sort();
          const args = [...env.args || []].map(([p, v]) => `${p.pos}=${one(v)}`).sort();
          envNumbers.set(env, numberOf([env.owner ? scopeOf(env.owner) : "", ...given, "|", ...args].join("\n")));
        }
        return envNumbers.get(env);
      }
      function readTree(rootFn) {
        const read = /* @__PURE__ */ new Set();
        const rows = [], states = [], listed = /* @__PURE__ */ new Set(), usesShared = /* @__PURE__ */ new Set();
        const keep = (row, sharedIn) => {
          if (!sharedIn || row.out.pageSpecific) return rows.push(row);
          if (!shared.has(row.at)) shared.set(row.at, { ...row, piece: sharedIn });
          usesShared.add(row.at);
        };
        function walk2(fn, env, depth, stack, hint, sharedIn) {
          if (!fn || depth > 8 || stack.includes(fn)) return;
          const key2 = `${scopeOf(fn)}|${envNumber(env)}|${depth}|${hint}|${sharedIn}`;
          if (read.has(key2)) return;
          read.add(key2);
          stack = [...stack, fn];
          const visit = (n) => {
            if (!sharedIn) readState(n);
            if (ts2.isJsxOpeningElement(n) || ts2.isJsxSelfClosingElement(n)) readElement(n);
            if (n !== fn && cx.isFn(n) && n.parent && ts2.isJsxExpression(n.parent) && ts2.isJsxAttribute(n.parent.parent) && !hasJsx(n)) return;
            if (ts2.isCallExpression(n) && n.arguments[0] && EFFECT.test(n.expression.getText())) {
              const out = newOut();
              follow(n.arguments[0], env, out);
              if (leadsSomewhere(out)) keep({ element: "on page load", label: null, at: cx.where(n), out, automatic: true }, sharedIn);
            }
            if (ts2.isCallExpression(n)) {
              const cf = ownFn(n.expression);
              if (cf && cf !== fn && cf.body && onScreen(n) && !inside(cf, fn) && !stack.includes(cf)) walk2(cf, withArgs(env, cf, n), depth + 1, stack, hint, sharedIn);
            }
            ts2.forEachChild(n, visit);
          };
          function readState(n) {
            if (ts2.isBinaryExpression(n) && n.operatorToken.kind === ts2.SyntaxKind.AmpersandAmpersandToken && hasJsx(n.right) && !hasJsx(n.left)) states.push({ when: short(n.left.getText()), shows: firstTag(n.right) });
            else if (ts2.isConditionalExpression(n) && (hasJsx(n.whenTrue) || hasJsx(n.whenFalse)) && !hasJsx(n.condition)) states.push({ when: short(n.condition.getText()), shows: `${firstTag(n.whenTrue) || "nothing"} / else ${firstTag(n.whenFalse) || "nothing"}` });
            else if (ts2.isIfStatement(n) && hasJsx(n.thenStatement) && /return/.test(n.thenStatement.getText())) states.push({ when: short(n.expression.getText()), shows: firstTag(n.thenStatement) });
          }
          function readElement(n) {
            const tag = n.tagName;
            const piece = ownPiece(tag);
            const handlers = n.attributes.properties.filter((a) => ts2.isJsxAttribute(a) && a.initializer && !forwarded(a) && (ON_ANY.test(a.name.getText()) || isFnValue(cx.jsxValue(a))));
            const linkAttr = cx.jsxAttr(n, "href", "to");
            const link = linkAttr && linkAttr.initializer && !forwarded(linkAttr) ? linkAttr : null;
            const label2 = (handlers.length || link ? labelOf(n) : null) || hint;
            const record2 = (element, out) => keep({ element, label: label2, at: cx.where(n), out }, sharedIn);
            if (link) {
              const out = newOut();
              const vals = addressOf2(cx.jsxValue(link), env, out);
              if (vals.length) addAddress(vals, out);
              else out.data.push(cx.where(n));
              if (ts2.isJsxSelfClosingElement(n) && cx.inRouter(declOfCallee(tag))) out.automatic = true;
              record2(tag.getText(), out);
            }
            for (const h of handlers) {
              const out = newOut();
              follow(cx.jsxValue(h), env, out);
              if (out.via.some((a) => listed.has(a))) continue;
              if (out.hidden && verdict(out).kind === "action") continue;
              listed.add(h);
              const userEvent = ON_ANY.test(h.name.getText()) && !PASSIVE.test(h.name.getText());
              if (userEvent || leadsSomewhere(out)) record2(`${tag.getText()}.${h.name.getText()}`, out);
            }
            if (!piece && ts2.isPropertyAccessExpression(tag)) {
              const td = declOfCallee(tag);
              if (td && cx.isOwnCode(td) && ts2.isPropertySignature(td)) record2(tag.getText(), Object.assign(newOut(), { fromData: true }));
            }
            if (piece) walk2(piece, settingsFor(n, env, !sharedIn, piece), depth + 1, stack, handlers.length || link ? label2 : hint, sharedIn || (isShared(piece) ? pieceName(piece) : null));
          }
          visit(fn);
        }
        walk2(rootFn, /* @__PURE__ */ new Map(), 0, [], null, null);
        return { rows, states, usesShared };
      }
      const layouts = /* @__PURE__ */ new Map();
      function walkPage(pageFn) {
        const { rows, states, usesShared } = readTree(pageFn);
        for (const lf of layoutsAbove.get(pageFn) || []) {
          if (!layouts.has(lf)) {
            const l2 = readTree(lf);
            for (const r of l2.rows) r.layout = pieceName(lf);
            layouts.set(lf, l2);
          }
          const l = layouts.get(lf);
          rows.push(...l.rows);
          states.push(...l.states);
          l.usesShared.forEach((a) => usesShared.add(a));
        }
        const seen = /* @__PURE__ */ new Set();
        return { rows, usesShared: [...usesShared], states: states.filter((s) => {
          const key2 = `${s.when}|${s.shows}`;
          if (seen.has(key2)) return false;
          seen.add(key2);
          return true;
        }) };
      }
      return { walkPage, shared };
    }
    module.exports = { createWalker };
  }
});

// src/products/journey/node/reader/report.cjs
var require_report = __commonJS({
  "src/products/journey/node/reader/report.cjs"(exports, module) {
    "use strict";
    function report(res, opts = {}) {
      const out = [];
      const label2 = (e) => e.label ? `"${e.label}" (${e.element.split(".").pop()})` : e.element;
      const ends = (v) => v.kind === "page" ? `\u2192 ${v.to.join(", ")}${v.partly ? `  (+ \u26A0 ${v.partly})` : ""}` : v.kind.startsWith("\u26A0") ? `${v.kind}: ${v.why}` : `(${v.kind})`;
      const line2 = (e) => `    ${label2(e).padEnd(36).slice(0, 36)} ${ends(e.ends)}`;
      const group = (items, keyOf2) => {
        const m = /* @__PURE__ */ new Map();
        for (const x of items) {
          const k = keyOf2(x);
          if (!m.has(k)) m.set(k, /* @__PURE__ */ new Map());
          m.get(k).set(x.at, x);
        }
        return m;
      };
      out.push("LEVEL 0: SITEMAP");
      const tree = {};
      for (const p of res.pages) for (const a of p.paths) {
        let n = tree;
        for (const s of a.startsWith("/") ? a.split("/").filter(Boolean) : [a]) n = n[s] = n[s] || {};
        n["="] = p.name;
      }
      const show = (n, d) => {
        for (const k of Object.keys(n).filter((x) => x !== "=").sort()) {
          out.push(`${"  ".repeat(d + 1)}${k}${n[k]["="] ? `  (${n[k]["="]})` : ""}`);
          show(n[k], d + 1);
        }
      };
      show(tree, 0);
      out.push("", "LEVEL 1: USER FLOW (page \u2192 page)");
      for (const p of res.pages) {
        const moves = p.elements.filter((e) => e.ends.kind === "page");
        if (moves.length) out.push(`  ${p.name}`, ...new Set(moves.map((e) => `    ${label2(e)} \u2192 ${e.ends.to.join(", ")}`)));
      }
      out.push("", `LEVEL 2: PAGES${opts.edge ? " (with states)" : ""}`);
      for (const p of res.pages) {
        out.push(`  ${p.name}  ${p.paths.join(", ")}`);
        for (const e of p.elements.filter((x) => !x.layout)) out.push(line2(e));
        if (opts.edge) for (const s of p.states) out.push(`    [state] when ${s.when}  shows ${s.shows || "?"}`);
      }
      const layouts = group(res.pages.flatMap((p) => p.elements.filter((e) => e.layout)), (e) => e.layout);
      if (layouts.size) {
        out.push("", "LAYOUTS (around the pages inside them: guards, tab bars, headers)");
        for (const [l, m] of layouts) out.push(`  ${l}`, ...[...m.values()].map(line2));
      }
      const shared = group(res.shared, (e) => e.piece);
      if (shared.size) {
        out.push("", "SHARED (the same on every page that has it)");
        for (const [piece, m] of shared) out.push(`  ${piece}`, ...[...m.values()].map(line2));
      }
      const all = res.pages.flatMap((p) => p.elements.filter((e) => !e.layout));
      const count = {};
      for (const e of all) count[e.ends.kind] = (count[e.ends.kind] || 0) + 1;
      out.push("", `COUNT: ${res.pages.length} pages | ${all.length} elements | ${Object.entries(count).map(([k, v]) => `${k} ${v}`).join(" | ")} | states ${res.pages.reduce((a, p) => a + p.states.length, 0)} | shared elements ${res.shared.length}`);
      return out.join("\n");
    }
    module.exports = { report };
  }
});

// src/products/journey/node/reader/index.cjs
var require_reader = __commonJS({
  "src/products/journey/node/reader/index.cjs"(exports, module) {
    "use strict";
    var fs = __require("fs");
    var { loadProject } = require_project();
    var { createResolver } = require_values();
    var { indexCode } = require_code_index();
    var { readRoutes } = require_routes();
    var { readViewSwitches } = require_views();
    var { createMatcher } = require_match();
    var { createPieces } = require_pieces();
    var { createFollower } = require_follow();
    var { createWalker } = require_walk();
    var { report } = require_report();
    function journey2(root, opts = {}) {
      const cx = loadProject(root, opts.ts);
      const idx = indexCode(cx);
      const resolver = createResolver(cx);
      const routes = readRoutes(cx, idx, resolver);
      routes.push(...readViewSwitches(cx, idx, resolver).routes);
      const baseName = (d) => d.name && d.name.getText ? d.name.getText() : cx.rel(d.getSourceFile().fileName).replace(/\.(tsx|ts|jsx|js)$/, "");
      const firstPath = /* @__PURE__ */ new Map();
      for (const r of routes) if (r.kind === "screen" && r.decl && !firstPath.has(r.decl)) firstPath.set(r.decl, r.path);
      const users = /* @__PURE__ */ new Map();
      for (const d of firstPath.keys()) users.set(baseName(d), (users.get(baseName(d)) || 0) + 1);
      const nameOf2 = (d) => users.get(baseName(d)) > 1 && firstPath.has(d) ? `${baseName(d)} ${firstPath.get(d)}` : baseName(d);
      const k = { idx, resolver, routes, matcher: createMatcher(routes), nameOf: nameOf2, navAt: new Map(idx.nav.map((m) => [m.at, m.expr])), backAt: new Set(idx.back), outsideAt: new Set(idx.outside.map((m) => m.at)) };
      const pieces = createPieces(cx, idx);
      const follower = createFollower(cx, k, pieces);
      const layoutsAbove = /* @__PURE__ */ new Map();
      for (const [ld, kids] of routes.layoutChildren || []) {
        const lf = pieces.fnOf(ld);
        if (lf) for (const kd of kids) {
          const kf = pieces.fnOf(kd);
          if (kf) {
            if (!layoutsAbove.has(kf)) layoutsAbove.set(kf, []);
            layoutsAbove.get(kf).push(lf);
          }
        }
      }
      const { walkPage, shared } = createWalker(cx, pieces, follower, layoutsAbove);
      const wraps = (fn, depth = 0) => {
        if (!fn || depth > 2) return [];
        const { ts: ts2 } = cx;
        const whole2 = (e) => {
          e = cx.strip(e);
          if (!e) return [];
          if (ts2.isConditionalExpression(e)) return [...whole2(e.whenTrue), ...whole2(e.whenFalse)];
          while (ts2.isJsxElement(e) || ts2.isJsxFragment(e)) {
            const kids = e.children.filter((c) => !ts2.isJsxText(c) || c.text.trim());
            if (kids.length !== 1 || ts2.isJsxText(kids[0]) || ts2.isJsxExpression(kids[0])) break;
            e = kids[0];
          }
          const tag = ts2.isJsxElement(e) ? e.openingElement.tagName : ts2.isJsxSelfClosingElement(e) ? e.tagName : null;
          const piece = tag && pieces.ownPiece(tag);
          return piece && piece !== fn && !pieces.isShared(piece) ? [pieces.pieceName(piece), ...wraps(piece, depth + 1)] : [];
        };
        return [...new Set(resolver.returnsOf(fn).flatMap(whole2))];
      };
      const pages = /* @__PURE__ */ new Map();
      for (const r of routes) if (r.kind === "screen" && r.decl) {
        if (!pages.has(r.decl)) pages.set(r.decl, { name: nameOf2(r.decl), paths: [], file: cx.rel(r.decl.getSourceFile().fileName) });
        if (!pages.get(r.decl).paths.includes(r.path)) pages.get(r.decl).paths.push(r.path);
      }
      const wanted = opts.pages ? opts.pages.split(",") : null;
      const result = { root: cx.root, pages: [], shared: [] };
      for (const [decl, p] of pages) {
        if (wanted && !wanted.some((w) => p.name === w || p.file.includes(w))) continue;
        const { rows, states, usesShared } = walkPage(pieces.fnOf(decl));
        const elements = rows.map((r) => ({ element: r.element, label: r.label, at: r.at, ends: follower.verdict(r.out), automatic: !!(r.automatic || r.out.automatic), layout: r.layout || null }));
        result.pages.push({ ...p, wraps: wraps(pieces.fnOf(decl)), elements, states, usesShared });
      }
      result.shared = [...shared.values()].map((r) => ({ piece: r.piece, element: r.element, label: r.label, at: r.at, ends: follower.verdict(r.out) }));
      return result;
    }
    if (__require.main === module) {
      const args = process.argv.slice(2);
      const opt = (name) => {
        const i = args.indexOf(name);
        return i >= 0 ? args.splice(i, 2)[1] : void 0;
      };
      const flag = (name) => {
        const i = args.indexOf(name);
        if (i >= 0) args.splice(i, 1);
        return i >= 0;
      };
      const ts2 = opt("--ts"), pages = opt("--pages"), json2 = opt("--json"), edge = flag("--edge");
      const res = journey2(args[0], { ts: ts2, pages });
      console.log(report(res, { edge }));
      if (json2) fs.writeFileSync(json2, JSON.stringify(res, null, 1));
    }
    module.exports = { journey: journey2 };
  }
});

// src/products/journey/node/aside.mjs
import { Worker } from "node:worker_threads";
var CODE = `const { parentPort, workerData: d } = require('node:worker_threads');
import(d.url).then((m) => m.scanProject(d.root, d.index)).then((r) => parentPort.postMessage(r));`;
var aside = (url, root, index) => new Promise((done) => {
  const failed = (e) => done({ ok: false, root, error: String(e?.message ?? e).split("\n")[0] });
  try {
    const worker = new Worker(CODE, { eval: true, workerData: { url, root, index } });
    worker.once("message", (r) => {
      done(r);
      void worker.terminate();
    });
    worker.once("error", failed);
    worker.once("exit", () => failed("the code reader stopped"));
  } catch (e) {
    failed(e);
  }
});

// src/products/journey/node/engine/from-code.mjs
import { relative as relative11, resolve as resolve5 } from "node:path";

// src/products/journey/node/engine/evidence.mjs
var story = (id, title, name, more = {}) => ({ type: "story", id, title, name, ...more });
var route = (pattern2, more = {}) => ({ type: "route", pattern: pattern2, via: "route-file", ...more });
var move = (from, to, control = {}, more = {}) => ({
  type: "move",
  from,
  to,
  control: typeof control === "string" ? { words: control } : control,
  how: "push",
  source: "code",
  ...more
});
var outside = (at, control, more = {}) => ({ type: "outside", at, control: typeof control === "string" ? { words: control } : control, ...more });
var gap = (reason2, more = {}) => ({ type: "gap", reason: reason2, ...more });
var NEEDS = {
  story: ["id", "title"],
  route: ["pattern"],
  move: ["from", "how", "source"],
  "state-seen": ["at"],
  dead: ["at"],
  outside: ["at"],
  skipped: ["at"],
  design: [],
  gap: ["reason"],
  readiness: ["at", "problem"]
};
var problemsOf = (r) => {
  if (!r || typeof r !== "object") return ["not an object"];
  const needs = NEEDS[r.type];
  if (!needs) return [`unknown type "${r?.type}"`];
  const missing2 = needs.filter((k) => r[k] === void 0 || r[k] === "").map((k) => `${r.type} without ${k}`);
  if (r.type === "move" && (r.to === void 0 || r.to === null || r.to === "") && !r.action) missing2.push("move without to or action");
  return missing2;
};
var text = (x) => typeof x === "string" && x.trim() !== "";
var isObject = (x) => !!x && typeof x === "object" && !Array.isArray(x);
var cleanDesign = (r) => {
  const problems = [];
  const listOf = (key2) => {
    if (r[key2] === void 0) return void 0;
    if (Array.isArray(r[key2])) return r[key2];
    problems.push({ part: r[key2], problem: `design ${key2} is not a list` });
    return [];
  };
  const keep = (list2, check) => list2?.filter((x) => {
    const p = check(x);
    if (p) problems.push({ part: x, problem: p });
    return !p;
  });
  const drop = (x, key2, problem) => {
    problems.push({ part: x, problem });
    const { [key2]: _, ...rest } = x;
    return rest;
  };
  const empty = (v) => v === void 0 || v === null || v === "";
  const journeys = keep(listOf("journeys"), (j) => !isObject(j) ? "design journey is not an object" : !text(j.start) ? "design journey without start" : "")?.map((j) => {
    let x = { ...j, title: text(j.title) ? j.title : j.start };
    if (empty(x.goal)) {
      const { goal: _, ...rest } = x;
      x = rest;
    } else if (!text(x.goal)) x = drop(x, "goal", "design journey goal is not a name (left out, worked out automatically)");
    if (!empty(x.group) && !text(x.group)) x = drop(x, "group", "design journey group is not a name (left out)");
    return x;
  });
  const links = keep(listOf("links"), (l) => !isObject(l) ? "design link is not an object" : !text(l.from) || !text(l.to) ? "design link without from or to" : l.control !== void 0 && typeof l.control !== "string" && !isObject(l.control) ? "design link control is not words or a control" : isObject(l.control) && ["words", "role", "name"].some((k) => l.control[k] !== void 0 && typeof l.control[k] !== "string") ? "design link control words, role or name is not text" : "");
  const groups = keep(listOf("groups"), (g) => !isObject(g) || !text(g.title) ? "design group without title" : !empty(g.id) && !text(g.id) ? "design group id is not a name" : "")?.map((g) => {
    if (!Array.isArray(g.journeys)) {
      problems.push({ part: g, problem: "design group without a list of journeys (kept, with none placed in it)" });
      return { ...g, journeys: [] };
    }
    const names = g.journeys.filter(text);
    if (names.length < g.journeys.length) problems.push({ part: g, problem: "design group journeys that are not names (left out)" });
    return { ...g, journeys: names };
  });
  const clean2 = { ...r, ...journeys ? { journeys } : {}, ...links ? { links } : {}, ...groups ? { groups } : {} };
  return { clean: clean2, problems };
};
var validate = (records) => {
  const ok = [];
  const bad = [];
  for (const r of records) {
    const p = problemsOf(r);
    if (p.length) {
      bad.push({ record: r, problems: p });
      continue;
    }
    if (r.type !== "design") {
      ok.push(r);
      continue;
    }
    const { clean: clean2, problems } = cleanDesign(r);
    ok.push(clean2);
    for (const x of problems) bad.push({ record: x.part, problems: [x.problem] });
  }
  return { ok, bad };
};

// src/products/journey/node/engine/from-scan.mjs
import { existsSync as existsSync6, readFileSync as readFileSync4, statSync as statSync2 } from "node:fs";
import { dirname as dirname6, extname, join as join10, relative as relative10, resolve as resolve4 } from "node:path";

// src/products/journey/node/engine/reasons.mjs
var REASONS = [
  {
    id: "unsupported-file",
    words: "This page is written in a file type the code reader cannot read yet, so its lines come only from other sources.",
    agent: "Code reader skipped {file}: file type not supported. Page {at}. Lines for it need a running-app crawl or design data.",
    who: "developer"
  },
  {
    id: "moves-by-screen-name",
    words: "This page moves to other pages by a screen name instead of an address, so the code alone does not show where it goes.",
    agent: 'Navigation by screen name "{target}" at {file}:{line} (page {at}); no address to match against the route table.',
    who: "developer"
  },
  {
    id: "move-wired-elsewhere",
    words: "The buttons on this page are connected to other pages in a different file, so the page itself does not show where they go.",
    agent: "Handlers {handlers} for component {component} are passed in from {file}:{line}; the page file has no navigation of its own (page {at}).",
    who: "developer"
  },
  {
    id: "story-buttons-off",
    words: "The buttons in this page's story are switched off, and no other source showed where they go.",
    agent: "Story {at} passes stand-in handlers ({handlers}) in its args, and no seen or code move from it exists.",
    who: "developer"
  },
  {
    id: "address-no-story",
    words: "This address has no story yet, so its page shows as an empty frame.",
    agent: "Route {pattern}[ (component {component})][ in {file}] matched no story: no story meta names that component.",
    who: "developer",
    readiness: true
  },
  {
    id: "seen-no-story",
    words: "This page was seen in the running app, but no address in the code and no story show it, so it is an empty frame.",
    agent: "Address {pattern} was reached in the running app (crawl); no route record fits it and no story is joined to it.",
    who: "developer",
    readiness: true
  },
  {
    id: "story-no-component",
    words: "This story does not say which component it shows, so it cannot be linked to its code.",
    agent: "Story {at} ({file}) has no `component` in its meta; the join address -> component -> story cannot use it.",
    who: "developer",
    readiness: true
  },
  {
    id: "not-reached",
    words: "No journey reaches this page.",
    agent: "Page {at} is not on any journey walk (no non-everywhere link leads to it from a journey start).",
    who: "designer"
  },
  {
    id: "two-answers",
    words: "Two sources give different pages for this one button, so both lines are shown until one is confirmed.",
    agent: 'Control "{words}" on {at} goes to {targets} depending on the source ({sources}).',
    who: "developer"
  },
  {
    id: "pressed-nothing",
    words: "Pressing this button did nothing.",
    agent: 'Pressed "{words}" on {at}: no address change, no dialog, no change to the page.',
    who: "developer"
  },
  {
    id: "not-pressed",
    words: "This button was not pressed on purpose, because its words suggest it could change or remove something.",
    agent: 'Skipped "{words}" on {at}: matched the word "{word}". Confirm its target by design data or code.',
    who: "designer"
  },
  {
    id: "story-error",
    words: "This story shows an error instead of the page.",
    agent: "Story {at} rendered an error: {error}",
    who: "developer",
    readiness: true
  },
  {
    id: "no-role-or-name",
    words: "This clickable area has no button or link role and no name, so it is hard to tell that it leads somewhere.",
    agent: "Click handler on a <{tag}> with no role{alsoName} on page {at}[, at {where}].[ Signals: {signals}.]",
    who: "developer",
    readiness: true
  },
  {
    id: "states-split",
    words: "This page's states sit under more than one title, so they do not show together.",
    agent: "Titles {titles} all show component {component}; {title} was taken as the page, the others placed as its states.",
    who: "developer",
    readiness: true
  },
  {
    id: "page-only-component",
    words: "This page exists only as a small part story, with no story that shows the whole page.",
    agent: 'Route {pattern} joins to {at} (title "{title}"), outside the folder "{folder}" where the other pages sit.',
    who: "developer",
    readiness: true
  },
  {
    id: "no-moves",
    words: "No source has shown any moves between pages yet, so the map has no lines.",
    agent: "Evidence has no move records at all (no code moves, no seen moves, no design links).",
    who: "developer",
    readiness: true
  },
  {
    id: "no-pages",
    words: "This story library has components but no pages, so there is no journey to draw.",
    agent: "{stories} stories, none joined to an address, reached by a move from a page, or in a screens folder; the model has 0 pages.",
    who: "developer",
    readiness: true
  },
  {
    id: "nothing-to-draw",
    words: "No stories, addresses or pages were found, so there is nothing to draw yet.",
    agent: "Evidence has no story records, no route records and no move that reached a page: the model has 0 pages.",
    who: "developer",
    readiness: true
  },
  {
    id: "no-addresses",
    words: "No addresses were found for this product, so its pages cannot be tied to the running app.",
    agent: "No route records from any source and no page with an address ({stories} stories). Discovery or a crawl gives addresses.",
    who: "developer",
    readiness: true
  },
  {
    id: "no-links",
    words: "Moves were found, but none of them joins two pages, so the map has no lines.",
    agent: "{moves} move records, 0 links between pages: every move had an end the model could not place (see the address-unknown reasons).",
    who: "developer",
    readiness: true
  },
  {
    id: "unknown-router",
    words: "The app uses a router the code reader does not know yet, so its addresses come only from the running app.",
    agent: "Discovery: {words}.",
    who: "developer",
    readiness: true
  },
  {
    id: "no-router",
    words: "No router was found in the code, so the app's addresses come only from the running app.",
    agent: "Discovery: {words}.",
    who: "developer",
    readiness: true
  },
  {
    id: "goal-unclear",
    words: "The end of this journey could not be worked out, so every line is shown as a side path.",
    agent: 'Journey "{title}" from {start}: longest-walk ends are {candidates}; no single end with a timer or with no way forward.',
    who: "designer"
  },
  {
    id: "goal-not-found",
    words: "This journey's end page could not be found, so every line is shown as a side path.",
    agent: 'Design journey "{title}" names goal "{goal}", which matches no page id, address or page name. No other goal was used instead.',
    who: "designer"
  },
  {
    id: "story-conflict",
    words: "Two sources describe this story differently, so it may show under the wrong page.",
    agent: "Story id {at} comes with different {fields}: {values}. Used: {used} (the first by name, whatever the order of the sources).",
    who: "developer"
  },
  {
    id: "route-conflict",
    words: "Sources join this address to different pages, so one was picked until it is confirmed.",
    agent: "Route {pattern} joins to {pages} depending on the source; {page} was used (the page named like the component, then by id).",
    who: "developer"
  },
  {
    id: "start-not-found",
    words: "This journey's first page could not be found.",
    agent: 'Design journey "{title}" names start "{start}", which matches no page id, address or page name.',
    who: "designer"
  },
  {
    id: "address-unknown",
    words: "This button goes to an address the app does not list.",
    agent: 'Move from {at} via "{words}" to {address}: no route pattern matches {address}.',
    who: "developer"
  },
  {
    id: "not-followed",
    words: "The code alone does not show where this goes: it needs data from the app, or the kit cannot follow it yet.",
    agent: '"{words}" on {at} ({file}:{line}): {kind}. {why}',
    who: "developer"
  },
  {
    id: "redirect-on-arrival",
    words: "This page sends you to another page as soon as it opens, for example when you are not signed in.",
    agent: "Opening {from} moved to {to} with nothing pressed (a redirect while the page loaded, not a timer). Often a sign-in guard; drawn as an everywhere line.",
    who: "designer"
  },
  {
    id: "page-unknown",
    words: "This button sits on a page the map does not know, so its line cannot be drawn.",
    agent: 'Move via "{words}" from {from} to {to}: {from} matches no page, address or story.',
    who: "developer"
  },
  {
    id: "form-submit-unnamed",
    words: "A form on this page sends you on when it is sent, but no button in it says so, so that line is left out.",
    agent: "Form submit at {file}:{line} (page {at}) goes to {to}; the form shows no submit button words and no other control in it goes there. Left out.",
    who: "developer"
  },
  {
    id: "list-no-words",
    words: "The rows of this list only show data from the code, so its line has no words until the running app is seen.",
    agent: "List line from {at} to {to}: every row's words are data parts in the code (like item.name) and no seen row names it.",
    who: "developer"
  },
  {
    id: "link-no-words",
    words: "No source could read the words or the name of the button behind this line, so it is drawn without words.",
    agent: "Line from {at} to {to} ({where}): its control has no words and no accessible name in any source.",
    who: "developer"
  },
  {
    id: "form-not-filled",
    words: "Pressing this button did not move, maybe because the form on the page was empty.",
    agent: 'Pressed "{words}" on {at} with an unfilled form: no move. The crawl does not fill forms yet.',
    who: "developer"
  },
  {
    id: "control-no-name",
    words: "This control has no name, so it is hard to tell what it does.",
    agent: "Control with a role but no accessible name on page {at}[, at {where}].[ Signals: {signals}.]",
    who: "developer",
    readiness: true
  },
  {
    id: "handler-only",
    words: "This button only reports that it was pressed; where it leads is set up somewhere else.",
    agent: 'Story {at}: control "{words}" fires handler {action}; no code move wires {action} to an address on this page.',
    who: "developer"
  },
  {
    id: "could-not-press",
    words: "This button could not be pressed, so where it leads is not known yet.",
    agent: 'Skipped "{words}" on {at} (role {role}, accessible name "{name}"): {why}.',
    who: "developer"
  },
  {
    id: "source-noted",
    words: "A source noted a problem on this page that the map does not have words for yet.",
    agent: 'Readiness record "{problem}" on {at}: {detail} ({where}).',
    who: "developer"
  },
  {
    id: "code-read-failed",
    words: "Part of the code could not be read, so some pages or lines may be missing.",
    agent: "The code source stopped at {part} (file {file}): {error}. Everything else it read was kept.",
    who: "developer"
  },
  {
    id: "bad-record",
    words: "A source wrote something the map could not read, so it was left out.",
    agent: "Evidence record, or a part of it, not used as written: {problems}. Record: {record}",
    who: "developer"
  }
];
var BY_ID = new Map(REASONS.map((r) => [r.id, r]));
var missing = (v) => v === void 0 || v === null || Array.isArray(v) && !v.length;
var put = (v) => Array.isArray(v) ? v.join(", ") : String(v);
var fill = (template, data) => template.replace(/\[([^\[\]]*)\]/g, (_, part) => [...part.matchAll(/\{(\w+)\}/g)].some(([, k]) => missing(data[k]) || data[k] === "") ? "" : part).replace(/\{(\w+)\}/g, (_, k) => missing(data[k]) ? "(unknown)" : put(data[k]));
var reason = (id, data = {}) => {
  const def = BY_ID.get(id);
  if (!def) throw new Error(`unknown reason "${id}"`);
  return { id, at: data.at ?? data.pattern ?? null, words: def.words, agent: fill(def.agent, data), who: def.who };
};
var isReadiness = (id) => !!BY_ID.get(id)?.readiness;

// src/products/journey/node/engine/words.mjs
var ENTITIES = { "&apos;": "'", "&#39;": "'", "&quot;": '"', "&amp;": "&", "&lt;": "<", "&gt;": ">", "&nbsp;": " " };
var shown = (s) => (s ?? "").replace(/&[#\w]+;/g, (e) => ENTITIES[e] ?? e).replace(/\s+/g, " ").trim();
var DATA = /\[[^\]]*\]/g;
var hasData = (s) => !!s && /\[[^\]]*\]/.test(s);
var isData = (s) => hasData(s) && !shown(s).replace(DATA, "").trim();
var norm = (s) => shown(s).replace(DATA, " ").replace(/\s+/g, " ").trim().toLowerCase();
var samePrefix = (a, b) => !!a && !!b && (a === b || b.startsWith(a + " ") || a.startsWith(b + " "));
var slug = (s) => (s ?? "").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "") || "x";
var lastPart = (title) => (title ?? "").split("/").pop().trim();
var folderOf = (title) => (title ?? "").split("/").slice(0, -1).join("/");
var parts = (p) => p.split("/").filter(Boolean);
var paramCount = (pattern2) => parts(pattern2).filter((x) => x.startsWith(":") || x.startsWith("[")).length;
var hasParam = (pattern2) => paramCount(pattern2) > 0;
var fits = (pattern2, address) => {
  const a = parts(address.split(/[?#]/)[0]);
  const p = parts(pattern2);
  return a.length === p.length && p.every((x, i) => x.startsWith(":") || x.startsWith("[") || x === a[i]);
};
var isCatchAll = (pattern2) => {
  const last = parts(String(pattern2 ?? "")).at(-1) ?? String(pattern2 ?? "").trim();
  return /^\*{1,2}$/.test(last) || /^\[\[?\.\.\./.test(last) || /^:\w+(\(.*\))?[*+]$/.test(last) || /\(\.\*\)/.test(last);
};
var topOf = (pattern2) => parts(pattern2)[0] ?? "";
var byString = (a, b) => a < b ? -1 : a > b ? 1 : 0;

// src/products/journey/node/ts.mjs
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
var here = dirname(fileURLToPath(import.meta.url));
var tryLoad = (dir) => {
  try {
    const t = createRequire(join(dir, "noop.js"))("typescript");
    return typeof t?.createSourceFile === "function" && t.ScriptTarget ? t : void 0;
  } catch {
    return void 0;
  }
};
var ts = tryLoad(process.cwd()) ?? tryLoad(here);
var useTypescript = (projectDir) => {
  ts = tryLoad(projectDir) ?? tryLoad(here) ?? ts;
  return ts;
};

// src/products/journey/node/discover/source.mjs
import { existsSync, readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { basename, dirname as dirname2, join as join2, resolve } from "node:path";
var EXTS = [".tsx", ".ts", ".jsx", ".js", ".mjs", ".vue", ".svelte"];
var SKIP_DIRS = /^(node_modules|dist|build|out|coverage|web-build|.*-static|\..*)$/;
var isSfc = (f) => /\.(vue|svelte)$/.test(f);
var walkFiles = (dir, unreadable = []) => {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch (e) {
    if (existsSync(dir)) unreadable.push({ dir, e });
    return [];
  }
  return entries.flatMap(
    (d) => d.isSymbolicLink() ? [] : d.isDirectory() ? SKIP_DIRS.test(d.name) ? [] : walkFiles(join2(dir, d.name), unreadable) : [join2(dir, d.name)]
  );
};
var listFiles = (dir) => walkFiles(dir).filter((p) => EXTS.some((e) => p.endsWith(e)) && !basename(p).startsWith("."));
var parse = (file, code = readFileSync(file, "utf8")) => ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
var fileAt = (base) => [base, ...EXTS.map((e) => base + e), ...EXTS.map((e) => join2(base, `index${e}`))].find(
  (p) => existsSync(p) && statSync(p).isFile()
);
var text2 = (e) => e && ts.isStringLiteralLike(e) ? e.text : void 0;
var props = (o) => Object.fromEntries(o.properties.filter(ts.isPropertyAssignment).map((p) => [p.name.getText().replace(/^['"]|['"]$/g, ""), p.initializer]));
var relPathOf = (e) => {
  if (!e) return void 0;
  const lit = text2(e);
  if (lit) return lit;
  if (ts.isCallExpression(e) && e.expression.getText() === "fileURLToPath") {
    const u = e.arguments[0];
    const made = u && (ts.isCallExpression(u) || ts.isNewExpression(u)) && u.expression.getText() === "URL" ? u.arguments?.[0] : void 0;
    return made && ts.isStringLiteralLike(made) ? made.text : void 0;
  }
  if (ts.isCallExpression(e) && /(^|\.)(resolve)$/.test(e.expression.getText())) {
    const last = [...e.arguments].reverse().find((a) => ts.isStringLiteralLike(a));
    return last ? last.text : void 0;
  }
  return void 0;
};
var aliasFrom = (key2, value, appDir) => {
  const k = key2.endsWith("/*") || key2.endsWith("*") ? key2.replace(/\*$/, "*") : `${key2}/*`;
  const v = value.endsWith("/*") || value.endsWith("*") ? value.replace(/\*$/, "*") : `${value}/*`;
  return [{ key: key2, targets: [resolve(appDir, value)] }, { key: k, targets: [resolve(appDir, v)] }];
};
var bundlerAliases = (appDir) => {
  const out = [];
  const files = ["vite.config.ts", "vite.config.js", "vite.config.mjs", "webpack.config.ts", "webpack.config.js", "webpack.config.mjs"].map((f) => join2(appDir, f)).filter(existsSync);
  for (const file of files) {
    const walk2 = (n) => {
      if (ts.isPropertyAssignment(n) && n.name.getText() === "alias") {
        if (ts.isObjectLiteralExpression(n.initializer))
          for (const [k, v] of Object.entries(props(n.initializer))) {
            const target2 = relPathOf(v) ?? (ts.isArrayLiteralExpression(v) ? relPathOf(v.elements[0]) : void 0);
            if (target2?.startsWith(".")) out.push(...aliasFrom(k, target2, appDir));
          }
        if (ts.isArrayLiteralExpression(n.initializer))
          for (const e of n.initializer.elements) {
            if (!ts.isObjectLiteralExpression(e)) continue;
            const p = props(e);
            const key2 = text2(p.find) ?? text2(p.alias);
            const value = relPathOf(p.replacement) ?? relPathOf(p.use) ?? relPathOf(p.path);
            if (key2 && value?.startsWith(".")) out.push(...aliasFrom(key2, value, appDir));
          }
      }
      ts.forEachChild(n, walk2);
    };
    walk2(parse(file));
  }
  return out;
};
var aliasCache = /* @__PURE__ */ new Map();
var forgetAliases = () => aliasCache.clear();
var aliasesOf = (appDir, extra = []) => {
  if (aliasCache.has(appDir)) return [...aliasCache.get(appDir), ...extra];
  const out = [];
  for (let cfg = join2(appDir, "tsconfig.json"), n = 0; cfg && existsSync(cfg) && n < 4; n++) {
    const json2 = ts.readConfigFile(cfg, ts.sys.readFile).config ?? {};
    const base = resolve(dirname2(cfg), json2.compilerOptions?.baseUrl ?? ".");
    for (const [k, v] of Object.entries(json2.compilerOptions?.paths ?? {})) out.push({ key: k, targets: v.map((t) => resolve(base, t)) });
    cfg = typeof json2.extends === "string" && json2.extends.startsWith(".") ? resolve(dirname2(cfg), json2.extends) : void 0;
  }
  const pkg = JSON.parse(readFileSync(join2(appDir, "package.json"), "utf8"));
  for (const [k, v] of Object.entries(pkg.imports ?? {})) if (typeof v === "string") out.push({ key: k, targets: [resolve(appDir, v)] });
  out.push(...bundlerAliases(appDir));
  aliasCache.set(appDir, out);
  return [...out, ...extra];
};
var resolveSpec = (fromFile, spec, aliases2) => {
  if (spec.startsWith(".")) return fileAt(resolve(dirname2(fromFile), spec));
  for (const { key: key2, targets } of aliases2) {
    const star = key2.endsWith("*");
    const prefix = star ? key2.slice(0, -1) : key2;
    if (star ? !spec.startsWith(prefix) : spec !== key2) continue;
    for (const t of targets) {
      const hit = fileAt(star ? t.replace("*", spec.slice(prefix.length)) : t);
      if (hit) return hit;
    }
  }
  return workspaceFile(fromFile, spec);
};
var workspaceFile = (fromFile, spec) => {
  const parts2 = spec.split("/");
  const name = spec.startsWith("@") ? parts2.slice(0, 2).join("/") : parts2[0];
  const sub = parts2.slice(spec.startsWith("@") ? 2 : 1).join("/");
  if (!name) return void 0;
  for (let dir = dirname2(fromFile); ; dir = dirname2(dir)) {
    const link = join2(dir, "node_modules", name);
    if (existsSync(link)) {
      let real;
      try {
        real = realpathSync(link);
      } catch {
        return void 0;
      }
      if (real.split(/[\\/]/).includes("node_modules")) return void 0;
      let pkg = {};
      try {
        pkg = JSON.parse(readFileSync(join2(real, "package.json"), "utf8"));
      } catch {
      }
      const exp = pkg.exports && typeof pkg.exports === "object" ? pkg.exports[sub ? `./${sub}` : "."] : void 0;
      const pick = (e, depth = 0) => typeof e === "string" ? e : e && typeof e === "object" && depth < 4 ? pick(e.source ?? e["react-native"] ?? e.import ?? e.default, depth + 1) : void 0;
      const entry = pick(exp) ?? (sub ? sub : pkg.source ?? pkg["react-native"] ?? pkg.module ?? pkg.main ?? "index");
      const built = typeof entry === "string" && /^(\.\/)?(dist|build|lib|out)\//.test(entry);
      return built && fileAt(resolve(real, "src", sub || "index")) || fileAt(resolve(real, typeof entry === "string" ? entry : "index"));
    }
    if (dirname2(dir) === dir) return void 0;
  }
};
var declaringFile = (file, name, aliases2, depth = 0) => {
  if (!file || depth > 4) return void 0;
  let code;
  try {
    code = readFileSync(file, "utf8");
  } catch {
    return void 0;
  }
  if (declares(file, name) || new RegExp(`export\\s+default\\s+(function|class)\\s+${escape(name)}\\b`).test(code)) return file;
  for (const m of code.matchAll(/export\s*\{([^}]*)\}\s*from\s*['"]([^'"]+)['"]/g)) {
    const names = (m[1] ?? "").split(",").map((x) => x.trim().split(/\s+as\s+/));
    const hit = names.find((n) => (n[1] ?? n[0]) === name);
    if (hit) return declaringFile(resolveSpec(file, m[2] ?? "", aliases2), hit[0] === "default" ? name : hit[0] ?? name, aliases2, depth + 1);
  }
  for (const m of code.matchAll(/export\s*\*\s*from\s*['"]([^'"]+)['"]/g)) {
    const f = declaringFile(resolveSpec(file, m[1] ?? "", aliases2), name, aliases2, depth + 1);
    if (f) return f;
  }
  return void 0;
};
var scriptOf = (file, code) => isSfc(file) ? [...code.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("\n") : code;
var importsOf = (file) => {
  const out = /* @__PURE__ */ new Map();
  for (const s of parse(file, scriptOf(file, readFileSync(file, "utf8"))).statements) {
    if (!ts.isImportDeclaration(s) || !s.importClause || !ts.isStringLiteral(s.moduleSpecifier)) continue;
    const spec = s.moduleSpecifier.text;
    if (s.importClause.name) out.set(s.importClause.name.text, spec);
    const nb = s.importClause.namedBindings;
    if (nb && ts.isNamedImports(nb)) for (const e of nb.elements) out.set(e.name.text, spec);
    if (nb && ts.isNamespaceImport(nb)) out.set(nb.name.text, spec);
  }
  return out;
};
var escape = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var declares = (file, name) => new RegExp(`(^|[^\\w$])(function|class|const|let|var|enum)\\s+${escape(name)}(?![\\w$])`).test(readFileSync(file, "utf8"));
var lazyImportOf = (file, local) => {
  let sf;
  try {
    sf = parse(file);
  } catch {
    return void 0;
  }
  let found;
  const inDecl = (n) => {
    if (found) return;
    if (ts.isCallExpression(n) && n.expression.kind === ts.SyntaxKind.ImportKeyword && n.arguments[0] && ts.isStringLiteralLike(n.arguments[0])) {
      found = { spec: n.arguments[0].text, name: "default" };
      const then = n.parent && ts.isPropertyAccessExpression(n.parent) && n.parent.name.text === "then" ? n.parent.parent : void 0;
      const fn = then && ts.isCallExpression(then) ? then.arguments[0] : void 0;
      const param = fn && (ts.isArrowFunction(fn) || ts.isFunctionExpression(fn)) && fn.parameters[0] && ts.isIdentifier(fn.parameters[0].name) ? fn.parameters[0].name.text : void 0;
      const pick = (x) => {
        if (!found || found.name !== "default" || !param) return;
        if (ts.isPropertyAccessExpression(x) && ts.isIdentifier(x.expression) && x.expression.text === param) found.name = x.name.text;
        else ts.forEachChild(x, pick);
      };
      if (fn) pick(fn.body);
      return;
    }
    ts.forEachChild(n, inDecl);
  };
  const visit = (n) => {
    if (found) return;
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.name.text === local && n.initializer) return inDecl(n.initializer);
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return found;
};

// src/products/journey/node/discover/discover.mjs
import { existsSync as existsSync5, readFileSync as readFileSync3, realpathSync as realpathSync2 } from "node:fs";
import { basename as basename3, join as join9, relative as relative9, resolve as resolve3, dirname as dirname5 } from "node:path";

// src/products/journey/node/discover/stories.mjs
var metaOf = (file) => {
  const sf = parse(file);
  const objs = /* @__PURE__ */ new Map();
  let meta;
  const unwrap2 = (e) => e && (ts.isSatisfiesExpression(e) || ts.isAsExpression(e) || ts.isParenthesizedExpression(e)) ? unwrap2(e.expression) : e;
  for (const s of sf.statements) {
    if (ts.isVariableStatement(s)) for (const d of s.declarationList.declarations) objs.set(d.name.getText(), unwrap2(d.initializer));
    if (ts.isExportAssignment(s)) meta = unwrap2(s.expression);
  }
  if (meta && ts.isIdentifier(meta)) meta = objs.get(meta.text);
  const prop = (n) => meta && ts.isObjectLiteralExpression(meta) ? meta.properties.find((p) => p.name?.getText() === n) : void 0;
  const title = prop("title");
  const comp = prop("component");
  const exports = sf.statements.filter((s) => ts.isVariableStatement(s) && s.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)).flatMap((s) => s.declarationList.declarations.map((d) => d.name.getText()));
  return {
    title: title && ts.isStringLiteralLike(title.initializer) ? title.initializer.text : void 0,
    component: comp && ts.isPropertyAssignment(comp) ? comp.initializer.getText() : comp?.name?.getText(),
    exports: exports.filter((e) => e !== "__namedExportsOrder")
  };
};

// src/products/journey/node/discover/routes/angular.mjs
var angular_exports = {};
__export(angular_exports, {
  default: () => angular_default
});
import { dirname as dirname3, relative, resolve as resolve2 } from "node:path";
var join3 = (base, p) => p.startsWith("/") ? p : `${base.replace(/\/$/, "")}/${p}`.replace(/\/$/, "") || "/";
var props2 = (o) => Object.fromEntries(o.properties.filter(ts.isPropertyAssignment).map((x) => [x.name.getText(), x.initializer]));
var str = (e) => e && ts.isStringLiteralLike(e) ? e.text : void 0;
var line = (n) => n.getSourceFile().getLineAndCharacterOfPosition(n.getStart()).line + 1;
var importSpecOf = (e) => {
  const body = e && (ts.isArrowFunction(e) || ts.isFunctionExpression(e)) ? e.body : void 0;
  if (!body || !ts.isCallExpression(body)) return void 0;
  if (body.expression.kind === ts.SyntaxKind.ImportKeyword) return ts.isStringLiteralLike(body.arguments[0]) ? body.arguments[0].text : void 0;
  const base = ts.isPropertyAccessExpression(body.expression) && body.expression.name.getText() === "then" ? body.expression.expression : void 0;
  return base && ts.isCallExpression(base) && base.expression.kind === ts.SyntaxKind.ImportKeyword && ts.isStringLiteralLike(base.arguments[0]) ? base.arguments[0].text : void 0;
};
var loadComp = (e) => {
  const spec = importSpecOf(e);
  const body = e && (ts.isArrowFunction(e) || ts.isFunctionExpression(e)) ? e.body : void 0;
  const thenCall = body && ts.isCallExpression(body) && ts.isPropertyAccessExpression(body.expression) && body.expression.name.getText() === "then" ? body : void 0;
  const f = thenCall?.arguments[0];
  if (!f || !ts.isArrowFunction(f) || !ts.isPropertyAccessExpression(f.body)) return {};
  return spec ? { spec, name: f.body.name.getText() } : {};
};
var loadKids = (e) => {
  const spec = importSpecOf(e);
  return spec ? { spec } : {};
};
var angular_default = (appDir) => {
  const aliases2 = aliasesOf(appDir);
  const files = listFiles(appDir).filter((f) => /\.[jt]s$/.test(f) && !/\.stories\./.test(f));
  const problems = [];
  const seen = /* @__PURE__ */ new Set();
  const routes = [];
  const read = (file, base = "/") => {
    const key2 = `${file}#${base}`;
    if (seen.has(key2)) return;
    seen.add(key2);
    const imps = importsOf(file);
    const visit = (o, at) => {
      const p = props2(o);
      const path = join3(at, str(p.path) ?? "");
      if (p.redirectTo) return;
      const comp = p.component && ts.isIdentifier(p.component) ? { name: p.component.text } : loadComp(p.loadComponent);
      if (comp.name || comp.spec) routes.push({ address: path, from: file, ...comp, rule: `angular route in ${relative(appDir, file)}:${line(o)}` });
      if (p.children && ts.isArrayLiteralExpression(p.children)) {
        for (const c of p.children.elements) if (ts.isObjectLiteralExpression(c)) visit(c, path);
      }
      const kids = loadKids(p.loadChildren);
      if (!kids.spec) return;
      const child = resolveSpec(file, kids.spec, aliases2) ?? resolve2(dirname3(file), kids.spec);
      if (child) read(child, path);
      else problems.push(`${relative(appDir, file)}:${line(o)}: could not resolve loadChildren("${kids.spec}")`);
    };
    const walk2 = (n) => {
      if (ts.isObjectLiteralExpression(n) && n.properties.some((x) => x.name?.getText() === "path")) visit(n, base);
      if (ts.isCallExpression(n) && /\.for(?:Root|Child)$/.test(n.expression.getText())) {
        const arr = n.arguments[0];
        if (arr && ts.isArrayLiteralExpression(arr)) {
          for (const c of arr.elements) if (ts.isObjectLiteralExpression(c)) visit(c, base);
        }
      }
      ts.forEachChild(n, walk2);
    };
    walk2(parse(file));
  };
  for (const file of files.filter((f) => /(^|\/)(app|src\/app)\.routes\.[jt]s$|\.routes\.[jt]s$/.test(f))) read(file);
  if (!routes.length) problems.push("no Angular routes found");
  return { routes, problems };
};

// src/products/journey/node/discover/routes/expo-router.mjs
var expo_router_exports = {};
__export(expo_router_exports, {
  default: () => expo_router_default
});
import { existsSync as existsSync2, readFileSync as readFileSync2 } from "node:fs";
import { basename as basename2, dirname as dirname4, join as join4, relative as relative3, sep as sep2 } from "node:path";

// src/products/journey/node/discover/routes/folders.mjs
import { relative as relative2, sep } from "node:path";
var addressOfFolders = (root, file, { fileIsSegment = false } = {}) => {
  const parts2 = relative2(root, file).split(sep);
  const last = parts2.pop().replace(/\.\w+$/, "");
  if (fileIsSegment && last !== "index") parts2.push(last);
  if (parts2.some((p) => /^(_|@)/.test(p) || /^\(\.+\)/.test(p))) return void 0;
  const kept = parts2.filter((p) => !/^\(.*\)$/.test(p)).map((p) => p.replace(/^\[\[?\.\.\.[^\]]+\]\]?$/, "*").replace(/^\[\[([^\]=]+)(=\w+)?\]\]$/, ":$1").replace(/^\[([^\]=]+)(=\w+)?\]$/, ":$1"));
  return `/${kept.join("/")}`;
};

// src/products/journey/node/discover/routes/expo-router.mjs
var expo_router_default = (appDir) => {
  const root = ["app", "src/app"].map((d) => join4(appDir, d)).find(existsSync2);
  if (!root) return { routes: [], problems: ["no app/ or src/app/ folder"] };
  const routes = listFiles(root).filter((f) => /\.(tsx|jsx|ts|js)$/.test(f) && !/^[_+]/.test(basename2(f)) && !/\+(api|html|not-found)\.[jt]sx?$/.test(f)).map((f) => ({ address: addressOfFolders(root, f, { fileIsSegment: true }), from: f, rule: `screen file ${relative3(appDir, f)}` })).filter((r) => r.address);
  return { routes, problems: [], tabs: tabsOf(root, routes) };
};
var TAB_LAYOUT = /<(?:Tabs|NativeTabs|TabList)\b/;
var SHARED_GROUP = /^\([^)]*,[^)]*\)$/;
var tabsOf = (root, routes) => {
  const layouts = listFiles(root).filter((f) => /^_layout\.[jt]sx?$/.test(basename2(f)) && TAB_LAYOUT.test(safeRead(f)));
  return layouts.flatMap((layout) => {
    const dir = dirname4(layout);
    const under = routes.filter((r) => r.from.startsWith(dir + sep2));
    const byTab = /* @__PURE__ */ new Map();
    for (const r of under) {
      const key2 = relative3(dir, r.from).split(sep2)[0];
      if (!key2 || SHARED_GROUP.test(key2)) continue;
      (byTab.get(key2) ?? byTab.set(key2, []).get(key2)).push(r);
    }
    const tabs = [...byTab].map(([key2, list2]) => {
      const first = list2.slice().sort((a, b) => a.address.split("/").length - b.address.split("/").length || a.address.length - b.address.length)[0];
      const name = key2.replace(/^\(|\)$/g, "").replace(/\.\w+$/, "");
      return { address: first.address, title: name === "index" ? "" : name };
    });
    return tabs.length > 1 ? [{ layout: relative3(root, layout), pages: under.map((r) => r.address), tabs }] : [];
  });
};
var safeRead = (f) => {
  try {
    return readFileSync2(f, "utf8");
  } catch {
    return "";
  }
};

// src/products/journey/node/discover/routes/nextjs.mjs
var nextjs_exports = {};
__export(nextjs_exports, {
  default: () => nextjs_default
});
import { existsSync as existsSync3 } from "node:fs";
import { join as join5, relative as relative4 } from "node:path";
var nextjs_default = (appDir) => {
  const root = ["app", "src/app"].map((d) => join5(appDir, d)).find(existsSync3);
  if (!root) return { routes: [], problems: ["no app/ or src/app/ folder"] };
  const routes = listFiles(root).filter((f) => /\/page\.(tsx|jsx|ts|js)$/.test(f)).map((f) => ({ address: addressOfFolders(root, f), from: f, rule: `page file ${relative4(appDir, f)}` })).filter((r) => r.address);
  return { routes, problems: [] };
};

// src/products/journey/node/discover/routes/react-navigation.mjs
var react_navigation_exports = {};
__export(react_navigation_exports, {
  default: () => react_navigation_default
});
import { relative as relative5 } from "node:path";
var props3 = (o) => Object.fromEntries(o.properties.filter(ts.isPropertyAssignment).map((x) => [x.name.getText().replace(/^['"]|['"]$/g, ""), x.initializer]));
var lineOf2 = (n) => n.getSourceFile().getLineAndCharacterOfPosition(n.getStart()).line + 1;
var react_navigation_default = (appDir) => {
  const files = listFiles(appDir).filter((f) => /\.[jt]sx?$/.test(f) && !/\.stories\./.test(f));
  const paths = [];
  const comps = /* @__PURE__ */ new Map();
  const leaf = (screens, base, file) => {
    for (const [name, v] of Object.entries(props3(screens))) {
      const p = ts.isStringLiteralLike(v) ? { path: v } : ts.isObjectLiteralExpression(v) ? props3(v) : {};
      const own = p.path && ts.isStringLiteralLike(p.path) ? p.path.text : void 0;
      const path = [base, own].filter(Boolean).join("/");
      if (p.screens && ts.isObjectLiteralExpression(p.screens)) leaf(p.screens, own === void 0 ? base : path, file);
      else if (own !== void 0) paths.push({ name, address: `/${path}`, where: `${relative5(appDir, file)}:${lineOf2(v)}` });
    }
  };
  for (const file of files) {
    const walk2 = (n) => {
      if (ts.isPropertyAssignment(n) && n.name.getText() === "config" && ts.isObjectLiteralExpression(n.initializer)) {
        const s = props3(n.initializer).screens;
        if (s && ts.isObjectLiteralExpression(s)) leaf(s, "", file);
      }
      const open = ts.isJsxSelfClosingElement(n) ? n : ts.isJsxElement(n) ? n.openingElement : void 0;
      if (open && /\.Screen$/.test(open.tagName.getText())) {
        const a = Object.fromEntries(open.attributes.properties.filter(ts.isJsxAttribute).map((x) => [x.name.getText(), x.initializer]));
        const comp = a.component && ts.isJsxExpression(a.component) && a.component.expression;
        if (a.name && ts.isStringLiteralLike(a.name) && comp && ts.isIdentifier(comp))
          comps.set(a.name.text, { name: comp.text, from: file, where: `${relative5(appDir, file)}:${lineOf2(open)}` });
      }
      const arg = ts.isCallExpression(n) && /^create\w*Navigator$/.test(n.expression.getText()) && n.arguments[0];
      const statics = arg && ts.isObjectLiteralExpression(arg) && props3(arg).screens;
      if (statics && ts.isObjectLiteralExpression(statics))
        for (const [name, v] of Object.entries(props3(statics))) {
          const c = ts.isIdentifier(v) ? v : ts.isObjectLiteralExpression(v) ? props3(v).screen : void 0;
          if (c && ts.isIdentifier(c)) comps.set(name, { name: c.text, from: file, where: `${relative5(appDir, file)}:${lineOf2(v)}` });
        }
      ts.forEachChild(n, walk2);
    };
    walk2(parse(file));
  }
  const routes = [];
  const problems = [];
  for (const p of paths) {
    const c = comps.get(p.name);
    if (c) routes.push({ address: p.address, from: c.from, name: c.name, rule: `linking name "${p.name}" (${p.where}) -> navigator screen (${c.where})` });
    else problems.push(`${p.address}: linking name "${p.name}" has no navigator screen with a component`);
  }
  if (!paths.length) problems.push("no linking config (config.screens) found");
  return { routes, problems };
};

// src/products/journey/node/discover/routes/react-router.mjs
var react_router_exports = {};
__export(react_router_exports, {
  default: () => react_router_default
});
import { relative as relative6 } from "node:path";

// src/products/journey/node/discover/paths.mjs
var MAX_DEPTH = 12;
var unwrap = (e) => {
  while (e && (ts.isParenthesizedExpression(e) || ts.isAsExpression(e) || ts.isNonNullExpression(e) || ts.isTypeAssertionExpression?.(e) || ts.isSatisfiesExpression?.(e) || ts.isJsxExpression(e))) e = e.expression;
  return e;
};
var joinsUrl = (spec, member) => spec === "url-join" && !member || /^(node:)?path(\/posix)?$|^path-browserify$/.test(spec) && member === "join";
var joinParts = (parts2) => parts2.join("/").replace(/\/{2,}/g, "/");
var clean = (s) => s === void 0 ? void 0 : s.split(/[?#]/)[0] || "/";
var pathResolver = (appDir) => {
  const aliases2 = aliasesOf(appDir);
  const files = /* @__PURE__ */ new Map();
  const info = (file) => {
    if (files.has(file)) return files.get(file);
    let sf;
    try {
      sf = parse(file);
    } catch {
      files.set(file, void 0);
      return void 0;
    }
    const decls = /* @__PURE__ */ new Map();
    const imports = /* @__PURE__ */ new Map();
    for (const s of sf.statements) {
      if (ts.isImportDeclaration(s) && s.importClause && ts.isStringLiteral(s.moduleSpecifier)) {
        const spec = s.moduleSpecifier.text;
        if (s.importClause.name) imports.set(s.importClause.name.text, { spec, name: "default" });
        const nb = s.importClause.namedBindings;
        if (nb && ts.isNamedImports(nb)) for (const e of nb.elements) imports.set(e.name.text, { spec, name: (e.propertyName ?? e.name).text });
        if (nb && ts.isNamespaceImport(nb)) imports.set(nb.name.text, { spec, name: "*" });
      } else if (ts.isVariableStatement(s)) {
        for (const d of s.declarationList.declarations) if (ts.isIdentifier(d.name) && d.initializer) decls.set(d.name.text, d.initializer);
      } else if ((ts.isFunctionDeclaration(s) || ts.isEnumDeclaration(s)) && s.name) {
        decls.set(s.name.text, s);
      }
    }
    const out = { decls, imports };
    files.set(file, out);
    return out;
  };
  const lookup = (name, file) => {
    const i = info(file);
    if (!i) return void 0;
    if (i.decls.has(name)) return { node: i.decls.get(name), file };
    const imp = i.imports.get(name);
    if (!imp) return void 0;
    const target2 = resolveSpec(file, imp.spec, aliases2);
    if (!target2) return { spec: imp.spec };
    if (imp.name === "*") return { namespace: target2 };
    const real = imp.name === "default" ? target2 : declaringFile(target2, imp.name, aliases2) ?? target2;
    const ri = info(real);
    return ri?.decls.has(imp.name) ? { node: ri.decls.get(imp.name), file: real } : void 0;
  };
  const returnOf = (fn) => {
    if (!fn?.body) return void 0;
    if (!ts.isBlock(fn.body)) return fn.body;
    const r = fn.body.statements.find(ts.isReturnStatement);
    return r?.expression;
  };
  const memberOf = (node, file, key2, scope, depth) => {
    if (ts.isEnumDeclaration(node)) {
      const m = node.members.find((x) => x.name.getText() === key2);
      return m?.initializer ? value(m.initializer, file, scope, depth + 1) : void 0;
    }
    const obj = unwrap(node);
    if (obj && ts.isObjectLiteralExpression(obj)) {
      const p = obj.properties.find((x) => ts.isPropertyAssignment(x) && x.name.getText().replace(/^['"]|['"]$/g, "") === key2);
      return p ? value(p.initializer, file, scope, depth + 1) : void 0;
    }
    return void 0;
  };
  const value = (expr, file, scope = /* @__PURE__ */ new Map(), depth = 0) => {
    const e = unwrap(expr);
    if (!e || depth > MAX_DEPTH) return void 0;
    if (ts.isStringLiteralLike(e)) return e.text;
    if (ts.isTemplateExpression(e)) return e.head.text + e.templateSpans.map((s) => (value(s.expression, file, scope, depth + 1) ?? `:${s.expression.getText().split(".").pop()}`) + s.literal.text).join("");
    if (ts.isBinaryExpression(e) && e.operatorToken.kind === ts.SyntaxKind.PlusToken) {
      const a = value(e.left, file, scope, depth + 1);
      const b = value(e.right, file, scope, depth + 1);
      return a === void 0 && b === void 0 ? void 0 : `${a ?? ":value"}${b ?? ""}`;
    }
    if (ts.isIdentifier(e)) {
      if (scope.has(e.text)) return scope.get(e.text);
      const d = lookup(e.text, file);
      return d?.node && !ts.isFunctionDeclaration(d.node) && !ts.isEnumDeclaration(d.node) ? value(d.node, d.file, /* @__PURE__ */ new Map(), depth + 1) : void 0;
    }
    if (ts.isPropertyAccessExpression(e) || ts.isElementAccessExpression(e) && ts.isStringLiteralLike(e.argumentExpression)) {
      const key2 = ts.isPropertyAccessExpression(e) ? e.name.text : e.argumentExpression.text;
      const base = unwrap(e.expression);
      if (!ts.isIdentifier(base)) return void 0;
      const d = lookup(base.text, file);
      if (d?.namespace) {
        const real = declaringFile(d.namespace, key2, aliases2) ?? d.namespace;
        const node = info(real)?.decls.get(key2);
        return node ? value(node, real, /* @__PURE__ */ new Map(), depth + 1) : void 0;
      }
      return d?.node ? memberOf(d.node, d.file, key2, scope, depth) : void 0;
    }
    if (ts.isCallExpression(e)) {
      const callee = unwrap(e.expression);
      const args = e.arguments.map((a) => value(a, file, scope, depth + 1));
      const lib = ts.isIdentifier(callee) ? lookup(callee.text, file) : ts.isPropertyAccessExpression(callee) && ts.isIdentifier(callee.expression) ? { ...lookup(callee.expression.text, file), member: callee.name.text } : void 0;
      if (lib?.spec && joinsUrl(lib.spec, lib.member)) return joinParts(args.map((a, i) => a ?? `:${e.arguments[i].getText().replace(/\W+/g, "") || "value"}`));
      if (!ts.isIdentifier(callee)) return void 0;
      const d = lookup(callee.text, file);
      const fn = d?.node && (ts.isFunctionDeclaration(d.node) ? d.node : unwrap(d.node));
      if (!fn || !(ts.isFunctionDeclaration(fn) || ts.isArrowFunction(fn) || ts.isFunctionExpression(fn))) return void 0;
      const inner = /* @__PURE__ */ new Map();
      fn.parameters.forEach((p, i) => {
        const name = ts.isIdentifier(p.name) ? p.name.text : `value${i}`;
        const given = args[i] ?? (p.initializer && i >= args.length ? value(p.initializer, d.file, /* @__PURE__ */ new Map(), depth + 1) : void 0);
        inner.set(name, given ?? `:${name}`);
      });
      return value(returnOf(fn), d.file, inner, depth + 1);
    }
    return void 0;
  };
  return (expr, file) => {
    const e = unwrap(expr);
    const list2 = e && ts.isArrayLiteralExpression(e) ? e.elements : [e];
    return list2.map((x) => clean(value(x, file))).filter((x) => x !== void 0);
  };
};

// src/products/journey/node/discover/routes/react-router.mjs
var join6 = (base, p) => (p === void 0 ? base : p.startsWith("/") ? p : `${base.replace(/\/$/, "")}/${p}`) || "/";
var tagOf = (e) => e && (ts.isJsxSelfClosingElement(e) ? e.tagName : ts.isJsxElement(e) ? e.openingElement.tagName : void 0)?.getText();
var compOf = (e) => {
  if (!e) return void 0;
  if (ts.isJsxExpression(e) || ts.isParenthesizedExpression(e)) return compOf(e.expression);
  if (ts.isArrowFunction(e) || ts.isFunctionExpression(e)) return compOf(ts.isBlock(e.body) ? e.body.statements.find(ts.isReturnStatement)?.expression : e.body);
  return ts.isIdentifier(e) ? e.text : tagOf(e)?.split(".")[0];
};
var attrsOf = (n) => {
  const open = ts.isJsxElement(n) ? n.openingElement : ts.isJsxSelfClosingElement(n) ? n : void 0;
  return open ? Object.fromEntries(open.attributes.properties.filter(ts.isJsxAttribute).map((x) => [x.name.getText(), x.initializer ?? true])) : void 0;
};
var isRouteEl = (n) => {
  if (tagOf(n) === "Route") return true;
  const a = attrsOf(n);
  return Boolean(a && a.path && (a.component || a.element || a.Component || a.render));
};
var fieldsOf = (n) => {
  if (isRouteEl(n)) {
    const a = attrsOf(n);
    const kids2 = ts.isJsxElement(n) ? n.children.filter(isRouteEl) : [];
    const child = ts.isJsxElement(n) && !kids2.length ? n.children.find((c) => tagOf(c)) : void 0;
    return { path: a.path, index: a.index === true, comp: compOf(a.element) ?? compOf(a.Component) ?? compOf(a.component) ?? compOf(a.render) ?? compOf(child), children: kids2, how: "route element" };
  }
  const p = Object.fromEntries(n.properties.filter(ts.isPropertyAssignment).map((x) => [x.name.getText(), x.initializer]));
  const kids = p.children && ts.isArrayLiteralExpression(p.children) ? p.children.elements.filter(ts.isObjectLiteralExpression) : [];
  return { path: p.path, index: p.index?.kind === ts.SyntaxKind.TrueKeyword, comp: compOf(p.element) ?? compOf(p.Component), children: kids, how: "route object" };
};
var isRouteObj = (n) => ts.isObjectLiteralExpression(n) && n.properties.some((x) => x.name?.getText() === "path") && n.properties.some((x) => /^(element|Component|children)$/.test(x.name?.getText()));
var react_router_default = (appDir) => {
  const problems = [];
  const pathsOf2 = pathResolver(appDir);
  const where = (file, node) => `${relative6(appDir, file)}:${node.getSourceFile().getLineAndCharacterOfPosition(node.getStart()).line + 1}`;
  const read = (file, base) => {
    const out = [];
    const visit = (n, b) => {
      const f = fieldsOf(n);
      const given = f.path && f.path !== true ? pathsOf2(f.path, file) : [];
      if (f.path && !given.length) return problems.push(`${where(file, n)}: route path could not be worked out (${f.path === true ? "path" : (ts.isJsxExpression(f.path) ? f.path.expression : f.path).getText()}), skipped`);
      const childOwnsIt = f.children.some((c) => {
        const k = fieldsOf(c);
        return k.index || !k.path;
      });
      for (const p of f.index || !f.path ? [void 0] : given) {
        const path = f.index ? b : join6(b, p);
        if (f.comp && !childOwnsIt) out.push({ address: path, from: file, name: f.comp, rule: `${f.how} in ${where(file, n)}` });
        for (const c of f.children) visit(c, path);
      }
    };
    const walk2 = (n) => isRouteEl(n) || isRouteObj(n) ? visit(n, base) : ts.forEachChild(n, walk2);
    walk2(parse(file));
    return out;
  };
  const files = listFiles(appDir).filter((f) => /\.[jt]sx?$/.test(f) && !/\.(stories|test|spec)\.|[\\/]__(tests|mocks)__[\\/]/.test(f));
  const byFile = new Map(files.map((f) => [f, read(f, "/")]));
  const aliases2 = aliasesOf(appDir);
  for (const r of [...byFile.values()].flat()) {
    const imported = importsOf(r.from).get(r.name);
    const spec = imported ?? lazyImportOf(r.from, r.name)?.spec;
    const file = spec && resolveSpec(r.from, spec, aliases2);
    if (!file || file === r.from || !byFile.get(file)?.length) continue;
    if (r.address.endsWith("/*")) byFile.set(file, read(file, r.address.slice(0, -2) || "/"));
    byFile.set(r.from, byFile.get(r.from).filter((x) => x !== r));
  }
  const routes = [...byFile.values()].flat();
  if (!routes.length) problems.push("no <Route> elements or route objects found");
  return { routes, problems };
};

// src/products/journey/node/discover/routes/svelte.mjs
var svelte_exports = {};
__export(svelte_exports, {
  aliases: () => aliases,
  default: () => svelte_default
});
import { existsSync as existsSync4 } from "node:fs";
import { join as join7, relative as relative7 } from "node:path";
var aliases = (appDir) => [{ key: "$lib", targets: [join7(appDir, "src/lib")] }, { key: "$lib/*", targets: [join7(appDir, "src/lib/*")] }];
var svelte_default = (appDir) => {
  const root = join7(appDir, "src/routes");
  if (!existsSync4(root)) return { routes: [], problems: ["no src/routes/ folder"] };
  const routes = listFiles(root).filter((f) => /\/\+page\.svelte$/.test(f)).map((f) => ({ address: addressOfFolders(root, f), from: f, rule: `page component ${relative7(appDir, f)}` })).filter((r) => r.address);
  return { routes, problems: [] };
};

// src/products/journey/node/discover/routes/vue.mjs
var vue_exports = {};
__export(vue_exports, {
  default: () => vue_default
});
import { relative as relative8 } from "node:path";
var join8 = (base, p) => p.startsWith("/") ? p : `${base.replace(/\/$/, "")}/${p}`.replace(/\/$/, "") || "/";
var target = (e) => {
  if (!e) return {};
  if (ts.isIdentifier(e)) return { name: e.text };
  const body = ts.isArrowFunction(e) || ts.isFunctionExpression(e) ? e.body : void 0;
  const call = body && ts.isCallExpression(body) ? body : void 0;
  if (call?.expression.kind === ts.SyntaxKind.ImportKeyword && ts.isStringLiteralLike(call.arguments[0])) return { spec: call.arguments[0].text };
  return {};
};
var vue_default = (appDir) => {
  const routes = [];
  const problems = [];
  const visit = (o, base, file) => {
    const p = Object.fromEntries(o.properties.filter(ts.isPropertyAssignment).map((x) => [x.name.getText(), x.initializer]));
    const path = join8(base, p.path && ts.isStringLiteralLike(p.path) ? p.path.text : "");
    const line2 = o.getSourceFile().getLineAndCharacterOfPosition(o.getStart()).line + 1;
    const def = p.components && ts.isObjectLiteralExpression(p.components) ? p.components.properties.find((x) => x.name?.getText() === "default") : void 0;
    const t = target(p.component ?? def?.initializer);
    if (t.name || t.spec) routes.push({ address: path, from: file, ...t, rule: `routes array entry in ${relative8(appDir, file)}:${line2}` });
    else if (p.component || p.components) problems.push(`${path}: component at ${relative8(appDir, file)}:${line2} is not a name or a lazy import`);
    if (p.children && ts.isArrayLiteralExpression(p.children)) {
      for (const c of p.children.elements) if (ts.isObjectLiteralExpression(c)) visit(c, path, file);
    }
  };
  const has = (n, k) => n.properties.some((x) => x.name?.getText() === k);
  const isRoute = (n) => ts.isObjectLiteralExpression(n) && has(n, "path") && ["component", "components", "children"].some((k) => has(n, k));
  for (const file of listFiles(appDir).filter((f) => /\.[jt]s$/.test(f) && !/\.stories\./.test(f))) {
    const walk2 = (n) => isRoute(n) ? visit(n, "/", file) : ts.forEachChild(n, walk2);
    walk2(parse(file));
  }
  if (!routes.length) problems.push("no routes array entries ({ path, component }) found");
  return { routes, problems };
};

// src/products/journey/node/discover/discover.mjs
var READERS = { angular: angular_exports, "expo-router": expo_router_exports, nextjs: nextjs_exports, "react-navigation": react_navigation_exports, "react-router": react_router_exports, svelte: svelte_exports, vue: vue_exports };
var STACKS = [
  ["@sveltejs/kit", "svelte"],
  ["vue-router", "vue"],
  ["expo-router", "expo-router"],
  ["next", "nextjs"],
  ["@react-navigation/native", "react-navigation"],
  ["react-router-dom", "react-router"],
  ["react-router", "react-router"],
  ["@angular/router", "angular"]
];
var stackOf = (appDir) => {
  const pkg = JSON.parse(readFileSync3(join9(appDir, "package.json"), "utf8"));
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  return STACKS.find(([dep]) => dep in deps)?.[1];
};
var routeCount = (dir) => {
  try {
    const stack = stackOf(dir);
    return stack ? READERS[stack].default(dir).routes?.length ?? 0 : 0;
  } catch {
    return 0;
  }
};

// src/products/journey/node/engine/from-scan.mjs
var STORIES = /\.stories\.(m?[jt]sx?)$/;
var REASON_IDS = new Set(REASONS.map((r) => r.id).filter((id) => ["unknown-router", "no-router"].includes(id)));
var words = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/_/g, " ");
var idOf = (s, x) => s.ids?.[x] ?? `${slug(s.title)}--${slug(words(x))}`;
var nameOf = (s, x) => s.names?.[x] ?? words(x);
var storiesOfIndex = (appDir, entries) => {
  const byFile = /* @__PURE__ */ new Map();
  for (const e of entries) {
    if (e?.type !== "story" || !e.importPath || !e.exportName || !STORIES.test(e.importPath)) continue;
    const file = resolve4(appDir, e.importPath);
    const f = byFile.get(file) ?? { file, title: e.title, exports: [], ids: {}, names: {} };
    f.exports.push(e.exportName);
    f.ids[e.exportName] = e.id;
    f.names[e.exportName] = e.name;
    byFile.set(file, f);
  }
  return [...byFile.values()].sort((a, b) => byString(a.file, b.file));
};
var readStoriesFile = (appDir, file) => {
  const code = readFileSync4(file, "utf8");
  let meta = {};
  try {
    meta = metaOf(file);
  } catch {
  }
  const title = meta.title ?? /\btitle:\s*(['"`])(.*?)\1/.exec(code)?.[2] ?? relative10(appDir, file).replace(STORIES, "");
  const component = (meta.component && /^\w+$/.test(meta.component) ? meta.component : "") || (/const meta\b[\s\S]*?\bcomponent:\s*(\w+)/.exec(code)?.[1] ?? "");
  const exports = [...code.matchAll(/export\s+const\s+(\w+)/g)].map((m) => m[1]).filter((x) => x !== "__namedExportsOrder");
  const spec = component && new RegExp(`import\\s+(?:${component}\\b|\\{[^}]*\\b${component}\\b[^}]*\\})\\s+from\\s+['"]([^'"]+)['"]`).exec(code)?.[1];
  const handlers = [...code.matchAll(/\b(on[A-Z]\w*)\s*:\s*\w+\(\)/g)].map((m) => m[1]);
  return { file, title, component, exports, spec, handlers };
};

// src/products/journey/node/engine/from-code.mjs
var import_reader = __toESM(require_reader(), 1);
var { journey } = import_reader.default;
var fileLine = (at) => {
  const m = /^(.*):(\d+)$/.exec(at ?? "");
  return m ? { file: m[1], line: Number(m[2]) } : { file: at };
};
var fromCode = async (appDir, { index, storyRoot } = {}) => {
  const gaps = [];
  const storyFiles = index ? storiesOfIndex(storyRoot ?? appDir, index) : [];
  const stories = storyFiles.flatMap((f) => {
    let s = f;
    try {
      s = { ...readStoriesFile(appDir, f.file), ...f };
    } catch {
    }
    return s.exports.map((x) => story(idOf(s, x), s.title, nameOf(s, x), { component: s.component, file: relative11(appDir, s.file) }));
  });
  const res = journey(appDir, { ts });
  const addr = new Map(res.pages.map((p) => [p.name, p.paths[0]]));
  const rel = (f) => relative11(appDir, resolve5(res.root, f));
  const shown2 = new Set(stories.map((s) => s.component).filter(Boolean));
  const componentOf = (p) => {
    const own = p.name.split(" ")[0];
    const inside = shown2.has(own) ? [] : p.wraps.filter((w) => shown2.has(w));
    return inside.length === 1 ? inside[0] : own;
  };
  const routes = res.pages.flatMap((p) => p.paths.map((pattern2) => route(pattern2.startsWith("/") ? pattern2 : `/${pattern2}`, { name: p.name, component: componentOf(p), file: rel(p.file), via: "route-file" })));
  const at = (p) => p.paths[0].startsWith("/") ? p.paths[0] : `/${p.paths[0]}`;
  const moves = [], others = [];
  const sharedAt = new Map(res.shared.map((e) => [e.at, e]));
  for (const p of res.pages) for (const e of [...p.elements, ...(p.usesShared ?? []).map((a) => sharedAt.get(a)).filter(Boolean)]) {
    const { file, line: line2 } = fileLine(e.at);
    const control = { words: e.label?.includes("${") ? "" : e.label ?? "", file: rel(file), line: line2 };
    const how = e.automatic ? "redirect" : "push";
    const shell = !!e.layout;
    if (shell && !e.automatic) control.inNav = true;
    const k = e.ends.kind;
    if (k === "page") for (const t of e.ends.to) {
      const to = addr.get(t);
      if (to && t !== p.name) moves.push(move(at(p), to.startsWith("/") ? to : `/${to}`, control, { how, source: "code", file: rel(file), line: line2, ...shell ? { shell } : {} }));
    }
    else if (k === "back") moves.push(move(at(p), "(previous)", control, { how: "pop", source: "code", file: rel(file), line: line2 }));
    else if (k === "outside") others.push(outside(at(p), control));
    else if (k.startsWith("\u26A0")) gaps.push(gap("not-followed", { at: at(p), file: rel(file), line: line2, details: { words: e.label ?? "", why: e.ends.why, kind: k.slice(2) } }));
  }
  return { evidence: [...stories, ...routes, ...moves, ...others, ...gaps], routesFrom: "the page-first code reader" };
};

// src/products/journey/node/engine/join.mjs
var SCREEN_FOLDER = /^(screens?|pages?|views?)$/i;
var isMain = (s) => s.name === "Default" || /--default$/.test(s.id);
var MUST_AGREE = ["title", "component"];
var mergeStories = (stories, reasons) => {
  const byId = /* @__PURE__ */ new Map();
  const clash = /* @__PURE__ */ new Map();
  for (const s of stories) {
    const m = byId.get(s.id);
    if (!m) {
      byId.set(s.id, { ...s });
      continue;
    }
    for (const k of MUST_AGREE)
      if (m[k] && s[k] && m[k] !== s[k]) {
        const f = clash.get(s.id) ?? /* @__PURE__ */ new Map();
        f.set(k, (f.get(k) ?? /* @__PURE__ */ new Set([m[k]])).add(s[k]));
        clash.set(s.id, f);
      }
    for (const k of ["title", "name", "component", "componentFile", "file", "error"]) if (!m[k] && s[k]) m[k] = s[k];
    if (!m.signature?.length && Array.isArray(s.signature) && s.signature.length) m.signature = s.signature;
    if (s.renders === "error" || !m.renders) m.renders = s.renders ?? m.renders;
    if (s.missing) m.missing = [.../* @__PURE__ */ new Set([...m.missing ?? [], ...s.missing])];
  }
  for (const [id, fields] of clash) {
    const m = byId.get(id);
    const sorted = [...fields].sort((a, b) => byString(a[0], b[0])).map(([k, v]) => [k, [...v].sort(byString)]);
    for (const [k, v] of sorted) m[k] = v[0];
    reasons.push(reason("story-conflict", {
      at: id,
      fields: sorted.map(([k]) => k),
      values: sorted.map(([k, v]) => `${k} ${v.map((x) => `"${x}"`).join(" / ")}`).join("; "),
      used: sorted.map(([k, v]) => `${k} "${v[0]}"`).join(", ")
    }));
  }
  return [...byId.values()];
};
var groupsOf = (stories) => {
  const groups = /* @__PURE__ */ new Map();
  for (const s of stories) {
    if (!groups.has(s.title)) groups.set(s.title, { title: s.title, stories: [], component: "", componentFile: "", file: void 0 });
    const g = groups.get(s.title);
    g.stories.push(s);
    if (!g.component && s.component) g.component = s.component;
    if (!g.componentFile && s.componentFile) g.componentFile = s.componentFile;
    if (!g.file && s.file) g.file = s.file;
  }
  for (const g of groups.values()) g.main = g.stories.find(isMain) ?? g.stories[0];
  return [...groups.values()];
};
var flat = (s) => (s ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
var namedLike = (g) => Number(!!g.component && flat(lastPart(g.title)) === flat(g.component));
var best = (groups) => [...groups].sort((a, b) => namedLike(b) - namedLike(a) || Number(isMain(b.main)) - Number(isMain(a.main)) || b.stories.length - a.stories.length || byString(a.title, b.title))[0];
var join11 = ({ stories: records, routes, moves = [], seeds = [], seenAt = /* @__PURE__ */ new Set() }) => {
  const reasons = [];
  const stories = mergeStories(records, reasons);
  const groups = groupsOf(stories);
  const groupOfStory = new Map(groups.flatMap((g) => g.stories.map((s) => [s.id, g])));
  const pages = /* @__PURE__ */ new Map();
  const pageOfGroup = /* @__PURE__ */ new Map();
  const patternPage = /* @__PURE__ */ new Map();
  const pageFor = (g) => {
    if (!pageOfGroup.has(g)) {
      const page = { id: g.main.id, story: g.main.id, title: g.title, name: lastPart(g.title), component: g.component, patterns: [], states: g.stories.filter((s) => s !== g.main).map((s) => s.id) };
      pages.set(page.id, page);
      pageOfGroup.set(g, page);
    }
    return pageOfGroup.get(g);
  };
  const groupOfRoute = (r) => {
    const g = r.story ? groupOfStory.get(r.story) : void 0;
    if (g) return g;
    if (!r.component && !r.componentFile) return void 0;
    const hits = groups.filter((x) => r.component && x.component === r.component || r.componentFile && x.componentFile === r.componentFile);
    return hits.length ? best(hits) : void 0;
  };
  const byPattern = /* @__PURE__ */ new Map();
  const notFound = /* @__PURE__ */ new Map();
  for (const r of routes) {
    if (isCatchAll(r.pattern)) {
      const g = groupOfRoute(r);
      if (!notFound.has(r.pattern) || g) notFound.set(r.pattern, { pattern: r.pattern, ...g ? { story: g.main.id } : {} });
      continue;
    }
    byPattern.set(r.pattern, [...byPattern.get(r.pattern) ?? [], r]);
  }
  for (const [pattern2, list2] of [...byPattern].sort((a, b) => byString(a[0], b[0]))) {
    const found = [...new Set(list2.map(groupOfRoute).filter(Boolean))];
    const g = found.length > 1 ? best(found) : found[0];
    if (found.length > 1)
      reasons.push(reason("route-conflict", { at: pattern2, pattern: pattern2, pages: found.map((x) => x.main.id).sort(byString), page: g.main.id }));
    const r = {};
    for (const x of [...list2].sort((a, b) => byString(JSON.stringify(a), JSON.stringify(b))))
      for (const [k, v] of Object.entries(x)) if (r[k] === void 0 && v !== void 0) r[k] = v;
    if (g) {
      const page = pageFor(g);
      page.patterns.push(r.pattern);
      patternPage.set(r.pattern, page.id);
    } else {
      pages.set(r.pattern, { id: r.pattern, story: null, title: r.pattern, name: r.name ?? r.pattern, component: r.component ?? "", patterns: [r.pattern], states: [] });
      patternPage.set(r.pattern, r.pattern);
      reasons.push(reason("address-no-story", { at: r.pattern, pattern: r.pattern, component: r.component, file: r.file }));
    }
  }
  const listed = [...patternPage.keys()];
  for (const a of [...seenAt].sort(byString)) {
    if (isCatchAll(a)) {
      if (!notFound.has(a)) notFound.set(a, { pattern: a });
      continue;
    }
    if (patternPage.has(a) || listed.some((p) => fits(p, a))) continue;
    pages.set(a, { id: a, story: null, title: a, name: a, component: "", patterns: [a], states: [] });
    patternPage.set(a, a);
    reasons.push(reason("seen-no-story", { at: a, pattern: a }));
  }
  for (const [g, page] of [...pageOfGroup]) {
    if (!g.component && !g.componentFile) continue;
    const same = (x) => g.component && x.component === g.component || g.componentFile && x.componentFile === g.componentFile;
    const split = groups.filter((x) => x !== g && !pageOfGroup.has(x) && same(x));
    if (!split.length) continue;
    for (const x of split) {
      for (const s of x.stories) page.states.push(s.id);
      pageOfGroup.set(x, page);
    }
    reasons.push(reason("states-split", { at: page.id, titles: [g.title, ...split.map((x) => x.title)], component: g.component || g.componentFile, title: g.title }));
  }
  const noAddresses = !pages.size;
  if (noAddresses) {
    const screens = groups.filter((g) => folderOf(g.title).split("/").some((f) => SCREEN_FOLDER.test(f.trim())));
    if (screens.length) for (const g of screens) pageFor(g);
    else for (const m of moves) if (groupOfStory.has(m.from) && groupOfStory.has(m.to) && groupOfStory.get(m.from) !== groupOfStory.get(m.to)) pageFor(groupOfStory.get(m.to));
  }
  for (const x of seeds) if (groupOfStory.has(x)) pageFor(groupOfStory.get(x));
  const listedPatterns = [...patternPage.keys()];
  const pageOfEnd = (x) => {
    if (groupOfStory.has(x)) return pageOfGroup.get(groupOfStory.get(x))?.id;
    if (pages.has(x)) return x;
    if (typeof x === "string" && x.startsWith("/")) return patternPage.get(patternPage.has(x) ? x : listedPatterns.find((p) => fits(p, x)));
    return void 0;
  };
  for (let grew = true; grew; ) {
    grew = false;
    for (const m of moves) {
      const g = groupOfStory.get(m.to);
      if (g && !pageOfGroup.has(g) && pageOfEnd(m.from)) {
        pageFor(g);
        grew = true;
      }
    }
  }
  const routed = [...pages.values()].filter((p) => p.story && p.patterns.length);
  const folders = /* @__PURE__ */ new Map();
  for (const p of routed) folders.set(folderOf(p.title), (folders.get(folderOf(p.title)) ?? 0) + 1);
  const [folder, count] = [...folders].sort((a, b) => b[1] - a[1] || byString(a[0], b[0]))[0] ?? [];
  if (routed.length >= 3 && count * 2 > routed.length) {
    for (const p of routed)
      if (folderOf(p.title) !== folder) reasons.push(reason("page-only-component", { at: p.id, pattern: p.patterns[0], title: p.title, folder }));
  }
  for (const g of groups) if (!g.component && !g.componentFile) reasons.push(reason("story-no-component", { at: g.main.id, file: g.file }));
  for (const s of stories) if (s.renders === "error") reasons.push(reason("story-error", { at: s.id, error: s.error }));
  const pageOf = /* @__PURE__ */ new Map();
  for (const p of pages.values()) {
    if (p.story) pageOf.set(p.story, p.id);
    for (const s of p.states) pageOf.set(s, p.id);
  }
  const other = stories.filter((s) => !pageOf.has(s.id)).map((s) => s.id).sort(byString);
  const storyIds = new Set(stories.map((s) => s.id));
  const patterns = [...patternPage.keys()];
  const patternOf = (address) => patternPage.has(address) ? address : patterns.filter((p) => fits(p, address)).sort((a, b) => paramCount(a) - paramCount(b) || byString(a, b))[0];
  const resolve9 = (x) => {
    if (x === "(previous)") return { kind: "previous" };
    if (pageOf.has(x)) {
      const page = pageOf.get(x);
      return { kind: "page", page, state: pages.get(page).story === x ? void 0 : x };
    }
    if (pages.has(x)) return { kind: "page", page: x };
    if (notFound.has(x)) return { kind: "not-a-page", story: x };
    if (typeof x === "string" && x.startsWith("/")) {
      const p = patternOf(x);
      return p ? { kind: "page", page: patternPage.get(p), pattern: p } : { kind: "unknown", address: x };
    }
    const byName = [...pages.values()].filter((p) => p.name.toLowerCase() === String(x).toLowerCase());
    if (byName.length === 1) return { kind: "page", page: byName[0].id };
    return storyIds.has(x) ? { kind: "not-a-page", story: x } : { kind: "unknown", address: x };
  };
  return { pages, pageOf, resolve: resolve9, other, reasons, notFound: [...notFound.values()].sort((a, b) => byString(a.pattern, b.pattern)) };
};

// src/products/journey/node/engine/links.mjs
var display = (w) => shown(w).replace(DATA, " ").replace(/\s+/g, " ").trim();
var ROW_WORDS = 3;
var rowName = (w) => {
  const more = MORE.exec(w)?.[0] ?? "";
  const text4 = (more ? w.slice(0, -more.length) : w).trim();
  const out = [];
  for (const t of text4.split(" ").filter(Boolean)) {
    if (out.length === ROW_WORDS || out.length && /^\d/.test(t)) break;
    out.push(t);
    if (/[,.;:]$/.test(t)) break;
  }
  const name = out.join(" ").replace(/[,.;:]$/, "");
  const cut = name && name !== text4.replace(/[,.;:]$/, "");
  return [cut ? `${name}\u2026` : name, more].filter(Boolean).join(" ");
};
var controlKey = (c = {}) => norm(c.words) || norm([c.role, c.name].filter(Boolean).join(" ")) || (c.action ? `action:${c.action}` : "") || (c.file ? `@${c.file}:${c.line ?? ""}` : "(no words)");
var BACK_NAME = /^[\s←‹<]*(?:go\s+)?back\b/i;
var MORE = /\(and \d+ more\)$/;
var REPEAT_PAGES = 3;
var idsOf = (m, ck, to) => {
  const ids = [];
  const file = m.control?.file ?? m.file;
  const line2 = m.control?.line ?? m.line;
  if (file && line2) ids.push(`c:${file}:${line2}`);
  const wordless = ck.startsWith("@") || ck.startsWith("action:") || ck === "(no words)";
  if (!wordless) ids.push(`w:${ck}>${to}`);
  return ids;
};
var buildLinks = ({ moves, resolve: resolve9, pages }) => {
  const reasons = [];
  const marks = /* @__PURE__ */ new Map();
  const presence = /* @__PURE__ */ new Map();
  const raws = [];
  const firstAt = /* @__PURE__ */ new Map();
  moves.forEach((m, order) => {
    const f = resolve9(m.from);
    const t = m.how === "pop" ? { kind: "previous" } : resolve9(m.to);
    const words3 = m.control?.words ?? "";
    if (f.kind === "not-a-page" || t.kind === "not-a-page") return;
    if (f.kind !== "page") return reasons.push(reason("page-unknown", { at: m.from, from: m.from, to: m.to, words: words3 }));
    if (t.kind === "unknown") return reasons.push(reason("address-unknown", { at: f.page, address: t.address, words: words3 }));
    if (f.state && m.source !== "seen") return;
    const to = t.kind === "previous" ? "(previous)" : t.state ?? t.page;
    if (m.how === "timer") {
      const list2 = marks.get(f.page) ?? [];
      const same = list2.find((x) => x.to === to);
      if (same) {
        if (!same.sources.includes(m.source)) same.sources.push(m.source);
        if (!same.ms && m.ms) {
          same.ms = m.ms;
          same.timeKnown = true;
        }
      } else list2.push({ kind: "timer", to, ms: m.ms || null, timeKnown: !!m.ms, sources: [m.source] });
      marks.set(f.page, list2);
      return;
    }
    if (m.how === "redirect" && t.kind === "page" && t.page !== f.page)
      reasons.push(reason("redirect-on-arrival", { at: f.page, to: t.page, from: f.page }));
    if (t.kind === "page" && !firstAt.has(t.page)) firstAt.set(t.page, order);
    const ck = m.how === "redirect" ? "redirect" : controlKey(m.control);
    const set = presence.get(f.page) ?? /* @__PURE__ */ new Set();
    for (const id of idsOf(m, ck, t.page ?? to)) set.add(id);
    presence.set(f.page, set);
    if (t.kind === "page" && t.page === f.page && !f.state && !t.state) return;
    raws.push({ from: f.state ?? f.page, fromPage: f.page, to, toPage: t.page, ck, m, order });
  });
  const seenRaws = raws.filter((r) => r.m.source === "seen");
  const sameControl = (seenRaw, designRaw) => seenRaw.from === designRaw.from && (seenRaw.ck === designRaw.ck || seenRaw.ck.startsWith(designRaw.ck + " "));
  const kept = raws.filter((r) => r.m.source !== "design" || !seenRaws.some((x) => sameControl(x, r)));
  const byPair = /* @__PURE__ */ new Map();
  for (const r of kept) {
    const k = `${r.from}|${r.to}`;
    if (!byPair.has(k)) byPair.set(k, []);
    byPair.get(k).push(r);
  }
  const sourcesOf = (c) => new Set(c.map((r) => r.m.source));
  const otherSources = (a, b) => {
    const x = sourcesOf(b);
    return [...sourcesOf(a)].every((s) => !x.has(s));
  };
  const clusters = [];
  for (const list2 of byPair.values()) {
    const exact = /* @__PURE__ */ new Map();
    for (const r of list2) exact.set(r.ck, [...exact.get(r.ck) ?? [], r]);
    const local = [...exact.values()];
    for (let joined = true; joined; ) {
      joined = false;
      const fitsOf = (c) => local.filter((x) => x !== c && x.some((y) => c.some((r) => samePrefix(y.ck, r.ck))));
      for (const c of local) {
        const fits2 = fitsOf(c);
        if (fits2.length !== 1 || fitsOf(fits2[0]).length !== 1 || !otherSources(c, fits2[0])) continue;
        fits2[0].push(...c);
        local.splice(local.indexOf(c), 1);
        joined = true;
        break;
      }
    }
    const wordless = (c) => c.every((r) => r.ck.startsWith("@") || r.ck.startsWith("action:") || r.ck === "(no words)");
    const worded = local.filter((c) => !wordless(c));
    if (worded.length === 1) {
      for (const c of local.filter(wordless)) if (!c.some((r) => isData(r.m.control?.words))) {
        worded[0].push(...c);
        local.splice(local.indexOf(c), 1);
      }
    }
    const toPage = pages.get(list2[0].toPage);
    const concrete = (r) => r.m.toAddress && !hasParam(r.m.toAddress) ? r.m.toAddress : void 0;
    const rowish = (c) => c.some((r) => isData(r.m.control?.words) || concrete(r) || MORE.test(r.m.control?.words ?? ""));
    const premerged = (c) => c.some((r) => MORE.test(r.m.control?.words ?? ""));
    const rowsAll = toPage && toPage.patterns.some(hasParam) ? local.filter(rowish) : [];
    const listOf = (c) => c.map((r) => r.m.control?.list).find(Boolean) ?? (premerged(c) ? `merged:${c[0].ck}` : void 0);
    const lists = /* @__PURE__ */ new Map();
    for (const c of rowsAll) {
      const k = listOf(c);
      if (k) lists.set(k, [...lists.get(k) ?? [], c]);
    }
    const loose = rowsAll.filter((c) => !listOf(c));
    if (lists.size === 1) [...lists.values()][0].push(...loose);
    else if (!lists.size && loose.length) lists.set("", loose);
    else if (loose.length) {
      const known = [...lists.values()].sort((a, b) => Math.min(...a.flat().map((r) => r.order)) - Math.min(...b.flat().map((r) => r.order)));
      const ordered = [...loose].sort((a, b) => Math.min(...a.map((r) => r.order)) - Math.min(...b.map((r) => r.order)));
      ordered.forEach((c, i) => known[ordered.length === known.length ? i : 0].push(c));
    }
    const used = /* @__PURE__ */ new Set();
    for (const [key2, rows] of [...lists].sort((a, b) => byString(a[0], b[0]))) {
      const distinctIds = new Set(rows.flat().map(concrete).filter(Boolean));
      const anyData = rows.some((c) => c.some((r) => isData(r.m.control?.words)));
      const isList = rows.length > 1 ? anyData || distinctIds.size > 1 || rows.some(premerged) || !!key2 && !key2.startsWith("loose:") && !key2.startsWith("merged:") : rows.length === 1 && (anyData || rows.some(premerged));
      if (!isList) continue;
      clusters.push({ rows, members: rows.flat() });
      for (const c of rows) used.add(c);
    }
    for (const c of local) if (!used.has(c)) clusters.push({ members: c });
  }
  const links = clusters.map(({ rows, members }) => {
    members.sort((a, b) => a.order - b.order);
    const first = members[0];
    const seen = members.filter((r) => r.m.source === "seen");
    let words3 = display((seen[0] ?? members.find((r) => !isData(r.m.control?.words)) ?? first).m.control?.words);
    if (rows) {
      const names = [...new Set(seen.map((r) => display(r.m.control?.words)).filter(Boolean))];
      const merged2 = names.find((n) => MORE.test(n));
      if (merged2) words3 = rowName(merged2);
      else words3 = names.length ? rowName(names[0]) + (names.length > 1 ? ` (and ${names.length - 1} more)` : "") : rowName(words3);
      if (!words3) reasons.push(reason("list-no-words", { at: first.fromPage, to: first.toPage }));
    }
    if (!words3 && !rows && first.to !== "(previous)" && first.m.how !== "redirect") {
      words3 = display([...seen, ...members].map((r) => r.m.control?.name).find((n) => display(n)) ?? "");
      if (!words3) reasons.push(reason("link-no-words", { at: first.fromPage, to: first.toPage ?? first.to, where: [first.m.control?.file ?? first.m.file, first.m.control?.line ?? first.m.line].filter(Boolean).join(":") || first.m.source }));
    }
    const control = Object.assign({}, ...[...members].reverse().map((r) => r.m.control ?? {}));
    const ck = rows ? `rows:${[...new Set(members.map((r) => r.ck))].sort(byString)[0]}` : members.map((r) => r.ck).sort((a, b) => b.length - a.length || byString(a, b))[0];
    return {
      id: `${first.from}>${ck}>${first.to}`,
      from: first.from,
      to: first.to,
      fromPage: first.fromPage,
      toPage: first.toPage,
      control: { ...control, words: words3 },
      words: words3,
      kind: first.to === "(previous)" ? "back" : first.m.how === "redirect" ? "redirect" : rows ? "list" : first.to !== first.toPage ? "state" : "tap",
      how: first.m.how,
      sources: [...new Set(members.map((r) => r.m.source))].sort(byString),
      keys: [...new Set(members.map((r) => r.ck))],
      moves: members.map((r) => r.m)
    };
  });
  const byControl = /* @__PURE__ */ new Map();
  for (const l of links) for (const k of l.keys) {
    const key2 = `${l.from}|${k}`;
    if (!byControl.has(key2)) byControl.set(key2, /* @__PURE__ */ new Set());
    byControl.get(key2).add(l);
  }
  for (const [key2, set] of byControl) {
    const list2 = [...set].filter((l) => l.to !== "(previous)" && l.toPage !== l.fromPage);
    const disagree = list2.some((a) => list2.some((b) => a.to !== b.to && a.sources.some((x) => !b.sources.includes(x)) && b.sources.some((x) => !a.sources.includes(x))));
    if (new Set(list2.map((l) => l.to)).size < 2 || !disagree) continue;
    for (const l of list2) l.reason = "two-answers";
    reasons.push(reason("two-answers", { at: list2[0].from, words: list2[0].words, targets: list2.map((l) => l.to).sort(byString), sources: [...new Set(list2.flatMap((l) => l.sources))].sort(byString), key: key2 }));
  }
  const repeat = /* @__PURE__ */ new Map();
  for (const [page, ids] of presence) for (const id of ids) if (id.startsWith("w:")) repeat.set(id, (repeat.get(id) ?? /* @__PURE__ */ new Set()).add(page));
  for (const l of links) {
    const ids = l.moves.flatMap((m) => idsOf(m, controlKey(m.control), l.toPage ?? l.to));
    const onTarget = presence.get(l.toPage) ?? /* @__PURE__ */ new Set();
    const repeated = Math.max(0, ...ids.filter((id) => id.startsWith("w:")).map((id) => repeat.get(id)?.size ?? 0));
    if (l.to === "(previous)" || l.how === "pop") l.levelWhy = "back";
    else if (l.how === "redirect") l.levelWhy = "sends you on when the page opens";
    else if (l.moves.some((m) => m.control?.role === "tab")) l.levelWhy = "tab";
    else if (l.moves.some((m) => m.control?.inNav)) l.levelWhy = "inside navigation";
    else if (l.toPage === l.fromPage) l.levelWhy = void 0;
    else if (l.moves.some((m) => m.control?.persists) || ids.some((id) => onTarget.has(id))) l.levelWhy = "still on screen after the move";
    else if (repeated >= REPEAT_PAGES) l.levelWhy = `same words to the same page from ${repeated} pages`;
    l.level = l.levelWhy ? "everywhere" : "branch";
    if (l.levelWhy && l.kind === "tap") l.kind = "nav";
  }
  const backSignal = (l) => l.moves.some((m) => BACK_NAME.test(shown(m.control?.words)) || BACK_NAME.test(shown(m.control?.name)) || m.control?.back === true);
  const plainBack = links.filter((l) => l.level === "branch" && l.kind === "tap" && l.toPage && backSignal(l));
  for (const l of plainBack)
    if (links.some((x) => x !== l && x.fromPage === l.toPage && x.toPage === l.fromPage && x.to !== "(previous)" && !backSignal(x))) {
      l.level = "everywhere";
      l.levelWhy = "back to the page before";
      l.kind = "back";
    }
  for (const list2 of marks.values()) list2.sort((a, b) => byString(a.to, b.to));
  links.sort((a, b) => byString(a.id, b.id));
  const controls = /* @__PURE__ */ new Map();
  for (const r of raws) controls.set(r.fromPage, (controls.get(r.fromPage) ?? /* @__PURE__ */ new Set()).add(r.ck));
  for (const [page, ids] of presence) for (const id of ids) if (id.startsWith("w:")) controls.set(page, (controls.get(page) ?? /* @__PURE__ */ new Set()).add(id.slice(2).split(">")[0]));
  return { links, marks, reasons, controls, firstAt };
};

// src/products/journey/node/engine/journeys.mjs
var journeySlug = (t) => String(t).toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");
var MAX_STEPS = 2e4;
var shortest = (a, b) => a.split("/").filter(Boolean).length - b.split("/").filter(Boolean).length || a.length - b.length || byString(a, b);
var NAV_WHY = /^(tab|inside navigation|still on screen after the move|same words to the same page from \d+ pages)$/;
var navStarts = (pages, links, firstAt) => {
  const withLines = new Set(links.filter((l) => l.toPage && l.to !== "(previous)").map((l) => l.fromPage));
  const by = /* @__PURE__ */ new Map();
  for (const l of links) {
    if (l.level !== "everywhere" || l.kind === "back" || l.kind === "redirect" || !l.toPage || !pages.has(l.toPage) || !NAV_WHY.test(l.levelWhy ?? "")) continue;
    const x = by.get(l.toPage) ?? { from: /* @__PURE__ */ new Set(), order: firstAt.get(l.toPage) ?? Infinity, words: [] };
    x.from.add(l.fromPage);
    x.words.push(l.words);
    by.set(l.toPage, x);
  }
  const most = (page, x) => x.from.size >= 2 && (x.from.size + Number(withLines.has(page))) * 2 >= withLines.size;
  const addr = (page) => pages.get(page).patterns.slice().sort(shortest)[0];
  const nav = [...by].filter(([page, x]) => most(page, x)).sort((a, b) => (addr(a[0]) && addr(b[0]) ? shortest(addr(a[0]), addr(b[0])) : Number(!addr(a[0])) - Number(!addr(b[0]))) || a[1].order - b[1].order || byString(a[0], b[0]));
  return nav.length >= 2 ? nav.map(([page, x]) => ({ page, words: mostUsed(x.words) })) : [];
};
var menuStarts = (starts, links) => {
  const words3 = /* @__PURE__ */ new Map();
  for (const l of links) {
    if (l.kind === "back" || l.kind === "redirect" || !shown(l.words)) continue;
    const key2 = `${l.fromPage}>${l.toPage}`;
    words3.set(key2, (words3.get(key2) ?? /* @__PURE__ */ new Set()).add(shown(l.words)));
  }
  let menu = [...new Set(starts)];
  const missing2 = (p) => menu.filter((q) => q !== p && !(words3.has(`${p}>${q}`) && words3.has(`${q}>${p}`))).length;
  for (let worst; menu.length >= 3 && (worst = Math.max(...menu.map(missing2))); ) {
    const out = menu.findLast((p) => missing2(p) === worst);
    menu = menu.filter((p) => p !== out);
  }
  const sameWords = (to) => {
    const [first, ...rest] = menu.filter((p) => p !== to).map((p) => words3.get(`${p}>${to}`));
    return [...first].some((w) => rest.every((x) => x.has(w)));
  };
  return new Set(menu.length >= 3 && menu.every(sameWords) ? menu : []);
};
var mostUsed = (list2) => {
  const n = /* @__PURE__ */ new Map();
  for (const w of list2.map(shown).filter((w2) => w2 && !isData(w2) && !/\(and \d+ more\)$/.test(w2))) n.set(w, (n.get(w) ?? 0) + 1);
  return [...n].sort((a, b) => b[1] - a[1] || byString(a[0], b[0]))[0]?.[0] ?? "";
};
var titleOf = (page, links, words3 = "") => {
  if (page.story) return page.name;
  const into = mostUsed(links.filter((l) => l.toPage === page.id && l.kind !== "back" && l.kind !== "redirect").map((l) => l.words));
  const fixed = (page.patterns[0] ?? "").split("/").filter((x) => x && !/^[:[*]/.test(x)).join(" ");
  return words3 || into || fixed || "";
};
var autoStarts = (pages, forward) => {
  const routed = [...pages.values()].filter((p) => p.patterns.length);
  if (routed.length) {
    const groups = /* @__PURE__ */ new Map();
    for (const p of routed) for (const pat of p.patterns) {
      const top = topOf(pat);
      if (!groups.has(top) || shortest(pat, groups.get(top).pat) < 0) groups.set(top, { pat, page: p.id });
    }
    const seen = /* @__PURE__ */ new Set();
    return [...groups.values()].sort((a, b) => shortest(a.pat, b.pat)).filter((g) => !seen.has(g.page) && seen.add(g.page)).map((g) => g.page);
  }
  const incoming = /* @__PURE__ */ new Map();
  for (const p of pages.keys()) for (const l of forward(p)) incoming.set(l.toPage, [...incoming.get(l.toPage) ?? [], p]);
  const folders = /* @__PURE__ */ new Map();
  for (const p of pages.values()) folders.set(folderOf(p.title), [...folders.get(folderOf(p.title)) ?? [], p]);
  if (folders.size >= 2)
    return [...folders.values()].map((list2) => {
      const inFolder = (id) => (incoming.get(id) ?? []).filter((q) => list2.some((x) => x.id === q)).length;
      return [...list2].sort((a, b) => inFolder(a.id) - inFolder(b.id) || byString(a.title, b.title))[0].id;
    }).sort(byString);
  const entries = [...pages.keys()].filter((id) => !(incoming.get(id) ?? []).length).sort(byString);
  return entries.length ? entries : [...pages.keys()].sort(byString).slice(0, 1);
};
var walk = (start, otherStarts, forward) => {
  const depth = /* @__PURE__ */ new Map([[start, 0]]);
  const queue = [start];
  while (queue.length) {
    const p = queue.shift();
    for (const l of forward(p)) {
      const q = l.toPage;
      if (otherStarts.has(q) || depth.has(q)) continue;
      depth.set(q, depth.get(p) + 1);
      queue.push(q);
    }
  }
  return depth;
};
var bestOf = (list2) => [...list2].sort((a, b) => Number(a.kind === "list") - Number(b.kind === "list") || b.sources.length - a.sources.length || byString(a.id, b.id))[0];
var mainPath = (start, goal, inside, forward) => {
  for (const allowRows of [false, true]) {
    const prev = /* @__PURE__ */ new Map([[start, null]]);
    const queue = [start];
    while (queue.length && !prev.has(goal)) {
      const p = queue.shift();
      const usable = forward(p).filter((l) => (allowRows || l.kind !== "list") && inside.has(l.toPage));
      for (const l of usable) {
        if (prev.has(l.toPage)) continue;
        prev.set(l.toPage, { from: p, link: bestOf(usable.filter((x) => x.toPage === l.toPage)) });
        queue.push(l.toPage);
      }
    }
    if (prev.has(goal)) {
      const path = [];
      const linkIds = /* @__PURE__ */ new Set();
      for (let p = goal; p !== start; p = prev.get(p).from) {
        path.unshift(p);
        linkIds.add(prev.get(p).link.id);
      }
      path.unshift(start);
      return { path, linkIds, allowRows };
    }
  }
  return null;
};
var autoGoal = (start, otherStarts, forward, marks) => {
  let best2 = 0;
  let ends = /* @__PURE__ */ new Set();
  let steps = 0;
  const onPath = /* @__PURE__ */ new Set([start]);
  const dfs = (p, len) => {
    if (++steps > MAX_STEPS) return;
    let moved = false;
    for (const q of new Set(forward(p).map((l) => l.toPage))) {
      if (onPath.has(q) || otherStarts.has(q)) continue;
      moved = true;
      onPath.add(q);
      dfs(q, len + 1);
      onPath.delete(q);
    }
    if (!moved && len > 0) {
      if (len > best2) {
        best2 = len;
        ends = /* @__PURE__ */ new Set([p]);
      } else if (len === best2) ends.add(p);
    }
  };
  dfs(start, 0);
  const candidates = [...ends].sort(byString);
  if (candidates.length === 1) return { goal: candidates[0], candidates };
  const timed = candidates.filter((p) => (marks.get(p) ?? []).some((m) => m.kind === "timer"));
  if (timed.length === 1) return { goal: timed[0], candidates };
  const realEnds = candidates.filter((p) => forward(p).every((l) => otherStarts.has(l.toPage) || l.toPage === start));
  if (realEnds.length === 1) return { goal: realEnds[0], candidates };
  return { goal: null, candidates };
};
var buildJourneys = ({ pages, links, marks, resolve: resolve9, design, firstAt = /* @__PURE__ */ new Map() }) => {
  const reasons = [];
  const out = /* @__PURE__ */ new Map();
  for (const l of links) if (l.toPage && l.level !== "everywhere" && l.toPage !== l.fromPage) out.set(l.fromPage, [...out.get(l.fromPage) ?? [], l]);
  const forward = (p) => out.get(p) ?? [];
  const pageId = (x) => {
    const r = resolve9(x);
    return r.kind === "page" ? r.page : null;
  };
  let specs = (design.journeys ?? []).map((j) => {
    const start = pageId(j.start);
    if (!start) reasons.push(reason("start-not-found", { at: j.start, title: j.title, start: j.start }));
    const goal = j.goal ? pageId(j.goal) : void 0;
    if (start && j.goal && !goal) reasons.push(reason("goal-not-found", { at: start, title: j.title, goal: j.goal }));
    return { title: j.title, start, goal, goalAsked: !!j.goal, group: j.group, origin: "design" };
  }).filter((j) => j.start);
  if (!specs.length) {
    const nav = navStarts(pages, links, firstAt);
    specs = nav.length ? nav.map((x) => ({ title: titleOf(pages.get(x.page), links, x.words), start: x.page, origin: "auto", from: "navigation" })) : autoStarts(pages, forward).map((start) => ({ title: titleOf(pages.get(start), links), start, origin: "auto" }));
    if (nav.length) {
      const reached2 = new Set(specs.flatMap((x) => [...walk(x.start, /* @__PURE__ */ new Set(), forward).keys()]));
      const rest = new Map([...pages].filter(([id, p]) => !reached2.has(id) && p.story));
      if (rest.size) for (const start of autoStarts(rest, forward)) specs.push({ title: titleOf(pages.get(start), links), start, origin: "auto", from: "entry" });
    }
  }
  const starts = /* @__PURE__ */ new Map();
  const ids = /* @__PURE__ */ new Set();
  for (const s of specs) {
    const named = /[\p{L}\p{N}]/u.test(s.title ?? "");
    const base = named ? journeySlug(s.title) : `journey-${specs.indexOf(s) + 1}`;
    if (!named) s.title = `Journey ${specs.indexOf(s) + 1}`;
    let id = base;
    for (let n = 2; ids.has(id); n++) id = `${base}-${n}`;
    ids.add(id);
    s.id = id;
    if (!starts.has(s.start)) starts.set(s.start, id);
  }
  const fromMenu = specs.filter((s) => s.from === "navigation").map((s) => s.start);
  const menu = fromMenu.length ? new Set(fromMenu) : menuStarts(starts.keys(), links);
  const planned = specs.map((s) => {
    const otherStarts = new Set([...starts.keys()].filter((p) => p !== s.start));
    let goal = s.goal ?? null;
    let goalOrigin = goal ? "design" : null;
    if (!goal && !s.goalAsked) {
      const auto = autoGoal(s.start, otherStarts, forward, marks);
      if (auto.goal) {
        goal = auto.goal;
        goalOrigin = "auto";
      } else reasons.push(reason("goal-unclear", { at: s.start, title: s.title, start: s.start, candidates: auto.candidates.length ? auto.candidates : "none" }));
    }
    const inside = new Set(walk(s.start, otherStarts, forward).keys());
    const main = goal && inside.has(goal) ? mainPath(s.start, goal, inside, forward) : null;
    if (goal && !main) reasons.push(reason("goal-unclear", { at: s.start, title: s.title, start: s.start, candidates: `${goal} (not reached)` }));
    return { s, otherStarts, goal, goalOrigin, main };
  });
  const claimedBy = /* @__PURE__ */ new Map();
  for (const x of planned) for (const p of x.main?.path ?? []) if (!claimedBy.has(p)) claimedBy.set(p, x.s.id);
  const goalOf = /* @__PURE__ */ new Map();
  for (const x of planned) if (x.goal && x.goal !== x.s.start && !goalOf.has(x.goal)) goalOf.set(x.goal, x.s.id);
  const walked = planned.map(({ s, otherStarts, goal, goalOrigin, main }) => {
    const ownMain = new Set(main?.path ?? []);
    const jumpTo = new Map([...otherStarts].map((p) => [p, starts.get(p)]));
    for (const [p, j] of claimedBy) if (j !== s.id && !ownMain.has(p) && p !== s.start && !jumpTo.has(p)) jumpTo.set(p, j);
    for (const [p, j] of goalOf) if (j !== s.id && !ownMain.has(p) && p !== s.start && !jumpTo.has(p)) jumpTo.set(p, j);
    if (goal && goal !== s.start) {
      const before = new Set(walk(s.start, /* @__PURE__ */ new Set([...jumpTo.keys(), goal]), forward).keys());
      const past = [...walk(s.start, new Set(jumpTo.keys()), forward).keys()].filter((p) => p !== goal && !before.has(p));
      for (const p of past) {
        const seen = /* @__PURE__ */ new Set([p]);
        const queue = [p];
        let to;
        while (queue.length && !to) {
          for (const l of forward(queue.shift())) {
            const q = l.toPage;
            if (seen.has(q) || q === s.start || ownMain.has(q)) continue;
            seen.add(q);
            if (goalOf.has(q) && goalOf.get(q) !== s.id) {
              to = goalOf.get(q);
              break;
            }
            queue.push(q);
          }
        }
        if (to) jumpTo.set(p, to);
      }
    }
    const depth = walk(s.start, new Set(jumpTo.keys()), forward);
    return { s, goal, goalOrigin, main, jumpTo, depth, inside: new Set(depth.keys()) };
  });
  const homeOf = /* @__PURE__ */ new Map();
  for (const w of walked) if (!homeOf.has(w.s.start)) homeOf.set(w.s.start, w.s.id);
  for (const w of walked) for (const p of w.inside) if (!homeOf.has(p)) homeOf.set(p, w.s.id);
  const journeys = walked.map(({ s, goal, goalOrigin, main, jumpTo, depth, inside }) => {
    const col = new Map(depth);
    main?.path.forEach((p, i) => col.set(p, i));
    const onMain = main?.linkIds ?? /* @__PURE__ */ new Set();
    const onMainPage = new Set(main?.path ?? []);
    const walkPos = new Map([...depth.keys()].map((p, i) => [p, i]));
    const pagesOut = [...depth.keys()].sort((a, b) => col.get(a) - col.get(b) || Number(!onMainPage.has(a)) - Number(!onMainPage.has(b)) || walkPos.get(a) - walkPos.get(b)).map((id) => {
      const p = pages.get(id);
      return { id, story: p.story, col: col.get(id), states: p.states.map((x) => ({ id: x, story: x })), marks: marks.get(id) ?? [] };
    });
    const rows = /* @__PURE__ */ new Map();
    for (const p of pagesOut) {
      p.row = rows.get(p.col) ?? 0;
      rows.set(p.col, p.row + 1);
    }
    const shellFrom = /* @__PURE__ */ new Map();
    const shellKey = (l) => l.moves?.every((m) => m.shell) ? `${l.kind === "redirect" ? "redirect" : l.keys.join()}>${l.to}` : null;
    for (const p of depth.keys()) for (const l of links) if (l.fromPage === p && shellKey(l) && !shellFrom.has(shellKey(l))) shellFrom.set(shellKey(l), p);
    const own = links.filter((l) => !shellKey(l) || shellFrom.get(shellKey(l)) === l.fromPage).filter((l) => inside.has(l.fromPage) && (l.to === "(previous)" || inside.has(l.toPage) || jumpTo.has(l.toPage) || homeOf.has(l.toPage) && homeOf.get(l.toPage) !== s.id)).map((l) => {
      const isMain2 = onMain.has(l.id);
      const jump = !inside.has(l.toPage) ? jumpTo.get(l.toPage) ?? homeOf.get(l.toPage) : void 0;
      return strip({ ...l, level: isMain2 ? "main" : l.level, ...jump ? { jump } : {} });
    });
    const jumps = /* @__PURE__ */ new Map();
    for (const l of own) if (l.jump) jumps.set(l.jump, [...jumps.get(l.jump) ?? [], l.id]);
    return {
      id: s.id,
      title: s.title,
      origin: s.origin,
      ...menu.has(s.start) ? { menu: true } : {},
      start: s.start,
      goal,
      goalOrigin,
      group: s.group,
      pages: pagesOut,
      links: own,
      jumps: [...jumps].sort((a, b) => byString(a[0], b[0])).map(([to, via]) => ({ to, via: via.sort(byString) }))
    };
  });
  const groups = /* @__PURE__ */ new Map();
  const put2 = (title, id, journeyId) => {
    const key2 = id ?? slug(title);
    if (!groups.has(key2)) groups.set(key2, { id: key2, title, journeys: [] });
    if (!groups.get(key2).journeys.includes(journeyId)) groups.get(key2).journeys.push(journeyId);
  };
  const placed = /* @__PURE__ */ new Set();
  for (const g of design.groups ?? []) for (const name of g.journeys ?? []) {
    const j = journeys.find((x) => x.id === name || x.title === name);
    if (j && !placed.has(j.id)) {
      put2(g.title, g.id, j.id);
      placed.add(j.id);
    }
  }
  for (const j of journeys) if (!placed.has(j.id)) put2(j.group ?? (folderOf(pages.get(j.start).title) || "Journeys"), void 0, j.id);
  for (const j of journeys) delete j.group;
  const reached = new Set(journeys.flatMap((j) => j.pages.map((p) => p.id)));
  const notReached = [...pages.keys()].filter((id) => !reached.has(id)).sort(byString);
  for (const id of notReached) reasons.push(reason("not-reached", { at: id }));
  return { journeys, groups: [...groups.values()].sort((a, b) => byString(a.title, b.title)), notReached, reasons };
};
var strip = ({ moves, keys, fromPage, toPage, ...l }) => l;
var publicLink = strip;

// src/products/journey/node/engine/readiness.mjs
var readiness = (evidence, model) => {
  const items = model.reasons.filter((r) => isReadiness(r.id));
  const hasMoves = evidence.some((r) => r.type === "move" || r.type === "design" && r.links?.length);
  if (!hasMoves && !items.some((r) => r.id === "no-moves")) items.push(reason("no-moves"));
  const pages = Object.values(model.pages ?? {});
  const stories = new Set(evidence.filter((r) => r.type === "story").map((r) => r.id)).size;
  const add = (id, data) => {
    if (!items.some((r) => r.id === id)) items.push(reason(id, data));
  };
  if (!pages.length) add(stories ? "no-pages" : "nothing-to-draw", { stories });
  const hasAddress = evidence.some((r) => r.type === "route") || pages.some((p) => p.patterns?.length);
  if (!hasAddress) add("no-addresses", { stories });
  const links = model.links?.length ?? 0;
  if (hasMoves && pages.length && !links) add("no-links", { moves: evidence.filter((r) => r.type === "move").length });
  const broken = new Set(items.filter((r) => ["address-no-story", "seen-no-story", "story-error"].includes(r.id)).map((r) => r.at));
  const mostBroken = pages.length > 0 && broken.size * 2 > pages.length;
  const level = !hasMoves || !pages.length || !links || mostBroken ? "not-ready" : items.length ? "partly" : "ready";
  return { level, items };
};

// src/products/journey/node/engine/states.mjs
var key = ([role, name]) => `${role}\0${String(name ?? "").replace(/\s+/g, " ").trim().toLowerCase()}`;
var setOf = (sig) => new Set((Array.isArray(sig) ? sig : []).filter((x) => Array.isArray(x) && x.length >= 1).map(key));
var jaccard = (a, b) => {
  if (!a.size && !b.size) return 0;
  let both = 0;
  for (const x of a) if (b.has(x)) both++;
  return both / (a.size + b.size - both);
};
var MIN_EXPLAINED = 0.5;
var MIN_LIKE = 0.5;
var storyOfState = (seen, candidates) => {
  const s = setOf(seen.signature);
  const withSig = candidates.filter((c) => Array.isArray(c.signature) && c.signature.length);
  if (!s.size || !withSig.length) return void 0;
  const scored = withSig.map((c) => ({ id: c.id, sig: setOf(c.signature) }));
  if (Array.isArray(seen.pageSignature) && seen.pageSignature.length) {
    const page = setOf(seen.pageSignature);
    const added = [...s].filter((x) => !page.has(x));
    const removed = [...page].filter((x) => !s.has(x));
    const change = added.length + removed.length;
    if (change) {
      for (const c of scored) c.explained = (added.filter((x) => c.sig.has(x)).length + removed.filter((x) => !c.sig.has(x)).length) / change;
      for (const c of scored) c.like = jaccard(s, c.sig);
      const ranked2 = [...scored].sort((a, b) => b.explained - a.explained || b.like - a.like);
      const [best3, next2] = ranked2;
      if (best3.explained < MIN_EXPLAINED) return void 0;
      if (next2 && next2.explained === best3.explained && next2.like === best3.like) return void 0;
      return best3.id;
    }
    return candidates[0]?.id;
  }
  for (const c of scored) c.like = jaccard(s, c.sig);
  const ranked = [...scored].sort((a, b) => b.like - a.like);
  const [best2, next] = ranked;
  if (best2.like < MIN_LIKE || next && next.like === best2.like) return void 0;
  return best2.id;
};

// src/products/journey/node/engine/model.mjs
var of = (records, type) => records.filter((r) => r.type === type);
var words2 = (c) => typeof c === "string" ? c : c?.words ?? "";
var label = (c) => words2(c) || typeof c === "object" && c?.name || (typeof c === "object" && c?.role ? `a ${c.role} with no name` : "");
var buildModel = (evidence) => {
  const { ok, bad } = validate(evidence);
  const designs = of(ok, "design");
  const design = {
    journeys: designs.flatMap((d) => d.journeys ?? []),
    groups: designs.flatMap((d) => d.groups ?? []),
    links: designs.flatMap((d) => d.links ?? [])
  };
  const handlerOnly = of(ok, "move").filter((m) => !m.to);
  const moves = [
    ...of(ok, "move").filter((m) => m.to),
    ...design.links.map((l) => ({ type: "move", from: l.from, to: l.to, control: typeof l.control === "string" ? { words: l.control } : l.control ?? {}, how: "link", source: "design" }))
  ];
  const isAddress = (x) => typeof x === "string" && x.startsWith("/");
  const seenAt = new Set([
    ...moves.filter((m) => m.source === "seen" && !m.realAddresses).flatMap((m) => [m.from, m.how === "pop" ? null : m.to]),
    ...ok.filter((r) => ["dead", "state-seen", "skipped", "outside"].includes(r.type) && !r.realAddresses).map((r) => r.at)
  ].filter(isAddress));
  const seeds = design.journeys.flatMap((j2) => [j2.start, j2.goal]).filter(Boolean);
  const joined = join11({ stories: of(ok, "story"), routes: of(ok, "route"), moves, seeds, seenAt });
  const { pages, resolve: resolve9 } = joined;
  const pageAt = (x) => {
    const r = resolve9(x);
    return r.kind === "page" ? r.page : x;
  };
  const notPage = (x) => typeof x === "string" && resolve9(x).kind === "not-a-page";
  const sigOf = /* @__PURE__ */ new Map();
  for (const s of of(ok, "story")) if (Array.isArray(s.signature) && s.signature.length && !sigOf.has(s.id)) sigOf.set(s.id, s.signature);
  const tiedState = /* @__PURE__ */ new Map();
  let open = of(ok, "state-seen").filter((s) => s.signature);
  for (let progress = true; progress && open.length; ) {
    progress = false;
    const later = [];
    for (const s of open) {
      const page = pages.get(pageAt(s.at));
      if (!page?.story) continue;
      if (s.fromState && !tiedState.has(`${page.id}|${s.fromState}`)) {
        later.push(s);
        continue;
      }
      progress = true;
      const story2 = storyOfState(s, [page.story, ...page.states].map((sid) => ({ id: sid, signature: sigOf.get(sid) })));
      if (!story2) continue;
      if (s.hash && !tiedState.has(`${page.id}|${s.hash}`)) tiedState.set(`${page.id}|${s.hash}`, story2);
      const from = s.fromState ? tiedState.get(`${page.id}|${s.fromState}`) : page.story;
      if (from && from !== story2) moves.push({ type: "move", from, to: story2, control: s.control ?? {}, how: "push", source: "seen" });
    }
    open = later;
  }
  for (const [i, m] of moves.entries()) {
    const state = m.fromState && tiedState.get(`${pageAt(m.from)}|${m.fromState}`);
    if (state) moves[i] = { ...m, from: state };
  }
  const reasons = [...joined.reasons];
  const wiredBy = (m) => moves.find((c) => c.source === "code" && (c.action ?? c.control?.action) === m.action && pageAt(c.from) === pageAt(m.from));
  const unresolvedHandlers = [];
  for (const m of handlerOnly) {
    const c = m.action && wiredBy(m);
    if (!c) {
      unresolvedHandlers.push(m);
      continue;
    }
    const control = { ...c.control, ...m.control };
    moves.splice(moves.indexOf(c), 1, { ...c, control }, { ...m, to: c.to, how: c.how, control });
  }
  const built = buildLinks({ moves, resolve: resolve9, pages });
  reasons.push(...built.reasons);
  const hasControl = (page, c) => built.controls.get(page)?.has(controlKey(c)) || built.links.some((l) => l.fromPage === page && l.keys.includes(controlKey(c)));
  for (const m of unresolvedHandlers)
    if (!notPage(m.from) && !hasControl(pageAt(m.from), m.control)) reasons.push(reason("handler-only", { at: pageAt(m.from), words: words2(m.control), action: m.action }));
  const outsideMarks = /* @__PURE__ */ new Map();
  for (const o of of(ok, "outside")) {
    const at = pageAt(o.at);
    if (!pages.has(at)) continue;
    const list2 = outsideMarks.get(at) ?? [];
    const mark = { kind: "outside", words: label(o.control), ...o.to ? { to: o.to } : {}, ...o.newTab ? { newTab: true } : {} };
    if (!list2.some((x) => x.words === mark.words && x.to === mark.to && !!x.newTab === !!mark.newTab)) list2.push(mark);
    outsideMarks.set(at, list2);
  }
  const pointsHere = (page, c) => {
    const k = controlKey(c);
    return built.links.some((l) => l.toPage === page && l.fromPage !== page && l.to !== "(previous)" && l.keys.some((x) => x === k));
  };
  const wentOutside = (page, c) => (outsideMarks.get(page) ?? []).some((x) => x.words === label(c));
  for (const [page, list2] of outsideMarks)
    built.marks.set(page, [...built.marks.get(page) ?? [], ...list2.sort((a, b) => byString(a.words, b.words) || byString(a.to ?? "", b.to ?? ""))]);
  for (const d of of(ok, "dead")) if (!notPage(d.at) && !hasControl(pageAt(d.at), d.control) && !wentOutside(pageAt(d.at), d.control) && !pointsHere(pageAt(d.at), d.control)) reasons.push(reason("pressed-nothing", { at: pageAt(d.at), words: label(d.control) }));
  for (const s of of(ok, "skipped")) {
    if (notPage(s.at) || hasControl(pageAt(s.at), s.control)) continue;
    if (s.word) reasons.push(reason("not-pressed", { at: pageAt(s.at), words: label(s.control), word: s.word }));
    else reasons.push(reason("could-not-press", { at: pageAt(s.at), words: label(s.control), role: s.control?.role, name: s.control?.name, why: String(s.why ?? "").replace(/\.+$/, "") }));
  }
  const READY = { "clickable-box-no-role": "no-role-or-name", "clickable-box-no-role-or-name": "no-role-or-name", "control-no-name": "control-no-name" };
  for (const r of of(ok, "readiness")) {
    const id = READY[r.problem] ?? "source-noted";
    const tag = String(r.where ?? "").split(/[.#\s]/)[0] || "element";
    reasons.push({ ...reason(id, { at: pageAt(r.at), tag, where: r.where, signals: r.signals, problem: r.problem, detail: r.detail, alsoName: r.problem === "clickable-box-no-role-or-name" ? " and no name" : "" }), key: `${id}|${pageAt(r.at)}|${tag}` });
  }
  const seenStates = /* @__PURE__ */ new Map();
  for (const s of of(ok, "state-seen")) if (!notPage(s.at)) seenStates.set(pageAt(s.at), [...seenStates.get(pageAt(s.at)) ?? [], { control: s.control, change: s.change, hash: s.hash }]);
  const hasLinkFrom = (page) => built.links.some((l) => l.fromPage === page);
  for (const g of of(ok, "gap")) {
    const at = g.at ? pageAt(g.at) : void 0;
    if (g.reason === "story-buttons-off" && at && hasLinkFrom(at)) continue;
    if (at && notPage(at) && !isReadiness(g.reason)) continue;
    const r = reason(g.reason, { ...g.details, at, file: g.file, line: g.line });
    reasons.push(g.reason === "no-role-or-name" ? { ...r, key: `${g.reason}|${at}|${g.details?.tag ?? "?"}` } : r);
  }
  for (const b of bad) reasons.push(reason("bad-record", { problems: b.problems, record: JSON.stringify(b.record).slice(0, 200) }));
  const j = buildJourneys({ pages, links: built.links, marks: built.marks, resolve: resolve9, design, firstAt: built.firstAt });
  reasons.push(...j.reasons);
  const unique = /* @__PURE__ */ new Map();
  for (const r of reasons) {
    const k = r.key ?? `${r.id}|${r.at}|${r.agent}`;
    if (!unique.has(k)) unique.set(k, r);
  }
  for (const r of unique.values()) delete r.key;
  const sortedReasons = [...unique.values()].sort((a, b) => byString(a.id, b.id) || byString(String(a.at), String(b.at)) || byString(a.agent, b.agent));
  const pagesOut = Object.fromEntries([...pages.values()].sort((a, b) => byString(a.id, b.id)).map((p) => [p.id, { ...p, states: [...p.states].sort(byString), ...seenStates.has(p.id) ? { seen: seenStates.get(p.id) } : {} }]));
  const model = {
    groups: j.groups,
    journeys: j.journeys,
    notReached: j.notReached,
    reasons: sortedReasons,
    // additions to ENGINE.md §2: every page and every link in one place (the map's index and the grading use them)
    pages: pagesOut,
    links: built.links.map(publicLink),
    otherStories: joined.other,
    // a catch-all address ('*', '/*'): a "not found" note, never a page or a journey
    notFound: joined.notFound
  };
  const ready = readiness(ok, model);
  for (const r of ready.items) if (!model.reasons.some((x) => x.id === r.id && x.at === r.at)) model.reasons.push(r);
  return { readiness: ready, ...model };
};

// src/products/journey/node/pictures.mjs
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync as existsSync7, mkdirSync, readdirSync as readdirSync2, readFileSync as readFileSync5, rmSync, statSync as statSync3, writeFileSync } from "node:fs";
import { createRequire as createRequire2 } from "node:module";
import { cpus, homedir } from "node:os";
import { dirname as dirname7, join as join12, relative as relative12 } from "node:path";
import { promisify } from "node:util";

// src/products/journey/shared.ts
var EVT_REQUEST = "design-kit/journey/request";
var EVT_MODEL = "design-kit/journey/model";
var EVT_PIC_ASK = "design-kit/journey/pictures/ask";
var EVT_PIC = "design-kit/journey/pictures/one";
var picKey = (s) => `${s.id}|${s.w}x${s.h}|${s.globals}`;
var EVT_LAYOUT_GET = "design-kit/journey/layout/get";
var EVT_LAYOUT_SAVE = "design-kit/journey/layout/save";
var EVT_LAYOUT = "design-kit/journey/layout/answer";
var PUBLISHED_DIR = "design-kit-journeys";

// src/products/journey/node/pictures.mjs
var AT_ONCE = Math.max(2, Math.min(4, Math.floor(cpus().length / 4)));
var IDLE_MS = 5 * 60 * 1e3;
var ID_RE = /^[^\s/\\?#&%]{1,300}--[^\s/\\?#&%]{1,300}$/u;
var GLOBALS_RE = /^[A-Za-z0-9_.:;!#\- ]{0,2000}$/;
var validSpec = (s) => !!s && typeof s.id === "string" && ID_RE.test(s.id) && Number.isInteger(s.w) && Number.isInteger(s.h) && s.w >= 200 && s.w <= 4e3 && s.h >= 200 && s.h <= 4e3 && typeof s.globals === "string" && GLOBALS_RE.test(s.globals);
var findDriver = (root) => {
  for (const from of [join12(root, "package.json")])
    for (const name of ["playwright", "playwright-core"])
      try {
        return createRequire2(from)(name).chromium;
      } catch {
      }
  return null;
};
var installedShell = () => {
  const dirs = [
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    join12(homedir(), "Library/Caches/ms-playwright"),
    join12(homedir(), ".cache/ms-playwright"),
    process.env.LOCALAPPDATA && join12(process.env.LOCALAPPDATA, "ms-playwright")
  ].filter((d) => !!d && existsSync7(d));
  for (const d of dirs)
    for (const v of readdirSync2(d).filter((x) => x.startsWith("chromium_headless_shell-")).sort().reverse())
      for (const p of readdirSync2(join12(d, v))) {
        const exe = join12(d, v, p, process.platform === "win32" ? "chrome-headless-shell.exe" : "chrome-headless-shell");
        if (existsSync7(exe))
          return exe;
      }
  return void 0;
};
var openBrowser = async (chromium) => {
  try {
    return await chromium.launch();
  } catch {
    const exe = installedShell();
    try {
      if (exe)
        return await chromium.launch({ executablePath: exe });
    } catch {
    }
    return chromium.launch({ channel: "chrome" });
  }
};
var frameUrl = (base, s) => `${base}iframe.html?id=${encodeURIComponent(s.id)}&viewMode=story&globals=${encodeURIComponent(`${s.globals ? `${s.globals};` : ""}a11y.manual:!true;clickThrough:off`)}`;
var capture = async (browser, base, s) => {
  const page = await browser.newPage({ viewport: { width: s.w, height: s.h } });
  const urls = /* @__PURE__ */ new Set();
  page.on("request", (r) => r.url().startsWith(base) && urls.add(r.url()));
  try {
    await page.goto(frameUrl(base, s), { waitUntil: "load", timeout: 9e4 });
    await page.waitForFunction(() => (document.getElementById("storybook-root")?.childElementCount ?? 0) > 0, null, { timeout: 6e4 });
    await page.evaluate(() => new Promise((done) => {
      let quiet;
      const end = () => {
        observer.disconnect();
        done();
      };
      const settle = () => {
        clearTimeout(quiet);
        quiet = setTimeout(end, 600);
      };
      const observer = new MutationObserver(settle);
      observer.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
      void document.fonts.ready.then(settle);
      setTimeout(end, 8e3);
    }));
    const els = await page.evaluate(() => {
      const sel = 'a, button, [role="button"], [role="link"], [role="tab"], [role="menuitem"], input[type="submit"], input[type="button"], summary';
      const norm2 = (t) => (t ?? "").replace(/\s+/g, " ").trim().toLowerCase();
      return Array.from(document.querySelectorAll(sel)).slice(0, 300).flatMap((el) => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return [];
        return [{
          x: Math.round(r.x),
          y: Math.round(r.y),
          w: Math.round(r.width),
          h: Math.round(r.height),
          names: [norm2(el.getAttribute("aria-label")), norm2(el.getAttribute("title")), norm2(el.textContent).slice(0, 120), norm2(el.closest("[data-testid]")?.getAttribute("data-testid"))].filter(Boolean),
          href: el.getAttribute("href") ?? void 0
        }];
      });
    });
    const jpeg = await page.screenshot({ type: "jpeg", quality: 82 });
    const issues = await page.evaluate(async () => {
      const late = new Promise((done) => setTimeout(() => done([]), 1e4));
      const lists = await Promise.all((globalThis.__designKitIssues ?? []).map((check) => Promise.race([check().catch(() => []), late])));
      const kinds = {};
      for (const kind of lists.flat()) kinds[kind] = (kinds[kind] ?? 0) + 1;
      return kinds;
    });
    return { jpeg, els, issues, urls: [...urls] };
  } finally {
    await page.close();
  }
};
var filesLoaded = (urls, root) => {
  const files = /* @__PURE__ */ new Set();
  let code = false;
  for (const u of urls) {
    const p = decodeURIComponent(new URL(u).pathname);
    if (p.includes("/node_modules/") || p.includes("virtual:") || p.startsWith("/@") && !p.startsWith("/@fs/"))
      continue;
    const file = p.startsWith("/@fs/") ? p.slice(4).replace(/^\/(?=[A-Za-z]:)/, "") : join12(root, p);
    const source = /\.(tsx?|jsx|vue|svelte)$/.test(p);
    if (statSync3(file, { throwIfNoEntry: false })?.isFile()) {
      files.add(file);
      code ||= source;
    } else if (source)
      return null;
  }
  return code ? [...files].sort() : null;
};
var sharedFiles = (root, configDir) => {
  const out = [join12(root, "package.json")];
  for (let dir = root; ; dir = dirname7(dir)) {
    const locks = ["pnpm-lock.yaml", "package-lock.json", "yarn.lock", "bun.lock"].map((f) => join12(dir, f)).filter((f) => existsSync7(f));
    out.push(...locks);
    if (locks.length || dirname7(dir) === dir)
      break;
  }
  if (configDir && existsSync7(configDir))
    out.push(...readdirSync2(configDir).filter((f) => /^(main\.|preview-)/.test(f)).map((f) => join12(configDir, f)));
  return out;
};
var sha = (x) => createHash("sha1").update(x).digest("hex").slice(0, 16);
var fileVersions = () => {
  const seen = /* @__PURE__ */ new Map();
  const one = (f) => {
    const was = seen.get(f);
    if (was && Date.now() - was.at < 3e3)
      return was.hash;
    const st = statSync3(f, { throwIfNoEntry: false });
    const same = was && st && was.time === st.mtimeMs && was.size === st.size;
    const hash = same ? was.hash : st ? sha(readFileSync5(f)) : "gone";
    seen.set(f, { at: Date.now(), time: st?.mtimeMs, size: st?.size, hash });
    return hash;
  };
  return (files) => sha(files.map(one).join());
};
var execFileP = promisify(execFile);
var FILES = [":/", ":(top,exclude,glob)**/design/edits/**", ":(top,exclude,glob)**/design/journeys*.stories.js", ":(top,exclude,glob)**/*.log"];
var codeVersion = async (root) => {
  const git = async (...args) => (await execFileP("git", ["-C", root, ...args], { maxBuffer: 1 << 28 })).stdout;
  try {
    const untracked = await git("ls-files", "--others", "--exclude-standard", "-z", "--", ...FILES);
    const stats = untracked.split("\0").filter(Boolean).map((f) => {
      const st = statSync3(join12(root, f), { throwIfNoEntry: false });
      return `${f}:${st?.size}:${st?.mtimeMs}`;
    }).join("|");
    return createHash("sha1").update(await git("ls-files", "-s", "--", ...FILES)).update(await git("diff", "--no-ext-diff", "--", ...FILES)).update(stats).digest("hex").slice(0, 16);
  } catch {
    return "no-git";
  }
};
var KEEP_DAYS = 30;
var dropOldPictures = (dir, now = Date.now()) => {
  let names;
  try {
    names = readdirSync2(dir);
  } catch {
    return 0;
  }
  let n = 0;
  for (const f of names) {
    try {
      const p = join12(dir, f);
      if (now - statSync3(p).mtimeMs > KEEP_DAYS * 864e5) {
        rmSync(p, { force: true });
        n++;
      }
    } catch {
    }
  }
  return n;
};
var configOf = (root, configDir) => configDir ? relative12(root, configDir) || "." : void 0;
var initPictures = (channel, { root, port, configDir }) => {
  const dir = join12(root, "node_modules/.cache/design-kit/pictures");
  dropOldPictures(dir);
  const fileOf2 = (s) => join12(dir, createHash("sha1").update(picKey(s)).digest("hex").slice(0, 24));
  let chromium;
  let browser = null;
  let idle;
  let base = port ? `http://localhost:${port}/` : "";
  let version = { v: "", at: 0, p: null };
  const currentVersion = () => {
    if (!version.p && Date.now() - version.at > 4e3)
      version.p = codeVersion(root).then((v) => {
        version = { v, at: Date.now(), p: null };
        return v;
      });
    return version.p ?? Promise.resolve(version.v);
  };
  const versionOf = fileVersions();
  const failed = /* @__PURE__ */ new Map();
  const queue = [];
  const busy = /* @__PURE__ */ new Set();
  const again = /* @__PURE__ */ new Set();
  const send = (a) => channel.emit(EVT_PIC, a);
  const told = /* @__PURE__ */ new Map();
  const tell = (s, state, a) => {
    told.set(picKey(s), state);
    send({ ...s, ...a });
  };
  const metas = /* @__PURE__ */ new Map();
  const metaOf2 = (s) => {
    const key2 = picKey(s);
    if (!metas.has(key2))
      try {
        const { ver, files, kinds } = JSON.parse(readFileSync5(`${fileOf2(s)}.json`, "utf8"));
        metas.set(key2, kinds && existsSync7(`${fileOf2(s)}.jpg`) ? { ver, files } : null);
      } catch {
        metas.set(key2, null);
      }
    return metas.get(key2);
  };
  const diskAnswer = (s, stale) => {
    const d = fromDisk(s);
    return d ? { img: d.img, els: d.els, issues: d.issues, stale } : {};
  };
  const fromDisk = (s) => {
    const f = fileOf2(s);
    if (!existsSync7(`${f}.jpg`))
      return null;
    try {
      const meta = JSON.parse(readFileSync5(`${f}.json`, "utf8"));
      return { img: `data:image/jpeg;base64,${readFileSync5(`${f}.jpg`).toString("base64")}`, ver: meta.ver, els: meta.els ?? [], issues: meta.kinds };
    } catch {
      return null;
    }
  };
  const pump = () => {
    clearTimeout(idle);
    while (busy.size < AT_ONCE && queue.length) {
      const s = queue.shift();
      const key2 = picKey(s);
      busy.add(key2);
      void (async () => {
        const code = await currentVersion();
        const began = Date.now();
        try {
          if (!browser) {
            const opening = browser = openBrowser(chromium);
            void opening.then((x) => x.on("disconnected", () => browser === opening && (browser = null))).catch(() => void 0);
          }
          const { jpeg, els, issues, urls } = await capture(await browser, base, s);
          const loaded = filesLoaded(urls, root);
          const files = loaded && [...loaded, ...sharedFiles(root, configDir)];
          const late = files?.some((f2) => (statSync3(f2, { throwIfNoEntry: false })?.mtimeMs ?? 0) > began);
          const ver = late ? "late" : files ? versionOf(files) : code;
          mkdirSync(dir, { recursive: true });
          const f = fileOf2(s);
          writeFileSync(`${f}.jpg`, jpeg);
          writeFileSync(`${f}.json`, JSON.stringify({ ...s, ver, files, at: (/* @__PURE__ */ new Date()).toISOString(), config: configOf(root, configDir), els, kinds: issues }));
          metas.set(key2, { ver, files });
          failed.delete(key2);
          told.set(key2, `fresh:${ver}`);
          send({ ...s, img: `data:image/jpeg;base64,${jpeg.toString("base64")}`, els, issues });
        } catch (e) {
          failed.set(key2, code);
          told.set(key2, `failed:${code}`);
          const b = browser;
          if (String(e).includes("launch") || !b || !await b.then((x) => x.isConnected?.() ?? true).catch(() => false))
            browser = null;
          send({ ...s, ...fromDisk(s) ? { img: fromDisk(s).img, stale: true } : {}, failed: true });
        } finally {
          busy.delete(key2);
          if (again.delete(key2))
            want(s, 0);
          pump();
        }
      })();
    }
    if (!busy.size && !queue.length)
      idle = setTimeout(() => {
        const b = browser;
        browser = null;
        void b?.then((x) => x.close()).catch(() => void 0);
      }, IDLE_MS);
  };
  const want = (s, i) => {
    const key2 = picKey(s);
    if (busy.has(key2))
      return;
    const at = queue.findIndex((q) => picKey(q) === key2);
    if (at >= 0)
      queue.splice(at, 1);
    queue.splice(Math.min(i, queue.length), 0, s);
  };
  channel.on(EVT_PIC_ASK, async (data) => {
    const ask = data ?? {};
    if (!port && typeof ask.base === "string" && /^http:\/\/(localhost|127\.0\.0\.1|\[::1\]):\d+\/$/.test(ask.base))
      base = ask.base;
    chromium ??= findDriver(root);
    const specs = (Array.isArray(ask.specs) ? ask.specs : []).filter(validSpec).slice(0, 400);
    if (!chromium || !base) {
      for (const s of specs)
        send({ ...s, noBrowser: true });
      return;
    }
    const code = await currentVersion();
    let n = 0;
    for (const s of specs) {
      const key2 = picKey(s);
      const retake = ask.retake === true || ask.retake === s.id;
      const pending = busy.has(key2) || queue.some((q) => picKey(q) === key2);
      const meta = metaOf2(s);
      const ver = meta?.files ? versionOf(meta.files) : code;
      const fresh = meta?.ver === ver && !retake && !pending;
      const gaveUp = !retake && !pending && failed.get(key2) === code;
      const state = fresh ? `fresh:${ver}` : gaveUp ? `failed:${code}` : `taking:${ver}`;
      const quiet = !ask.all && told.get(key2) === state;
      if (fresh || gaveUp) {
        if (!quiet) tell(s, state, { ...diskAnswer(s, !fresh), ...gaveUp ? { failed: true } : {} });
        continue;
      }
      if (!quiet) tell(s, state, { ...diskAnswer(s, true), taking: true });
      if (!busy.has(key2)) want(s, n++);
      else if (retake) again.add(key2);
    }
    pump();
  });
};

// src/products/journey/node/layout-file.mjs
import { lstatSync, mkdirSync as mkdirSync2, readFileSync as readFileSync6, renameSync, rmSync as rmSync2, writeFileSync as writeFileSync2 } from "node:fs";
import { dirname as dirname8, join as join13, relative as relative13, resolve as resolve6, sep as sep3 } from "node:path";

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
  const frames = record(src.frames);
  for (const id of Object.keys(frames).sort()) {
    const f = record(frames[id]);
    const dx = whole(f.dx);
    const dy = whole(f.dy);
    if (dx || dy) out.frames[id] = { dx, dy };
  }
  const links = record(src.links);
  for (const key2 of Object.keys(links).sort()) {
    const v = whole(links[key2]);
    if (v) out.links[key2] = v;
  }
  const routes = record(src.routes);
  for (const key2 of Object.keys(routes).sort()) {
    const v = routes[key2];
    if (typeof v !== "string" || !/^[HV]{1,40}:\d{1,3}$/.test(v)) continue;
    if (Object.keys(out.links).some((k) => k === key2 || k.startsWith(`${key2}#`))) (out.routes ??= {})[key2] = v;
  }
  return out;
};
var isEmptyLayout = (l) => !Object.keys(l.frames).length && !Object.keys(l.links).length;
var layoutProblem = (l) => {
  const keys = [...Object.keys(l.frames), ...Object.keys(l.links), ...Object.keys(l.routes ?? {})];
  if (keys.length > LAYOUT_LIMITS.entries) return `A layout can hold ${LAYOUT_LIMITS.entries} moves at most.`;
  if (keys.some((k) => !k || k.length > LAYOUT_LIMITS.keyLength)) return "A layout key is empty or too long.";
  return "";
};
var layoutText = (l) => `${JSON.stringify(normaliseLayout(l), null, 2)}
`;
var LAYOUT_DIR = "design/edits/layout";
var safeId = (id) => id.normalize("NFC").replace(/[^\p{L}\p{M}\p{N}._-]/gu, "-").replace(/^\.+/, "").slice(0, 120);
var layoutFileOf = (journey2) => {
  const id = journey2.normalize("NFC");
  const safe = safeId(id) || "unnamed";
  if (safe === id) return `${LAYOUT_DIR}/journey-${safe}.json`;
  let n = 0;
  for (const c of id) n = Math.imul(n, 31) + (c.codePointAt(0) ?? 0) >>> 0;
  return `${LAYOUT_DIR}/journey-${safe.slice(0, 100)}-${n.toString(36)}.json`;
};

// src/products/journey/node/layout-file.mjs
var MAX_BYTES = 512 * 1024;
var isLink = (p) => {
  try {
    return lstatSync(p).isSymbolicLink();
  } catch {
    return false;
  }
};
var layoutPathOf = (root, journey2) => {
  if (typeof journey2 !== "string" || !journey2.trim() || journey2.length > 200) return null;
  const base = resolve6(root);
  const file = resolve6(base, layoutFileOf(journey2));
  const dir = resolve6(base, LAYOUT_DIR);
  if (dirname8(file) !== dir || relative13(base, file).startsWith("..") || !file.startsWith(dir + sep3)) return null;
  let p = base;
  for (const part of relative13(base, file).split(sep3)) {
    p = join13(p, part);
    if (isLink(p)) return null;
  }
  return file;
};
var readLayout = (root, journey2) => {
  const file = layoutPathOf(root, journey2);
  if (!file) return { ok: false, error: "This journey id cannot have a layout file.", layout: emptyLayout() };
  const rel = relative13(resolve6(root), file);
  let text4;
  try {
    text4 = readFileSync6(file, "utf8");
  } catch (e) {
    if (e?.code === "ENOENT") return { ok: true, layout: emptyLayout(), file: rel };
    return { ok: false, error: `The layout file could not be read (${rel}).`, layout: emptyLayout() };
  }
  if (text4.length > MAX_BYTES) return { ok: false, error: "The layout file is too big to read.", layout: emptyLayout() };
  try {
    return { ok: true, layout: normaliseLayout(JSON.parse(text4 || "{}")), file: rel };
  } catch {
    return { ok: false, error: `The layout file is broken (${rel}). Fix or delete it to edit this journey again.`, layout: emptyLayout() };
  }
};
var merged = (base, mine, disk) => {
  const out = { frames: {}, links: {}, routes: {} };
  for (const part of Object.keys(out))
    for (const key2 of /* @__PURE__ */ new Set([...Object.keys(mine[part] ?? {}), ...Object.keys(disk[part] ?? {})])) {
      const [b, m, d] = [base, mine, disk].map((l) => l[part]?.[key2]);
      const value = JSON.stringify(m) === JSON.stringify(b) ? d : m;
      if (value !== void 0) out[part][key2] = value;
    }
  return normaliseLayout(out);
};
var writeLayout = (root, journey2, raw, base) => {
  const file = layoutPathOf(root, journey2);
  if (!file) return { ok: false, error: "This journey id cannot have a layout file." };
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { ok: false, error: "The layout must be an object." };
  const now = readLayout(root, journey2);
  if (!now.ok) return { ok: false, error: now.error };
  const layout = base ? merged(normaliseLayout(base), normaliseLayout(raw), now.layout) : normaliseLayout(raw);
  const problem = layoutProblem(layout);
  if (problem) return { ok: false, error: problem };
  const rel = relative13(resolve6(root), file);
  try {
    if (isEmptyLayout(layout)) {
      rmSync2(file, { force: true });
      return { ok: true, file: rel, layout };
    }
    const text4 = layoutText(layout);
    if (text4.length > MAX_BYTES) return { ok: false, error: "The layout is too big to save." };
    mkdirSync2(dirname8(file), { recursive: true });
    if (layoutPathOf(root, journey2) !== file) return { ok: false, error: "The layout folder is not a plain folder." };
    const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
    writeFileSync2(tmp, text4, { flag: "wx" });
    renameSync(tmp, file);
    return { ok: true, file: rel, layout };
  } catch (e) {
    return { ok: false, error: `The layout was not saved: ${String(e?.message ?? e).split("\n")[0]}` };
  }
};
var initLayout = (channel, { root }) => {
  const answer = (req, res) => channel.emit(EVT_LAYOUT, { journey: req?.journey, n: req?.n, ...res });
  channel.on(EVT_LAYOUT_GET, (req) => answer(req, readLayout(root, req?.journey)));
  channel.on(EVT_LAYOUT_SAVE, (req) => answer(req, writeLayout(root, req?.journey, req?.layout, req?.base)));
};

// src/products/journey/node/written.mjs
import { existsSync as existsSync8, readdirSync as readdirSync3, readFileSync as readFileSync7, watch } from "node:fs";
import { join as join14 } from "node:path";
var WRITTEN_DIR = "design/journeys";
var list = (x) => Array.isArray(x) ? x.filter((y) => y && typeof y === "object") : [];
var text3 = (x) => typeof x === "string" && x.trim() ? x.trim() : void 0;
var journeyOf = (id, file, known) => {
  const at = (x) => `${id}/${x}`;
  const pages = {};
  const parent = /* @__PURE__ */ new Map();
  const own = (s, i) => {
    const id2 = at(text3(s.id) ?? text3(s.story) ?? `step-${i}`);
    let free = id2;
    for (let k = 2; pages[free]; k++) free = `${id2}~${k}`;
    return free;
  };
  let n = 0;
  const pageOf = (s) => {
    const page = own(s, ++n);
    const missing2 = text3(s.story) && known && !known.has(s.story);
    const story2 = missing2 ? void 0 : text3(s.story);
    const opens = text3(s.opens);
    const situations = Array.isArray(s.situations) ? s.situations.map(text3).filter(Boolean) : [];
    const more = { story: story2, name: text3(s.name), tag: text3(s.tag), note: text3(s.note), kind: text3(s.kind), ...opens ? { opens } : {}, ...situations.length ? { situations } : {} };
    pages[page] = { id: page, ...more, states: [] };
    return { id: page, ...more, ...story2 ? {} : { card: missing2 ? "Story not found" : more.kind ?? (opens ? "Another map" : "No screen yet") }, marks: [] };
  };
  const step = (s) => {
    const p = pageOf(s);
    return {
      ...p,
      states: list(s.states).map((x) => {
        const st = pageOf(x);
        parent.set(st.id, p.id);
        pages[p.id].states.push(st.id);
        return st;
      })
    };
  };
  const stages = list(file.stages).map((s) => ({ title: text3(s.title) ?? "Stage", steps: list(s.steps).map(step) }));
  const steps = [...stages.flatMap((s) => s.steps), ...list(file.steps).map(step)].map((p, i) => ({ ...p, col: i }));
  const written = file.links ? list(file.links).map((l) => ({ ...l, from: at(l.from), to: at(l.to) })) : steps.slice(1).map((p, i) => ({ from: steps[i].id, to: p.id }));
  const links = written.filter((l) => pages[l.from] && pages[l.to]).map((l, i) => ({ id: `${id}-${i}`, from: l.from, to: l.to, words: text3(l.words) ?? "", button: text3(l.button), kind: text3(l.words) ? "link" : "next", level: "branch", sources: ["design"] }));
  for (let p = steps[0]?.id, seen = /* @__PURE__ */ new Set(); p && !seen.has(p); ) {
    seen.add(p);
    const l = links.find((x) => x.from === p && !seen.has(x.to) && !parent.has(x.to));
    if (l) l.level = "main";
    p = l?.to;
  }
  return {
    journey: {
      id,
      title: text3(file.title) ?? id,
      origin: "design",
      written: true,
      start: steps[0]?.id,
      pages: steps,
      jumps: [],
      // a state under its own step needs no line
      links: links.filter((l) => parent.get(l.to) !== l.from),
      ...stages.length ? { stages: stages.map((s) => ({ title: s.title, pages: s.steps.map((p) => p.id) })) } : {}
    },
    pages,
    links,
    lost: written.length - links.length
  };
};
var readWritten = (root, index = []) => {
  const dir = join14(root, WRITTEN_DIR);
  if (!existsSync8(dir)) return [];
  const known = index.length ? new Set(index.map((e) => e.id)) : void 0;
  return readdirSync3(dir).filter((f) => f.endsWith(".json")).sort().flatMap((f) => {
    try {
      const j = journeyOf(f.slice(0, -5), JSON.parse(readFileSync7(join14(dir, f), "utf8")), known);
      if (j.lost) console.warn(`[storybook-design-kit] ${WRITTEN_DIR}/${f}: ${j.lost} link${j.lost > 1 ? "s" : ""} to a step that isn't in the file`);
      return [j];
    } catch (e) {
      console.warn(`[storybook-design-kit] ${WRITTEN_DIR}/${f} can't be read: ${e?.message ?? e}`);
      return [];
    }
  });
};
var withWritten = (model, written) => {
  const ids = new Set(written.map((w) => w.journey.id));
  return {
    ...model,
    journeys: [...written.map((w) => w.journey), ...model.journeys.filter((j) => !ids.has(j.id))],
    pages: Object.assign({}, model.pages, ...written.map((w) => w.pages)),
    links: [...written.flatMap((w) => w.links), ...model.links]
  };
};
var watchWritten = (root, changed) => {
  let soon;
  if (existsSync8(join14(root, WRITTEN_DIR)))
    watch(join14(root, WRITTEN_DIR), () => {
      clearTimeout(soon);
      soon = setTimeout(changed, 300);
    });
};

// src/products/journey/node/publish.mjs
import { createHash as createHash2 } from "node:crypto";
import { copyFileSync, existsSync as existsSync9, mkdirSync as mkdirSync3, readdirSync as readdirSync4, readFileSync as readFileSync8, rmSync as rmSync3, writeFileSync as writeFileSync3 } from "node:fs";
import { createServer } from "node:http";
import { extname as extname2, join as join15, resolve as resolve7, sep as sep4 } from "node:path";

// src/products/journey/map/screens.ts
var DEFAULT_SIZE = { w: 393, h: 852 };

// src/products/journey/node/publish.mjs
var PUBLISH_DIR = "node_modules/.cache/design-kit/published";
var PICS_DIR = "node_modules/.cache/design-kit/pictures";
var notesIn = (dir) => (existsSync9(dir) ? readdirSync4(dir) : []).filter((f) => f.endsWith(".json")).flatMap((f) => {
  try {
    const m = JSON.parse(readFileSync8(join15(dir, f), "utf8"));
    return m && typeof m === "object" ? [{ ...m, jpg: join15(dir, f.replace(/\.json$/, ".jpg")) }] : [];
  } catch {
    return [];
  }
});
var isCurrent = (m, versionOf, code) => {
  try {
    return m.ver === (m.files ? versionOf(m.files) : code);
  } catch {
    return false;
  }
};
var currentPictures = async (root, ids) => {
  const notes = notesIn(join15(root, PICS_DIR)).filter((m) => ids.has(m.id) && m.kinds && existsSync9(m.jpg));
  if (!notes.length) return [];
  const code = await codeVersion(root);
  const versionOf = fileVersions();
  const newest = /* @__PURE__ */ new Map();
  for (const m of notes.filter((x) => isCurrent(x, versionOf, code))) {
    const at = `${m.id}|${m.w}x${m.h}`;
    if ((newest.get(at)?.at ?? "") < (m.at ?? "")) newest.set(at, { spec: { id: m.id, w: m.w, h: m.h, globals: m.globals }, at: m.at ?? "", jpg: m.jpg, els: m.els ?? [], issues: m.kinds });
  }
  return [...newest.values()];
};
var savePublished = async ({ root, configDir, result, index }) => {
  const out = join15(root, PUBLISH_DIR, (configOf(root, configDir) ?? "storybook").replace(/[^\w.-]+/g, "_"));
  rmSync3(out, { recursive: true, force: true });
  mkdirSync3(join15(out, "pictures"), { recursive: true });
  const journeys = result.ok ? result.model?.journeys ?? [] : [];
  const layouts = {};
  for (const j of journeys) {
    const l = readLayout(root, j.id);
    if (l.ok && !isEmptyLayout(l.layout)) layouts[j.id] = l.layout;
  }
  const pictures = {};
  const pics = await currentPictures(root, new Set(index.map((e) => e.id)));
  pics.forEach((p, i) => {
    const file = `pictures/${i}.jpg`;
    copyFileSync(p.jpg, join15(out, file));
    pictures[picKey(p.spec)] = { file, els: p.els, issues: p.issues };
  });
  const clean2 = { ...result, root: "." };
  writeFileSync3(join15(out, "journeys.json"), JSON.stringify({ result: clean2, layouts, pictures }));
  return { dir: out, journeys: journeys.length, pictures: new Set(pics.map((p) => p.spec.id)).size, screens: index.length };
};
var lookOf = (dir, config, start = DEFAULT_SIZE) => {
  const rank = (m) => `${m.config === config ? 1 : 0}${m.at ?? ""}`;
  const best2 = notesIn(dir).filter((m) => m.files && Number.isInteger(m.w) && Number.isInteger(m.h) && typeof m.globals === "string").reduce((a, m) => !a || rank(m) > rank(a) ? m : a, null);
  return best2 ? { w: best2.w, h: best2.h, globals: best2.globals } : { w: start.w, h: start.h, globals: "" };
};
var TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp", ".woff": "font/woff", ".woff2": "font/woff2", ".ttf": "font/ttf", ".otf": "font/otf" };
var serve = (dir) => new Promise((done, failed) => {
  const base = resolve7(dir);
  const server = createServer((req, res) => {
    let path;
    try {
      path = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);
    } catch {
      res.writeHead(400).end();
      return;
    }
    const file = resolve7(base, `.${path.endsWith("/") ? `${path}index.html` : path}`);
    if (file !== base && !file.startsWith(base + sep4)) return void res.writeHead(403).end();
    try {
      const body = readFileSync8(file);
      res.writeHead(200, { "content-type": TYPES[extname2(file).toLowerCase()] ?? "application/octet-stream" }).end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  server.once("error", failed);
  server.listen(0, "localhost", () => done(server));
});
var takeMissing = async ({ root, outputDir, configDir, start, log = console.info }) => {
  const pub = join15(outputDir, PUBLISHED_DIR);
  const dataFile = join15(pub, "journeys.json");
  if (!existsSync9(dataFile)) return 0;
  const data = JSON.parse(readFileSync8(dataFile, "utf8"));
  if (!data.result?.ok) return 0;
  const cache = join15(root, PICS_DIR);
  const config = configOf(root, configDir);
  const look = lookOf(cache, config, start);
  const have = new Set(Object.keys(data.pictures).map((k) => k.split("|").slice(0, 2).join("|")));
  const pages = data.result.model.pages ?? {};
  const ids = [...new Set(Object.values(pages).flatMap((p) => [p?.story, ...Array.isArray(p?.states) ? p.states.map((s) => pages[s] ? pages[s].story : s) : []]).filter((x) => typeof x === "string"))];
  const missing2 = ids.filter((id) => !have.has(`${id}|${look.w}x${look.h}`));
  if (!missing2.length) return 0;
  const chromium = findDriver(root);
  if (!chromium) {
    log(`Journeys: ${missing2.length} screens have no picture and there is no hidden browser (Playwright) to take them: they draw live`);
    return 0;
  }
  log(`Journeys: taking pictures of ${missing2.length} new or changed screens\u2026`);
  const server = await serve(outputDir);
  const base = `http://localhost:${server.address().port}/`;
  const browser = await openBrowser(chromium);
  const ver = await codeVersion(root);
  mkdirSync3(cache, { recursive: true });
  let n = Object.keys(data.pictures).length;
  let done = 0;
  let failed = 0;
  const queue = [...missing2];
  const work = async () => {
    for (let id = queue.shift(); id; id = queue.shift()) {
      const spec = { id, ...look };
      try {
        const { jpeg, els, issues } = await capture(browser, base, spec);
        const f = join15(cache, createHash2("sha1").update(picKey(spec)).digest("hex").slice(0, 24));
        writeFileSync3(`${f}.jpg`, jpeg);
        writeFileSync3(`${f}.json`, JSON.stringify({ ...spec, ver, files: null, at: (/* @__PURE__ */ new Date()).toISOString(), config, els, kinds: issues }));
        const file = `pictures/${n++}.jpg`;
        writeFileSync3(join15(pub, file), jpeg);
        data.pictures[picKey(spec)] = { file, els, issues };
        done++;
      } catch {
        failed++;
      }
    }
  };
  try {
    await Promise.all(Array.from({ length: AT_ONCE }, work));
  } finally {
    await browser.close().catch(() => void 0);
    server.close();
  }
  writeFileSync3(dataFile, JSON.stringify(data));
  log(`Journeys: ${done} pictures taken${failed ? `, ${failed} could not be (they draw live)` : ""}`);
  return done;
};

// src/products/journey/node/discover/workspace.mjs
import { existsSync as existsSync10, readdirSync as readdirSync5, readFileSync as readFileSync9, statSync as statSync4 } from "node:fs";
import { dirname as dirname9, join as join16, resolve as resolve8 } from "node:path";
var UP = 4;
var isDir = (p) => {
  try {
    return statSync4(p).isDirectory();
  } catch {
    return false;
  }
};
var json = (p) => {
  try {
    return JSON.parse(readFileSync9(p, "utf8"));
  } catch {
    return void 0;
  }
};
var globsOf = (dir) => {
  const yaml = join16(dir, "pnpm-workspace.yaml");
  if (existsSync10(yaml)) {
    const lines = readFileSync9(yaml, "utf8").split("\n");
    const at = lines.findIndex((l) => /^packages\s*:/.test(l));
    if (at >= 0) {
      const out = [];
      for (const l of lines.slice(at + 1)) {
        const m = l.match(/^\s*-\s*['"]?([^'"#]+?)['"]?\s*(#.*)?$/);
        if (m?.[1]) out.push(m[1]);
        else if (l.trim() && !l.trim().startsWith("#")) break;
      }
      return out;
    }
  }
  const ws = json(join16(dir, "package.json"))?.workspaces;
  const list2 = Array.isArray(ws) ? ws : Array.isArray(ws?.packages) ? ws.packages : void 0;
  return list2?.filter((g) => typeof g === "string");
};
var expand = (root, glob) => {
  if (glob.startsWith("!")) return [];
  const parts2 = glob.replace(/\/+$/, "").split("/");
  const walk2 = (dir, i) => {
    if (i === parts2.length) return [dir];
    const p = parts2[i];
    if (p === "**") {
      const out = [dir];
      const down = (d, depth) => {
        if (depth > 3) return;
        for (const n of safeList(d)) if (!n.startsWith(".") && n !== "node_modules" && isDir(join16(d, n))) out.push(join16(d, n)), down(join16(d, n), depth + 1);
      };
      down(dir, 1);
      return out.flatMap((d) => walk2(d, i + 1));
    }
    if (p.includes("*")) {
      const re = new RegExp(`^${p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*")}$`);
      return safeList(dir).filter((n) => re.test(n) && n !== "node_modules" && isDir(join16(dir, n))).flatMap((n) => walk2(join16(dir, n), i + 1));
    }
    return isDir(join16(dir, p)) ? walk2(join16(dir, p), i + 1) : [];
  };
  return walk2(root, 0);
};
var safeList = (d) => {
  try {
    return readdirSync5(d);
  } catch {
    return [];
  }
};
var workspaceOf = (dir) => {
  let d = resolve8(dir);
  for (let i = 0; i <= UP; i++) {
    const globs = globsOf(d);
    if (globs?.length) return { root: d, globs };
    if (dirname9(d) === d) return void 0;
    d = dirname9(d);
  }
  return void 0;
};
var placesOf = (root) => {
  const here2 = { codeDir: root, routesDir: root, storyRoot: root };
  if (routeCount(root) > 0) return here2;
  const ws = workspaceOf(root);
  if (!ws) return here2;
  let best2 = { dir: "", n: 0 };
  for (const dir of new Set(ws.globs.flatMap((g) => expand(ws.root, g)))) {
    if (dir === resolve8(root) || !existsSync10(join16(dir, "package.json"))) continue;
    const n = routeCount(dir);
    if (n > best2.n) best2 = { dir, n };
  }
  return best2.n ? { codeDir: ws.root, routesDir: best2.dir, storyRoot: root } : here2;
};

// src/products/journey/map/index-entries.ts
var MAP_TAG = "kind:map";
var indexOf = (index) => Object.values(index ?? {}).flatMap((e) => {
  const x = e;
  return x.type === "story" && !x.refId && x.importPath && x.exportName && !x.tags?.includes(MAP_TAG) ? [{ type: "story", id: x.id, title: x.title, name: x.name, exportName: x.exportName, importPath: x.importPath }] : [];
});

// src/products/journey/node/entries.mjs
import { existsSync as existsSync11, mkdirSync as mkdirSync4, readFileSync as readFileSync10, writeFileSync as writeFileSync4 } from "node:fs";
import { dirname as dirname10, join as join17 } from "node:path";
var ENTRIES_DIR = "design";
var ENTRIES_FILE = "journeys.stories.js";
var ALONE_FILE = "journeys-alone.stories.js";
var exportName = (id, taken) => {
  const base = `j_${id.replace(/[^\p{ID_Continue}$]/gu, "_")}`;
  let name = base;
  for (let n = 2; taken.has(name); n++) name = `${base}_${n}`;
  taken.add(name);
  return name;
};
var MARK = "// Written by the design kit (Journeys)";
var entriesText = (journeys, title = "Journeys", all = true) => {
  const taken = /* @__PURE__ */ new Set(["AllJourneys"]);
  return [
    `${MARK} from the app's code: one side-menu entry per journey. Rewritten when the journeys change; don't edit.`,
    `export default { title: ${JSON.stringify(title)}, tags: ['kind:map', '!autodocs', '!test', '!manifest'] };`,
    ...all ? ["export const AllJourneys = { name: 'All journeys', render: () => null };"] : [],
    ...journeys.map(
      (j) => `export const ${exportName(j.id, taken)} = { name: ${JSON.stringify(j.title)}, tags: [${JSON.stringify(`journey:${j.id}`)}], render: () => null };`
    ),
    ""
  ].join("\n");
};
var fileOf = (root) => join17(root, ENTRIES_DIR, ENTRIES_FILE);
var write = (file, text4) => {
  try {
    const now = existsSync11(file) ? readFileSync10(file, "utf8") : null;
    if (now === text4 || now && !now.startsWith(MARK)) return false;
    mkdirSync4(dirname10(file), { recursive: true });
    writeFileSync4(file, text4);
    return true;
  } catch (e) {
    console.warn(`[storybook-design-kit] Journeys could not write ${file}: ${e?.message ?? e}`);
    return false;
  }
};
var writeEntries = (root, journeys) => {
  const alone = journeys.filter((j) => (j.pages?.length ?? 0) === 1 && !j.jumps?.length);
  const a = write(fileOf(root), entriesText(journeys.filter((j) => !alone.includes(j))));
  const b = write(join17(root, ENTRIES_DIR, ALONE_FILE), entriesText(alone, "Journeys: not linked yet", false));
  return a || b;
};

// src/products/journey/server.ts
var scanProject = async (root, index) => {
  const t0 = Date.now();
  try {
    forgetAliases();
    if (!useTypescript(root)) return { ok: false, root, error: "no TypeScript compiler found in this project, so its code cannot be read" };
    const { codeDir, routesDir, storyRoot } = placesOf(root);
    const { evidence, routesFrom } = await fromCode(routesDir ?? codeDir, { index, storyRoot });
    return { ok: true, model: buildModel(evidence), root, routesFrom, ms: Date.now() - t0, at: (/* @__PURE__ */ new Date()).toISOString() };
  } catch (e) {
    return { ok: false, root, error: String(e?.message ?? e).split("\n")[0] ?? "unknown error" };
  }
};
var keyOf = (index) => index.map((e) => `${e.id}|${e.importPath}|${e.exportName}`).sort().join("\n");
var ownMaps = async (generator) => {
  const ids = /* @__PURE__ */ new Set();
  let menu = false;
  try {
    for (const e of Object.values((await (await generator())?.getIndex())?.entries ?? {})) {
      if (e.importPath?.endsWith(`/${ENTRIES_DIR}/${ENTRIES_FILE}`) || e.importPath?.endsWith(`/${ENTRIES_DIR}/${ALONE_FILE}`)) {
        menu = true;
        continue;
      }
      for (const t of e.tags ?? []) if (t.startsWith("journey:")) ids.add(t.slice("journey:".length));
    }
  } catch {
    menu = true;
  }
  return { ids, menu };
};
var withMenu = async (root, r, known, generator) => {
  const written = readWritten(root, known);
  if (!r.ok && !written.length) return r;
  const model = withWritten(r.ok ? r.model : buildModel([]), written);
  const own = await ownMaps(generator);
  if (own.menu) writeEntries(root, model.journeys.filter((j) => j.pages?.length && !own.ids.has(j.id)));
  return r.ok ? { ...r, model } : { ok: true, model, root, routesFrom: "none", ms: 0, at: (/* @__PURE__ */ new Date()).toISOString() };
};
var init = (channel, { root, port, presets, configDir, settings }) => {
  initPictures(channel, { root, port, configDir });
  initLayout(channel, { root });
  let last;
  const generator = async () => await presets?.apply("storyIndexGenerator");
  let known = [];
  const answer = (r) => withMenu(root, r, known, generator);
  const scan = (key2, index, again = false) => {
    if (last && last.key === key2 && !again) return last.result;
    known = index;
    const result = settings?.code === false ? Promise.resolve({ ok: true, model: buildModel([]), root, routesFrom: "none", ms: 0, at: (/* @__PURE__ */ new Date()).toISOString() }) : aside(import.meta.url, root, index.length ? index : void 0);
    last = { key: key2, result };
    return result;
  };
  void (async () => {
    try {
      const g = await generator();
      if (!g || last) return;
      const index = indexOf((await g.getIndex()).entries);
      if (!last && index.length) await answer(await scan(keyOf(index), index));
    } catch {
    }
  })();
  channel.on(EVT_REQUEST, async (data) => {
    const req = data ?? {};
    const index = Array.isArray(req.index) ? req.index.filter((e) => e && e.type === "story") : [];
    channel.emit(EVT_MODEL, await answer(await scan(keyOf(index), index, req.again)));
  });
  watchWritten(root, async () => last && channel.emit(EVT_MODEL, await answer(await last.result)));
};
var publish = async ({ root, presets, configDir, settings }) => {
  const generator = async () => await presets?.apply("storyIndexGenerator");
  let index = [];
  try {
    index = indexOf((await (await generator())?.getIndex())?.entries);
  } catch {
  }
  const read = settings?.code === false ? { ok: true, model: buildModel([]), root, routesFrom: "none", ms: 0, at: (/* @__PURE__ */ new Date()).toISOString() } : await aside(import.meta.url, root, index.length ? index : void 0);
  const result = await withMenu(root, read, index, generator);
  try {
    (await generator())?.invalidateAll?.();
  } catch {
  }
  return savePublished({ root, configDir, result, index });
};
var takePictures = (args) => takeMissing(args);
export {
  init,
  publish,
  scanProject,
  takePictures
};
