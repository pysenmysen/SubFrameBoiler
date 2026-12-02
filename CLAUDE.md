# Subframe boilerplate

Designed in Subframe, built in Next.js with Tailwind 4 and React. Subframe is the source of
truth for the theme, components and layouts; this repo uses them.

Read before building:

- [design/TOKENS.md](design/TOKENS.md): colours, type, borders, breakpoints, spacing, motion
- [design/COMPONENTS.md](design/COMPONENTS.md): how every component is built, and the order
- [design/STRUCTURE.md](design/STRUCTURE.md): layouts, pages, navigation, overlays, annotations

## Rules

- Never edit `src/ui/theme.css` or a synced component or layout: the next sync overwrites
  it. Behaviour goes in the component's `index.tsx`, marked `// @subframe/sync-disable`.
- Components use semantic tokens only. A primitive (`base-*`, `semantic-*`) in a component
  is an error. Tailwind's own palette is switched off.
- Spacing uses the steps in TOKENS.md, nothing in between. Text uses text tokens only.
- Desktop is the base; smaller screens use `tablet:` and `mobile:`. Never `sm:`, `md:`, `lg:`.
- Focus is `focus-visible:outline-1 outline-focus outline-offset-2`, never a border.
- Motion is a `duration-*` and `ease-*` pair from `src/app/globals.css`.
- One rule for every component: if a component needs its own rule, change the rule in
  COMPONENTS.md for all of them instead.
- Annotations in Subframe are requirements. Build them into `index.tsx` or the page.
- Data, open state and routing live in code, never in Subframe.

## Commands

```bash
npx @subframe/cli@latest sync --all
npm run dev
```
