// Storybook preset (CommonJS). This is the kit entry: it adds the files of each product that is switched on, and nothing else.
// A product that is off adds no manager file, no preview file and nothing to the page head, so none of its code is downloaded or run.
//
// Settings: addons: [{ name: 'storybook-design-kit', options: { products: { share: true, reviewMode: { tags: ['wip'] } } } }]
// A product is on only when its option is `true` (or, for a product with settings, an object).
//
// To add a product: put it in src/products/<id>/ (with a manager.tsx, and a preview.ts if it has a preview part),
// add one entry here, add its option to src/index.ts.
const { readFileSync } = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { name } = require('./package.json');

// The size screens start at: a phone for a React Native or Expo app, else a desktop (from the packages of the project Storybook runs in).
const startSize = () => {
  try {
    const { dependencies, devDependencies } = JSON.parse(readFileSync(path.join(process.cwd(), 'package.json'), 'utf8'));
    return Object.keys({ ...dependencies, ...devDependencies }).some((d) => /^(react-native|expo)($|-)|^@storybook\/react-native/.test(d)) ? 'phone' : 'desktop';
  } catch {
    return 'desktop';
  }
};

// product option -> files. Products never import each other.
//   manager: file for the manager; preview: file for the preview (optional);
//   takesSettings: the option may be an object (that is on too), not only `true`; options: file read only when on; head: text for the page head;
//   previewHeadOnly: its head goes to the preview only (the manager never reads it);
//   server: a Node module whose init(channel, { root }) answers on Storybook's server channel (dev only), imported only when on;
//   toolbar: the cluster of its toolbar button ('view' | 'check' | 'try'). Products with one are loaded in that
//   order, after the kit's divider (dist/kit/toolbar-start.js), so the kit's group reads View, Check, Try without moving
//   any of Storybook's own buttons.
const PRODUCTS = {
  content: { manager: './dist/products/content/manager.js', preview: './dist/products/content/preview.js' },
  // Takes settings (Small text's minimum); they travel to the preview in the head, only when set.
  accessibility: {
    manager: './dist/products/accessibility/manager.js',
    preview: './dist/products/accessibility/preview.js',
    takesSettings: true,
    options: './dist/products/accessibility/options.cjs',
    head: (option, mod) => {
      const config = mod.readConfig(option);
      return config ? `<script>window.__designKitAccessibility=${JSON.stringify(config).replace(/</g, '\\u003c')};</script>` : '';
    }
  },
  // Takes settings (an object is on too); its breakpoints travel to the manager in the head, like Review mode's tags.
  screenSizes: {
    manager: './dist/products/screen-sizes/manager.js',
    toolbar: 'view',
    preview: './dist/products/screen-sizes/preview.js',
    takesSettings: true,
    options: './dist/products/screen-sizes/options.cjs',
    head: (option, mod) =>
      `<script>window.__designKitScreenSizes=${JSON.stringify(mod.readConfig({ ...option, start: startSize() })).replace(/</g, '\\u003c')};</script>`
  },
  layoutGuides: { manager: './dist/products/layout-guides/manager.js', toolbar: 'check', preview: './dist/products/layout-guides/preview.js' },
  // Edit mode: its server part writes the stories files (storybook dev only). Takes settings (its token source and contract).
  // the design system's tokens go to the preview too (the colour and spacing pickers), unless Design check already sends them
  edit: {
    manager: './dist/products/edit/manager.js',
    preview: './dist/products/edit/preview.js',
    server: './dist/products/edit/server.mjs',
    takesSettings: true,
    options: './dist/products/edit/options.cjs',
    previewHeadOnly: true,
    head: (option, mod, wanted) => {
      const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c');
      const found = mod.readConfig(option);
      const own = `<script>window.__designKitEdit=${json(mod.readEditConfig(option, found))};</script>`;
      if (wanted.designCheck === true || (wanted.designCheck && typeof wanted.designCheck === 'object')) return own;
      return found ? `${own}<script>window.__designKitDesignCheck=${json(found)};</script>` : own;
    }
  },
  mode: { manager: './dist/products/mode/manager.js', preview: './dist/products/mode/preview.js' },
  // Design check: the project's tokens are found when Storybook starts and travel to the preview only, in its head
  designCheck: {
    manager: './dist/products/design-check/manager.js',
    preview: './dist/products/design-check/preview.js',
    takesSettings: true,
    options: './dist/products/design-check/options.cjs',
    previewHeadOnly: true,
    head: (option, mod) => {
      const found = mod.readConfig(option);
      return found ? `<script>window.__designKitDesignCheck=${JSON.stringify(found).replace(/</g, '\\u003c')};</script>` : '';
    }
  },
  share: { manager: './dist/products/share/manager.js' },
  // Journeys' toolbar button is Click-through ('try'); its preview part is Click-through too
  journey: {
    manager: './dist/products/journey/manager.js',
    toolbar: 'try',
    preview: './dist/products/journey/preview.js',
    server: './dist/products/journey/server.mjs',
    takesSettings: true,
    options: './dist/products/journey/options.cjs',
    head: () => `<script>window.__designKitStartSize="${startSize()}";</script>`
  },
  reviewMode: {
    manager: './dist/products/review-mode/manager.js',
    toolbar: 'check',
    preview: './dist/products/review-mode/preview.js',
    // On for `true` or an options object. The options file below is loaded only when the product is on.
    takesSettings: true,
    options: './dist/products/review-mode/options.cjs',
    // The settings travel to the page as one small script in the head of the manager and of the preview.
    head: (option, mod) =>
      `<script>window.__designKitReviewMode=${JSON.stringify(mod.readConfig(option)).replace(/</g, '\\u003c')};</script>`
  }
};

