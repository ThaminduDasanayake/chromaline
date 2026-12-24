"use client";

import React from "react";
import { CopyButton } from "@/components/ui/copy-button";

export function CopyButtonCardPreview() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <CopyButton
        value="npx shadcn@latest add https://chromaline.vercel.app/r/copy-button.json"
        label="Copy install command"
      />
    </div>
  );
}
