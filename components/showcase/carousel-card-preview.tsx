"use client";

import React from "react";
import { Carousel } from "@/components/ui/carousel";

export function CarouselCardPreview() {
  return (
    <div className="flex h-full w-full items-center justify-center p-4">
      <div className="scale-[0.42] transform-gpu min-[360px]:scale-[0.52] sm:scale-[0.8] md:scale-[0.6] lg:scale-[0.54]">
        <Carousel />
      </div>
    </div>
  );
}
