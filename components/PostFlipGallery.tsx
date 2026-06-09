"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import { categoryLabel } from "@/lib/category-labels";
import { navLabels } from "@/lib/i18n";
import { Locale, PostView } from "@/lib/types";

const FLIP_SPEED = 750;
const flipTiming: KeyframeAnimationOptions = { duration: FLIP_SPEED, iterations: 1 };

const flipAnimationTop: Keyframe[] = [{ transform: "rotateX(0)" }, { transform: "rotateX(-90deg)" }, { transform: "rotateX(-90deg)" }];
const flipAnimationBottom: Keyframe[] = [{ transform: "rotateX(90deg)" }, { transform: "rotateX(90deg)" }, { transform: "rotateX(0)" }];
const flipAnimationTopReverse: Keyframe[] = [{ transform: "rotateX(-90deg)" }, { transform: "rotateX(-90deg)" }, { transform: "rotateX(0)" }];
const flipAnimationBottomReverse: Keyframe[] = [{ transform: "rotateX(0)" }, { transform: "rotateX(90deg)" }, { transform: "rotateX(90deg)" }];

const featuredLabels: Record<Locale, string> = {
  tr: "Öne çıkan yazı",
  en: "Featured post",
  ro: "Articol recomandat"
};

function postImage(post?: PostView) {
  return post?.image || "/assets/gallery/DSC09507.JPG";
}