const wantedProducts = (options = {}) => (options && options.products) || {};

// The ids of the products that are on, with what they were asked for. Unknown names are warned about (warn: false, when another call does).
const productsOn = (options, warn = true) => {
  const wanted = wantedProducts(options);
  for (const id of Object.keys(wanted)) {
    if (warn && !(id in PRODUCTS)) console.warn(`[${name}] unknown product "${id}" ignored`);
  }
  return Object.keys(PRODUCTS)
    .filter((id) => {
      const product = PRODUCTS[id];
      const option = wanted[id];
      if (option === true) return true;
      return Boolean(product.takesSettings) && typeof option === 'object' && option !== null && !Array.isArray(option);
    })
    .map((id) => ({ id, product: PRODUCTS[id], option: wanted[id] }));
};

const CLUSTERS = ['view', 'check', 'try'];
const TOOLBAR_START = './dist/kit/toolbar-start.js';
const COMING_SOON = './dist/kit/coming-soon.js';
// The kit's guide page (src/kit/guide.tsx): on whenever a product is on, unless the kit option guide: false.
const GUIDE = './dist/kit/guide.js';
const guideOn = (options) => !(options && options.guide === false) && productsOn(options, false).length > 0;
// Products with a toolbar button in cluster order (a stable sort: the rest keep their place, after them).
const rank = (product) => (product.toolbar ? CLUSTERS.indexOf(product.toolbar) : CLUSTERS.length);
const managerEntries = (entry = [], options = {}) => {
  const on = productsOn(options).sort((a, b) => rank(a.product) - rank(b.product));
  // The kit's option comingSoon: true adds greyed-out buttons in the places of products that are off (src/kit/coming-soon.tsx).
  const soon = Boolean(options && options.comingSoon === true);
  const left = soon || on.some(({ product }) => CLUSTERS.includes(product.toolbar));
  const kit = [...(left || guideOn(options) ? [TOOLBAR_START] : []), ...(soon ? [COMING_SOON] : []), ...(guideOn(options) ? [GUIDE] : [])].map((f) => path.join(__dirname, f));
  return [...entry, ...kit, ...on.map(({ product }) => path.join(__dirname, product.manager))];
};

const previewAnnotations = (entry = [], options = {}) => [
  ...entry,
  ...productsOn(options)
    .filter(({ product }) => product.preview)
    .map(({ product }) => path.join(__dirname, product.preview))
];

// `where`: 'manager' leaves out the products whose settings only the preview reads (previewHeadOnly)
const withHead = (where) => ({ product }) => product.head && !(where === 'manager' && product.previewHeadOnly);
const head = (current, options, where) =>
  [current, ...productsOn(options).filter(withHead(where)).map(({ product, option }) => product.head(option, require(product.options), wantedProducts(options)))]
    .filter((part) => part !== undefined)
    .join('');

// Only touch the head when a product that is on has something to add; otherwise the host's head is returned as it was.
const addToHead = (current, options, where = 'preview') => {
  const on = productsOn(options).filter(withHead(where));
  return on.length === 0 ? current : head(current ?? '', options, where);
};

// The manager's head also lists the products that are on, for the guide and the placeholders (only when one of them is on).
const managerHead = (current, options) => {
  const withProducts = addToHead(current, options, 'manager');
  if (!guideOn(options) && !(options && options.comingSoon === true)) return withProducts;
  const on = productsOn(options, false).map(({ id }) => id);
  return `${withProducts ?? ''}<script>window.__designKitOn=${JSON.stringify(on)};</script>`;
};

// Storybook's server channel (storybook dev only). Each preset gets the channel and returns it; a product that is on
// and has a server part is imported here, never before. Story paths in the index are relative to the folder Storybook runs in.
const experimental_serverChannel = async (channel, options) => {
  for (const { product, option } of productsOn(options).filter(({ product }) => product.server)) {
    const mod = await import(pathToFileURL(path.join(__dirname, product.server)).href);
    mod.init(channel, { root: process.cwd(), port: Number(options.port) || undefined, presets: options.presets, configDir: options.configDir, settings: option });
  }
  return channel;
};

