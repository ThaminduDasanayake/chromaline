"use client";

import React, { useState } from "react";
import { FilmStripIcon } from "@phosphor-icons/react";
import { Carousel } from "@/components/ui/carousel";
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
      { text: "Carousel", cls: "text-slate-900 font-semibold" },
      { text: " } " },
      { text: "from", cls: "text-[#f43f5e]" },
      { text: ' "@/components/ui/carousel"', cls: "text-[#0284c7]" },
    ],
  },
  { num: 2, parts: [{ text: "" }] },
  {
    num: 3,
    parts: [
      { text: "export default function", cls: "text-[#f43f5e]" },
      { text: " CarouselDemo() {" },
    ],
  },
  { num: 4, parts: [{ text: "  return (" }] },
  {
    num: 5,
    parts: [
      { text: "    <", cls: "text-slate-500" },
      { text: "Carousel", cls: "text-[#16a34a] font-semibold" },
    ],
  },
  {
    num: 6,
    parts: [{ text: "      orbit", cls: "text-purple-600" }, { text: "={138}" }],
  },
  {
    num: 7,
    parts: [{ text: "      depth", cls: "text-purple-600" }, { text: "={100}" }],
  },
  {
    num: 8,
    parts: [{ text: "      corner", cls: "text-purple-600" }, { text: "={20}" }],
  },
  {
    num: 9,
    parts: [{ text: "      float", cls: "text-purple-600" }, { text: "={15}" }],
  },
  {
    num: 10,
    parts: [{ text: "      sink", cls: "text-purple-600" }, { text: "={50}" }],
  },
  {
    num: 11,
    parts: [{ text: "      settle", cls: "text-purple-600" }, { text: "={50}" }],
  },
  { num: 12, parts: [{ text: "    />", cls: "text-slate-500" }] },
  { num: 13, parts: [{ text: "  );" }] },
  { num: 14, parts: [{ text: "}" }] },
];

const CODE_EXAMPLE_TEXT = `import { Carousel } from "@/components/ui/carousel";

export default function CarouselDemo() {
  return (
    <Carousel
      orbit={138}
      depth={100}
      corner={20}
      float={15}
      sink={50}
      settle={50}
    />
  );
}`;

const PROPS_DATA: PropItem[] = [
  {
    name: "orbit",
    type: "number",
    default: "138",
    desc: "How far out to the sides the ring reaches, in pixels.",
  },
  {
    name: "depth",
    type: "number",
    default: "100",
    desc: "How much smaller the back of the ring is, from 0 to 150.",
  },
  {
    name: "corner",
    type: "number",
    default: "20",
    desc: "Card corner radius in pixels, clamped between 0 and 40.",
  },
  {
    name: "float",
    type: "number",
    default: "15",
    desc: "How much cards drift at rest, from 0 to 100. Set to 0 for a still ring.",
  },
  {
    name: "sink",
    type: "number",
    default: "50",
    desc: "How deep the card presses under the pointer, from 0 to 100.",
  },
  {
    name: "settle",
    type: "number",
    default: "50",
    desc: "How quickly a swipe settles, from 0 to 100.",
  },
  {
    name: "spin",
    type: "number",
    default: "0",
    desc: "Seconds for one full turn of the ring. 0 disables automatic spinning.",
  },
  {
    name: "images",
    type: "string[]",
    default: "DEFAULT_PHOTOS",
    desc: "Optional portrait image URLs. Up to five images are displayed.",
  },
  {
    name: "className",
    type: "string",
    default: '""',
    desc: "Optional additional CSS classes for the carousel wrapper.",
  },
];

function SliderControl({
  label,
  detail,
  min,
  max,
  step = 1,
  value,
  onChange,
}: {
  label: string;
  detail: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <label className="text-xs font-semibold text-slate-900 dark:text-zinc-100">{label}</label>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">{detail}</p>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-32 accent-slate-900 dark:accent-white"
      />
    </div>
  );
}

export default function CarouselPage() {
  const [orbit, setOrbit] = useState(138);
  const [depth, setDepth] = useState(100);
  const [corner, setCorner] = useState(20);
  const [float, setFloat] = useState(15);
  const [sink, setSink] = useState(50);
  const [settle, setSettle] = useState(50);
  const [spin, setSpin] = useState(0);

  return (
    <DocsLayout
      title="Carousel"
      description="Cards on a turntable that drift at rest, give under the pointer, and can be swiped round."
      icon={<FilmStripIcon size={14} weight="bold" />}
    >
      {/* 1. Preview */}
      <ComponentPreview
        canvasClassName="min-h-[460px] overflow-hidden p-2 sm:p-10"
        controls={
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <SliderControl
              label="Orbit"
              detail={`Ring width: ${orbit}px`}
              min={60}
              max={190}
              value={orbit}
              onChange={setOrbit}
            />
            <SliderControl
              label="Depth"
              detail={`Back scale: ${depth}`}
              min={0}
              max={150}
              value={depth}
              onChange={setDepth}
            />
            <SliderControl
              label="Corner"
              detail={`Corners: ${corner}px`}
              min={0}
              max={40}
              value={corner}
              onChange={setCorner}
            />
            <SliderControl
              label="Float"
              detail={`Drift: ${float}`}
              min={0}
              max={100}
              value={float}
              onChange={setFloat}
            />
            <SliderControl
              label="Sink"
              detail={`Press: ${sink}`}
              min={0}
              max={100}
              value={sink}
              onChange={setSink}
            />
            <SliderControl
              label="Settle"
              detail={`Swipe settle: ${settle}`}
              min={0}
              max={100}
              value={settle}
              onChange={setSettle}
            />
            <SliderControl
              label="Spin"
              detail={`Auto turn: ${spin === 0 ? "Off" : `${spin.toFixed(1)}s`}`}
              min={0}
              max={20}
              step={0.5}
              value={spin}
              onChange={setSpin}
            />
          </div>
        }
      >
        <div className="flex w-full items-center justify-center py-8">
          <div className="-my-[71px] origin-center scale-[0.58] min-[420px]:-my-[51px] min-[420px]:scale-[0.7] sm:my-0 sm:scale-100">
            <Carousel
              orbit={orbit}
              depth={depth}
              corner={corner}
              float={float}
              sink={sink}
              settle={settle}
              spin={spin}
            />
          </div>
        </div>
      </ComponentPreview>

      {/* 2. Installation */}
      <InstallationSection componentName="carousel" />

      {/* 3. Usage */}
      <UsageSection codeText={CODE_EXAMPLE_TEXT} codeLines={CODE_EXAMPLE_LINES} />

      {/* 4. Props */}
      <PropsTable componentName="Carousel" props={PROPS_DATA} />
    </DocsLayout>
  );
}
