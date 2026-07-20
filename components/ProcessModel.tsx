"use client";

import { useState } from "react";
import { MobileReveal } from "@/components/MobileReveal";

type ProcessStep = {
  title: string;
  body: string;
};

type ProcessModelProps = {
  eyebrow: string;
  title: string;
  steps: ProcessStep[];
};

const cardPositions = [
  "sm:left-[2%] sm:top-[26%] sm:rotate-[-7deg]",
  "sm:left-[21%] sm:top-[6%] sm:rotate-[-4deg]",
  "sm:right-[1%] sm:top-[29%] sm:rotate-[6deg]"
];

export function ProcessModel({ eyebrow, title, steps }: ProcessModelProps) {
  const [activeIndex, setActiveIndex] = useState(1);
  const activeStep = steps[activeIndex];

  return (
    <section id="logic-flow" className="scroll-mt-32 overflow-hidden bg-white py-16 sm:py-28">
      <div className="mx-auto grid max-w-[92rem] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:px-8">
        <MobileReveal direction="left">
          <p className="inline-flex rounded-full border border-basin/12 bg-white px-5 py-3 text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-basin shadow-sm">
            {eyebrow}
          </p>
          <h2 className="mt-6 max-w-2xl text-balance text-3xl font-extrabold leading-tight text-ink sm:mt-7 sm:text-5xl sm:leading-[0.96] lg:text-6xl">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink/72 sm:mt-7 sm:text-lg sm:leading-8">{activeStep.body}</p>

          <ol className="mt-7 grid gap-2 sm:mt-8 sm:gap-3">
            {steps.map((step, index) => {
              const isActive = index === activeIndex;

              return (
                <li key={step.title}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={[
                      "w-full rounded-xl border px-4 py-3 text-left transition duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky sm:rounded-[1.4rem] sm:px-5 sm:py-4",
                      isActive ? "border-[#050b1c] bg-[#050b1c] text-white shadow-[0_22px_50px_rgba(5,11,28,0.18)]" : "border-basin/12 bg-white text-ink shadow-sm hover:-translate-y-0.5 hover:border-sky/35"
                    ].join(" ")}
                  >
                    <p className={["text-[0.62rem] font-extrabold uppercase tracking-[0.18em] sm:text-[0.68rem] sm:tracking-[0.24em]", isActive ? "text-sky" : "text-basin/48"].join(" ")}>
                      {String(index + 1).padStart(2, "0")} {step.title}
                    </p>
                    <h3 className="mt-2 text-base font-extrabold sm:mt-3 sm:text-xl">{step.title}</h3>
                  </button>
                </li>
              );
            })}
          </ol>
        </MobileReveal>

        <MobileReveal direction="right" className="hidden sm:block">
          <div className="relative min-h-[560px] lg:min-h-[600px]">
            <div className="absolute inset-x-[3%] top-[44%] h-px bg-basin/10" />
            {steps.map((step, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={[
                    "absolute w-[55%] rounded-[1.8rem] border bg-white p-8 text-left transition-[transform,opacity,border-color,box-shadow] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky",
                    cardPositions[index],
                    isActive
                      ? "z-30 scale-105 border-2 border-sky/70 opacity-100 shadow-[0_34px_110px_rgba(59,151,210,0.24)]"
                      : "z-10 scale-95 border-basin/10 opacity-55 shadow-[0_24px_90px_rgba(16,35,58,0.1)] hover:opacity-85"
                  ].join(" ")}
                  aria-pressed={isActive}
                >
                  <p className={["text-[0.66rem] font-extrabold uppercase tracking-[0.28em]", isActive ? "text-basin/45" : "text-basin/30"].join(" ")}>
                    {String(index + 1).padStart(2, "0")} {step.title}
                  </p>
                  <h3 className="mt-5 text-3xl font-extrabold leading-tight text-ink">{step.title}</h3>
                  <p className={["mt-5 max-w-xl text-base leading-8 text-ink/68 transition", isActive ? "opacity-100" : "line-clamp-2 opacity-55"].join(" ")}>
                    {step.body}
                  </p>
                  <span className="mt-7 inline-flex rounded-full border border-leaf/30 bg-leaf/8 px-5 py-2 text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-[#1b9d72]">
                    SG4Y + Climate
                  </span>
                </button>
              );
            })}
          </div>
        </MobileReveal>
      </div>
    </section>
  );
}
