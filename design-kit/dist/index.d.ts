/** What Review mode takes: which story tags mean work in progress. */
export type ReviewModeSettings = {
    /** Stories with any of these tags are work in progress. Default: `['wip']`. */
    tags?: string[];
    /** Stories with any of these tags are never hidden, even if they also carry a work in progress tag. Default: none. */
    keepTags?: string[];
};
/** What Screen sizes takes. */
export type ScreenSizesSettings = {
    /** Widths in px where the app's layout changes. Default: the widths in the story's CSS, else none. */
    breakpoints?: number[];
};
/**
 * The channel event `storybook-design-kit/screen-size` (the kit's name, then `/screen-size`), sent on every change of the screen size.
 * `w` and `h` are what the app sees: the CSS size of the preview (the device's screen, without status bar, home line or window bar).
 * With the size off, `kind` is `'off'` and `w`, `h` and `device` are `null`.
 */
export type ScreenSizeEvent = {
    w: number | null;
    h: number | null;
    kind: 'off' | 'phone' | 'tablet' | 'desktop';
    landscape: boolean;
    frame: boolean;
    device: string | null;
};
/** One visible text found on the screen, before any pretend language. `id` is stable for one scan. */
export type ScannedText = {
    id: string;
    text: string;
};
/** A small coloured label a plug-in can put on a text. */
export type ContentBadge = {
    label: string;
    color?: string;
};
/** One line of the list in the Content panel. */
export type ContentItem = {
    id: string;
    text: string;
    badge?: ContentBadge;
    detail?: string;
};
/** A plug-in a host can set as `parameters.designKit.contentReader` (in its preview file). */
export type ContentReader = {
    /** Called once per reader, when the panel is first opened (tried again at the next open if it failed). */
    load?: () => Promise<void>;
    /** Gets the scan of the original texts; returns what the panel shows. */
    read: (texts: readonly ScannedText[], ctx: {
        storyId: string;
        globals: Record<string, unknown>;
    }) => {
        items: ContentItem[];
        note?: string;
    };
};
/** The Simulate and Highlight items of Accessibility, by name. */
export type AccessibilityItem = 'vision' | 'textSize' | 'reflow' | 'smartInvert' | 'textSpacing' | 'reducedMotion' | 'forcedColours' | 'tapTargets' | 'focusOrder' | 'noFocusRing';
/** Accessibility's settings. */
export type AccessibilitySettings = {
    /** Small text: text under this size (px) is a problem. Default 14. */
    minTextPx?: number;
    /** The Simulate and Highlight items shown. Default: all. A card with none of its items is left out. */
    items?: AccessibilityItem[];
    /** `'story'`: Accessibility issues runs axe with each story's `parameters.a11y`, as Storybook's a11y add-on does. Default `'kit'`: WCAG A and AA, best practice and AAA contrast. */
    axe?: 'kit' | 'story';
    /** `true`: the kit's own checks (not axe's) are advice, listed apart and left out of the count. Default `false`. */
    advisory?: boolean;
};
/**
 * Where a design system's tokens come from, from the project's folder: a JSON file or folder (a string), or a source by kind:
 * `dtcg` (W3C design tokens, Tokens Studio or Style Dictionary JSON files or folders), `css-vars` (CSS files whose custom
 * properties are the tokens, by theme) or `tailwind` (Tailwind 4 CSS files: their `@theme` blocks and `@utility` rules).
 * Relative `@import`s of CSS files are followed. Default: found in the project, else Tailwind 3's config, else the page's CSS variables.
 */
export type TokenSource = string | {
    kind: 'dtcg' | 'css-vars' | 'tailwind';
    files: string[];
};
/** Design check's settings. */
export type DesignCheckSettings = {
    tokens?: TokenSource;
};
/** Which design system tokens Edit mode offers and writes. Every part is optional. */
export type EditContract = {
    /** The token groups offered: a Tailwind namespace (`color`, `text-color`, `background-color`, `radius`, `spacing`, `padding`, `gap`, `text`, `font-weight`), or a token's kind for other sources. Default: all. */
    groups?: string[];
    /** Groups where only role tokens are offered: a token whose value is another variable, not a step with its own value. */
    roles?: string[];
    /** The class prefix of the text styles (`type-`): a text's style changes as one class, and its size and weight never change on their own. */
    composites?: string;
};
/** Edit mode's settings: its adapter to the project's design system. */
export type EditSettings = {
    tokens?: TokenSource;
    /** How a change is written: `class` (a Tailwind class), `css` (a style sheet's rule or value), `style` (a style object or prop in the code). Default `auto`: whichever the code already uses. */
    write?: 'auto' | 'class' | 'css' | 'style';
    /** What Edit may offer and write. */
    contract?: EditContract;
};
/** Journeys' settings. */
export type JourneySettings = {
    /** `false`: only the journeys written in `design/journeys`, none from the code. */
    code?: boolean;
};
/** Which products are on. A product is on only when set to `true`; leave it out (or `false`) and nothing of it loads. */
export type KitProducts = {
    /** Accessibility: "Simulate", "Highlight on the screen" and "Accessibility issues" in the Design kit tab. `true`, or an object with its settings. */
    accessibility?: boolean | AccessibilitySettings;
    /** Release 3: a "Content" panel: pretend language, digits, length, direction and the list of the texts on the screen. */
    content?: boolean;
    /** Design check: the app's design system (tokens file, Tailwind, CSS variables) with its themes, in the Design kit tab. `true`, or an object with its settings. */
    designCheck?: boolean | DesignCheckSettings;
    /** Journeys: journey maps (stories tagged `kind:map`), read from the project's code and stories, with Edit layout (storybook dev only). `true`, or an object with its settings. */
    journey?: boolean | JourneySettings;
    /** Layout guides: the screen's margins, padding and content column, read from the app's CSS. */
    layoutGuides?: boolean;
    /** Edit mode: status, work in progress, the Controls and new states, saved into the stories files (storybook dev only). `true`, or an object with its settings. */
    edit?: boolean | EditSettings;
    /** Mode: the app's own light and dark (and high contrast) when it has them, else a rough one from its own colours. */
    mode?: boolean;
    /** Release 1: QR code and Embed link in the toolbar. */
    share?: boolean;
    /** Release 4: a "Screen size" panel: show the story at a phone, tablet or desktop size, with or without a drawn device around it. `true`, or an object with the breakpoints. */
    screenSizes?: boolean | ScreenSizesSettings;
    /** Release 2: a toolbar switch "Hide work in progress". `true` uses the tag `wip`; an object sets the tag names. */
    reviewMode?: boolean | ReviewModeSettings;
};
/** The options of the addon entry in the host's main.ts: `{ name: 'storybook-design-kit', options: { products: { share: true } } }`. */
export type KitOptions = {
    products?: KitProducts;
    /** Greyed-out "coming soon" buttons and cards in the places of products that are switched off, to show what the kit has. Off by default. */
    comingSoon?: boolean;
    /** The guide page (what each tool does, only the tools that are on), opened from the book at the right of the toolbar. On by default; `false` leaves it out. */
    guide?: boolean;
};
