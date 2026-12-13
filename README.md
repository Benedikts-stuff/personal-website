<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.svg">
    <img src=".github/assets/banner-light.svg" alt="benedikt-engel.me — Minimalist data-sheet portfolio built with Svelte 5" width="100%">
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/SvelteKit-2-FF3E00?style=flat-square&logo=svelte&logoColor=white" alt="SvelteKit 2">
  <img src="https://img.shields.io/badge/Svelte-5%20(runes)-FF3E00?style=flat-square&logo=svelte&logoColor=white" alt="Svelte 5 (runes)">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 6">
  <img src="https://img.shields.io/badge/Vercel-Node%2024-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel Node 24">
  <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="License MIT">
</p>

<p align="center"><b>My personal portfolio: a minimalist, data-sheet style SvelteKit site with a hand-written fuzzy search, bionic reading and a dark mode that never flashes.</b></p>

A portfolio should show projects, papers and experience at a glance, without clutter. This site lays them out like a technical data sheet: typed TypeScript data files drive accordions with deep links, a timeline, a skills grid and a hand-written trigram search, all built with SvelteKit and Svelte 5 runes. It is server-rendered on Vercel and live at **[benedikt-engel.me](https://benedikt-engel.me)**.

<p align="center">
  <a href="https://benedikt-engel.me/projects#melies">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/screenshot-dark.png">
      <img src=".github/assets/screenshot-light.png" alt="The projects page with the Méliès entry opened: accordion header, description and figure" width="85%">
    </picture>
  </a>
</p>
<p align="center"><i>/projects#melies: a deep link opens the matching accordion entry.</i></p>

## Highlights

- **Hand-written fuzzy search** without a search library: query, titles and descriptions are split into character trigrams and compared with the Jaccard coefficient, titles weighted 1.5 and context 0.9. Scores are normalized to the best hit and shown in five colour-coded similarity buckets ([`src/lib/search/`](src/lib/search)).
- **No theme flash:** an inline script in [`src/app.html`](src/app.html) sets the light or dark theme from `localStorage` or `prefers-color-scheme` before the first paint; [`src/app.css`](src/app.css) falls back to the OS setting when JavaScript is off.
- **Content as typed data:** projects, publications, timeline and skills live in [`src/lib/data/`](src/lib/data). One [`EntryAccordion`](src/lib/components/EntryAccordion.svelte) renders projects and publications, animates with a CSS `grid-template-rows` transition instead of a JS library and opens from the URL hash, which the timeline and the search link to.
- **Bionic reading** toggle that bolds roughly the first half of each word (short words stay plain) and leaves HTML tags alone ([`src/lib/text/bionic.ts`](src/lib/text/bionic.ts)), plus click and keyboard tooltips that shift to stay inside the viewport ([`src/routes/+layout.svelte`](src/routes/+layout.svelte)).
- **Lean and tested:** icons are compiled into the bundle at build time with unplugin-icons ([`vite.config.ts`](vite.config.ts)), and the ranking, highlighting, bionic reading and content consistency are covered by `node:test` unit tests without extra test dependencies ([`tests/`](tests)).

## Quickstart

Requires Node.js 22.18 or newer (the tests import TypeScript directly) and pnpm.

```bash
pnpm install
pnpm dev                    # http://localhost:5173
```

```bash
pnpm check                  # svelte-check: types and Svelte diagnostics
pnpm test                   # unit tests (node --test)
pnpm build && pnpm preview  # production build, served on http://localhost:4173
```

## How it works

```mermaid
flowchart LR
  D["src/lib/data/*.ts<br/>projects · publications · timeline · skills"] --> R["SvelteKit routes<br/>/ · /projects · /publications"]
  D --> I["searchIndex"]
  I --> S["Trigram Jaccard ranking<br/>title ×1.5 · context ×0.9"]
  S --> P["Search popover"]
  T["app.html inline theme script"] --> R
  R --> A["adapter-vercel<br/>server-rendered · Node 24"]
  A --> V["benedikt-engel.me"]
```

All content sits in typed modules under `src/lib/data`, so adding a project to `projects.ts` gives it an accordion entry, a deep link `/projects#<id>` and a search entry at once (figures go into `project-media.ts`). For a query, the search tokenizes the text, builds the character trigrams of every word, computes `(1.5 · J(title) + 0.9 · J(context)) / 2.4` per entry, divides by the best score and maps the percentage to a colour bucket. The pages are rendered on the server by `adapter-vercel`; the client hydrates them for the search, the accordions, the tooltips and the theme switch.

## Project structure

```text
src/
├── app.html                 # page shell with the inline theme script
├── app.css                  # design tokens, light/dark theme, tooltips
├── lib/
│   ├── components/          # Header, Footer, SearchPopOver, Timeline, SkillGrid, EntryAccordion
│   ├── config/site.ts       # site metadata and resume path
│   ├── data/                # projects, publications, timeline, skills, About text, search index
│   ├── search/              # trigram Jaccard ranking, similarity buckets
│   ├── text/bionic.ts       # bionic reading
│   └── assets/              # project figures, profile pictures
└── routes/                  # /, /projects, /publications, /imprint
static/                      # resume, papers, social preview image, robots.txt
tests/                       # node:test unit tests and fixtures
```

## Background

My personal website, built from scratch in 2026 alongside my M.Sc. in Computer Science at KIT. The design follows a "data sheet" idea: zero clutter and progressive disclosure, with sharp edges as the first layer and soft, rounded corners on hover as the second.

## License

The source code is released under the MIT license — see [LICENSE](LICENSE). The license does not cover the site content: the resume, papers and other PDFs, images and texts are © Benedikt Engel, all rights reserved.

<p align="center"><sub>Built by <a href="https://github.com/Benedikts-stuff">Benedikt Engel</a></sub></p>
