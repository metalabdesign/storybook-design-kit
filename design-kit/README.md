# Design kit for Storybook

A Storybook add-on for designers. Each part is switched on by itself in `.storybook/main.ts`; a part that is off does nothing.

## Products

| Product | What it does |
| --- | --- |
| `share` | QR code button: the QR code, a choice of link (Storybook or Screen only), Embed link. |
| `reviewMode` | "Hide work in progress" switch: tagged stories leave the sidebar; one opened directly shows a cover. |
| `content` | Content tab: pretend language, digits, length and direction. |
| `screenSizes` | Phone, tablet, desktop or custom size, drawn device, Full length, zoom, 3 sizes side by side. |
| `layoutGuides` | Layout guides: the screen's margins, top and bottom padding and content column, read from the app's CSS. |
| `mode` | Mode card: light, dark and high contrast, the app's own or made by the kit. |
| `accessibility` | Simulate, Highlight on the screen and Accessibility issues, in the Design kit tab. `true`, or `{ minTextPx, items, axe, advisory }`. |
| `designCheck` | Off the design system: what on the screen isn't from the app's tokens and components. |
| `edit` | Edit mode: change texts, styles and Controls on the screen and save them into the code; notes. |
| `journey` | Journey maps of the app's screens and the links between them, read from the code, with Edit journeys layout and Click-through. |

![The Share popover](docs/share-popover.png)

## Install

1. `npm install -D storybook-design-kit`
2. In `.storybook/main.ts`:

```ts
const config = {
  addons: [{ name: 'storybook-design-kit', options: { products: { share: true, reviewMode: { tags: ['wip'] } } } }]
};
```

## Options

| Option | Type | Default | Meaning |
| --- | --- | --- | --- |
| `products.share` | `boolean` | off | Share on. A product is on only when set, so a new release never changes your Storybook by itself. |
| `products.reviewMode` | `true` or `{ tags?, keepTags? }` | off | Review mode on. |
| `products.reviewMode.tags` | `string[]` | `['wip']` | Stories with any of these tags are work in progress. |
| `products.reviewMode.keepTags` | `string[]` | none | Stories with any of these tags are never hidden. |
| `products.content` | `boolean` | off | Content on. |
| `products.screenSizes` | `boolean` or `{ breakpoints? }` | off | Screen size on. |
| `products.screenSizes.breakpoints` | `number[]` | The story's CSS | Widths where the layout changes: marked on the screen; a custom size snaps to them. From the CSS, only widths that style something on the screen count; put `data-kit-around` on a menu or footer your Storybook draws round a story to leave it out. |
| `products.journey` | `boolean` or `{ code? }` | off | Journeys on. |
| `products.journey.code` | `boolean` | `true` | `false`: only the journeys written in `design/journeys`. |
| `products.layoutGuides` | `boolean` | off | Layout guides on. |
| `products.mode` | `boolean` | off | Mode on. |
| `products.edit` | `true` or `{ tokens?, write?, contract? }` | off | Edit mode on (`storybook dev` only). |
| `products.edit.tokens` | `string` or `{ kind, files }` | found in the project | Where the tokens come from: see Adapters. With Tailwind files, a save writes only their tokens. |
| `products.edit.write` | `'auto'`, `'class'`, `'css'` or `'style'` | `'auto'` | How a change is written: see Adapters. |
| `products.edit.contract.groups` | `string[]` | all | The token groups Edit offers: a Tailwind namespace (`color`, `text-color`, `background-color`, `radius`, `spacing`, `padding`, `gap`, `text`, `font-weight`), or a token's kind for other sources. |
| `products.edit.contract.roles` | `string[]` | none | Groups where only role tokens are offered: a token whose value is another variable (`--radius-control: var(--control-radius)`), not a step with its own value. |
| `products.edit.contract.composites` | `string` | none | The class prefix of the text styles (`type-`): utilities with it that set a font size. A text's style changes as one class, and its size and weight are never offered or written on their own. |
| `products.designCheck` | `true` or `{ tokens? }` | off | Design check on. |
| `products.designCheck.tokens` | `string` or `{ kind, files }` | found in the project | Where the tokens come from: see Adapters. |
| `products.accessibility` | `true` or `{ minTextPx? }` | off | Accessibility on. |
| `products.accessibility.minTextPx` | `number` | `14` | Text smaller than this is "Small text". |
| `products.accessibility.items` | `string[]` | all | The Simulate and Highlight items shown, by name: `vision`, `textSize`, `reflow`, `smartInvert`, `textSpacing`, `reducedMotion`, `forcedColours`, `tapTargets`, `focusOrder`, `noFocusRing`. A card with none of its items is left out. |
| `products.accessibility.axe` | `'kit'` or `'story'` | `'kit'` | `'story'`: Accessibility issues runs axe with each story's `parameters.a11y`, the way Storybook's a11y add-on and its story tests do, so the card and the tests agree. `'kit'`: WCAG A and AA, best practice and AAA contrast. |
| `products.accessibility.advisory` | `boolean` | `false` | `true`: the kit's own checks (the ones that are not axe's, such as hover and focus contrast) are listed as advice, apart from the issues, and left out of the tab's count. |
| `guide` | `boolean` | on | The Design kit guide page; `false` leaves it out. |
| `comingSoon` | `boolean` | off | Greyed-out "coming soon" buttons and cards in the places of products that are switched off (Layout guides, Click-through, Edit mode, Mode, Accessibility), to show what the kit has. |

