"use client";

/**
 * FolderTray
 *
 * An interactive 3D isometric tray of folders with kinematic spring lean physics.
 * Built on top of and inspired by Lucas Markes' hairline riffle engine:
 * https://github.com/lucasmarkes/hairline
 */

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Riffle } from "@lucasmarkes/hairline/react";
import { cn } from "@/lib/utils";
export { Folder, type FolderProps } from "./folder";

export interface FolderEntry {
  label: string;
  meta?: string;
}

export interface FolderItem<T = unknown> {
  id: string;
  name: string;
  /** Optional URL destination. If provided, clicking can navigate to this link. */
  href?: string;
  /** Target window/frame for navigation (e.g. "_blank", "_self") */
  target?: "_blank" | "_self" | string;
  /** Fill / background color for the body of the folder (e.g. "#FFFFFF", "#FFF7ED") */
  bodyColor?: string;
  /** Dark outline color for silhouette, tab headline, and active punch dot (e.g. "#232327", "#E54F10") */
  darkOutline?: string;
  /** Light outline color for 5 ruled lines, back face, and inactive punch dots (e.g. "#E0E0E4", "#FDBA74") */
  lightOutline?: string;

  /** Alias for bodyColor */
  color?: string;
  /** Alias for bodyColor */
  fill?: string;
  /** Alias for darkOutline */
  outline?: string;

  category?: string;
  description?: string;
  /** Optional count or tag shown in the caption */
  badge?: string | number;
  /** Optional list of contents shown in the active-folder caption */
  items?: FolderEntry[];
  /** Custom rich content, article, or notes for a consumer detail view */
  content?: React.ReactNode;
  data?: T;
}

