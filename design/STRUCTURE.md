# Structure

How pages, page templates, navigation and overlays are set up. Components are in
[COMPONENTS.md](./COMPONENTS.md), tokens in [TOKENS.md](./TOKENS.md).

## What Subframe has, and what reaches the code

| In Subframe | What it is | In code | Use it for |
|---|---|---|---|
| Component | Props, variants, states, subcomponents | Synced to `src/ui/components/` | Everything the code renders |
| Layout | A page shell with one `children` slot | Synced to `src/ui/layouts/` | Page templates |
| Page | One screen: a layout with components in it | Not synced; read by the agent | The design of one route |
| Snippet | A copied group of components | Never | Shortcuts while designing. Anything the code needs becomes a component |
| Canvas | Pages placed as a journey, with annotations | Never | Flows, states, and how pages connect |

Only components and layouts are code. A page is the reference a route is built from.

## Page templates are layouts

| Layout | Holds | Used by |
|---|---|---|
| `ShopLayout` | Header, `children`, Footer | Every shop page |
| `CheckoutLayout` | Minimal header (logo, back), `children`, no footer | Checkout |
| `DrawerLayout` | A panel from the side, with a title, close button and `children` | Cart, mobile menu, filters |
| `DialogLayout` | A centered panel on `overlay-backdrop`, with a title, close button and `children` | Size guide, login, confirmations |

A new layout is added when a page can't be built from these, never ahead.

## Navigation

- `Header` is a component with slots: `logo`, `nav`, `actions` (search, account, basket).
  Its links are a subcomponent, `Header.NavItem`.
- The mobile header is a Tablet and Mobile override on the same `Header`: the nav hides
  and a menu button shows. Not a second component.
- `MobileMenu` is a page on `DrawerLayout`. The menu button opens it.
- `Footer` is a component with slots for its columns.
- The menu items in Subframe are examples. The real ones come from the CMS in code.

## Overlays

- An overlay is a page on `DrawerLayout` or `DialogLayout`.
- In Subframe, a click interaction opens it, so the journey can be clicked through in the
  preview. That interaction doesn't reach the code.
- In code, whether an overlay is open is state in `index.tsx` or the page. The overlay
  traps focus, closes on Escape and on the backdrop, and returns focus to what opened it.
- Motion: `duration-overlay-in` + `ease-overlay-in` in, `duration-overlay-out` +
  `ease-overlay-out` out.

## Pages

Named after the route, each on one layout:

| Page | Layout | Route |
|---|---|---|
| Home | ShopLayout | `/` |
| PLP | ShopLayout | `/[category]` |
| PDP | ShopLayout | `/[category]/[product]` |
| Cart | DrawerLayout | Opens from the header |
| Checkout | CheckoutLayout | `/checkout` |
| Account | ShopLayout | `/account` |

A page uses example content. A state that changes the page (empty, loading, error, out of
stock) is its own page, named `[Page] [state]`: `Cart empty`, `PDP out of stock`.

## Canvases

One canvas per journey: "Browse to cart" holds Home, PLP, PDP and Cart with their states.
The canvas is where the flow is designed and explained; it never reaches the code.

## Annotations

Annotations are how behaviour reaches the code: they come out as comments, and the agent
builds from them.

- On a component: how it behaves (see COMPONENTS.md, "Annotations").
- On a page: where its data comes from and what happens on error ("Products from Centra,
  24 per page, more on scroll").
- On a canvas: how pages connect ("Add to basket opens Cart; Cart stays open on the PDP").
- One fact per annotation, written as a rule. Never a description of the picture.

## In code (Next.js)

```
src/ui/                         Subframe's sync, never edited
  components/Header/            Header.tsx (synced), index.tsx (menu state, CMS items)
  layouts/ShopLayout/
src/app/
  (shop)/layout.tsx             <ShopLayout> around every shop route
  (shop)/page.tsx               Home
  (shop)/[category]/page.tsx    PLP
  (checkout)/layout.tsx         <CheckoutLayout>
  (checkout)/checkout/page.tsx  Checkout
```

- One Subframe layout is one Next.js route group layout. Routing never comes from Subframe.
- A route is built from the Subframe page: the agent reads it (`get_page_info` in the
  Subframe MCP) and composes it from synced components. Exported page markup is never pasted.
- Data (Centra, Storyblok), open state and routing live in `page.tsx` and `index.tsx` only.

## Build order

1. Tokens (done)
2. Components, in the order in COMPONENTS.md
3. Header, Footer
4. The four layouts
5. One canvas, "Browse to cart", with its states and annotations
6. Sync, and build those routes, to check that the chain holds before anything else
