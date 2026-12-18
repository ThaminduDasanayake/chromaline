"use client";

import React from "react";
import { FolderItem, FolderTray } from "@/components/ui/folder-tray";
import { useTheme } from "@/components/providers/theme-provider";

export const NAV_FOLDERS: FolderItem[] = [
  {
    id: "nav-home",
    name: "Overview",
    href: "/",
    bodyColor: "#E461F5", // Purple
    darkOutline: "#232327",
    lightOutline: "#F9D8FD",
    category: "Route",
    description: "Chromaline design system homepage and showcase.",
  },
  {
    id: "nav-button",
    name: "Button",
    href: "/components/button",
    bodyColor: "#4FA7FF", // Blue
    darkOutline: "#232327",
    lightOutline: "#CCE5FF",
    category: "Component",
    description: "Tactile micro-interaction button with spring press dynamics.",
  },
  {
    id: "nav-folder",
    name: "Folder",
    href: "/components/folder",
    bodyColor: "#68DB7B", // Green
    darkOutline: "#232327",
    lightOutline: "#D2F6D8",
    category: "Component",
    description: "Standalone 2D vector folder with exact filleted tabs.",
  },
  {
    id: "nav-tray",
    name: "Folder Tray",
    href: "/components/folder-tray",
    bodyColor: "#FFDE55", // Yellow
    darkOutline: "#232327",
    lightOutline: "#FFF4C2",
    category: "Component",
    description: "3D kinematic card tray with hairline riffle physics.",
  },
  {
    id: "nav-github",
    name: "GitHub",
    href: "https://github.com",
    target: "_blank",
    bodyColor: "#FFA85F", // Orange
    darkOutline: "#232327",
    lightOutline: "#FFE3CC",
    category: "External",
    description: "View repository, release notes, and source code.",
  },
  {
    id: "nav-changelog",
    name: "Changelog",
    href: "/",
    bodyColor: "#FF6C6C", // Red
    darkOutline: "#232327",
    lightOutline: "#FFD1D2",
    category: "Updates",
    description: "Latest component updates and release notes.",
  },
  {
    id: "nav-registry",
    name: "Registry JSON",
    href: "/r/folder-tray.json",
    target: "_blank",
    bodyColor: "#ADACB0", // Gray
    darkOutline: "#232327",
    lightOutline: "#E4E3E6",
    category: "API",
    description: "Direct shadcn registry schema endpoint for CLI installation.",
  },
  {
    id: "nav-select",
    name: "Select Bar",
    href: "/components/select-bar",
    bodyColor: "#FFFFFF", // White
    darkOutline: "#232327",
    lightOutline: "#E0E0E4",
    category: "Component",
    description: "Elastic kinetic segmented pill and color swatch selector.",
  },
];

export function LinkFolderTrayPreview() {
  const { theme } = useTheme();

  return (
    <div className="flex w-full flex-col items-center px-4 pt-2 pb-4">
      <FolderTray
        folders={NAV_FOLDERS}
        variant="color"
        theme={theme}
        intensity={0.65}
        defaultSelected={0}
      />
    </div>
  );
}
