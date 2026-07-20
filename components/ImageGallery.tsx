"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type ImageData = {
  title: string;
  subtitle: string;
  url: string;
};

const images: ImageData[] = [
  { title: "Opening Session", subtitle: "SG4Y-CLIMATE", url: "/assets/gallery/DSC09507.JPG" },
  { title: "Partner Dialogue", subtitle: "Institutional exchange", url: "/assets/gallery/DSC09577.JPG" },
  { title: "Youth Participation", subtitle: "Workshop moment", url: "/assets/gallery/DSC09581.JPG" },
  { title: "Roundtable", subtitle: "Shared governance", url: "/assets/gallery/DSC09539.JPG" },
  { title: "Field Notes", subtitle: "Opening programme", url: "/assets/gallery/DSC09967.JPG" },
  { title: "Closing Frame", subtitle: "Programme capture", url: "/assets/gallery/DSC00005.JPG" }
];

export function ImageGallery() {
  const [opened, setOpened] = useState(0);
  const [paused, setPaused] = useState(false);
  const autoplayTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(() => {
    setOpened((current) => (current + 1) % images.length);
  }, []);

  const prev = useCallback(() => {
    setOpened((current) => (current - 1 + images.length) % images.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    autoplayTimer.current = setInterval(next, 4500);
    return () => {
      if (autoplayTimer.current) clearInterval(autoplayTimer.current);
    };
  }, [next, paused, opened]);

  const activeImage = useMemo(() => images[opened], [opened]);

  return (
    <div
      className="relative mx-auto flex min-h-[720px] w-full max-w-7xl items-center justify-center px-4 py-24 sm:px-6 lg:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-x-4 top-12 h-px bg-white/15 sm:inset-x-6 lg:inset-x-8" />
      <div className="grid w-full items-center gap-8 lg:grid-cols-[0.72fr_1.28fr]">
        <div className="z-10 max-w-md">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-leaf">Visual archive</p>
          <h3 className="mt-4 text-balance text-4xl font-extrabold leading-none text-white sm:text-6xl">{activeImage.title}</h3>
          <p className="mt-5 text-lg font-bold text-white/65">{activeImage.subtitle}</p>
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={prev}
              className="flex h-12 w-12 items-center justify-center border border-white/25 bg-white/10 text-2xl font-light text-white transition hover:bg-white hover:text-ink"
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              className="flex h-12 w-12 items-center justify-center border border-white/25 bg-white/10 text-2xl font-light text-white transition hover:bg-white hover:text-ink"
              aria-label="Next image"
            >
              ›
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="relative mx-auto aspect-square w-[min(78vmin,620px)] overflow-hidden border border-white/15 bg-white/5 shadow-[0_40px_120px_rgba(0,0,0,0.28)]">
            {images.map((image, index) => {
              const isActive = opened === index;
              return (
                <div
                  key={image.url}
                  className="absolute inset-0 transition-[clip-path,opacity,transform] duration-[450ms] ease-[cubic-bezier(.22,1,.36,1)]"
                  style={{
                    clipPath: isActive ? "circle(145% at 50% 50%)" : "circle(0% at 50% 88%)",
                    opacity: isActive ? 1 : 0.35,
                    transform: isActive ? "scale(1)" : "scale(1.04)",
                    zIndex: isActive ? images.length : index
                  }}
                >
                  <Image src={image.url} alt={image.title} fill sizes="(max-width: 768px) 90vw, 620px" className="object-cover" priority={index === 0} />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                    <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-leaf">{image.subtitle}</p>
                    <p className="mt-2 text-2xl font-extrabold">{image.title}</p>
                  </div>
                </div>
              );
            })}

            <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-3">
              {images.map((image, index) => (
                <button
                  key={image.url}
                  type="button"
                  onClick={() => setOpened(index)}
                  className={`h-3 w-3 border transition ${opened === index ? "scale-125 border-leaf bg-leaf" : "border-white/70 bg-white/20 hover:bg-white"}`}
                  aria-label={`Open ${image.title}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
