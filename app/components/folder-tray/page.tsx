"use client";

import React from "react";
import { FolderTrayPreview } from "@/components/showcase";
import {
  ComponentPreview,
  DocsLayout,
  InstallationSection,
  PropItem,
  PropsTable,
  ThemeControl,
  useComponentTheme,
  UsageSection,
} from "@/components/docs";

const kw = (text: string) => ({ text, cls: "text-[#f43f5e]" });
const prop = (text: string) => ({ text, cls: "text-purple-600" });
const str = (text: string) => ({ text, cls: "text-[#0284c7]" });
const sym = (text: string) => ({ text, cls: "text-slate-500" });
const comp = (text: string) => ({ text, cls: "text-[#16a34a] font-semibold" });
const id = (text: string) => ({ text, cls: "text-slate-900 font-semibold" });

const CODE_EXAMPLE_LINES = [
  {
    num: 1,
    parts: [
      kw("import"),
      { text: " { " },
      id("FolderTray"),
      { text: " } " },
      kw("from"),
      str(' "@/components/ui/folder-tray"'),
    ],
  },
  { num: 2, parts: [{ text: "" }] },
  { num: 3, parts: [kw("export default function"), { text: " Workspace() {" }] },
  { num: 4, parts: [{ text: "  " }, kw("const"), { text: " folders = [" }] },
  { num: 5, parts: [{ text: "    {" }] },
  { num: 6, parts: [{ text: "      " }, prop("id"), { text: ": " }, str('"p1"'), { text: "," }] },
  {
    num: 7,
    parts: [{ text: "      " }, prop("name"), { text: ": " }, str('"Design Notes"'), { text: "," }],
  },
  {
    num: 8,
    parts: [
      { text: "      " },
      prop("category"),
      { text: ": " },
      str('"Guidelines"'),
      { text: "," },
    ],
  },
  {
    num: 9,
    parts: [{ text: "      " }, prop("badge"), { text: ": " }, str('"2 files"'), { text: "," }],
  },
  {
    num: 10,
    parts: [
      { text: "      " },
      prop("items"),
      { text: ": [{ " },
      prop("label"),
      { text: ": " },
      str('"principles.md"'),
      { text: " }, { " },
      prop("label"),
      { text: ": " },
      str('"tokens.json"'),
      { text: " }]," },
    ],
  },
  {
    num: 11,
    parts: [
      { text: "      " },
      prop("bodyColor"),
      { text: ": " },
      str('"#E461F5"'),
      { text: ", " },
      prop("darkOutline"),
      { text: ": " },
      str('"#232327"'),
      { text: ", " },
      prop("lightOutline"),
      { text: ": " },
      str('"#F9D8FD"'),
      { text: "," },
    ],
  },
  { num: 12, parts: [{ text: "    }," }] },
  { num: 13, parts: [{ text: "    {" }] },
  { num: 14, parts: [{ text: "      " }, prop("id"), { text: ": " }, str('"p2"'), { text: "," }] },
  {
    num: 15,
    parts: [
      { text: "      " },
      prop("name"),
      { text: ": " },
      str('"Release Notes"'),
      { text: "," },
    ],
  },
  {
    num: 16,
    parts: [
      { text: "      " },
      prop("category"),
      { text: ": " },
      str('"Changelog"'),
      { text: "," },
    ],
  },
  {
    num: 17,
    parts: [{ text: "      " }, prop("badge"), { text: ": " }, str('"1 file"'), { text: "," }],
  },
  {
    num: 18,
    parts: [
      { text: "      " },
      prop("items"),
      { text: ": [{ " },
      prop("label"),
      { text: ": " },
      str('"CHANGELOG.md"'),
      { text: " }]," },
    ],
  },
  {
    num: 19,
    parts: [
      { text: "      " },
      prop("bodyColor"),
      { text: ": " },
      str('"#4FA7FF"'),
      { text: ", " },
      prop("darkOutline"),
      { text: ": " },
      str('"#232327"'),
      { text: ", " },
      prop("lightOutline"),
      { text: ": " },
      str('"#CCE5FF"'),
      { text: "," },
    ],
  },
  { num: 20, parts: [{ text: "    }," }] },
  { num: 21, parts: [{ text: "    {" }] },
  { num: 22, parts: [{ text: "      " }, prop("id"), { text: ": " }, str('"p3"'), { text: "," }] },
  {
    num: 23,
    parts: [
      { text: "      " },
      prop("name"),
      { text: ": " },
      str('"System Architecture"'),
      { text: "," },
    ],
  },
  {
    num: 24,
    parts: [
      { text: "      " },
      prop("category"),
      { text: ": " },
      str('"Engineering"'),
      { text: "," },
    ],
  },
  {
    num: 25,
    parts: [{ text: "      " }, prop("badge"), { text: ": " }, str('"2 files"'), { text: "," }],
  },
  {
    num: 26,
    parts: [
      { text: "      " },
      prop("items"),
      { text: ": [{ " },
      prop("label"),
      { text: ": " },
      str('"architecture.md"'),
      { text: " }, { " },
      prop("label"),
      { text: ": " },
      str('"pipeline.ts"'),
      { text: " }]," },
    ],
  },
  {
    num: 27,
    parts: [
      { text: "      " },
      prop("bodyColor"),
      { text: ": " },
      str('"#68DB7B"'),
      { text: ", " },
      prop("darkOutline"),
      { text: ": " },
      str('"#232327"'),
      { text: ", " },
      prop("lightOutline"),
      { text: ": " },
      str('"#D2F6D8"'),
      { text: "," },
    ],
  },
  { num: 28, parts: [{ text: "    }," }] },
  { num: 29, parts: [{ text: "  ];" }] },
  { num: 30, parts: [{ text: "" }] },
  { num: 31, parts: [{ text: "  return (" }] },
  {
    num: 32,
    parts: [{ text: "    " }, sym("<"), comp("FolderTray")],
  },
  { num: 33, parts: [{ text: "      folders={folders}" }] },
  { num: 34, parts: [{ text: '      variant="color"' }] },
  { num: 35, parts: [{ text: "      onOpen={(f) => console.log(f.name)}" }] },
  { num: 36, parts: [{ text: "    />", cls: "text-slate-500" }] },
  { num: 37, parts: [{ text: "  );" }] },
  { num: 38, parts: [{ text: "}" }] },
];