// Journeys' entries in the side menu (storybook dev only: the maps are read by the dev server). They live in the project's
// design/journeys.stories.js, which the server rewrites when the journeys change (src/products/journey/options.ts).
// In storybook build too: the published Storybook has the same entries (its map is saved while it is built, see staticDirs).
const stories = (entries = [], options = {}) => {
  const journeyOn = productsOn(options, false).some(({ id }) => id === 'journey');
  if (!journeyOn) return entries;
  const { ensureEntries, ENTRIES_DIR, ENTRIES_GLOB } = require('./dist/products/journey/options.cjs');
  ensureEntries(process.cwd());
  return [...entries, { directory: path.join(process.cwd(), ENTRIES_DIR), files: ENTRIES_GLOB, titlePrefix: '' }];
};

// storybook build: the journey map is read once and saved in a folder that goes into the published Storybook, with each
// journey's saved layout and the current pictures (the missing ones are taken when the screens are built: viteFinal).
// Asked more than once in a build: read once. Runs before Storybook reads its stories, so the side menu is up to date.
let published;
const staticDirs = async (existing = [], options = {}) => {
  const journey = productsOn(options, false).find(({ id }) => id === 'journey');
  if (!journey || options.configType !== 'PRODUCTION') return existing;
  published ??= (async () => {
    try {
      const mod = await import(pathToFileURL(path.join(__dirname, journey.product.server)).href);
      const done = await mod.publish({ root: process.cwd(), presets: options.presets, configDir: options.configDir, settings: journey.option });
      console.info(`[${name}] Journeys: ${done.journeys} maps saved, with current pictures of ${done.pictures} of ${done.screens} screens`);
      return { dir: done.dir, mod };
    } catch (e) {
      console.warn(`[${name}] Journeys: the map could not be saved for the published Storybook: ${String(e?.message ?? e).split('\n')[0]}`);
      return null;
    }
  })();
  const done = await published;
  const { PUBLISHED_DIR } = require('./dist/products/journey/options.cjs');
  return done ? [...existing, { from: done.dir, to: `/${PUBLISHED_DIR}` }] : existing;
};

// storybook build with Vite: when the screens are built (Vite's closeBundle, which Storybook waits for), the screens on the
// maps with no current picture are taken from the published files. Only new or changed screens; kept for storybook dev too.
const waitFor = async (files, ms = 120000) => {
  const { existsSync } = require('node:fs');
  for (const end = Date.now() + ms; Date.now() < end; await new Promise((r) => setTimeout(r, 300))) if (files.every((f) => existsSync(f))) return true;
  return false;
};
const viteFinal = (config, options = {}) => {
  if (options.configType !== 'PRODUCTION' || !options.outputDir || !productsOn(options, false).some(({ id }) => id === 'journey')) return config;
  let taken = false;
  const pictures = {
    name: 'design-kit-journey-pictures',
    apply: 'build',
    async closeBundle() {
      const done = await published;
      if (taken || !done) return;
      taken = true;
      const { PUBLISHED_DIR } = require('./dist/products/journey/options.cjs');
      const out = options.outputDir;
      try {
        if (!(await waitFor([path.join(out, 'iframe.html'), path.join(out, 'index.json'), path.join(out, PUBLISHED_DIR, 'journeys.json')])))
          return console.warn(`[${name}] Journeys: the published files were not ready, no new pictures`);
        // with no picture from storybook dev to copy its size from: the size the map starts at (as the map works it out)
        const sizesOn = productsOn(options, false).some(({ id }) => id === 'screenSizes');
        const start = startSize() === 'desktop' ? { w: 1440, h: 900 } : sizesOn ? { w: 390, h: 844 } : { w: 393, h: 852 };
        await done.mod.takePictures({ root: process.cwd(), outputDir: out, configDir: options.configDir, start, log: (s) => console.info(`[${name}] ${s}`) });
      } catch (e) {
        console.warn(`[${name}] Journeys: no new pictures: ${String(e?.message ?? e).split('\n')[0]}`);
      }
    }
  };
  return { ...config, plugins: [...(config.plugins ?? []), pictures] };
};

// Storybook's own Actions and Interactions tabs start off. A project turns one on in its main file (features: { actions: true }), which wins.
const features = (existing, options) => (guideOn({ ...options, guide: true }) ? { ...existing, actions: false, interactions: false } : existing);

module.exports = {
  features,
  experimental_serverChannel,
  stories,
  staticDirs,
  viteFinal,
  managerEntries,
  previewAnnotations,
  managerHead,
  previewHead: (current, options) => addToHead(current, options, 'preview')
};
