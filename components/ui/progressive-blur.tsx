"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type ProgressiveBlurProps = {
  className?: string;
  direction?: "left" | "right";
  blurIntensity?: number;
};

export function ProgressiveBlur({ className, direction = "left", blurIntensity = 1 }: ProgressiveBlurProps) {
  const mask =
    direction === "left"
      ? "linear-gradient(90deg, #000 0%, rgba(0,0,0,0.72) 42%, transparent 100%)"
      : "linear-gradient(270deg, #000 0%, rgba(0,0,0,0.72) 42%, transparent 100%)";

  return (
    <div
      className={cn("pointer-events-none", className)}
      style={{
        WebkitMaskImage: mask,
        maskImage: mask,
        backdropFilter: `blur(${blurIntensity * 10}px)`
      }}
    />
  );
}
