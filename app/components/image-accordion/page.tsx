"use client";

import React, { useState } from "react";
import { ImagesIcon } from "@phosphor-icons/react";
import { ImageAccordion } from "@/components/ui/image-accordion";
import {
  DocsLayout,
  ComponentPreview,
  InstallationSection,
  UsageSection,
  PropsTable,
  PropItem,
} from "@/components/docs";

const CODE_EXAMPLE_LINES = [
  {
    num: 1,
    parts: [
      { text: "import", cls: "text-[#f43f5e]" },
      { text: " { " },
      { text: "ImageAccordion", cls: "text-slate-900 font-semibold" },
      { text: " } " },
      { text: "from", cls: "text-[#f43f5e]" },
      { text: ' "@/components/ui/image-accordion"', cls: "text-[#0284c7]" },
    ],
  },
  { num: 2, parts: [{ text: "" }] },
  {
    num: 3,
    parts: [
      { text: "export default function", cls: "text-[#f43f5e]" },
      { text: " ImageAccordionDemo() {" },
    ],
  },
  { num: 4, parts: [{ text: "  return (" }] },
  {
    num: 5,
    parts: [
      { text: "    <", cls: "text-slate-500" },
      { text: "ImageAccordion", cls: "text-[#16a34a] font-semibold" },
    ],
  },
  {
    num: 6,
    parts: [{ text: "      open", cls: "text-purple-600" }, { text: "={50}" }],
  },
  {
    num: 7,
    parts: [{ text: "      reach", cls: "text-purple-600" }, { text: "={35}" }],
  },
  {
    num: 8,
    parts: [{ text: "      bounce", cls: "text-purple-600" }, { text: "={10}" }],
  },
  {
    num: 9,
    parts: [{ text: "      gap", cls: "text-purple-600" }, { text: "={8}" }],
  },
  { num: 10, parts: [{ text: "    />", cls: "text-slate-500" }] },
  { num: 11, parts: [{ text: "  );" }] },
  { num: 12, parts: [{ text: "}" }] },
];

const CODE_EXAMPLE_TEXT = `import { ImageAccordion } from "@/components/ui/image-accordion";

export default function ImageAccordionDemo() {
  return (
    <ImageAccordion
      open={50}
      reach={35}
      bounce={10}
      gap={8}
    />
  );
}`;

const PROPS_DATA: PropItem[] = [
  {
    name: "open",
    type: "number",
    default: "50",
    desc: "How much the open picture takes, from 0 to 100.",
  },
  {
    name: "reach",
    type: "number",
    default: "35",
    desc: "How far the swell carries into neighbouring pictures, from 0 to 100.",
  },
  {
    name: "bounce",
    type: "number",
    default: "10",
    desc: "Spring tuning for settling and overshoot, from 0 to 100.",
  },
  {
    name: "gap",
    type: "number",
    default: "8",
    desc: "Air between pictures in pixels, clamped between 0 and 20. The corner radius follows the gap.",
  },
  {
    name: "images",
    type: "string[]",
    default: "DEFAULT_PHOTOS",
    desc: "Optional portrait image URLs. Up to five pictures are displayed.",
  },
  {
    name: "className",
    type: "string",
    default: '""',
    desc: "Optional additional CSS classes for the strip wrapper.",
  },
];

export default function ImageAccordionPage() {
  const [open, setOpen] = useState(50);
  const [reach, setReach] = useState(35);
  const [bounce, setBounce] = useState(10);
  const [gap, setGap] = useState(8);

  return (
    <DocsLayout
      title="Image Accordion"
      description="A fixed-width strip of portrait pictures cropped to slivers. Point at one and it opens while its neighbours give up exactly what it takes."
      icon={<ImagesIcon size={14} weight="bold" />}
    >
      {/* 1. Preview */}
      <ComponentPreview
        canvasClassName="min-h-[420px] overflow-x-auto p-2 sm:p-10"
        controls={
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex items-center justify-between gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                  Open
                </label>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                  Open share: {open}
                </p>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={open}
                onChange={(e) => setOpen(Number(e.target.value))}
                className="w-32 accent-slate-900 dark:accent-white"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                  Reach
                </label>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                  Neighbour swell: {reach}
                </p>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={reach}
                onChange={(e) => setReach(Number(e.target.value))}
                className="w-32 accent-slate-900 dark:accent-white"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                  Bounce
                </label>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                  Spring tune: {bounce}
                </p>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={bounce}
                onChange={(e) => setBounce(Number(e.target.value))}
                className="w-32 accent-slate-900 dark:accent-white"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                  Gap
                </label>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                  Air and corners: {gap}px
                </p>
              </div>
              <input
                type="range"
                min={0}
                max={20}
                value={gap}
                onChange={(e) => setGap(Number(e.target.value))}
                className="w-32 accent-slate-900 dark:accent-white"
              />
            </div>
          </div>
        }
      >
        <div className="flex items-center justify-center py-8">
          <ImageAccordion open={open} reach={reach} bounce={bounce} gap={gap} />
        </div>
      </ComponentPreview>

      {/* 2. Installation */}
      <InstallationSection componentName="image-accordion" />

      {/* 3. Usage */}
      <UsageSection codeText={CODE_EXAMPLE_TEXT} codeLines={CODE_EXAMPLE_LINES} />

      {/* 4. Props */}
      <PropsTable componentName="ImageAccordion" props={PROPS_DATA} />
    </DocsLayout>
  );
}
