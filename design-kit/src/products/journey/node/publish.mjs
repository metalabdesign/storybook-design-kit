// Journey, Node side: the map in a published Storybook (storybook build). While it is built, the map is read once and saved
// in a folder Storybook copies into the published files (preset.js, staticDirs): the model, each journey's saved layout and
// the current picture of each screen. Nothing is written in the project but the side menu's entries (as storybook dev does).
// Pictures: the newest ones storybook dev took that still match the code are used. When the build is done, the screens with
// none (new, or their code changed) are taken from the published files (takeMissing) and kept for storybook dev too.
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { AT_ONCE, capture, codeVersion, configOf, fileVersions, findDriver, openBrowser } from './pictures.mjs';
import { readLayout } from './layout-file.mjs';
import { isEmptyLayout } from '../map/layout-file.ts';
import { DEFAULT_SIZE } from '../map/screens.ts';
import { picKey, PUBLISHED_DIR } from '../shared.ts';

const PUBLISH_DIR = 'node_modules/.cache/design-kit/published';
const PICS_DIR = 'node_modules/.cache/design-kit/pictures';

/** The notes of every picture in the folder that can be read (a broken one is skipped), with the file each describes. */
const notesIn = (dir) =>
  (existsSync(dir) ? readdirSync(dir) : [])
    .filter((f) => f.endsWith('.json'))
    .flatMap((f) => {
      try {
        const m = JSON.parse(readFileSync(join(dir, f), 'utf8'));
        return m && typeof m === 'object' ? [{ ...m, jpg: join(dir, f.replace(/\.json$/, '.jpg')) }] : [];
      } catch {
        return [];
      }
    });

/** A picture still matches the code: the files its screen loaded (or, bundled, the whole project) are as they were. */
const isCurrent = (m, versionOf, code) => {
  try {
    return m.ver === (m.files ? versionOf(m.files) : code);
  } catch {
    return false;
  }
};

/**
 * The pictures storybook dev took that still match the code, for the screens in the index: the newest of each screen at each
 * size (its look, the settings it was taken with, is kept in its key; the published map uses it for any look at that size).
 */
export const currentPictures = async (root, ids) => {
  const notes = notesIn(join(root, PICS_DIR)).filter((m) => ids.has(m.id) && m.kinds && existsSync(m.jpg));
  if (!notes.length) return [];
  const code = await codeVersion(root);
  const versionOf = fileVersions();
  const newest = new Map();
  for (const m of notes.filter((x) => isCurrent(x, versionOf, code))) {
    const at = `${m.id}|${m.w}x${m.h}`;
    if ((newest.get(at)?.at ?? '') < (m.at ?? '')) newest.set(at, { spec: { id: m.id, w: m.w, h: m.h, globals: m.globals }, at: m.at ?? '', jpg: m.jpg, els: m.els ?? [], issues: m.kinds });
  }
  return [...newest.values()];
};

/**
 * Writes the folder and returns its path: one per Storybook of the project, so two built at once never share it. A model's
 * own paths are the project's, not this computer's: `root` is left out.
 */
export const savePublished = async ({ root, configDir, result, index }) => {
  const out = join(root, PUBLISH_DIR, (configOf(root, configDir) ?? 'storybook').replace(/[^\w.-]+/g, '_'));
  rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, 'pictures'), { recursive: true });
  const journeys = result.ok ? (result.model?.journeys ?? []) : [];
  const layouts = {};
  for (const j of journeys) {
    const l = readLayout(root, j.id);
    if (l.ok && !isEmptyLayout(l.layout)) layouts[j.id] = l.layout;
  }
  const pictures = {};
  const pics = await currentPictures(root, new Set(index.map((e) => e.id)));
  pics.forEach((p, i) => {
    const file = `pictures/${i}.jpg`;
    copyFileSync(p.jpg, join(out, file));
    pictures[picKey(p.spec)] = { file, els: p.els, issues: p.issues };
  });
  const clean = { ...result, root: '.' };
  writeFileSync(join(out, 'journeys.json'), JSON.stringify({ result: clean, layouts, pictures }));
  return { dir: out, journeys: journeys.length, pictures: new Set(pics.map((p) => p.spec.id)).size, screens: index.length };
};

/**
 * The size and look storybook dev took its newest picture in: the map's own, so the pictures taken here are its too. Only
 * pictures of this Storybook (`config`) count when the project has some; older pictures don't say which one took them.
 * None yet (storybook dev never opened a map): `start`, the size the map starts at.
 */
