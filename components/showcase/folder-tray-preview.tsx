"use client";

import React, { useEffect, useState } from "react";
import { FolderItem, FolderTray } from "@/components/ui/folder-tray";
import { SelectBar } from "@/components/ui/select-bar";
import { CircleHalfIcon, FileTextIcon, PaletteIcon, XIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export interface WorkspaceData {
  branch: string;
  status: "deployed" | "building" | "synced" | "review";
  updated: string;
  filesCount: number;
  files: string[];
  envVars: { key: string; value: string }[];
}

// 8 Folders showcasing the full spectrum: live links, short notes, and long-form articles
export const WORKSPACE_FOLDERS: FolderItem<WorkspaceData>[] = [
  {
    id: "f-1",
    name: "The Tactile Web",
    bodyColor: "#E461F5", // macOS Finder Tag Purple
    darkOutline: "#232327",
    lightOutline: "#F9D8FD",
    category: "Essay",
    badge: "3 files",
    description:
      "An inquiry into why physical metaphors, paper grain, and spring physics make digital software feel durable and human.",
    items: [
      { label: "essay.md" },
      { label: "references.bib" },
      { label: "figures.svg" },
    ],
    content: (
      <div className="space-y-3">
        <p>
          For over a decade, digital interface design leaned heavily toward sterile flat
          rectangles—erasing texture, depth, and spatial continuity in pursuit of minimalist
          abstraction.
        </p>
        <p>
          The tactile web is a quiet renaissance: re-anchoring digital artifacts in physical
          intuition. When an element bends with mass, reflects ambient lighting, or riffles like
          index cards in a drawer, the interface stops feeling like temporary pixels and starts
          feeling like an heirloom tool.
        </p>
        <p>
          Chromaline explores this intersection—combining lightweight hairline vector graphics with
          natural spring physics to bring weight, delight, and permanence back to the browser.
        </p>
      </div>
    ),
    data: {
      branch: "main",
      status: "deployed",
      updated: "12m ago",
      filesCount: 3,
      files: ["essay.md", "references.bib", "figures.svg"],
      envVars: [],
    },
  },
  {
    id: "f-2",
    name: "Button Component",
    href: "/components/button",
    target: "_blank",
    bodyColor: "#4FA7FF", // macOS Finder Tag Blue
    darkOutline: "#232327",
    lightOutline: "#CCE5FF",
    category: "Primitive",
    badge: "2 files",
    description:
      "Tactile micro-interaction button with spring press dynamics and dual-tone border bevels.",
    items: [{ label: "button.tsx" }, { label: "button.test.tsx" }],
    data: {
      branch: "main",
      status: "deployed",
      updated: "1h ago",
      filesCount: 14,
      files: ["button.tsx", "button.test.tsx"],
      envVars: [],
    },
  },
  {
    id: "f-3",
    name: "Design Notes",
    bodyColor: "#68DB7B", // macOS Finder Tag Green
    darkOutline: "#232327",
    lightOutline: "#D2F6D8",
    category: "Guidelines",
    badge: "2 files",
    description: "Core design rules and specifications for tactile UI components.",
    items: [{ label: "principles.md" }, { label: "tokens.json" }],
    content: (
      <div className="space-y-2.5">
        <p className="font-mono text-xs tracking-wider uppercase opacity-75">Core Principles</p>
        <p>
          • Keep vector geometry featherweight: render silhouettes purely with SVG paths and
          hairlines.
        </p>
        <p>
          • Prioritize 60fps responsiveness: cascade color themes through 0ms CSS custom variables.
        </p>
        <p>
          • Respect physical intuition: every transition should have mass, settle curves, and
          tactile feedback.
        </p>
      </div>
    ),
    data: {
      branch: "main",
      status: "deployed",
      updated: "2h ago",
      filesCount: 22,
      files: ["principles.md", "tokens.json"],
      envVars: [],
    },
  },
  {
    id: "f-4",
    name: "Folder Primitive",
    href: "/components/folder",
    target: "_blank",
    bodyColor: "#FFDE55", // macOS Finder Tag Yellow
    darkOutline: "#232327",
    lightOutline: "#FFF4C2",
    category: "Primitive",
    badge: "2 files",
    description:
      "Individual SVG manila folder card with 5 ruled lines, dual-layer borders, and dynamic fill.",
    items: [{ label: "folder.tsx" }, { label: "registry.json" }],
    data: {
      branch: "main",
      status: "synced",
      updated: "3h ago",
      filesCount: 8,
      files: ["folder.tsx", "registry.json"],
      envVars: [],
    },
  },
  {
    id: "f-5",
    name: "Release Notes",
    bodyColor: "#FFA85F", // macOS Finder Tag Orange
    darkOutline: "#232327",
    lightOutline: "#FFE3CC",
    category: "Changelog",
    badge: "1 file",
    description: "Release notes and feature changelog.",
    items: [{ label: "CHANGELOG.md" }],
    content: (
      <div className="space-y-2.5">
        <p className="font-mono text-xs tracking-wider uppercase opacity-75">
          Release Changelog
        </p>
        <p>• Hairline Riffle 3D isometric tray with interactive spring card riffle physics.</p>
        <p>
          • Active-folder caption showing contents, category, and metadata while browsing the tray.
        </p>
        <p>
          • First-class hybrid routing: seamless support for direct URL navigation alongside rich
          document/note reading in a clean detail drawer.
        </p>
      </div>
    ),
    data: {
      branch: "main",
      status: "deployed",
      updated: "4h ago",
      filesCount: 54,
      files: ["CHANGELOG.md"],
      envVars: [],
    },
  },
  {
    id: "f-6",
    name: "Hotfixes & Alerts",
    bodyColor: "#FF6C6C", // macOS Finder Tag Red
    darkOutline: "#232327",
    lightOutline: "#FFD1D2",
    category: "Incident",
    badge: "2 files",
    description: "Active hotfixes, security patches, and critical operational notices.",
    items: [{ label: "alerts.log" }, { label: "audit.json" }],
    content: (
      <div className="space-y-2.5">
        <p className="font-mono text-xs tracking-wider uppercase opacity-75">Notice Queue</p>
        <p>• Zero pending high-priority vulnerabilities in current release branch.</p>
        <p>• Hairline vector geometry isolated with scoped attribute selectors.</p>
      </div>
    ),
    data: {
      branch: "main",
      status: "deployed",
      updated: "5h ago",
      filesCount: 6,
      files: ["alerts.log", "audit.json"],
      envVars: [],
    },
  },
  {
    id: "f-7",
    name: "System Architecture",
    bodyColor: "#ADACB0", // macOS Finder Tag Gray
    darkOutline: "#232327",
    lightOutline: "#E4E3E6",
    category: "Engineering",
    badge: "2 files",
    description:
      "Hairline canvas pipeline driving SVG geometry through CSS variables for instantaneous 0ms repaint performance.",
    items: [{ label: "architecture.md" }, { label: "pipeline.ts" }],
    data: {
      branch: "v2-release",
      status: "synced",
      updated: "1d ago",
      filesCount: 40,
      files: ["architecture.md", "pipeline.ts"],
      envVars: [],
    },
  },
  {
    id: "f-8",
    name: "Manifesto",
    bodyColor: "#FFFFFF", // White Cardstock
    darkOutline: "#232327",
    lightOutline: "#E0E0E4",
    category: "Philosophy",
    badge: "1 file",
    description:
      "Software should feel like fine stationery: carefully folded, pleasing to touch, and crafted to last.",
    items: [{ label: "manifesto.md" }],
    data: {
      branch: "main",
      status: "deployed",
      updated: "2d ago",
      filesCount: 12,
      files: ["manifesto.md"],
      envVars: [],
    },
  },
];

export function FolderTrayPreview({
  showControls = true,
  theme = "auto",
}: {
  showControls?: boolean;
  theme?: "light" | "dark" | "auto";
}) {
  const [folders] = useState<FolderItem<WorkspaceData>[]>(WORKSPACE_FOLDERS);
  const [variant, setVariant] = useState<"color" | "original">("original");
  const [detailFolder, setDetailFolder] = useState<FolderItem<WorkspaceData> | null>(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDetailFolder(null);
      }
    };
    if (detailFolder) {
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [detailFolder]);

  const detailSource = detailFolder
    ? folders.find((f) => f.id === detailFolder.id) || detailFolder
    : null;
  const workspace = detailFolder?.data;
  const detailAccent = detailSource
    ? {
        body: detailSource.bodyColor || detailSource.fill || detailSource.color || "#E461F5",
        dark: detailSource.darkOutline || detailSource.outline || "#232327",
      }
    : null;

  const handleOpenFolder = (folder: FolderItem<WorkspaceData>) => {
    if (folder.href) {
      window.open(folder.href, folder.target || "_blank", "noopener,noreferrer");
      return;
    }
    setDetailFolder((prev) => (prev?.id === folder.id ? null : folder));
  };

  return (
    <>
      {/* 3D Folder Tray Preview Container */}
      <div
        className={cn(
          "flex w-full flex-col items-center gap-3 px-4 pt-2",
          showControls && "pb-16"
        )}
      >
        <FolderTray<WorkspaceData>
          folders={folders}
          variant={variant}
          theme={theme}
          intensity={0.65}
          defaultSelected={0}
          onOpen={handleOpenFolder}
        />

        {/* Inline Folder Detail Panel */}
        {detailFolder && detailSource && detailAccent && (
          <section
            data-theme={theme !== "auto" ? theme : undefined}
            aria-label={`${detailFolder.name} details`}
            className="animate-in fade-in slide-in-from-top-1 w-full max-w-[460px] overflow-hidden rounded-2xl border border-black/8 bg-white/75 text-left shadow-2xs backdrop-blur-xs duration-200 dark:border-white/10 dark:bg-white/[0.04]"
          >
            {/* Accent hairline */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full"
              style={{
                background: `linear-gradient(90deg, ${detailAccent.body}, transparent)`,
              }}
            />

            {/* Header */}
            <header className="flex items-start justify-between gap-3 border-b border-black/6 px-4 py-3 dark:border-white/8">
              <div className="flex min-w-0 flex-1 items-start gap-2">
                <span
                  className="mt-[5px] h-2.5 w-2.5 shrink-0 rounded-full border"
                  style={{
                    backgroundColor: detailAccent.body,
                    borderColor: detailAccent.dark,
                  }}
                />

                <div className="min-w-0">
                  <h2 className="truncate text-sm leading-snug font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
                    {detailFolder.name}
                  </h2>

                  {(detailFolder.category ||
                    (detailFolder.badge !== undefined &&
                      detailFolder.badge !== null &&
                      detailFolder.badge !== "")) && (
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      {detailFolder.category && (
                        <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase dark:text-zinc-500">
                          {detailFolder.category}
                        </span>
                      )}

                      {detailFolder.badge !== undefined &&
                        detailFolder.badge !== null &&
                        detailFolder.badge !== "" && (
                          <span className="rounded-full bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] leading-none font-semibold text-slate-600 dark:bg-white/10 dark:text-zinc-300">
                            {detailFolder.badge}
                          </span>
                        )}
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDetailFolder(null)}
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/8 bg-black/[0.03] text-slate-600 transition-colors hover:bg-black/[0.06] hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100"
                title="Close (Esc)"
                aria-label="Close folder details"
              >
                <XIcon size={13} weight="bold" />
              </button>
            </header>

            {/* Body */}
            <div className="space-y-5 px-4 py-4">
              {detailFolder.description && (
                <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {detailFolder.description}
                </p>
              )}

              {(detailFolder.items?.length ?? 0) > 0 && (
                <section>
                  <h3 className="font-mono text-[10px] tracking-wider text-slate-400 uppercase dark:text-zinc-500">
                    Inside
                  </h3>
                  <ul className="mt-2 divide-y divide-black/5 overflow-hidden rounded-lg border border-black/8 dark:divide-white/5 dark:border-white/10">
                    {detailFolder.items?.map((item, idx) => (
                      <li
                        key={`${item.label}-${idx}`}
                        className="flex items-center gap-2.5 px-3 py-2"
                      >
                        <FileTextIcon
                          size={14}
                          weight="bold"
                          className="shrink-0 text-slate-400 dark:text-zinc-500"
                        />
                        <span className="truncate font-mono text-xs text-slate-700 dark:text-zinc-200">
                          {item.label}
                        </span>
                        {item.meta && (
                          <span className="ml-auto shrink-0 font-mono text-[10px] text-slate-400 dark:text-zinc-500">
                            {item.meta}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {detailFolder.content && (
                <section>
                  <h3 className="font-mono text-[10px] tracking-wider text-slate-400 uppercase dark:text-zinc-500">
                    Notes
                  </h3>
                  <div className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                    {detailFolder.content}
                  </div>
                </section>
              )}

              {workspace && (
                <section>
                  <h3 className="font-mono text-[10px] tracking-wider text-slate-400 uppercase dark:text-zinc-500">
                    Workspace
                  </h3>
                  <dl className="mt-2 grid grid-cols-3 gap-2">
                    <div className="rounded-lg border border-black/8 bg-black/[0.02] px-3 py-2 dark:border-white/10 dark:bg-white/[0.03]">
                      <dt className="font-mono text-[10px] text-slate-400 dark:text-zinc-500">
                        Branch
                      </dt>
                      <dd className="mt-0.5 truncate font-mono text-xs font-medium text-slate-700 dark:text-zinc-200">
                        {workspace.branch}
                      </dd>
                    </div>
                    <div className="rounded-lg border border-black/8 bg-black/[0.02] px-3 py-2 dark:border-white/10 dark:bg-white/[0.03]">
                      <dt className="font-mono text-[10px] text-slate-400 dark:text-zinc-500">
                        Status
                      </dt>
                      <dd className="mt-0.5 truncate font-mono text-xs font-medium text-slate-700 capitalize dark:text-zinc-200">
                        {workspace.status}
                      </dd>
                    </div>
                    <div className="rounded-lg border border-black/8 bg-black/[0.02] px-3 py-2 dark:border-white/10 dark:bg-white/[0.03]">
                      <dt className="font-mono text-[10px] text-slate-400 dark:text-zinc-500">
                        Updated
                      </dt>
                      <dd className="mt-0.5 truncate font-mono text-xs font-medium text-slate-700 dark:text-zinc-200">
                        {workspace.updated}
                      </dd>
                    </div>
                  </dl>
                </section>
              )}
            </div>
          </section>
        )}
      </div>

      {/* Visual Theme Selector: Monochrome (Default) vs Chromatic */}
      {showControls && (
        <div className="absolute inset-x-0 bottom-4 z-10 flex items-center justify-center gap-2">
          <SelectBar<"color" | "original">
            size="xs"
            items={[
              {
                key: "original",
                label: "Monochrome",
                icon: <CircleHalfIcon size={13} weight="bold" />,
              },
              {
                key: "color",
                label: "Chromatic",
                icon: <PaletteIcon size={13} weight="bold" />,
              },
            ]}
            value={variant}
            onChange={setVariant}
            ariaLabel="Select folder tray theme"
          />
        </div>
      )}
    </>
  );
}
