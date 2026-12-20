<p align="center">
  <img src="./assets/readme/brand.svg" alt="Chromaline" width="340" />
</p>

<p align="center">
  Tactile line-art components and isometric vector figures for React.<br />
  <strong>22 components</strong> · React 19 · Tailwind CSS v4 · shadcn registry
</p>

<p align="center">
  <a href="#components">Components</a> ·
  <a href="#install">Install</a> ·
  <a href="#development">Development</a>
</p>

---

![Chromaline component showcase](./assets/readme/hero.png)

## Overview

Chromaline is a collection of interactive React components with live documentation pages. Each component is drawn with vector line art, tuned with pointer and spring physics, themeable with CSS variables, and installable into another project through the shadcn registry.

- **Line art in code** — shapes are drawn with SVG and vector geometry, not flat image assets.
- **Tactile interactions** — springs, inertia, and pointer response are built into every component.
- **Themeable** — light and dark modes are driven by CSS variables.
- **Registry ready** — components ship with their source, dependencies, and styles for shadcn.

## Components

| Group              | Components                                                                                |
| ------------------ | ----------------------------------------------------------------------------------------- |
| **Layout & media** | Folder Tray · Folder · Aspect Ratio · Stack · Image Accordion · Carousel                  |
| **Controls**       | Button · Select Bar · Toggle · Like · Save · Seek · Time Scrubber · Wake Slider · Counter |
| **Input & tools**  | Palette · Heatmap · Fluid Search · Label Input · Label Textarea · Create Menu · Checklist |

Browse live previews and props at `/` or under `/components/[name]`.

## Install

Components are distributed through the shadcn registry. One command adds a component with its source, dependencies, and Chromaline CSS variables:

```bash
pnpm dlx shadcn@latest add http://localhost:3000/r/folder-tray.json
```

Replace the host with your deployed domain. The full index is at [`/r/index.json`](./public/r/index.json), and individual items live at `/r/[name].json`.

## Quick start

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the showcase.

## Tech stack

- [Next.js 16](https://nextjs.org) App Router and React 19
- [Tailwind CSS v4](https://tailwindcss.com) with CSS variables for light and dark themes
- [Framer Motion](https://motion.dev) for component motion
- [Hairline](https://github.com/lucasmarkes/hairline) for the Folder Tray riffle physics
- TypeScript, ESLint, and Prettier

## Development

| Command               | Description                                          |
| --------------------- | ---------------------------------------------------- |
| `pnpm dev`            | Start the development server                         |
| `pnpm build`          | Rebuild the registry, then create a production build |
| `pnpm build:registry` | Regenerate `public/r/*.json` and `registry.json`     |
| `pnpm lint`           | Run ESLint                                           |
| `pnpm typecheck`      | Run the TypeScript compiler                          |
| `pnpm format`         | Format the repository with Prettier                  |

Registry output is generated from `components/ui/*` and served from `/r/index.json` and `/r/[name].json`. Theming lives in `components/providers/theme-provider.tsx`.

## Author

Built by [Thamindu Dasanayake](https://thamindu.runs-on.dev).
