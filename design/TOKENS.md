# Tokens

How this project's tokens are set up. Subframe is the source of truth: the theme lives in
Subframe, and `src/ui/theme.css` is what its sync writes. What Subframe's theme can't hold
lives in `src/app/globals.css`, which sync never touches.

The starting values are the Figma template's (E-com Template 2.0), uploaded once from
[theme-import.css](./theme-import.css). That file has every value; this one has the rules.

## Two layers

| Layer | Named | Used by |
|---|---|---|
| Primitives | `base-*`, `semantic-*` (`semantic-red-500`), and `brand-*` once a project has a brand | Only by semantic tokens |
| Semantic | What it's for | Components and pages |

- A component never uses a primitive. `bg-base-black` in `src/ui/` is an error.
- Dark values are set on the semantic layer only. A primitive has the same value in both
  modes, so `base-gray-800` always means that gray.
- Tailwind's own palette is switched off (`src/app/palette-off.css`), so `bg-red-500`
  doesn't exist.

## Names

Short, because Subframe's picker cuts names off at about 18 characters, and with the role
word in them, because the picker ranks a colour higher when its name matches the property:
`fill` and `background` come first in the Background picker.

- **Shared tokens have no prefix:** `background`, `background-surface`, `border`,
  `content-primary`, `content-secondary`, `content-disabled`, `link`, `breadcrumb`,
  `focus`, `error`, `warning`, `success`, `scroll-thumb`, `gradient-soft`,
  `overlay-backdrop`. In code: `bg-background`, `text-content-primary`, `border-border`.
- **Component tokens are `[component]-[type]-[property]-[state]`:** `button-primary-fill-hover`,
  `input-border-focus`. Properties are `fill`, `content` and `border`, plus `label`,
  `value`, `message`, `placeholder` and `check` on fields.
- **The default state has no suffix:** `button-primary-fill`, then
  `button-primary-fill-hover`, `-pressed`, `-disabled`. Fields run `-hover`, `-focus`,
  `-disabled`.
- **Only what changes gets a token.** A state that looks like the default has no token: the
  component simply doesn't change it. A part that looks like another part of the same
  component uses that part's token (an option's label is `input-value`). Add a token the
  day a state or part needs its own value, not before.
- Every error colour on a field is one token, `input-error`.
- `semantic-` only ever means a primitive. The template's themed `semantic-error`,
  `-warning` and `-success` are `error`, `warning` and `success` here.
- Subframe's own defaults (`brand-primary`, `default-font`, `subtext-color`,
  `neutral-border`, `default-background`) are deleted if Subframe allows it, otherwise
  they point to ours.
- No numbers or sorting characters in names: they'd reach the code.

## Folders in Subframe

Folders only group tokens in the editor; they never change a name in code. A number in
front sets their order. Semantic folders come first and primitives last, so primitives
sit at the bottom of every picker. Each folder holds one small group, so the alphabetical
sort inside it stays readable.

| Folder | Tokens |
|---|---|
| 10 Content | `content-*` |
| 11 Surface | `background`, `background-surface`, `border` |
| 12 Link | `link`, `link-*` |
| 13 Breadcrumb | `breadcrumb`, `breadcrumb-*` |
| 14 Status | `focus`, `error`, `warning`, `success` |
| 15 Effects | `gradient-*`, `overlay-*`, `scroll-*` |
| 20 Button primary | `button-primary-*` |
| 21 Button secondary | `button-secondary-*` |
| 30 Input field | `input-fill*`, `input-border*`, `input-label*`, `input-value*`, `input-message*`, `input-placeholder`, `input-check*`, `input-error` |
| 31 Input option | `input-option-*` |
| 40 Feedback | `feedback-*` |
| 41 Badge | `badge-*` |
| 90 Base | `base-*` |
| 91 Semantic | `semantic-*` |
| 99 Subframe defaults | Subframe's own defaults, if it won't let them go |

A new component gets the next free number in its range: 20s actions, 30s fields, 40s
feedback and badges, 50s to 80s for the rest.

## Borders

Borders are their own tokens in Subframe: a colour token, a width and a style together.
All are solid and 1px (the template's `stroke-default`):

| Border | Colour |
|---|---|
| `default` | border |
| `input` | input-border |
| `input-focus` | input-border-focus |
| `error` | input-error |
| `button-secondary` | button-secondary-border |

Focus isn't a border: it's `focus-visible:outline-1 outline-focus outline-offset-2` on the
component's Focused state, so it doesn't move the layout.

## Breakpoints

Subframe builds desktop first: Desktop is the base, every other breakpoint is a max width.
They match the template's mobile, tablet and desktop ranges.

| Breakpoint | Applies | Prefix | Margin | Gutter |
|---|---|---|---|---|
| Desktop | 1280px and up (base) | none | 24px (`6`) | 16px (`4`) |
| Tablet | 768 to 1279px | `tablet:` | 20px (`5`) | 12px (`3`) |
| Mobile | up to 767px | `mobile:` | 16px (`4`) | 8px (`2`) |

More are added when a design needs them, never ahead. Tailwind's `sm:`, `md:` and `lg:` are
min-width and aren't used.

## Spacing and sizes

Subframe's theme has no spacing. Every step of the template's scale is a Tailwind step
already, so we use Tailwind's numbers and nothing custom. Only these steps are allowed:

| Template | Tailwind | px |
|---|---|---|
| 4xs | `0.5` | 2 |
| 3xs | `1` | 4 |
| 2xs | `1.5` | 6 |
| xs | `2` | 8 |
| sm | `3` | 12 |
| md | `4` | 16 |
| lg | `5` | 20 |
| xl | `6` | 24 |
| 2xl | `8` | 32 |
| 3xl | `10` | 40 |
| 4xl | `12` | 48 |
| 5xl | `14` | 56 |
| 6xl | `16` | 64 |
| 7xl | `18` | 72 |
| 8xl | `20` | 80 |
| 9xl | `24` | 96 |
| 10xl | `26` | 104 |
| 11xl | `30` | 120 |
| 12xl | `40` | 160 |

Tap targets: 24px (`6`) minimum, 44px (`11`) preferred. Icon sizes: xs 8, sm 12, md 16,
lg 20, xl 24, 2xl 32, 3xl 40px (`size-2` to `size-10`). Fields: 140px minimum width,
1000px maximum (`min-w-35`, `max-w-250`).

## Code only (globals.css)

| What | Classes |
|---|---|
| Motion presets | `duration-micro` + `ease-micro`, `duration-move` + `ease-move`, `duration-overlay-in` + `ease-overlay-in`, `duration-overlay-out` + `ease-overlay-out`, `duration-loop` + `ease-loop`, `duration-reveal` + `ease-reveal` |
| Gradients | `bg-gradient-soft-[down, up, left, right]`, `bg-gradient-hard-[same]`, on the semantic stops |
| Scroll bar | Thin, `scroll-thumb` on `scroll-track` |
| Reduced motion | Only opacity transitions, no animations |
| Texture | `texture-noise` |
| Helpers | `scrollbar-none`, `grid-rows-0fr`, `grid-rows-1fr`, `clip-focus-margin` |

Motion doesn't show on a still canvas anyway, so it's fine for it to live in code only.
