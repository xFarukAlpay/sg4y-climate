"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type InfiniteSliderProps = {
  children: React.ReactNode;
  speed?: number;
  speedOnHover?: number;
  gap?: number;
  className?: string;
};

export function InfiniteSlider({ children, speed = 36, speedOnHover = 70, gap = 96, className }: InfiniteSliderProps) {
  return (
    <div
      className={cn("infinite-slider", className)}
      style={
        {
          "--slider-duration": `${speed}s`,
          "--slider-hover-duration": `${speedOnHover}s`,
          "--slider-gap": `${gap}px`
        } as React.CSSProperties
      }
    >
      <div className="infinite-slider-track">
        {children}
        {children}
      </div>
    </div>
  );
}
