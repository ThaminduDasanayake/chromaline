"use client";

import React from "react";
import { ImageAccordion } from "@/components/ui/image-accordion";

export function ImageAccordionCardPreview() {
  return (
    <div className="flex h-full w-full items-center justify-center p-4">
      <div className="scale-90 transform-gpu">
        <ImageAccordion open={50} reach={35} bounce={10} gap={8} />
      </div>
    </div>
  );
}
