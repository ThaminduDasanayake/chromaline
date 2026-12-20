<p align="center">
  <a href="https://chromaline.vercel.app/">
    <img src="./assets/readme/brand.svg" alt="Chromaline" width="340" />
  </a>
</p>

<p align="center">
  Tactile line-art components and isometric vector figures for React.<br />
  <strong>23 components</strong> · React 19 · Tailwind CSS v4 · shadcn registry
</p>

<p align="center">
  <a href="https://chromaline.vercel.app/">Live showcase</a> ·
  <a href="#take-a-component">Take a component</a> ·
  <a href="#the-shelf">The shelf</a> ·
  <a href="#see-them-all">See them all</a>
</p>

---

[![Chromaline component showcase](./assets/readme/hero.png)](https://chromaline.vercel.app/)

Chromaline is a collection of interactive React components with live documentation pages. Each component is drawn with vector line art, tuned with pointer and spring physics, themeable with CSS variables, and installable into another project through the shadcn registry.

## Take a component

Components are distributed through the shadcn registry. One command adds a component with its source, dependencies, and the CSS variables it reads (prefixed `--chroma-`, so your theme is untouched; dark mode follows `.dark`):

```bash
pnpm dlx shadcn@latest add https://chromaline.vercel.app/r/folder-tray.json
```

The full list is [`/r/index.json`](./public/r/index.json), and each component's documentation page has its own command.

- **Props are the knobs.** Set them in the showcase, then pass the same values in your app. Every prop is optional.
- **By hand.** Each component is a single file in `components/ui/`. Copy the one you want and install the dependencies it imports.
- **Using an agent?** Paste the component's install command into your assistant.

## The shelf

### Press

- **Button** — a tactile 3D push button with spring press kinematics and multiple variants.
- **Toggle** — a switch whose droplet stretches as it slides across the track.
- **Like** — press the heart and it bursts while the count rolls up a digit.
- **Save** — a bookmark that blooms, bursts and rolls the count.
- **Checklist** — ticking rows that draw their checkmarks and strike through.
- **Folder Tray** — an isometric tray of folders with spring riffle physics and active-folder captions.
- **Folder** — a vector folder card with customizable tabs, colors, labels and links.
- **Counter** — a rolling number with plus/minus, hold-to-speed and drag-to-fling.

### Swipe

- **Stack** — a stack of photo cards that opens into a viewer and dismisses cleanly.
- **Carousel** — a turntable of portrait cards that drift, lean under the pointer and swipe round.

### Hover

- **Image Accordion** — hover a photo and it opens while its neighbours give way.
- **Heatmap** — dots that melt into a heat map under your cursor.
- **Heat Word** — a grey word that turns into a heat map of its own shape under the cursor.
- **Palette** — a harmonised color palette with a shuffle.
- **Fluid Search** — a search pill that fluidly separates into an input and close circle.
- **Seek** — a search icon that springs into a search field as one object.

### Slide

- **Wake Slider** — a range of thin bars that spring up in a wake behind the hand.
- **Time Scrubber** — a ruler picker that flings and coasts to the nearest step.
- **Select Bar** — a segmented bar for pills, icons or swatches with a sliding selection.

### Type

- **Label Input** — a field whose label lifts into the top edge on focus.
- **Label Textarea** — a multiline field with the same floating label behavior.

### Select

- **Aspect Ratio** — a crop switcher that keeps the same area across 4:3, 1:1 and 3:4.
- **Create Menu** — a pill that spreads into the create menu it was all along.

Browse every component and its props at `/` or under `/components/[name]`.

## See them all

Browse every component and its props in the live showcase:

[chromaline.vercel.app](https://chromaline.vercel.app/)

## Author

Built by [Thamindu Dasanayake](https://thamindu.runs-on.dev).
