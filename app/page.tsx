import React from "react";
import { SiteHeader, SiteFooter } from "@/components/layout";
import {
  ComponentCard,
  FolderTrayPreview,
  FolderCardPreview,
  ButtonCardPreview,
  SelectBarCardPreview,
  SeekCardPreview,
  HeatmapCardPreview,
  ToggleCardPreview,
  LabelInputCardPreview,
  LabelTextareaCardPreview,
  AspectRatioCardPreview,
  CounterCardPreview,
  WakeSliderCardPreview,
  PaletteCardPreview,
  TimeScrubberCardPreview,
  ChecklistCardPreview,
  CreateMenuCardPreview,
  FluidSearchCardPreview,
  StackCardPreview,
  LikeCardPreview,
  SaveCardPreview,
} from "@/components/showcase";

export default function ChromalineHomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#ffffff] font-sans text-[#17181a] transition-colors duration-200 selection:bg-slate-200 dark:bg-[#0a0a0a] dark:text-zinc-100 dark:selection:bg-zinc-800">
      {/* Top Minimal Navbar */}
      <SiteHeader />

      {/* Main Canvas */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 md:px-8 md:py-16">
        {/* Minimal Section Header */}
        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            Components
          </h1>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-zinc-400">
            Physical line-art components built with vector mathematics, solid colorways, and pointer
            physics.
          </p>
        </div>

        {/* Row-Major Responsive Grid with Dynamic Non-Uniform Preview Shapes */}
        <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Folder Tray (Tall) */}
          <ComponentCard
            title="Folder Tray"
            href="/components/folder-tray"
            heightClassName="h-[440px]"
          >
            <FolderTrayPreview showControls={false} />
          </ComponentCard>

          {/* Card 2: Folder (Medium) */}
          <ComponentCard title="Folder" href="/components/folder" heightClassName="h-[340px]">
            <FolderCardPreview />
          </ComponentCard>

          {/* Card 3: Button (Compact) */}
          <ComponentCard title="Button" href="/components/button" heightClassName="h-[260px]">
            <ButtonCardPreview />
          </ComponentCard>

          {/* Card 4: Palette (Medium) */}
          <ComponentCard title="Palette" href="/components/palette" heightClassName="h-[340px]">
            <PaletteCardPreview />
          </ComponentCard>

          {/* Card 5: Checklist (Tall) */}
          <ComponentCard title="Checklist" href="/components/checklist" heightClassName="h-[420px]">
            <ChecklistCardPreview />
          </ComponentCard>

          {/* Card 6: Seek (Compact) */}
          <ComponentCard title="Seek" href="/components/seek" heightClassName="h-[260px]">
            <SeekCardPreview />
          </ComponentCard>

          {/* Card 7: Counter (Medium) */}
          <ComponentCard title="Counter" href="/components/counter" heightClassName="h-[320px]">
            <CounterCardPreview />
          </ComponentCard>

          {/* Card 8: Toggle (Compact) */}
          <ComponentCard title="Toggle" href="/components/toggle" heightClassName="h-[260px]">
            <ToggleCardPreview />
          </ComponentCard>

          {/* Card 9: Heatmap (Tall) */}
          <ComponentCard title="Heatmap" href="/components/heatmap" heightClassName="h-[420px]">
            <HeatmapCardPreview />
          </ComponentCard>

          {/* Card 10: Fluid Search (Compact) */}
          <ComponentCard
            title="Fluid Search"
            href="/components/fluid-search"
            heightClassName="h-[260px]"
          >
            <FluidSearchCardPreview />
          </ComponentCard>

          {/* Card 11: Stack (Tall) */}
          <ComponentCard title="Stack" href="/components/stack" heightClassName="h-[440px]">
            <StackCardPreview />
          </ComponentCard>

          {/* Card 12: Label Input (Paired with Textarea) */}
          <ComponentCard
            title="Label Input"
            href="/components/label-input"
            heightClassName="h-[300px]"
          >
            <LabelInputCardPreview />
          </ComponentCard>

          {/* Card 13: Label Textarea (Kept directly next to Label Input) */}
          <ComponentCard
            title="Label Textarea"
            href="/components/label-textarea"
            heightClassName="h-[320px]"
          >
            <LabelTextareaCardPreview />
          </ComponentCard>

          {/* Card 14: Aspect Ratio (Tall - 420px un-squished height for 4:3, 1:1, 3:4 crops and bottom controls bar) */}
          <ComponentCard
            title="Aspect Ratio"
            href="/components/aspect-ratio"
            heightClassName="h-[420px]"
          >
            <AspectRatioCardPreview />
          </ComponentCard>

          {/* Card 15: Select Bar (Medium - 360px un-squished height for all 3 docks) */}
          <ComponentCard
            title="Select Bar"
            href="/components/select-bar"
            heightClassName="h-[360px]"
          >
            <SelectBarCardPreview />
          </ComponentCard>

          {/* Card 16: Like (Medium/Square - Hero Micro-Interaction) */}
          <ComponentCard title="Like" href="/components/like" heightClassName="h-[350px]">
            <LikeCardPreview />
          </ComponentCard>

          {/* Card 17: Save (Medium/Square - Bookmark Micro-Interaction) */}
          <ComponentCard title="Save" href="/components/save" heightClassName="h-[350px]">
            <SaveCardPreview />
          </ComponentCard>

          {/* Card 18: Create Menu (Tall) */}
          <ComponentCard
            title="Create Menu"
            href="/components/create-menu"
            heightClassName="h-[420px]"
          >
            <CreateMenuCardPreview />
          </ComponentCard>

          {/* Card 19: Time Scrubber (Medium) */}
          <ComponentCard
            title="Time Scrubber"
            href="/components/time-scrubber"
            heightClassName="h-[340px]"
          >
            <TimeScrubberCardPreview />
          </ComponentCard>

          {/* Card 20: Wake Slider (Compact) */}
          <ComponentCard
            title="Wake Slider"
            href="/components/wake-slider"
            heightClassName="h-[260px]"
          >
            <WakeSliderCardPreview />
          </ComponentCard>
        </div>
      </main>

      {/* Clean Minimal Footer */}
      <SiteFooter />
    </div>
  );
}