const CODE_EXAMPLE_TEXT = `import { FolderTray } from "@/components/ui/folder-tray";

export default function Workspace() {
  const folders = [
    {
      id: "p1",
      name: "Design Notes",
      category: "Guidelines",
      badge: "2 files",
      items: [{ label: "principles.md" }, { label: "tokens.json" }],
      bodyColor: "#E461F5", darkOutline: "#232327", lightOutline: "#F9D8FD",
    },
    {
      id: "p2",
      name: "Release Notes",
      category: "Changelog",
      badge: "1 file",
      items: [{ label: "CHANGELOG.md" }],
      bodyColor: "#4FA7FF", darkOutline: "#232327", lightOutline: "#CCE5FF",
    },
    {
      id: "p3",
      name: "System Architecture",
      category: "Engineering",
      badge: "2 files",
      items: [{ label: "architecture.md" }, { label: "pipeline.ts" }],
      bodyColor: "#68DB7B", darkOutline: "#232327", lightOutline: "#D2F6D8",
    },
  ];

  return (
    <FolderTray
      folders={folders}
      variant="color"
      onOpen={(f) => console.log(f.name)}
    />
  );
}`;

const PROPS_DATA: PropItem[] = [
  {
    name: "folders",
    type: "FolderItem[]",
    default: "required",
    desc: "Array of 1 to 8 folder items. Accepts name, category, description, badge, items, bodyColor, darkOutline, lightOutline, href, target, and content.",
  },
  {
    name: "onOpen",
    type: "(folder: FolderItem) => void",
    default: "undefined",
    desc: "Callback triggered when any folder is clicked or opened with Enter/Space. If omitted and folder has href, navigates automatically.",
  },
  {
    name: "onHover",
    type: "(folder: FolderItem | null) => void",
    default: "undefined",
    desc: "Callback fired whenever a folder is hovered or scrubbed over in the 3D tray.",
  },
  {
    name: "onSelect",
    type: "(folder: FolderItem) => void",
    default: "undefined",
    desc: "Callback fired when a folder is committed as selected via click or keyboard open.",
  },
  {
    name: "showCaption",
    type: "boolean",
    default: "true",
    desc: "Shows the compact active-folder strip below the tray with a color dot, name, category or badge, and item count.",
  },
  {
    name: "renderCaption",
    type: "(folder: FolderItem) => ReactNode",
    default: "undefined",
    desc: "Custom renderer for the active-folder caption, replacing the built-in compact strip.",
  },
  {
    name: "variant",
    type: '"color" | "original"',
    default: '"color"',
    desc: '"original" keeps folders, caption, and accents monochrome; "color" uses configured folder colors and tinted caption accents.',
  },
  {
    name: "theme",
    type: '"light" | "dark" | "auto"',
    default: '"auto"',
    desc: "Visual color theme for the 3D tray, Riffle reflection engine, caption, and folders.",
  },
  {
    name: "defaultSelected",
    type: "number",
    default: "0",
    desc: "Index of the initially selected folder (0 to 7).",
  },
  {
    name: "intensity",
    type: "number",
    default: "0.65",
    desc: "Kinematic spring lean intensity (0 to 1).",
  },
  {
    name: "className",
    type: "string",
    default: '""',
    desc: "Optional container styling classes.",
  },
];

export default function FolderTrayDocumentationPage() {
  const [theme, setTheme] = useComponentTheme<"light" | "dark">();

  return (
    <DocsLayout
      title="Folder Tray"
      description="Interactive 3D isometric tray of folders with kinematic physics, a compact active-folder caption, and click-to-open actions."
    >
      {/* 1. Preview */}
      <ComponentPreview
        theme={theme}
        canvasClassName="p-0"
        controls={
          <div className="flex items-center justify-between">
            <ThemeControl
              value={theme}
              onChange={setTheme}
              ariaLabel="Select folder tray fill mode"
            />
          </div>
        }
      >
        <FolderTrayPreview theme={theme} />
      </ComponentPreview>

      {/* 2. Installation */}
      <InstallationSection componentName="folder-tray" />

      {/* 3. Usage */}
      <UsageSection codeText={CODE_EXAMPLE_TEXT} codeLines={CODE_EXAMPLE_LINES} />

      {/* 4. Props */}
      <PropsTable componentName="FolderTray" props={PROPS_DATA} />
    </DocsLayout>
  );
}
