"use client";

/**
 * Folder
 *
 * Standalone forward-facing 2D vector folder with exact 84x61 proportions, filleted tabs,
 * and punch dots. Silhouette geometry and fillet algorithms adapted from Lucas Markes' hairline:
 * https://github.com/lucasmarkes/hairline
 */

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface FolderProps {
  /** Visual theme mode: "light", "dark", or "auto" (detects system/ancestor .dark) */
  theme?: "light" | "dark" | "auto";
  bodyColor?: string;
  darkOutline?: string;
  lightOutline?: string;
  borderWidth?: number | string; // Thickness of the silhouette outline and divider lines (e.g. 1.2, 1, or "1px")
  depth?: boolean | number; // 3D cardstock thickness with offset back face (default: true)
  folderIndex?: number; // 0 to 7 to determine exact tab position and active punch dot
  tabPosition?: "left" | "center" | "right";
  showLines?: boolean; // Set to false to hide the 4 horizontal ruled lines
  /** Folder title rendered in the header band */
  label?: string;
  /** Optional secondary line rendered under the label */
  subtitle?: string;
  /** Optional count or tag rendered at the right of the header */
  badge?: string | number;
  /** Optional link destination. Makes the folder keyboard-accessible. */
  href?: string;
  /** Target window/frame for navigation (e.g. "_blank", "_self") */
  target?: "_blank" | "_self" | string;
  /** Optional click handler. Renders a button when href is not provided. */
  onClick?: () => void;
  /** Accessible label for interactive folders */
  ariaLabel?: string;
  /** Optional extra classes for the content overlay */
  contentClassName?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

// Geometric constants matching @lucasmarkes/hairline riffle-geometry.ts
const W = 84;
const H = 54;
const TW = 22;
const TH = 7;
const TOTAL_H = H + TH + 1; // 62
const TABS = [6, 31, 56]; // Left, Center, Right

function fillet(pts: [number, number][], rs: number[], n = 4): [number, number][] {
  const m = pts.length;
  const out: [number, number][] = [];
  for (let i = 0; i < m; i++) {
    const a = pts[(i + m - 1) % m];
    const p = pts[i];
    const b = pts[(i + 1) % m];
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]);
    const lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const t = Math.min(rs[i], la / 2, lb / 2);
    const p1: [number, number] = [p[0] + ((a[0] - p[0]) / la) * t, p[1] + ((a[1] - p[1]) / la) * t];
    const p2: [number, number] = [p[0] + ((b[0] - p[0]) / lb) * t, p[1] + ((b[1] - p[1]) / lb) * t];
    for (let k = 0; k <= n; k++) {
      const s = k / n;
      const w = 1 - s;
      out.push([
        w * w * p1[0] + 2 * w * s * p[0] + s * s * p2[0],
        w * w * p1[1] + 2 * w * s * p[1] + s * s * p2[1],
      ]);
    }
  }
  return out;
}

const r2 = (x: number) => Math.round(x * 100) / 100;
const toSvgPath = (pts: [number, number][]) =>
  "M" + pts.map((p) => r2(p[0]) + " " + r2(p[1])).join("L") + "Z";

function generateFolderSilhouette(t0: number): string {
  const rawPts = fillet(
    [
      [0, 0],
      [W, 0],
      [W, H],
      [t0 + TW, H],
      [t0 + TW, H + TH],
      [t0, H + TH],
      [t0, H],
      [0, H],
    ],
    [1, 1, 3.2, 1.8, 2.4, 2.4, 1.8, 3.2]
  );
  // Invert Y so the tab is at the top in SVG
  const pts: [number, number][] = rawPts.map(([x, y]) => [x, TOTAL_H - y]);
  return toSvgPath(pts);
}

// Pre-computed silhouette paths for each tab position (Left = 0, Center = 1, Right = 2)
const SILHOUETTES = [
  generateFolderSilhouette(TABS[0]),
  generateFolderSilhouette(TABS[1]),
  generateFolderSilhouette(TABS[2]),
];

/**
 * Folder
 * Renders a folder card facing forward in 2D vector format,
 * using geometric vector paths, tab fillets, ruled lines, and punch dots.
 */
