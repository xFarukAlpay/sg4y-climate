"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MobileRevealProps = {
  children: ReactNode;
  direction?: "left" | "right";
  className?: string;
};

export function MobileReveal({ children, direction = "left", className }: MobileRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 768px)");

    if (desktop.matches || reduceMotion.matches) {
      setIsVisible(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.2 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "max-w-full transition duration-700 ease-out motion-reduce:translate-x-0 motion-reduce:opacity-100 md:translate-x-0 md:opacity-100",
        isVisible ? "translate-x-0 opacity-100" : direction === "left" ? "-translate-x-3 opacity-0" : "translate-x-3 opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}
