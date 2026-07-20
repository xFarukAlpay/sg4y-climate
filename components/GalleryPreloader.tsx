"use client";

import { useEffect } from "react";

type GalleryPreloaderProps = {
  urls: string[];
};

const uniqueUrls = (urls: string[]) => [...new Set(urls.map((url) => url.trim()).filter(Boolean))];

function warmImage(url: string) {
  const image = new window.Image();
  image.decoding = "async";
  image.src = url;
}

export function GalleryPreloader({ urls }: GalleryPreloaderProps) {
  useEffect(() => {
    const images = uniqueUrls(urls);
    if (!images.length) return;

    images.slice(0, 6).forEach(warmImage);

    const preloadRest = () => {
      images.slice(6).forEach((url, index) => {
        window.setTimeout(() => warmImage(url), index * 120);
      });
    };

    const idleWindow = window as Window &
      typeof globalThis & {
        requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number;
        cancelIdleCallback?: (handle: number) => void;
      };

    if (idleWindow.requestIdleCallback && idleWindow.cancelIdleCallback) {
      const idleId = idleWindow.requestIdleCallback(preloadRest, { timeout: 2500 });
      return () => idleWindow.cancelIdleCallback?.(idleId);
    }

    const timeoutId = globalThis.setTimeout(preloadRest, 1200);
    return () => globalThis.clearTimeout(timeoutId);
  }, [urls]);

  return null;
}
