# Chromaline

Chromaline is a collection of tactile, line-art React components and isometric vector figures with customizable colorways. Each component ships with an interactive documentation page and can be installed directly into another project through the shadcn registry.

## Components

The library includes:

- **Folder Tray** — interactive 3D isometric folder tray with spring physics, active-folder captions, link support, and a detail dialog
- **Folder** — standalone 2D vector folder card with customizable tabs, colors, labels, and optional link/button behavior
- **Button** — tactile 3D push button with spring press kinematics and multiple variants
- **Select Bar**, **Toggle**, **Like**, **Checklist**, **Save**, **Stack**
- **Seek**, **Time Scrubber**, **Wake Slider**, **Counter**
- **Palette**, **Heatmap**, **Fluid Search**, **Label Input**, **Label Textarea**, **Create Menu**, **Aspect Ratio**, **Image Accordion**, **Carousel**, **Copy Button**

Browse all components and their props at `/` or on the individual `/components/[name]` pages.

## Tech Stack

- [Next.js 16](https://nextjs.org) App Router with React 19
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion](https://motion.dev)
- [Hairline](https://github.com/lucasmarkes/hairline) for the folder tray riffle physics
- [shadcn registry](https://ui.shadcn.com/docs/registry) format for component distribution
- TypeScript, ESLint, and Prettier

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the component showcase.

The dev script runs `next dev --webpack`. The production build uses the same webpack pipeline.

## Scripts

| Command               | Description                                                             |
| --------------------- | ----------------------------------------------------------------------- |
| `pnpm dev`            | Start the development server                                            |
| `pnpm build`          | Rebuild the component registry, then create a production build          |
| `pnpm build:registry` | Regenerate `public/r/*.json` and `registry.json` from `components/ui/*` |
| `pnpm start`          | Start the production server                                             |
| `pnpm lint`           | Run ESLint                                                              |
| `pnpm lint:fix`       | Run ESLint and fix issues                                               |
| `pnpm typecheck`      | Run the TypeScript compiler in `--noEmit` mode                          |
| `pnpm format`         | Format the repository with Prettier                                     |
| `pnpm format:check`   | Check formatting without writing changes                                |

`pnpm build` runs `node scripts/build-registry.js` before `next build`. That script reads the component source files and rewrites the generated registry output, so expect `public/r/*.json` and `registry.json` to change when component source changes.

## Registry

Generated registry items are stored in `public/r/` and served at:

- `/r/index.json` — registry index
- `/r/[name].json` — individual registry item (for example `/r/folder-tray.json`)

Install a component into another project with the shadcn CLI:

```bash
pnpm dlx shadcn@latest add http://localhost:3000/r/folder-tray.json
```

Replace the host with your deployed domain when installing from production. Registry items include their component source, dependencies, and Chromaline CSS variables for shadcn auto-injection.

## Theming

The site supports light and dark mode through `components/providers/theme-provider.tsx`.

- Unset preference follows the operating system color scheme.
- User selections are saved to `localStorage` and synchronized to a cookie.
- The root layout reads the cookie server-side and sets the theme class before paint, avoiding a light-mode flash on reload.
- Components can also be scoped to a local theme with `data-theme="light"` or `data-theme="dark"`.

## Project Structure

```text
app/
  components/[name]/   Component documentation pages
  api/                 Route handlers
  r/[name]/            Registry JSON route
  layout.tsx           Root layout, metadata, and theme bootstrap
  page.tsx             Component showcase homepage
components/
  ui/                  Installable components
  showcase/            Interactive previews used by pages
  docs/                Documentation UI (previews, install tabs, props tables)
  layout/              Site header, footer, wordmark, and theme toggle
  providers/           Theme provider
lib/                   Shared utilities and theme helpers
public/r/              Generated registry JSON files
scripts/               Registry generator
registry.json          Generated shadcn registry manifest
```

## Adding or Updating a Component

1. Add or edit the component in `components/ui/`.
2. Add its showcase preview in `components/showcase/` and its page in `app/components/[name]/`.
3. Register the component in `scripts/build-registry.js` so it is included in the generated registry.
4. Run `pnpm build:registry` (or `pnpm build`) to refresh the registry output.
5. Verify with:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Author

Built by [Thamindu Dasanayake](https://thamindu.runs-on.dev).
