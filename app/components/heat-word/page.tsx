"use client";

import React, { useState } from "react";
import { FireIcon } from "@phosphor-icons/react";
import { HeatWord, PALETTES, SHAPES } from "@/components/ui/heat-word";
import { SelectBar } from "@/components/ui/select-bar";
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
      { text: "HeatWord", cls: "text-slate-900 font-semibold dark:text-zinc-100" },
      { text: " } " },
      { text: "from", cls: "text-[#f43f5e]" },
      { text: ' "@/components/ui/heat-word"', cls: "text-[#0284c7]" },
    ],
  },
  { num: 2, parts: [{ text: "" }] },
  {
    num: 3,
    parts: [
      { text: "export default function", cls: "text-[#f43f5e]" },
      { text: " HeatWordDemo() {" },
    ],
  },
  { num: 4, parts: [{ text: "  return (" }] },
  {
    num: 5,
    parts: [
      { text: "    <", cls: "text-slate-500" },
      { text: "HeatWord", cls: "text-[#16a34a] font-semibold" },
    ],
  },
  {
    num: 6,
    parts: [{ text: "      heat", cls: "text-purple-600" }, { text: "={60}" }],
  },
  {
    num: 7,
    parts: [{ text: "      soft", cls: "text-purple-600" }, { text: "={50}" }],
  },
  {
    num: 8,
    parts: [{ text: "      area", cls: "text-purple-600" }, { text: "={50}" }],
  },
  {
    num: 9,
    parts: [{ text: "      colors", cls: "text-purple-600" }, { text: '="Neon"' }],
  },
  {
    num: 10,
    parts: [{ text: "      shape", cls: "text-purple-600" }, { text: '="Word"' }],
  },
  { num: 11, parts: [{ text: "    />", cls: "text-slate-500" }] },
  { num: 12, parts: [{ text: "  );" }] },
  { num: 13, parts: [{ text: "}" }] },
];

const CODE_EXAMPLE_TEXT = `import { HeatWord } from "@/components/ui/heat-word";

export default function HeatWordDemo() {
  return (
    <HeatWord
      heat={60}
      soft={50}
      area={50}
      colors="Neon"
      shape="Word"
    />
  );
}`;

const PROPS_DATA: PropItem[] = [
  {
    name: "heat",
    type: "number",
    default: "60",
    desc: "How much heat the cursor brings, from 0 to 100.",
  },
  {
    name: "soft",
    type: "number",
    default: "50",
    desc: "How soft the letters are, from 0 to 100.",
  },
  {
    name: "area",
    type: "number",
    default: "50",
    desc: "How big the patch under the hand is, from 0 to 100.",
  },
  {
    name: "colors",
    type: "string",
    default: '"Neon"',
    desc: "Heat map palette revealed under the hand: 'Neon', 'Fire', 'Sea', or 'Pop'.",
  },
  {
    name: "shape",
    type: "string",
    default: '"Dots"',
    desc: "Starting shape: 'Dots', 'Asterisk', or 'Word'. A press steps to the next shape.",
  },
  {
    name: "word",
    type: "string",
    default: '"CHROMA"',
    desc: "The word drawn in Word mode.",
  },
  {
    name: "width",
    type: "number",
    default: "300",
    desc: "Internal drawing width in CSS pixels.",
  },
  {
    name: "height",
    type: "number",
    default: "170",
    desc: "Internal drawing height in CSS pixels.",
  },
  {
    name: "fluid",
    type: "boolean",
    default: "false",
    desc: "Fill the container width and keep the width/height aspect ratio.",
  },
  {
    name: "bare",
    type: "boolean",
    default: "false",
    desc: "Render on a transparent background without the card surface.",
  },
  {
    name: "className",
    type: "string",
    default: '""',
    desc: "Additional classes for the wrapper.",
  },
  {
    name: "style",
    type: "CSSProperties",
    default: "—",
    desc: "Inline styles for the wrapper.",
  },
];

const PALETTE_NAMES = Object.keys(PALETTES);
const SHAPE_NAMES = [...SHAPES];

export default function HeatWordDocumentationPage() {
  const [heat, setHeat] = useState(60);
  const [soft, setSoft] = useState(50);
  const [area, setArea] = useState(50);
  const [colors, setColors] = useState("Neon");
  const [shape, setShape] = useState("Dots");

  return (
    <DocsLayout
      title="Heat Word"
      description="A dull grey word that turns into a heat map of its own shape under the cursor. Move across it to melt the strokes, then press to cycle through dots, an asterisk and the word."
      icon={<FireIcon size={14} weight="bold" />}
    >
      {/* 1. Preview */}
      <ComponentPreview
        canvasClassName="min-h-[460px] p-6 sm:p-8"
        controls={
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Heat */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                  Heat
                </label>
                <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">{heat}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={heat}
                onChange={(e) => setHeat(Number(e.target.value))}
                className="isocraft-slider mt-3.5"
              />
            </div>

            {/* Softness */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                  Softness
                </label>
                <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">{soft}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={soft}
                onChange={(e) => setSoft(Number(e.target.value))}
                className="isocraft-slider mt-3.5"
              />
            </div>

            {/* Area */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                  Area
                </label>
                <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">{area}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="isocraft-slider mt-3.5"
              />
            </div>

            {/* Colors */}
            <div>
              <label className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                Palette
              </label>
              <div className="mt-2.5">
                <SelectBar<string>
                  size="xs"
                  items={PALETTE_NAMES.map((name) => ({ key: name, label: name }))}
                  value={colors}
                  onChange={setColors}
                />
              </div>
            </div>

            {/* Shape */}
            <div className="sm:col-span-2 lg:col-span-4">
              <label className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                Shape
              </label>
              <div className="mt-2.5 max-w-[320px]">
                <SelectBar<string>
                  size="xs"
                  items={SHAPE_NAMES.map((name) => ({ key: name, label: name }))}
                  value={shape}
                  onChange={setShape}
                />
              </div>
            </div>
          </div>
        }
      >
        <div className="flex w-full items-center justify-center py-6">
          <HeatWord heat={heat} soft={soft} area={area} colors={colors} shape={shape} />
        </div>
      </ComponentPreview>

      {/* 2. Installation */}
      <InstallationSection componentName="heat-word" />

      {/* 3. Usage */}
      <UsageSection codeText={CODE_EXAMPLE_TEXT} codeLines={CODE_EXAMPLE_LINES} />

      {/* 4. Props */}
      <PropsTable componentName="HeatWord" props={PROPS_DATA} />
    </DocsLayout>
  );
}