export const lookOf = (dir, config, start = DEFAULT_SIZE) => {
  // only storybook dev's pictures (they list their files); this Storybook's own first, then the newest
  const rank = (m) => `${m.config === config ? 1 : 0}${m.at ?? ''}`;
  const best = notesIn(dir)
    .filter((m) => m.files && Number.isInteger(m.w) && Number.isInteger(m.h) && typeof m.globals === 'string')
    .reduce((a, m) => (!a || rank(m) > rank(a) ? m : a), null);
  return best ? { w: best.w, h: best.h, globals: best.globals } : { w: start.w, h: start.h, globals: '' };
};

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.otf': 'font/otf' };
/** The published files on this computer only, for the hidden browser. */
const serve = (dir) =>
  new Promise((done, failed) => {
    const base = resolve(dir);
    const server = createServer((req, res) => {
      let path;
      try {
        path = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
      } catch {
        res.writeHead(400).end();
        return;
      }
      const file = resolve(base, `.${path.endsWith('/') ? `${path}index.html` : path}`);
      if (file !== base && !file.startsWith(base + sep)) return void res.writeHead(403).end();
      try {
        const body = readFileSync(file);
        res.writeHead(200, { 'content-type': TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream' }).end(body);
      } catch {
        res.writeHead(404).end();
      }
    });
    server.once('error', failed);
    server.listen(0, 'localhost', () => done(server));
  });

/**
 * After storybook build: the screens on the maps that have no current picture are taken from the published files, at the
 * map's size and look, put in the published map and kept in the project's picture cache (storybook dev uses them too).
 * Only new or changed screens are taken. No hidden browser: nothing is taken, those screens draw live.
 */
export const takeMissing = async ({ root, outputDir, configDir, start, log = console.info }) => {
  const pub = join(outputDir, PUBLISHED_DIR);
  const dataFile = join(pub, 'journeys.json');
  if (!existsSync(dataFile)) return 0;
  const data = JSON.parse(readFileSync(dataFile, 'utf8'));
  if (!data.result?.ok) return 0;
  const cache = join(root, PICS_DIR);
  const config = configOf(root, configDir);
  const look = lookOf(cache, config, start);
  const have = new Set(Object.keys(data.pictures).map((k) => k.split('|').slice(0, 2).join('|')));
  // every screen a map draws: each page's story and its states (errors, empty ...); a state is a page of its own in a written journey
  const pages = data.result.model.pages ?? {};
  const ids = [...new Set(Object.values(pages).flatMap((p) => [p?.story, ...(Array.isArray(p?.states) ? p.states.map((s) => (pages[s] ? pages[s].story : s)) : [])]).filter((x) => typeof x === 'string'))];
  const missing = ids.filter((id) => !have.has(`${id}|${look.w}x${look.h}`));
  if (!missing.length) return 0;
  const chromium = findDriver(root);
  if (!chromium) {
    log(`Journeys: ${missing.length} screens have no picture and there is no hidden browser (Playwright) to take them: they draw live`);
    return 0;
  }
  log(`Journeys: taking pictures of ${missing.length} new or changed screens…`);
  const server = await serve(outputDir);
  const base = `http://localhost:${server.address().port}/`;
  const browser = await openBrowser(chromium);
  const ver = await codeVersion(root);
  mkdirSync(cache, { recursive: true });
  let n = Object.keys(data.pictures).length;
  let done = 0;
  let failed = 0;
  const queue = [...missing];
  const work = async () => {
    for (let id = queue.shift(); id; id = queue.shift()) {
      const spec = { id, ...look };
      try {
        const { jpeg, els, issues } = await capture(browser, base, spec);
        const f = join(cache, createHash('sha1').update(picKey(spec)).digest('hex').slice(0, 24));
        writeFileSync(`${f}.jpg`, jpeg);
        writeFileSync(`${f}.json`, JSON.stringify({ ...spec, ver, files: null, at: new Date().toISOString(), config, els, kinds: issues }));
        const file = `pictures/${n++}.jpg`;
        writeFileSync(join(pub, file), jpeg);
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
    await browser.close().catch(() => undefined);
    server.close();
  }
  writeFileSync(dataFile, JSON.stringify(data));
  log(`Journeys: ${done} pictures taken${failed ? `, ${failed} could not be (they draw live)` : ''}`);
  return done;
};