export function Folder({
  theme = "auto",
  bodyColor,
  darkOutline,
  lightOutline,
  borderWidth = 1.2,
  depth = true,
  folderIndex = 0,
  tabPosition,
  showLines = true,
  label,
  subtitle,
  badge,
  href,
  target,
  onClick,
  ariaLabel,
  contentClassName,
  className = "w-44 h-auto drop-shadow-sm",
  style,
  children,
}: FolderProps) {
  const containerRef = useRef<HTMLElement | null>(null);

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

  const effectiveBodyColor = bodyColor || (isDark ? "#262626" : "#E461F5");
  const effectiveDarkOutline = darkOutline || (isDark ? "#d0d6e0" : "#232327");
  const effectiveLightOutline = lightOutline || (isDark ? "#3e3e44" : "#F9D8FD");

  // Determine tab index: 0 = left, 1 = center, 2 = right
  let tabIdx = 1;
  if (tabPosition === "left") tabIdx = 0;
  else if (tabPosition === "center") tabIdx = 1;
  else if (tabPosition === "right") tabIdx = 2;
  else {
    // Matches tab cycle: t0 = TABS[(8 - 1 - i) % 3]
    tabIdx = (7 - (folderIndex % 8)) % 3;
  }

  const t0 = TABS[tabIdx];
  const silhouettePath = SILHOUETTES[tabIdx];
  // Active dot index matching hairline (k === n - 1 where n = 8 - i)
  const activeDotIndex = 7 - (folderIndex % 8);

  const dividerStrokeWidth =
    typeof borderWidth === "number" ? Math.max(0.75, borderWidth * 0.75) : borderWidth;

  // 3D cardstock thickness offset (back face shifted up and to the right)
  const depthValue = typeof depth === "number" ? depth : depth ? 1 : 0;
  const depthOffsetX = depthValue * 0.95;
  const depthOffsetY = -depthValue * 0.95;

  const hasHeader = Boolean(label || subtitle || badge !== undefined && badge !== null && badge !== "");
  const isInteractive = Boolean(href || onClick);

  const wrapperClassName = cn(
    "relative block appearance-none border-0 bg-transparent p-0 text-left font-inherit",
    isInteractive &&
      "cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:outline-none active:translate-y-0 dark:focus-visible:ring-zinc-500 dark:focus-visible:ring-offset-[#0a0a0a]",
    className
  );

  const wrapperStyle: React.CSSProperties = {
    containerType: "inline-size",
    aspectRatio: depthValue > 0 ? "89 / 66" : "88 / 65",
    ...style,
  };

  const setRef = (node: HTMLElement | null) => {
    containerRef.current = node;
  };

  const folderContent = (
    <>
      <svg
        data-theme={theme !== "auto" ? theme : undefined}
        viewBox={depthValue > 0 ? "-2 -2 89 66" : "-2 -1 88 65"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full"
      >
        {/* 0. 3D Back Face (Cardstock Thickness Bevel with Light Outline) */}
        {depthValue > 0 && (
          <path
            d={silhouettePath}
            transform={`translate(${depthOffsetX}, ${depthOffsetY})`}
            fill={effectiveBodyColor}
            stroke={effectiveLightOutline}
            strokeWidth={borderWidth}
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
          />
        )}

        {/* 1. Main Folder Silhouette Face (Front Face with Dark Outline) */}
        <path
          d={silhouettePath}
          fill={effectiveBodyColor}
          stroke={effectiveDarkOutline}
          strokeWidth={borderWidth}
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />

        {/* 2. Top Header Divider Line below the tab */}
        {showLines && (
          <line
            x1="6"
            y1="19"
            x2="78"
            y2="19"
            stroke={effectiveDarkOutline}
            strokeWidth={dividerStrokeWidth}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
        )}

        {/* 3. Four Horizontal Ruled Lines */}
        {showLines &&
          [26, 33, 40, 47].map((y) => (
            <line
              key={y}
              x1="6"
              y1={y}
              x2="78"
              y2={y}
              stroke={effectiveLightOutline}
              strokeWidth={dividerStrokeWidth}
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
            />
          ))}

        {/* 4. Eight Punch Dots on the Tab (2 rows of 4) */}
        {Array.from({ length: 8 }).map((_, k) => {
          const cx = t0 + TW / 2 + ((k % 4) - 1.5) * 3.6;
          const cy = Math.floor(k / 4) === 0 ? 3.2 : 5.8;
          const isActive = k === activeDotIndex;

          return (
            <circle
              key={k}
              cx={cx}
              cy={cy}
              r={1.05}
              fill={isActive ? effectiveDarkOutline : effectiveLightOutline}
              stroke="none"
            />
          );
        })}
      </svg>

      {/* Label / header overlay rendered in the band between the face top and divider line */}
      {hasHeader && (
        <div className="pointer-events-none absolute top-[15%] right-[9%] left-[9%] flex h-[15%] items-center justify-between gap-2">
          <div className="flex min-w-0 flex-col justify-center">
            {label && (
              <span
                className="truncate leading-none font-semibold tracking-tight"
                style={{
                  color: effectiveDarkOutline,
                  fontSize: "clamp(10px, 4.4cqw, 18px)",
                }}
              >
                {label}
              </span>
            )}
            {subtitle && (
              <span
                className="mt-0.5 truncate leading-none opacity-75"
                style={{
                  color: effectiveDarkOutline,
                  fontSize: "clamp(7px, 2.7cqw, 11px)",
                }}
              >
                {subtitle}
              </span>
            )}
          </div>

          {badge !== undefined && badge !== null && badge !== "" && (
            <span
              className="shrink-0 rounded-full font-mono leading-none font-semibold"
              style={{
                backgroundColor: effectiveLightOutline,
                color: effectiveDarkOutline,
                fontSize: "clamp(7px, 2.8cqw, 11px)",
                padding: "0.35em 0.55em",
              }}
            >
              {badge}
            </span>
          )}
        </div>
      )}

      {children && (
        <div
          className={cn(
            "absolute flex flex-col",
            hasHeader
              ? "top-[31%] right-[9%] bottom-[7%] left-[9%] overflow-hidden"
              : "inset-0",
            contentClassName
          )}
        >
          {children}
        </div>
      )}
    </>
  );

  if (href) {
    return (
      <a
        ref={setRef as React.Ref<HTMLAnchorElement>}
        data-theme={theme !== "auto" ? theme : undefined}
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        onClick={onClick}
        aria-label={ariaLabel ?? label}
        className={wrapperClassName}
        style={wrapperStyle}
      >
        {folderContent}
      </a>
    );
  }

  if (onClick) {
    return (
      <button
        ref={setRef as React.Ref<HTMLButtonElement>}
        type="button"
        data-theme={theme !== "auto" ? theme : undefined}
        onClick={onClick}
        aria-label={ariaLabel ?? label}
        className={wrapperClassName}
        style={wrapperStyle}
      >
        {folderContent}
      </button>
    );
  }

  return (
    <div
      ref={setRef as React.Ref<HTMLDivElement>}
      data-theme={theme !== "auto" ? theme : undefined}
      className={wrapperClassName}
      style={wrapperStyle}
    >
      {folderContent}
    </div>
  );
}
