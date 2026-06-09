"use client";

import VaporizeTextCycle, { VaporizeTag } from "@/components/VaporizeTextCycle";
import { MobileReveal } from "@/components/MobileReveal";
import { Locale } from "@/lib/types";

const signalTexts: Record<Locale, string[]> = {
  tr: ["Açılış Programı", "Gençlik Katılımı", "Proje Haberleri", "Karadeniz Havzası"],
  en: ["Opening Programme", "Youth Involvement", "Project Updates", "Black Sea Basin"],
  ro: ["Program de Deschidere", "Implicarea Tinerilor", "Actualizări de Proiect", "Bazinul Mării Negre"]
};

const copy: Record<
  Locale,
  {
    eyebrow: string;
    body: string;
    signals: string[];
    summary: string;
  }
> = {
  tr: {
    eyebrow: "İklim sinyali",
    body: "Bu alan, projenin yürüttüğü etkinlikleri, haberleri ve ortak görünürlüğünü ziyaretçiye hızlıca anlatır.",
    signals: ["Açılış programı", "Gençlik etkinlikleri", "Yerel paydaşlar", "Partner haberleri", "18 aylık uygulama", "Karadeniz havzası"],
    summary: "SG4Y-CLIMATE web sitesi; etkinlik duyuruları, haberler, görsel kayıtlar ve partner bilgileri için ortak bir proje vitrini olarak çalışır."
  },
  en: {
    eyebrow: "Climate signal",
    body: "This area gives visitors a quick view of the project activities, updates and shared partner visibility.",
    signals: ["Opening programme", "Youth activities", "Local stakeholders", "Partner news", "18-month programme", "Black Sea Basin"],
    summary: "The SG4Y-CLIMATE website works as a shared project showcase for event announcements, news, visual records and partner information."
  },
  ro: {
    eyebrow: "Semnal climatic",
    body: "Această zonă oferă vizitatorilor o imagine rapidă asupra activităților, noutăților și vizibilității comune a partenerilor.",
    signals: ["Program de deschidere", "Activități pentru tineri", "Stakeholderi locali", "Noutăți ale partenerilor", "Program de 18 luni", "Bazinul Mării Negre"],
    summary: "Site-ul SG4Y-CLIMATE funcționează ca o vitrină comună pentru anunțuri de evenimente, noutăți, arhivă vizuală și informații despre parteneri."
  }
};

type ClimateSignalProps = {
  locale: Locale;
  eyebrow?: string;
  body?: string;
  signals?: string[];
  summary?: string;
  cycleTexts?: string[];
};

export function ClimateSignal({ locale, eyebrow, body, signals, summary, cycleTexts }: ClimateSignalProps) {
  const content = {
    ...copy[locale],
    eyebrow: eyebrow || copy[locale].eyebrow,
    body: body || copy[locale].body,
    signals: signals?.length ? signals : copy[locale].signals,
    summary: summary || copy[locale].summary
  };
  const animatedTexts = cycleTexts?.length ? cycleTexts : signalTexts[locale];

  return (
    <section className="relative overflow-hidden bg-[#08111f] px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-8">
      <div className="absolute inset-0 circuit-grid opacity-15" />
      <div className="relative mx-auto grid max-w-7xl gap-8 overflow-hidden sm:gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:items-center">
        <MobileReveal direction="left">
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-leaf sm:text-xs sm:tracking-[0.22em]">{content.eyebrow}</p>
          <p className="mt-4 max-w-md text-base leading-7 text-white/70 sm:mt-5 sm:text-lg sm:leading-8">{content.body}</p>
          <div className="mt-5 flex max-w-full flex-wrap gap-2 sm:mt-7 sm:max-w-lg">
            {content.signals.map((signal) => (
              <span key={signal} className="rounded-full border border-white/12 bg-white/7 px-3 py-2 text-[0.62rem] font-extrabold uppercase tracking-[0.08em] text-white/74 sm:px-4 sm:text-xs sm:tracking-[0.14em]">
                {signal}
              </span>
            ))}
          </div>
        </MobileReveal>
        <div className="max-w-full">
          <div className="relative overflow-hidden border border-white/10 bg-white/5 sm:hidden">
            <div className="mx-auto h-36 w-full max-w-full overflow-hidden">
              <VaporizeTextCycle
                texts={animatedTexts}
                font={{
                  fontFamily: "Open Sans, Arial, sans-serif",
                  fontSize: locale === "ro" ? "24px" : "26px",
                  fontWeight: 800
                }}
                color="rgb(255,255,255)"
                spread={2.8}
                density={5}
                animation={{
                  vaporizeDuration: 1.7,
                  fadeInDuration: 0.8,
                  waitDuration: 0.75
                }}
                direction="left-to-right"
                alignment="center"
                tag={VaporizeTag.H2}
              />
            </div>
            <div className="border-t border-white/10 bg-[#08111f]/72 px-4 py-3">
              <p className="break-words text-[0.72rem] font-extrabold leading-5 text-white/78">{content.summary}</p>
            </div>
          </div>
          <div className="relative hidden h-72 overflow-hidden border border-white/10 bg-white/5 sm:block lg:h-80">
            <VaporizeTextCycle
              texts={animatedTexts}
              font={{
                fontFamily: "Open Sans, Arial, sans-serif",
                fontSize: locale === "ro" ? "52px" : "60px",
                fontWeight: 800
              }}
              color="rgb(255,255,255)"
              spread={5}
              density={6}
              animation={{
                vaporizeDuration: 2,
                fadeInDuration: 0.9,
                waitDuration: 0.65
              }}
              direction="left-to-right"
              alignment="center"
              tag={VaporizeTag.H2}
            />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 border-t border-white/10 bg-[#08111f]/78 px-5 py-4 backdrop-blur">
              <p className="text-sm font-extrabold leading-6 text-white/82">{content.summary}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
