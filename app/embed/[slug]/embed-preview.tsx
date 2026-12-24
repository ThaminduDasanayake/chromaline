"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ForcedThemeProvider, type Theme } from "@/components/providers/theme-provider";

function EmbedLoading() {
  return (
    <div aria-hidden="true" className="absolute inset-0 h-full w-full bg-white dark:bg-[#09090b]" />
  );
}

const FolderTrayPreview = dynamic(
  () => import("@/components/showcase/folder-tray-preview").then((mod) => mod.FolderTrayPreview),
  { loading: EmbedLoading }
);

function FolderTrayEmbedPreview() {
  return <FolderTrayPreview showControls={false} />;
}

const PREVIEWS: Record<string, React.ComponentType> = {
  "aspect-ratio": dynamic(
    () =>
      import("@/components/showcase/aspect-ratio-card-preview").then(
        (mod) => mod.AspectRatioCardPreview
      ),
    { loading: EmbedLoading }
  ),
  button: dynamic(
    () => import("@/components/showcase/button-card-preview").then((mod) => mod.ButtonCardPreview),
    { loading: EmbedLoading }
  ),
  carousel: dynamic(
    () =>
      import("@/components/showcase/carousel-card-preview").then((mod) => mod.CarouselCardPreview),
    { loading: EmbedLoading }
  ),
  checklist: dynamic(
    () =>
      import("@/components/showcase/checklist-card-preview").then(
        (mod) => mod.ChecklistCardPreview
      ),
    { loading: EmbedLoading }
  ),
  "copy-button": dynamic(
    () =>
      import("@/components/showcase/copy-button-card-preview").then(
        (mod) => mod.CopyButtonCardPreview
      ),
    { loading: EmbedLoading }
  ),
  counter: dynamic(
    () =>
      import("@/components/showcase/counter-card-preview").then((mod) => mod.CounterCardPreview),
    { loading: EmbedLoading }
  ),
  "create-menu": dynamic(
    () =>
      import("@/components/showcase/create-menu-card-preview").then(
        (mod) => mod.CreateMenuCardPreview
      ),
    { loading: EmbedLoading }
  ),
  "fluid-search": dynamic(
    () =>
      import("@/components/showcase/fluid-search-card-preview").then(
        (mod) => mod.FluidSearchCardPreview
      ),
    { loading: EmbedLoading }
  ),
  folder: dynamic(
    () => import("@/components/showcase/folder-card-preview").then((mod) => mod.FolderCardPreview),
    { loading: EmbedLoading }
  ),
  "folder-tray": FolderTrayEmbedPreview,
  "heat-word": dynamic(
    () =>
      import("@/components/showcase/heat-word-card-preview").then((mod) => mod.HeatWordCardPreview),
    { loading: EmbedLoading }
  ),
  heatmap: dynamic(
    () =>
      import("@/components/showcase/heatmap-card-preview").then((mod) => mod.HeatmapCardPreview),
    { loading: EmbedLoading }
  ),
  "image-accordion": dynamic(
    () =>
      import("@/components/showcase/image-accordion-card-preview").then(
        (mod) => mod.ImageAccordionCardPreview
      ),
    { loading: EmbedLoading }
  ),
  "label-input": dynamic(
    () =>
      import("@/components/showcase/label-input-card-preview").then(
        (mod) => mod.LabelInputCardPreview
      ),
    { loading: EmbedLoading }
  ),
  "label-textarea": dynamic(
    () =>
      import("@/components/showcase/label-textarea-card-preview").then(
        (mod) => mod.LabelTextareaCardPreview
      ),
    { loading: EmbedLoading }
  ),
  like: dynamic(
    () => import("@/components/showcase/like-card-preview").then((mod) => mod.LikeCardPreview),
    { loading: EmbedLoading }
  ),
  palette: dynamic(
    () =>
      import("@/components/showcase/palette-card-preview").then((mod) => mod.PaletteCardPreview),
    { loading: EmbedLoading }
  ),
  seek: dynamic(
    () => import("@/components/showcase/seek-card-preview").then((mod) => mod.SeekCardPreview),
    { loading: EmbedLoading }
  ),
  "select-bar": dynamic(
    () =>
      import("@/components/showcase/select-bar-card-preview").then(
        (mod) => mod.SelectBarCardPreview
      ),
    { loading: EmbedLoading }
  ),
  stack: dynamic(
    () => import("@/components/showcase/stack-card-preview").then((mod) => mod.StackCardPreview),
    { loading: EmbedLoading }
  ),
  "time-scrubber": dynamic(
    () =>
      import("@/components/showcase/time-scrubber-card-preview").then(
        (mod) => mod.TimeScrubberCardPreview
      ),
    { loading: EmbedLoading }
  ),
  toggle: dynamic(
    () => import("@/components/showcase/toggle-card-preview").then((mod) => mod.ToggleCardPreview),
    { loading: EmbedLoading }
  ),
  "wake-slider": dynamic(
    () =>
      import("@/components/showcase/wake-slider-card-preview").then(
        (mod) => mod.WakeSliderCardPreview
      ),
    { loading: EmbedLoading }
  ),
};

export function EmbedPreview({ slug, theme }: { slug: string; theme: Theme }) {
  const Preview = PREVIEWS[slug];
  if (!Preview) return null;

  return (
    <ForcedThemeProvider theme={theme}>
      <Preview />
    </ForcedThemeProvider>
  );
}
