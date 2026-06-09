"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRightIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { navLabels } from "@/lib/i18n";
import type { PartnerProfile } from "@/lib/partners";
import { HomeContent, Locale } from "@/lib/types";

type HomeHeroProps = {
  locale: Locale;
  home: HomeContent;
  metrics: Array<{ value: string; label: string }>;
  partners: PartnerProfile[];
  fundingText: string;
  heroVideo: string;
  heroPoster: string;
};

export function HomeHero({ locale, home, metrics, partners, fundingText, heroVideo, heroPoster }: HomeHeroProps) {
  const labels = navLabels[locale];

  return (
    <section id="program-logos" className="overflow-x-hidden bg-[#f4f7f3]">
      <div className="relative isolate min-h-[760px] pb-44 pt-28 md:min-h-[980px] md:py-32 md:pb-40 lg:min-h-[1060px] lg:pb-44 lg:pt-72">
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-5 sm:px-6 lg:block lg:px-12">
          <div className="mx-auto max-w-lg text-center lg:ml-0 lg:max-w-full lg:text-left">
            <p className="inline-flex text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-leaf sm:text-xs sm:tracking-[0.22em]">{home.heroEyebrow[locale]}</p>
            <h1 className="mt-6 max-w-5xl text-balance text-5xl font-extrabold leading-[0.92] text-white md:mt-8 md:text-7xl lg:mt-14 xl:text-[8.5rem]">SG4Y-CLIMATE</h1>
            <p className="mt-5 max-w-3xl text-balance text-xl font-extrabold leading-snug text-white sm:text-2xl md:mt-8 md:text-4xl md:leading-tight">{home.heroTitle[locale]}</p>
            <p className="mt-4 max-w-2xl text-balance text-sm leading-6 text-white/75 sm:text-lg sm:leading-8 md:mt-7">{home.heroSubtitle[locale]}</p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-2 sm:mt-11 sm:flex-row sm:items-center lg:justify-start">
              <Button asChild size="lg" className="h-11 w-full bg-leaf pl-5 pr-3 text-sm text-ink hover:bg-white sm:h-12 sm:w-auto sm:text-base">
                <Link href={`/${locale}/iletisim`}>
                  <span className="text-nowrap">{labels.contact}</span>
                  <ChevronRightIcon className="ml-1 size-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute inset-1 overflow-hidden rounded-[2rem] border border-white/10 bg-[#14213a] lg:rounded-[3rem]">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={heroPoster}
            className="h-full w-full object-cover opacity-40 lg:opacity-55"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#101d32]/82" />
          <div className="absolute bottom-0 left-0 right-0 grid grid-cols-3 border-t border-white/15 bg-[#101d32]/72 backdrop-blur sm:bg-[#101d32]/65">
            {metrics.map((metric) => (
              <div key={metric.label} className="border-r border-white/10 px-3 py-3 last:border-r-0 sm:border-b-0 sm:px-6 sm:py-5">
                <p className="text-2xl font-extrabold leading-none text-white sm:text-4xl sm:leading-normal">{metric.value}</p>
                <p className="mt-1 text-[0.58rem] font-extrabold uppercase leading-4 tracking-[0.08em] text-white/60 sm:text-xs sm:leading-normal sm:tracking-[0.16em]">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#f4f7f3] pb-2">
        <div className="group relative m-auto max-w-7xl px-6">
          <div className="flex flex-col items-center md:flex-row">
            <div className="md:max-w-56 md:border-r md:border-ink/15 md:pr-8">
              <p className="text-center text-xl font-black leading-7 text-ink md:text-end">{labels.partners}</p>
            </div>
            <div className="relative py-9 md:w-[calc(100%-11rem)]">
              <InfiniteSlider speedOnHover={18} speed={36} gap={168}>
                {partners.map((partner) => (
                  <Link key={partner.name} href={`/${locale}/partnership#partner-${partner.slug}`} className={`flex items-center justify-center ${partner.isProgramme ? "h-36 w-96 sm:w-[28rem]" : "h-20 w-64 sm:w-80"}`}>
                    <Image
                      src={partner.src}
                      alt={partner.name}
                      width={partner.width}
                      height={partner.height}
                      className={`mx-auto w-fit object-contain saturate-100 transition duration-300 hover:scale-[1.04] hover:saturate-125 ${
                        partner.isProgramme ? "max-h-36" : "max-h-12 sm:max-h-16"
                      }`}
                    />
                  </Link>
                ))}
              </InfiniteSlider>

              <div className="absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#f4f7f3]" />
              <div className="absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-[#f4f7f3]" />
              <ProgressiveBlur className="absolute left-0 top-0 h-full w-28" direction="left" blurIntensity={1} />
              <ProgressiveBlur className="absolute right-0 top-0 h-full w-28" direction="right" blurIntensity={1} />
            </div>
          </div>
          <p className="mx-auto max-w-4xl border-t border-ink/10 px-4 pb-7 pt-4 text-center text-sm font-bold leading-6 text-ink/70">{fundingText}</p>
        </div>
      </div>
    </section>
  );
}
