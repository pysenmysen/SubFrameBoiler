# Components

How every component in this project is built. One set of rules for all of them: if a
component seems to need its own rule, the rule is changed here for every component, or the
component changes. This is what the Spec did in Figma.

The tokens are in [TOKENS.md](./TOKENS.md). Pages, layouts and overlays are in
[STRUCTURE.md](./STRUCTURE.md).

## Where a component lives

| Part | Where | Who writes it |
|---|---|---|
| Look: layout, tokens, variants, states | Subframe | Synced to `src/ui/components/[Name]/[Name].tsx`, never edited |
| Behaviour: state, data, events, routing | `src/ui/components/[Name]/index.tsx`, marked `// @subframe/sync-disable` | Code |

Pages import from `index.tsx` when it exists, otherwise from the synced file. A component
with no behaviour has no `index.tsx`.

## Names

- PascalCase, one word per idea: `Button`, `IconButton`, `TextField`, `Breadcrumb`.
- The variant is never in the name: one `Button` with `variant="primary"`, not
  `ButtonPrimary`.
- A part that only exists inside its parent is a subcomponent: `Breadcrumb.Item`,
  `Accordion.Header`, `Tabs.Item`, `Listbox.Option`.
- Props are camelCase and say what they hold: `label`, `icon`, `leftIcon`, `rightIcon`,
  `message`, `placeholder`, `image`.

## Variant, prop or slot

| It changes | Use | Example |
|---|---|---|
| How it looks, from a fixed set | Variant | `variant: primary, secondary`, `size: md, sm` |
| The words or the image | Text or image prop | `label`, `message`, `image` |
| Which icon | Icon prop | `leftIcon`, `rightIcon` |
| Anything, or other components | Slot | Header's `actions`, Accordion's `content` |
| Whether a part shows | Boolean prop | `showMessage` |

Variants and their values are lowercase. Sizes are `md` and `sm`, plus `lg` and `xs` only
when a design needs them.

## States

Every interactive component has the same states, built as Subframe states (not variants):

| State | Uses | Motion in code |
|---|---|---|
| Default | The bare tokens: `button-primary-fill` | |
| Hover | `-hover` tokens | `duration-move` + `ease-move` |
| Pressed | `-pressed` tokens | `duration-micro` + `ease-micro` |
| Focus | The focus outline, nothing else | |
| Disabled | `-disabled` tokens | No hover, press or focus |

Fields run Default, Hover, Focus, Disabled and Error. Error keeps its look on hover and
focus.

- A state that looks like the default has no token and changes nothing. If Hover only
  changes the fill, only the fill has a hover token.
- **Focus** is `focus-visible:outline-1 outline-focus outline-offset-2` on the component's
  root. It never changes the size or a border, so nothing moves.
- **Disabled** is the HTML `disabled` attribute in code, not only a look.
- Motion never shows in Subframe; the classes are added in Subframe anyway, so the synced
  code has them.

## Tokens on parts

A component uses its own tokens first, then shared ones. Never a primitive.

| Part | Token | Tailwind |
|---|---|---|
| Background | `[component]-fill` | `bg-` |
| Text and icons | `[component]-content` | `text-` (icons follow it, see Icons) |
| Border | A border token from TOKENS.md, "Borders" | `border` |
| Field label, value, message, placeholder | `input-label`, `input-value`, `input-message`, `input-placeholder` | `text-` |
| Field error, on every part | `input-error` | |

A part that looks like another part uses that part's token: an option's label is
`input-value`. A new token is added the day a part needs its own value.

## Type, spacing and sizes

- Text uses a text token only: `text-misc-14-100-uc`, never a size and weight by hand.
- Spacing and padding use the steps in TOKENS.md, "Spacing and sizes". Nothing in between.
- Tap targets are 24px minimum, 44px preferred. A small control gets the bigger area from
  padding, not from a bigger look.
- Corners: `rounded-xs` for fields and cards, `rounded-pill` for pills and badges, none for
  buttons unless the design says so.
- Width: components fill their container (`w-full`) or hug their content. A fixed width is
  for icons only.

## Breakpoints

Desktop is the base. A component changes for smaller screens with Subframe's Tablet and
Mobile overrides (`tablet:` and `mobile:` in code), not with a second component or a
`mobile` variant. Size variants (`md`, `sm`) are a choice the page makes, not a breakpoint.

## Icons

- The icons are the template's: 53 SVGs in `test-template/src/assets/icons/`, already drawn
  in `currentColor`. They're uploaded to Subframe's custom icons once, and new ones come from
  Figma the same way: export as SVG, replace `#000` with `currentColor`, upload.
- Each glyph is drawn per size, named `[name]-[size]`: `chevrondown-xs` (8px),
  `chevrondown-sm` (12px), `chevrondown-md` (16px). The component picks the size, not the
  page: a `md` button uses `sm` icons, a `sm` button `xs` icons.
- An icon never has its own colour: it takes the text colour of its part.
- An icon that carries meaning on its own (an icon button) needs an `aria-label` in code;
  every other icon is `aria-hidden`.

## Accessibility

- The element is the real one: a button is a `<button>` (`type="button"` unless it
  submits), a link is an `<a>`, a field has a `<label>`.
- Contrast is the tokens' job; a component never lowers it with opacity.
- Everything that opens or closes (accordion, select, overlay) sets `aria-expanded` in
  `index.tsx`.

## Annotations

What Subframe can't show goes in an annotation on the component: behaviour, keyboard, what
a prop does when empty, what happens on error. One fact per annotation, written as a rule
("Escape closes the list and returns focus to the field"), never as a description of the
picture. They come out as code comments, and the agent builds `index.tsx` from them.

## Build order

The template's components, in Subframe's names. Each one is checked against the rules above
before the next.

| # | Component | Template | Notes |
|---|---|---|---|
| 1 | Icons | Icon | Upload the set first; check how a custom icon comes out in code |
| 2 | Button | ButtonPrimary, ButtonSecondary | `variant`, `size`, `leftIcon` or `rightIcon` (one at most) |
| 3 | IconButton | ButtonPrimaryIcon, ButtonSecondaryIcon | Same variants, an icon and an `aria-label` |
| 4 | Link | LinkPrimary | |
| 5 | TextField | InputTextfield, Field | Sets the field pattern every other field follows |
| 6 | PasswordField, PhoneField | InputPassword, InputPhone, Flag | |
| 7 | Select, Listbox | InputSelect, InputListbox and its Option and Search | `Listbox.Option`, `Listbox.Search` |
| 8 | Breadcrumb | BreadcrumbTrail, BreadcrumbItem | `Breadcrumb.Item` |
| 9 | Accordion | AccordionDefault, AccordionHeader | `Accordion.Header` |
| 10 | Tabs | TabBar, TabItem | `Tabs.Item` |

Then the structure components in STRUCTURE.md: Header, Footer and the layouts.

## Done means

- [ ] Every colour is a semantic token, and only parts that change have state tokens
- [ ] All states exist, and Focus is the outline
- [ ] Text uses text tokens, spacing uses the allowed steps
- [ ] Tablet and Mobile checked, overrides only where it changes
- [ ] Behaviour is in annotations
- [ ] Synced, and the code uses the real element
