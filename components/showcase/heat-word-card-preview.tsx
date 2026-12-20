"use client";

import React from "react";
import { HeatWord } from "@/components/ui/heat-word";

export function HeatWordCardPreview() {
  return (
    <div className="flex h-full w-full items-center justify-center p-3">
      <div className="scale-[0.82] transform-gpu min-[390px]:scale-[0.95] md:scale-[0.88] lg:scale-100">
        <HeatWord />
      </div>
    </div>
  );
}
