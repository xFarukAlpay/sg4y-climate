"use client";

import React, { HTMLAttributes, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";

const cn = (...classes: (string | undefined | null | false)[]) => {
  return classes.filter(Boolean).join(" ");
};

export interface GalleryItem {
  common: string;
  binomial: string;
  photo: {
    url: string;
    text: string;
    pos?: string;
    by: string;
  };
}

interface CircularGalleryProps extends HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[];
  radius?: number;
  autoRotateSpeed?: number;
}

const CircularGallery = React.forwardRef<HTMLDivElement, CircularGalleryProps>(
  ({ items, className, radius = 600, autoRotateSpeed = 0.02, ...props }, ref) => {
    const [rotation, setRotation] = useState(0);
    const [isScrolling, setIsScrolling] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [isInteracting, setIsInteracting] = useState(false);
    const [responsiveRadius, setResponsiveRadius] = useState(radius);
    const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const interactionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const lastPointerXRef = useRef(0);
    const compactLayout = items.length > 12;
    const cardWidth = compactLayout ? 220 : 300;
    const cardHeight = compactLayout ? 320 : 400;

    useEffect(() => {
      const updateRadius = () => {
        const width = window.innerWidth;
        const spacingRadius = ((items.length * cardWidth) / (Math.PI * 2)) * 1.12;
        setResponsiveRadius(Math.min(radius, Math.max(compactLayout ? 520 : 360, width * (compactLayout ? 0.58 : 0.42), spacingRadius)));
      };

      updateRadius();
      window.addEventListener("resize", updateRadius);
      return () => window.removeEventListener("resize", updateRadius);
    }, [cardWidth, compactLayout, items.length, radius]);

    useEffect(() => {
      const handleScroll = () => {
        setIsScrolling(true);
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }

        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        const scrollRotation = scrollProgress * 360;
        setRotation(scrollRotation);

        scrollTimeoutRef.current = setTimeout(() => {
          setIsScrolling(false);
        }, 150);
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", handleScroll);
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }
      };
    }, []);

    useEffect(() => {
      const autoRotate = () => {
        if (!isScrolling && !isDragging && !isInteracting) {
          setRotation((prev) => prev + autoRotateSpeed);
        }
        animationFrameRef.current = requestAnimationFrame(autoRotate);
      };

      animationFrameRef.current = requestAnimationFrame(autoRotate);

      return () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        if (interactionTimeoutRef.current) {
          clearTimeout(interactionTimeoutRef.current);
        }
      };
    }, [isDragging, isInteracting, isScrolling, autoRotateSpeed]);

    const anglePerItem = 360 / items.length;
    const galleryItems = useMemo(() => items, [items]);
    const pauseAfterInteraction = (delay = 900) => {
      setIsInteracting(true);
      if (interactionTimeoutRef.current) {
        clearTimeout(interactionTimeoutRef.current);
      }
      interactionTimeoutRef.current = setTimeout(() => {
        setIsInteracting(false);
      }, delay);
    };
    const rotateBy = (amount: number) => {
      pauseAfterInteraction();
      setRotation((prev) => prev + amount);
    };
    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      lastPointerXRef.current = event.clientX;
      setIsDragging(true);
      setIsInteracting(true);
      if (interactionTimeoutRef.current) {
        clearTimeout(interactionTimeoutRef.current);
      }
      event.currentTarget.setPointerCapture(event.pointerId);
    };
    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return;
      const deltaX = event.clientX - lastPointerXRef.current;
      lastPointerXRef.current = event.clientX;
      setRotation((prev) => prev + deltaX * 0.46);
    };
    const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
      setIsDragging(false);
      pauseAfterInteraction(650);
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    };
    const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
      const dominantDelta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(dominantDelta) < 1) return;
      pauseAfterInteraction();
      setRotation((prev) => prev + dominantDelta * 0.16);
    };

    return (
      <div
        ref={ref}
        role="region"
        aria-label="Circular 3D Gallery"
        className={cn("relative flex h-full w-full cursor-grab select-none items-center justify-center active:cursor-grabbing", className)}
        style={{ perspective: "2000px", touchAction: "pan-y" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onWheel={handleWheel}
        {...props}
      >
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 justify-between px-4 sm:px-8">
          <button
            type="button"
            aria-label="Previous gallery image"
            title="Previous gallery image"
            className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/12 text-white shadow-2xl backdrop-blur-md transition hover:bg-white hover:text-basin focus:outline-none focus:ring-2 focus:ring-leaf"
            onClick={(event) => {
              event.stopPropagation();
              rotateBy(-anglePerItem);
            }}
            onPointerDown={(event) => event.stopPropagation()}
          >
            <ChevronLeftIcon size={22} />
          </button>
          <button
            type="button"
            aria-label="Next gallery image"
            title="Next gallery image"
            className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/12 text-white shadow-2xl backdrop-blur-md transition hover:bg-white hover:text-basin focus:outline-none focus:ring-2 focus:ring-leaf"
            onClick={(event) => {
              event.stopPropagation();
              rotateBy(anglePerItem);
            }}
            onPointerDown={(event) => event.stopPropagation()}
          >
            <ChevronRightIcon size={22} />
          </button>
        </div>
        <div
          className="relative h-full w-full"
          style={{
            transform: `rotateY(${rotation}deg)`,
            transformStyle: "preserve-3d"
          }}
        >
          {galleryItems.map((item, i) => {
            const itemAngle = i * anglePerItem;
            const totalRotation = rotation % 360;
            const relativeAngle = (itemAngle + totalRotation + 360) % 360;
            const normalizedAngle = Math.abs(relativeAngle > 180 ? 360 - relativeAngle : relativeAngle);
            const opacity = Math.max(0.3, 1 - normalizedAngle / 180);

            return (
              <div
                key={item.photo.url}
                role="group"
                aria-label={item.common}
                className="absolute"
                style={{
                  transform: `rotateY(${itemAngle}deg) translateZ(${responsiveRadius}px)`,
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  left: "50%",
                  top: "50%",
                  marginLeft: `-${cardWidth / 2}px`,
                  marginTop: `-${cardHeight / 2}px`,
                  opacity,
                  transition: "opacity 0.3s linear"
                }}
              >
                <div className="group relative h-full w-full overflow-hidden rounded-lg border border-white/15 bg-white/10 shadow-2xl backdrop-blur-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.photo.url}
                    alt={item.photo.text}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: item.photo.pos || "center" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
);

CircularGallery.displayName = "CircularGallery";

export { CircularGallery };