export function PostFlipGallery({ posts, locale }: { posts: PostView[]; locale: Locale }) {
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const unitRef = useRef<HTMLDivElement[]>([]);
  const timersRef = useRef<number[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [imageFrame, setImageFrame] = useState({ aspectRatio: "3 / 2", maxWidth: 540 });
  const visiblePosts = posts.slice(0, 5);
  const currentPost = visiblePosts[currentIndex] || visiblePosts[0];
  const labels = navLabels[locale];

  const clearTimers = () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  };

  const setUnitImage = (el: HTMLDivElement, index: number) => {
    el.style.backgroundImage = `url("${postImage(visiblePosts[index])}")`;
  };

  const setGalleryTitle = (index: number) => {
    const gallery = galleryRef.current;
    const post = visiblePosts[index];
    if (!gallery || !post) return;
    gallery.setAttribute("data-title", post.title[locale]);
    gallery.style.setProperty("--post-title-y", "0");
    gallery.style.setProperty("--post-title-opacity", "1");
  };

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery || !visiblePosts.length) return;
    unitRef.current = Array.from(gallery.querySelectorAll<HTMLDivElement>(".post-flip-unit"));
    unitRef.current.forEach((el) => setUnitImage(el, currentIndex));
    setGalleryTitle(currentIndex);
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale, visiblePosts.length]);

  useEffect(() => {
    if (currentIndex < visiblePosts.length) return;
    setCurrentIndex(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visiblePosts.length]);

  useEffect(() => {
    if (!currentPost) return;

    let isMounted = true;
    const image = new window.Image();
    image.onload = () => {
      if (!isMounted || !image.naturalWidth || !image.naturalHeight) return;
      const ratio = image.naturalWidth / image.naturalHeight;
      const maxWidth = ratio < 0.9 ? 460 : ratio > 1.35 ? 760 : 620;
      setImageFrame({ aspectRatio: `${image.naturalWidth} / ${image.naturalHeight}`, maxWidth });
    };
    image.src = postImage(currentPost);

    return () => {
      isMounted = false;
    };
  }, [currentPost]);

  if (!currentPost) return null;

  const updateGallery = (nextIndex: number, isReverse = false) => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    clearTimers();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      unitRef.current.forEach((el) => setUnitImage(el, nextIndex));
      setGalleryTitle(nextIndex);
      setIsAnimating(false);
      return;
    }

    const topAnim = isReverse ? flipAnimationTopReverse : flipAnimationTop;
    const bottomAnim = isReverse ? flipAnimationBottomReverse : flipAnimationBottom;

    gallery.querySelector<HTMLDivElement>(".sg4y-flip-overlay-top")?.animate(topAnim, flipTiming);
    gallery.querySelector<HTMLDivElement>(".sg4y-flip-overlay-bottom")?.animate(bottomAnim, flipTiming);
    gallery.style.setProperty("--post-title-y", "-0.75rem");
    gallery.style.setProperty("--post-title-opacity", "0");
    gallery.setAttribute("data-title", "");

    unitRef.current.forEach((el, index) => {
      const delay = (isReverse && index !== 1 && index !== 2) || (!isReverse && (index === 1 || index === 2)) ? FLIP_SPEED - 200 : 0;
      timersRef.current.push(window.setTimeout(() => setUnitImage(el, nextIndex), delay));
    });

    timersRef.current.push(window.setTimeout(() => setGalleryTitle(nextIndex), FLIP_SPEED * 0.5));
    timersRef.current.push(window.setTimeout(() => setIsAnimating(false), FLIP_SPEED));
  };

  const updateIndex = (increment: number) => {
    if (visiblePosts.length < 2 || isAnimating) return;
    const nextIndex = (currentIndex + increment + visiblePosts.length) % visiblePosts.length;
    setIsAnimating(true);
    setCurrentIndex(nextIndex);
    updateGallery(nextIndex, increment < 0);
  };

  const pickPost = (index: number) => {
    if (index === currentIndex || isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    updateGallery(index, index < currentIndex);
  };

  const galleryStyle = { aspectRatio: imageFrame.aspectRatio, perspective: "800px", width: `min(100%, ${imageFrame.maxWidth}px)` } as CSSProperties;
  const countLabel = `${String(currentIndex + 1).padStart(2, "0")} / ${String(visiblePosts.length).padStart(2, "0")}`;
  const hasMultiplePosts = visiblePosts.length > 1;

  return (
    <div className="grid items-start gap-16 lg:grid-cols-[minmax(380px,1.18fr)_minmax(300px,0.82fr)] lg:gap-20 xl:gap-24">
      <div className="relative w-full max-w-[780px] pb-16 sm:pb-14 lg:pb-0">
        <div className="relative bg-[#10233a] p-2 shadow-[0_24px_80px_rgba(37,61,143,0.16)] ring-1 ring-ink/10">
          <div ref={galleryRef} className="sg4y-post-flip-gallery relative max-w-full text-center transition-[width,height] duration-300" style={galleryStyle} aria-label={currentPost.title[locale]}>
            <div className="sg4y-flip-top post-flip-unit" />
            <div className="sg4y-flip-bottom post-flip-unit" />
            <div className="sg4y-flip-overlay-top post-flip-unit" />
            <div className="sg4y-flip-overlay-bottom post-flip-unit" />
          </div>
        </div>

        <div className="absolute right-0 top-full mt-3 flex gap-2">
          <button
            type="button"
            onClick={() => updateIndex(-1)}
            disabled={visiblePosts.length < 2 || isAnimating}
            title="Previous"
            className="grid h-9 w-9 place-items-center border border-ink/10 bg-white text-basin shadow-sm transition hover:-translate-y-0.5 hover:border-leaf disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeftIcon size={19} />
          </button>
          <button
            type="button"
            onClick={() => updateIndex(1)}
            disabled={visiblePosts.length < 2 || isAnimating}
            title="Next"
            className="grid h-9 w-9 place-items-center border border-ink/10 bg-white text-basin shadow-sm transition hover:-translate-y-0.5 hover:border-leaf disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronRightIcon size={19} />
          </button>
        </div>
      </div>

      <div className="min-w-0 pt-2 lg:pt-1">
        <div className="flex flex-wrap items-center gap-3 border-b border-ink/10 pb-5">
          <span className="grid h-10 w-10 place-items-center bg-basin text-xs font-black text-white">{String(currentIndex + 1).padStart(2, "0")}</span>
          <span className="border border-sky/30 bg-white px-3 py-1.5 text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-sky">{categoryLabel(currentPost.category, locale)}</span>
          <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-ink/45">{featuredLabels[locale]}</span>
          {hasMultiplePosts ? <span className="ml-auto text-xs font-extrabold text-ink/35">{countLabel}</span> : null}
        </div>

        <Link href={`/${locale}/blog/${currentPost.slug[locale]}`} className="group block py-7">
          <h3 className="text-balance text-3xl font-extrabold leading-tight text-ink transition group-hover:text-basin sm:text-4xl">{currentPost.title[locale]}</h3>
          <p className="mt-5 max-w-2xl border-l-4 border-leaf pl-5 text-sm leading-7 text-ink/68 sm:text-base">{currentPost.excerpt[locale]}</p>
          <span className="mt-7 inline-flex items-center gap-2 border-b-2 border-leaf pb-1 text-sm font-extrabold text-basin transition group-hover:border-amber group-hover:text-ink">
            {labels.readMore}
            <ChevronRightIcon size={17} />
          </span>
        </Link>

        {hasMultiplePosts ? (
          <div className="grid gap-2 border-t border-ink/10 pt-4">
            {visiblePosts.map((post, index) => (
              <button
                type="button"
                key={post.slug[locale]}
                onClick={() => pickPost(index)}
                className={`grid grid-cols-[2.5rem_1fr] items-center gap-3 border-l-4 px-3 py-3 text-left transition ${
                  index === currentIndex ? "border-leaf bg-white text-ink" : "border-transparent text-ink/50 hover:border-sky hover:bg-white/65 hover:text-ink"
                }`}
              >
                <span className="text-xs font-extrabold">{String(index + 1).padStart(2, "0")}</span>
                <span className="truncate text-sm font-extrabold">{post.title[locale]}</span>
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <style>{`
        .sg4y-post-flip-gallery::after {
          content: "";
          position: absolute;
          left: 0;
          top: 50%;
          width: 100%;
          height: 4px;
          background: #10233a;
          transform: translateY(-50%);
          z-index: 5;
        }

        .sg4y-post-flip-gallery::before {
          content: attr(data-title);
          position: absolute;
          left: 0;
          top: calc(100% + 1rem);
          max-width: calc(100% - 6rem);
          overflow: hidden;
          color: rgba(44, 62, 80, 0.65);
          font-size: 0.75rem;
          font-weight: 800;
          line-height: 1.6;
          opacity: var(--post-title-opacity, 0);
          text-align: left;
          text-overflow: ellipsis;
          transform: translateY(var(--post-title-y, 0));
          transition: opacity 500ms ease-in-out, transform 500ms ease-in-out;
          white-space: nowrap;
        }

        .sg4y-post-flip-gallery > * {
          position: absolute;
          left: 0;
          width: 100%;
          height: 50%;
          overflow: hidden;
          backface-visibility: hidden;
          background-color: #10233a;
          background-repeat: no-repeat;
          background-size: 100% 200%;
        }

        .sg4y-flip-top,
        .sg4y-flip-overlay-top {
          top: 0;
          background-position: center top;
          transform-origin: bottom;
        }

        .sg4y-flip-bottom,
        .sg4y-flip-overlay-bottom {
          bottom: 0;
          background-position: center bottom;
          transform-origin: top;
        }
      `}</style>
    </div>
  );
}
