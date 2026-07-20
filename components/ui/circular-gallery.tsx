"use client";

import React, { HTMLAttributes, useCallback, useEffect, useMemo, useRef, useState } from "react";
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
    const [responsiveRadius, setResponsiveRadius] = useState(radius);
    const rootRef = useRef<HTMLDivElement | null>(null);
    const stageRef = useRef<HTMLDivElement | null>(null);
    const rotationRef = useRef(0);
    const isScrollingRef = useRef(false);
    const isDraggingRef = useRef(false);
    const isInteractingRef = useRef(false);
    const isVisibleRef = useRef(false);
    const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const interactionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const lastPointerXRef = useRef(0);
    const compactLayout = items.length > 12;
    const cardWidth = compactLayout ? 220 : 300;
    const cardHeight = compactLayout ? 320 : 400;
    const anglePerItem = 360 / items.length;
    const galleryItems = useMemo(() => items, [items]);

    const setRootRef = useCallback(
      (node: HTMLDivElement | null) => {
        rootRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref]
    );

    const applyScene = useCallback(
      (rotation = rotationRef.current) => {
        const stage = stageRef.current;
        if (!stage) return;

        stage.style.transform = `rotateY(${rotation}deg)`;
        stage.dataset.rotation = rotation.toFixed(2);

        stage.querySelectorAll<HTMLElement>("[data-gallery-card]").forEach((card, index) => {
          const itemAngle = index * anglePerItem;
          const relativeAngle = (itemAngle + (rotation % 360) + 360) % 360;
          const normalizedAngle = Math.abs(relativeAngle > 180 ? 360 - relativeAngle : relativeAngle);
          card.style.opacity = String(Math.max(0.3, 1 - normalizedAngle / 180));
        });
      },
      [anglePerItem]
    );

    const updateRotation = useCallback(
      (nextRotation: number) => {
        rotationRef.current = nextRotation;
        if (isVisibleRef.current) applyScene(nextRotation);
      },
      [applyScene]
    );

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
        isScrollingRef.current = true;
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }

        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        updateRotation(scrollProgress * 360);

        scrollTimeoutRef.current = setTimeout(() => {
          isScrollingRef.current = false;
        }, 150);
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", handleScroll);
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }
      };
    }, [updateRotation]);

    useEffect(() => {
      const root = rootRef.current;
      if (!root) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      let lastUpdate = performance.now();

      const stopAnimation = () => {
        if (animationFrameRef.current !== null) {
          cancelAnimationFrame(animationFrameRef.current);
          animationFrameRef.current = null;
        }
      };

      const autoRotate = (time: number) => {
        if (!isVisibleRef.current || document.hidden || reduceMotion.matches) {
          stopAnimation();
          return;
        }

        const elapsed = time - lastUpdate;
        if (elapsed >= 32) {
          if (!isScrollingRef.current && !isDraggingRef.current && !isInteractingRef.current) {
            updateRotation(rotationRef.current + autoRotateSpeed * (elapsed / 16.67));
          }
          lastUpdate = time;
        }

        animationFrameRef.current = requestAnimationFrame(autoRotate);
      };

      const startAnimation = () => {
        if (animationFrameRef.current !== null || reduceMotion.matches || document.hidden || !isVisibleRef.current) return;
        lastUpdate = performance.now();
        animationFrameRef.current = requestAnimationFrame(autoRotate);
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          isVisibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            applyScene();
            startAnimation();
          } else {
            stopAnimation();
          }
        },
        { rootMargin: "160px 0px", threshold: 0.01 }
      );
      const onVisibilityChange = () => {
        if (document.hidden) stopAnimation();
        else startAnimation();
      };

      observer.observe(root);
      document.addEventListener("visibilitychange", onVisibilityChange);

      return () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", onVisibilityChange);
        stopAnimation();
        if (interactionTimeoutRef.current) {
          clearTimeout(interactionTimeoutRef.current);
        }
      };
    }, [applyScene, autoRotateSpeed, updateRotation]);

    useEffect(() => {
      applyScene();
    }, [applyScene, responsiveRadius]);

    const pauseAfterInteraction = (delay = 900) => {
      isInteractingRef.current = true;
      if (interactionTimeoutRef.current) {
        clearTimeout(interactionTimeoutRef.current);
      }
      interactionTimeoutRef.current = setTimeout(() => {
        isInteractingRef.current = false;
      }, delay);
    };
    const rotateBy = (amount: number) => {
      pauseAfterInteraction();
      updateRotation(rotationRef.current + amount);
    };
    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      lastPointerXRef.current = event.clientX;
      isDraggingRef.current = true;
      isInteractingRef.current = true;
      if (interactionTimeoutRef.current) {
        clearTimeout(interactionTimeoutRef.current);
      }
      event.currentTarget.setPointerCapture(event.pointerId);
    };
    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current) return;
      const deltaX = event.clientX - lastPointerXRef.current;
      lastPointerXRef.current = event.clientX;
      updateRotation(rotationRef.current + deltaX * 0.46);
    };
    const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
      isDraggingRef.current = false;
      pauseAfterInteraction(650);
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    };
    const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
      const dominantDelta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(dominantDelta) < 1) return;
      pauseAfterInteraction();
      updateRotation(rotationRef.current + dominantDelta * 0.16);
    };

    return (
      <div
        ref={setRootRef}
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
          ref={stageRef}
          className="relative h-full w-full"
          style={{
            transform: `rotateY(${rotationRef.current}deg)`,
            transformStyle: "preserve-3d",
            willChange: "transform"
          }}
        >
          {galleryItems.map((item, i) => {
            const itemAngle = i * anglePerItem;
            const totalRotation = rotationRef.current % 360;
            const relativeAngle = (itemAngle + totalRotation + 360) % 360;
            const normalizedAngle = Math.abs(relativeAngle > 180 ? 360 - relativeAngle : relativeAngle);
            const opacity = Math.max(0.3, 1 - normalizedAngle / 180);

            return (
              <div
                key={item.photo.url}
                role="group"
                aria-label={item.common}
                data-gallery-card=""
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
                  transition: "opacity 0.18s linear",
                  willChange: "opacity"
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