export interface FolderTrayProps<T = unknown> {
  /** Array of folder cards (1 to 8). Each folder defines bodyColor, darkOutline, and lightOutline. */
  folders: FolderItem<T>[];
  /** Visual theme variant: "color" for vibrant colored folders, "original" for clean monochrome line-art (default: "color") */
  variant?: "color" | "original";
  /** Visual theme mode: "light" | "dark" | "auto" (default: "auto") */
  theme?: "light" | "dark" | "auto";
  /** Default body color (default: "#E461F5" in light, "#1a1a1a" in dark) */
  defaultBodyColor?: string;
  /** Default dark outline (default: "#232327" in light, "#d0d6e0" in dark) */
  defaultDarkOutline?: string;
  /** Default light outline (default: "#F9D8FD" in light, "#3e3e44" in dark) */
  defaultLightOutline?: string;
  /** Callback triggered when a folder is clicked / opened */
  onOpen?: (folder: FolderItem<T>) => void;
  /** Callback triggered when a folder is committed as selected (click or keyboard open) */
  onSelect?: (folder: FolderItem<T>) => void;
  /** Callback triggered when a folder is hovered or scrubbed over */
  onHover?: (folder: FolderItem<T> | null) => void;
  /** Initial selected folder index */
  defaultSelected?: number;
  /** Spring intensity from 0 to 1 (default: 0.65) */
  intensity?: number;
  /** Show the active-folder caption below the tray (default: true) */
  showCaption?: boolean;
  /** Custom renderer for the active-folder caption */
  renderCaption?: (folder: FolderItem<T>) => React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function FolderTray<T = unknown>({
  folders,
  variant = "color",
  theme = "auto",
  defaultBodyColor,
  defaultDarkOutline,
  defaultLightOutline,
  onOpen,
  onSelect,
  onHover,
  defaultSelected = 0,
  intensity = 0.65,
  showCaption = true,
  renderCaption,
  className = "",
  style,
}: FolderTrayProps<T>) {
  const folderCount = Math.min(folders.length, 8);
  const [selectedIndex, setSelectedIndex] = useState(() =>
    Math.min(Math.max(defaultSelected, 0), Math.max(folderCount - 1, 0))
  );
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const lastReportedCard = useRef<number | null>(null);
  const safeSelectedIndex = Math.min(selectedIndex, Math.max(folderCount - 1, 0));

  // Auto-detect dark mode from context/ancestor class when theme="auto"
  const [autoDark, setAutoDark] = useState(false);

  useEffect(() => {
    if (theme !== "auto") return;

    const checkDark = () => {
      const el = containerRef.current;
      const darkActive = Boolean(
        el?.closest(".dark") ||
        el?.closest('[data-theme="dark"]') ||
        document.documentElement.classList.contains("dark") ||
        document.documentElement.getAttribute("data-theme") === "dark"
      );
      setAutoDark(darkActive);
    };

    checkDark();

    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    if (containerRef.current) {
      observer.observe(containerRef.current, {
        attributes: true,
        attributeFilter: ["class", "data-theme"],
      });
    }
    return () => observer.disconnect();
  }, [theme]);

  const isDark = theme === "dark" ? true : theme === "light" ? false : autoDark;

  const isOriginal = variant === "original";

  const effectiveDefaultBody = defaultBodyColor || (isDark ? "#1a1a1a" : "#E461F5");
  const effectiveDefaultDark = defaultDarkOutline || (isDark ? "#d0d6e0" : "#232327");
  const effectiveDefaultLight = defaultLightOutline || (isDark ? "#3e3e44" : "#F9D8FD");

  const resolveColors = useCallback(
    (item?: FolderItem<T>) => {
      const body = isOriginal
        ? isDark
          ? "#1a1a1a"
          : "#FFFFFF"
        : item?.bodyColor || item?.fill || item?.color || effectiveDefaultBody;
      const dark = isOriginal
        ? isDark
          ? "#d0d6e0"
          : "#232327"
        : item?.darkOutline || item?.outline || effectiveDefaultDark;
      const light = isOriginal
        ? isDark
          ? "#3e3e44"
          : "#E0E0E4"
        : item?.lightOutline || effectiveDefaultLight;
      return { body, dark, light };
    },
    [isOriginal, isDark, effectiveDefaultBody, effectiveDefaultDark, effectiveDefaultLight]
  );

  const getFolderItem = useCallback(
    (idx: number): FolderItem<T> | undefined => {
      if (idx < 0 || idx >= folderCount) return undefined;
      const folder = folders[idx];
      if (!folder) return undefined;
      if (!isOriginal) return folder;
      const colors = resolveColors(folder);
      return {
        ...folder,
        bodyColor: colors.body,
        darkOutline: colors.dark,
        lightOutline: colors.light,
      };
    },
    [folders, folderCount, isOriginal, resolveColors]
  );

  const safeHoverIndex =
    hoverIndex !== null && hoverIndex >= 0 && hoverIndex < folderCount ? hoverIndex : null;
  const activeFolder = getFolderItem(safeSelectedIndex) || getFolderItem(0);
  const previewFolder = safeHoverIndex !== null ? getFolderItem(safeHoverIndex) : undefined;
  const displayedFolder = previewFolder || activeFolder;

  const triggerCardAction = useCallback(
    (f: FolderItem<T>, e?: MouseEvent | React.MouseEvent | React.KeyboardEvent) => {
      onSelect?.(f);
      if (onOpen) {
        onOpen(f);
      } else if (f.href) {
        const target = f.target || "_blank";
        if (target === "_blank" || e?.metaKey || e?.ctrlKey) {
          window.open(f.href, "_blank", "noopener,noreferrer");
        } else {
          window.location.href = f.href;
        }
      }
    },
    [onOpen, onSelect]
  );

  // Set card indexes and attach click listeners to the SVG card groups
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let observer: MutationObserver | null = null;
    let cancelled = false;

    const setupCards = () => {
      if (cancelled) return false;
      const stage = container.querySelector('[data-hairline="riffle"]');
      if (!stage) return false;

      // Filter specifically for card groups containing path.sil (excludes the tray reflection ghost)
      const allGroups = stage.querySelectorAll("svg > g > g");
      const cardGroups = Array.from(allGroups).filter((g) => g.querySelector("path.sil"));
      if (cardGroups.length === 0) return false;

      cardGroups.forEach((grp, idx) => {
        const grpEl = grp as HTMLElement;

        // Hide unused card slots when fewer than 8 folders are provided
        if (idx >= folderCount) {
          grpEl.removeAttribute("data-card-index");
          grpEl.removeAttribute("data-selected");
          grpEl.style.opacity = "0";
          grpEl.style.pointerEvents = "none";
          grpEl.style.cursor = "default";
          grpEl.onclick = null;
          return;
        }

        const item = folders[idx];
        const { body, dark, light } = resolveColors(item);

        grpEl.setAttribute("data-card-index", String(idx));
        grpEl.style.opacity = "";
        grpEl.style.pointerEvents = "auto";
        grpEl.style.cursor = "pointer";
        grpEl.style.setProperty("--folder-body", body);
        grpEl.style.setProperty("--folder-dark", dark);
        grpEl.style.setProperty("--folder-light", light);

        if (idx === safeSelectedIndex) {
          grpEl.setAttribute("data-selected", "true");
        } else {
          grpEl.removeAttribute("data-selected");
        }

        // Attach click listener
        grpEl.onclick = (e) => {
          e.stopPropagation();
          setSelectedIndex(idx);
          const f = getFolderItem(idx);
          if (f) {
            triggerCardAction(f, e);
          }
        };
      });

      return cardGroups.length >= 8;
    };

    // Try immediately
    if (!setupCards()) {
      observer = new MutationObserver(() => {
        if (setupCards() && observer) {
          observer.disconnect();
          observer = null;
        }
      });
      observer.observe(container, { childList: true, subtree: true });

      const t1 = setTimeout(setupCards, 30);
      const t2 = setTimeout(setupCards, 80);
      const t3 = setTimeout(setupCards, 200);
      const t4 = setTimeout(setupCards, 500);

      return () => {
        cancelled = true;
        observer?.disconnect();
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(t4);
      };
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [folders, folderCount, resolveColors, getFolderItem, safeSelectedIndex, triggerCardAction]);

  // Smooth throttled onRead: only update hover index when crossing between distinct folders
  const handleRead = useCallback(
    (label: string) => {
      let cardIdx: number | null = null;
      if (label && label !== "rest") {
        const punchNum = parseInt(label, 10);
        if (!isNaN(punchNum) && punchNum >= 1 && punchNum <= 8) {
          const idx = 8 - punchNum;
          if (idx >= 0 && idx < folderCount) {
            cardIdx = idx;
          }
        }
      }

      if (lastReportedCard.current !== cardIdx) {
        lastReportedCard.current = cardIdx;
        setHoverIndex(cardIdx);
        const hovered = cardIdx !== null ? getFolderItem(cardIdx) || null : null;
        onHover?.(hovered);
      }
    },
    [folderCount, getFolderItem, onHover]
  );

  const handleContainerClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement | SVGElement | null;
    const cardEl = target?.closest?.("[data-card-index]");
    if (!cardEl) {
      return;
    }

    const cardIndexAttr = cardEl.getAttribute("data-card-index");
    const targetIdx =
      cardIndexAttr !== null && cardIndexAttr !== undefined
        ? parseInt(cardIndexAttr, 10)
        : lastReportedCard.current;

    if (targetIdx !== null && targetIdx >= 0 && targetIdx < folderCount) {
      const f = getFolderItem(targetIdx);
      if (f) {
        setSelectedIndex(targetIdx);
        triggerCardAction(f, e);
      }
    }
  };

