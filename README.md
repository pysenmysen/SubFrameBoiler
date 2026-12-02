# Subframe boilerplate

The starting point for a project designed and built in [Subframe](https://subframe.com),
with Next.js, Tailwind 4 and React. Subframe is the source of truth for the theme and the
components; this repo is where they're used.

## Start

```bash
npm install
npx @subframe/cli@latest init
npx @subframe/cli@latest sync --all
npm run dev
```

`init` links the repo to your Subframe project (`.subframe/sync.json`). `sync` writes the
theme to `src/ui/theme.css` and the components to `src/ui/components/`. Never edit those
files: the next sync overwrites them. Logic goes in a component's `index.tsx`, marked
`// @subframe/sync-disable`.

## Where things are

| File | What |
|---|---|
| `CLAUDE.md` | The rules the AI follows, here and in Subframe's agent |
| `design/TOKENS.md` | How the tokens are set up, and the rules for using them |
| `design/COMPONENTS.md` | How every component is built, and the build order |
| `design/STRUCTURE.md` | Layouts, pages, navigation, overlays and annotations |
| `design/theme-import.css` | The template theme, uploaded once in Subframe: Theme › Upload from file |
| `src/app/globals.css` | What Subframe's theme can't hold: motion, gradients, scroll bar, helpers |
| `src/app/palette-off.css` | Switches off Tailwind's own colours |