## Adapters

Design check and Edit read a design system through an adapter, set per product with the same shape: `tokens`, plus `write` and `contract` for Edit.

```ts
edit: {
  tokens: { kind: 'tailwind', files: ['src/globals.css'] },
  write: 'class',
  contract: { groups: ['color', 'radius', 'spacing', 'padding', 'gap'], roles: ['color', 'radius'], composites: 'type-' }
}
```

| `tokens.kind` | Reads |
| --- | --- |
| `dtcg` | W3C design tokens, Tokens Studio or Style Dictionary JSON: each file or folder in `files`. |
| `css-vars` | CSS files whose custom properties are the tokens: `:root` for every theme, `[data-theme=…]`, `.dark` and a dark colour scheme query for the others. |
| `tailwind` | Tailwind 4 CSS files: the `@theme` blocks and `@utility` rules. Values are read on the page, in its current mode and theme. |

A string is a tokens JSON file or folder. Left out, the kit looks for a tokens file in the project, then a Tailwind 3 config, then the page's CSS variables. CSS files' relative `@import`s are followed.

| `write` | Edit changes |
| --- | --- |
| `auto` | Whichever the code already uses: a style sheet's rule, then a Tailwind class, then a value typed in the screen's own files. |
| `class` | Only Tailwind classes (`p-4` to `p-6`, `rounded-lg` to `rounded-control`), keeping the class's variants and side. |
| `css` | Only style sheets: a rule's value, or a value in a CSS file the screen imports. |
| `style` | Only values typed in the screen's code: style objects and style props. |

A text component's style prop (`<Heading size="md">`) is chosen among the values the project already gives it, whatever `write` says. Edit never writes a free value: only a token's variable, or a text style the contract allows.

## Good to know

- Storybook 10 or 11. Node 22.18 or newer.
- Journey maps work with React only. Their pictures need Playwright in the project (`npx playwright install chromium`).
- Edit mode saves into the code, so it works only in `storybook dev`, not in a published Storybook.
- With any part on, Storybook's Actions and Interactions tabs start hidden. To show them: `features: { actions: true, interactions: true }` in your Storybook main file.

## Status

Experimental.

## Licence

MIT: see `LICENSE`. Third-party code keeps its own licence: see `THIRD_PARTY_NOTICES`.