  const handleContainerLeave = () => {
    lastReportedCard.current = null;
    setHoverIndex(null);
    onHover?.(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;

    const targetIdx = safeHoverIndex ?? safeSelectedIndex;
    const f = getFolderItem(targetIdx);
    if (!f) return;

    e.preventDefault();
    setSelectedIndex(targetIdx);
    triggerCardAction(f, e);
  };

  // Build 3 distinct CSS color variables for each folder (body, dark outline, light outline)
  const cssColorVariables: Record<string, string> = {};
  folders.slice(0, 8).forEach((item, idx) => {
    const { body, dark, light } = resolveColors(item);
    cssColorVariables[`--folder-body-${idx}`] = body;
    cssColorVariables[`--folder-dark-${idx}`] = dark;
    cssColorVariables[`--folder-light-${idx}`] = light;
  });

  const riffleTheme = isDark ? "dark" : "light";
  const captionColors = displayedFolder ? resolveColors(displayedFolder) : null;
  const captionItems = displayedFolder?.items ?? [];

  return (
    <div
      data-theme={theme !== "auto" ? theme : undefined}
      className={cn(
        "folder-tray flex w-full max-w-[460px] flex-col gap-3 select-none",
        className
      )}
      style={{ ...(style || {}), ...cssColorVariables } as React.CSSProperties}
    >
      {/* 3D Isometric Folder Tray Container */}
      <div
        ref={containerRef}
        onClick={handleContainerClick}
        onMouseLeave={handleContainerLeave}
        onKeyDown={handleKeyDown}
        className={cn(
          "relative aspect-[5/4] w-full",
          safeHoverIndex !== null ? "cursor-pointer" : "cursor-default"
        )}
        title={
          safeHoverIndex !== null && displayedFolder
            ? displayedFolder.href
              ? `Open link: ${displayedFolder.name} ↗`
              : `View: ${displayedFolder.name}`
            : undefined
        }
      >
        <Riffle
          intensity={intensity}
          theme={riffleTheme}
          onRead={handleRead}
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Active Folder Caption */}
      {showCaption && displayedFolder && captionColors && (
        <div aria-live="polite" className="w-full">
          {renderCaption ? (
            renderCaption(displayedFolder)
          ) : (
            <div
              className={cn(
                "w-full rounded-2xl border px-4 py-3 text-left shadow-2xs backdrop-blur-xs transition-colors duration-200",
                isDark ? "border-white/10 bg-white/[0.04]" : "border-black/8 bg-white/75"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-2.5">
                  <span
                    className="mt-[5px] h-2.5 w-2.5 shrink-0 rounded-full border"
                    style={{
                      backgroundColor: captionColors.body,
                      borderColor: captionColors.dark,
                    }}
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={cn(
                          "truncate text-sm font-semibold tracking-tight",
                          isDark ? "text-zinc-100" : "text-slate-900"
                        )}
                      >
                        {displayedFolder.name}
                      </span>

                      {displayedFolder.badge !== undefined &&
                        displayedFolder.badge !== null &&
                        displayedFolder.badge !== "" && (
                          <span
                            className={cn(
                              "rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none font-semibold",
                              isDark
                                ? "bg-white/10 text-zinc-300"
                                : "bg-slate-100 text-slate-600"
                            )}
                          >
                            {displayedFolder.badge}
                          </span>
                        )}

                      {displayedFolder.category && (
                        <span
                          className={cn(
                            "font-mono text-[10px] tracking-wider uppercase",
                            isDark ? "text-zinc-500" : "text-slate-400"
                          )}
                        >
                          {displayedFolder.category}
                        </span>
                      )}
                    </div>

                    {displayedFolder.description && (
                      <p
                        className={cn(
                          "mt-0.5 line-clamp-2 text-xs leading-relaxed",
                          isDark ? "text-zinc-400" : "text-slate-500"
                        )}
                      >
                        {displayedFolder.description}
                      </p>
                    )}
                  </div>
                </div>

                {displayedFolder.href && (
                  <span
                    title={displayedFolder.href}
                    className={cn(
                      "shrink-0 rounded-full px-2 py-1 font-mono text-[10px] font-medium whitespace-nowrap",
                      isDark
                        ? "bg-white/10 text-zinc-300"
                        : "border border-black/5 bg-slate-100 text-slate-600"
                    )}
                  >
                    Open ↗
                  </span>
                )}
              </div>

              {captionItems.length > 0 && (
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5 pl-[20px]">
                  {captionItems.slice(0, 3).map((item, idx) => (
                    <span
                      key={`${item.label}-${idx}`}
                      title={item.meta}
                      className={cn(
                        "max-w-[150px] truncate rounded-md border px-1.5 py-0.5 font-mono text-[10px]",
                        isDark
                          ? "border-white/10 bg-white/[0.04] text-zinc-300"
                          : "border-black/8 bg-white/70 text-slate-600"
                      )}
                    >
                      {item.label}
                    </span>
                  ))}
                  {captionItems.length > 3 && (
                    <span
                      className={cn(
                        "font-mono text-[10px]",
                        isDark ? "text-zinc-500" : "text-slate-400"
                      )}
                    >
                      +{captionItems.length - 3} more
                    </span>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
