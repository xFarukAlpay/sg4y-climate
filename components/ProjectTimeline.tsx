"use client";

import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import type { TimelinePeriod } from "@/lib/project-settings";
import type { Locale } from "@/lib/types";

type WorkPackage = {
  number: number;
  title: string;
  detail: string;
};

function packageParts(value: string, index: number): WorkPackage {
  const [rawTitle, ...detailParts] = value.split("=");
  const title = rawTitle.trim().replace(/^(?:WP|İş Paketi|Is Paketi)\s*\d+\s*[-–—]\s*/i, "");

  return {
    number: index + 1,
    title,
    detail: detailParts.join("=").trim()
  };
}

const nodes = [
  { left: "10%", top: "10.7%" },
  { left: "30%", top: "10.7%" },
  { left: "50%", top: "10.7%" },
  { left: "70%", top: "10.7%" },
  { left: "69%", top: "51.8%" },
  { left: "45%", top: "51.8%" },
  { left: "21%", top: "51.8%" }
] as const;

const labels: Record<Locale, { title: string; close: string }> = {
  tr: { title: "Zaman Çizelgesi - 18 Ay", close: "Kapat" },
  en: { title: "Timeline - 18 Months", close: "Close" },
  ro: { title: "Calendar - 18 Luni", close: "Închide" }
};

export function ProjectTimeline({ periods, locale }: { periods: TimelinePeriod[]; locale: Locale }) {
  const [selected, setSelected] = useState<WorkPackage | null>(null);
  const packages = useMemo(
    () => periods.flatMap((period) => period.workPackages).map(packageParts).slice(0, 7),
    [periods]
  );

  useEffect(() => {
    if (!selected) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [selected]);

  if (!packages.length) return null;

  return (
    <>
      <div className="overflow-x-auto pb-3">
        <div className="relative min-h-[48rem] min-w-[1120px] overflow-hidden border border-ink/10 bg-white px-10 py-8 shadow-[0_18px_70px_rgba(37,61,143,0.08)]">
          <div className="brand-rule absolute left-0 top-0 h-1 w-full" />
          <div className="flex items-center gap-4">
            <p className="text-lg font-extrabold text-basin">{labels[locale].title}</p>
            <span className="h-2 w-28 brand-rule" />
          </div>

          <svg aria-hidden="true" viewBox="0 0 1000 560" className="absolute inset-x-8 top-20 h-[38rem] w-[calc(100%-4rem)]" preserveAspectRatio="none">
            <path d="M70 60 H790 C920 60 920 290 790 290 H145 C35 290 35 530 145 530 H940" fill="none" stroke="#3b97d2" strokeWidth="4" />
          </svg>

          <div className="absolute inset-x-8 top-20 h-[38rem]">
            {packages.map((item, index) => {
              const node = nodes[index];
              if (!node) return null;

              return (
                <button
                  key={`${item.number}-${item.title}`}
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group absolute z-10 grid w-48 -translate-x-1/2 justify-items-center text-center"
                  style={{ left: node.left, top: node.top }}
                  aria-label={`${item.number} - ${item.title}`}
                >
                  <span className="h-9 w-1 bg-sky" />
                  <span className="h-4 w-4 rounded-full bg-sky ring-4 ring-white transition group-hover:scale-125 group-focus-visible:scale-125" />
                  <span className="mt-3 grid h-9 w-9 place-items-center bg-basin text-sm font-extrabold text-white transition group-hover:bg-leaf group-hover:text-ink">{item.number}</span>
                  <span className="mt-3 w-full border border-ink/10 bg-[#f7faf6] px-3 py-2 text-sm font-extrabold leading-5 text-ink shadow-sm transition group-hover:border-sky/50 group-hover:bg-white">{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {selected ? (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-[#08111f]/72 px-4 py-8 backdrop-blur-sm" role="presentation" onMouseDown={() => setSelected(null)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="timeline-modal-title"
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto bg-white p-6 shadow-2xl sm:p-8"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button type="button" onClick={() => setSelected(null)} aria-label={labels[locale].close} className="absolute right-4 top-4 grid h-10 w-10 place-items-center text-ink/55 transition hover:bg-ink/5 hover:text-ink">
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-sky">WP {selected.number}</p>
            <h3 id="timeline-modal-title" className="mt-3 max-w-xl pr-10 text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
              {selected.title}
            </h3>
            <div className="brand-rule mt-6 h-2 w-28" />
            <p className="mt-6 text-base font-bold leading-8 text-ink/72">{selected.detail}</p>
          </section>
        </div>
      ) : null}
    </>
  );
}
