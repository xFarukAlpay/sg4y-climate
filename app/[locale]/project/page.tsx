import Image from "next/image";
import { notFound } from "next/navigation";
import { ObjectiveGrid } from "@/components/ObjectiveGrid";
import { ProjectTimeline } from "@/components/ProjectTimeline";
import { getHomeContent, getProjectSettings, getSiteSettings } from "@/lib/data";
import { isLocale } from "@/lib/i18n";
import { parseMetrics, parseTimeline, splitLines } from "@/lib/project-settings";
import { Locale } from "@/lib/types";

const labels: Record<
  Locale,
  {
    project: string;
    overview: string;
    months: string;
    partners: string;
    countries: string;
    objectives: string;
    timeline: string;
    programmeInfo: string;
    timelineSignals: string[];
  }
> = {
  tr: {
    project: "Proje",
    overview: "Genel Bakış",
    months: "Ay",
    partners: "Ortak",
    countries: "Ülke",
    objectives: "Hedefler",
    timeline: "Zaman Çizelgesi",
    programmeInfo: "Program Bilgisi",
    timelineSignals: ["18 ay", "Kilometre taşları", "Aşamalar (WP)", "Aşamaların açıklaması"]
  },
  en: {
    project: "Project",
    overview: "Overview",
    months: "Months",
    partners: "Partners",
    countries: "Countries",
    objectives: "Objectives",
    timeline: "Timeline",
    programmeInfo: "Programme Info",
    timelineSignals: ["18 months", "Milestones", "Phases (WP)", "Description of the phases"]
  },
  ro: {
    project: "Proiect",
    overview: "Prezentare generală",
    months: "Luni",
    partners: "Parteneri",
    countries: "Țări",
    objectives: "Obiective",
    timeline: "Calendar",
    programmeInfo: "Informații program",
    timelineSignals: ["18 luni", "Etape-cheie", "Faze (WP)", "Descrierea fazelor"]
  }
};

export default async function ProjectPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [home, project, site] = await Promise.all([getHomeContent(), getProjectSettings(), getSiteSettings()]);
  const pageLabels = labels[locale];
  const timelineSignals = splitLines(project.timelineSignalsText[locale]);
  const metrics = parseMetrics(project.metricsText[locale]);
  const objectives = splitLines(project.objectivesText[locale]);
  const timelinePeriods = parseTimeline(project.timelineText[locale]);

  return (
    <main className="page-shell">
      <section id="overview" className="relative isolate overflow-hidden bg-[#152235] px-4 pb-16 pt-32 text-white sm:px-6 sm:pb-20 sm:pt-40 lg:px-8">
        <video autoPlay loop muted playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover opacity-35">
          <source src={site.heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#152235]/78" />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-leaf">{pageLabels.project}</p>
          <h1 className="mt-5 max-w-5xl text-balance text-4xl font-extrabold leading-[1.04] sm:text-7xl">{home.heroTitle[locale]}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/75 sm:text-xl sm:leading-9">{home.heroSubtitle[locale]}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.76fr_1.24fr] lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-sky">{pageLabels.overview}</p>
          <h2 className="mt-5 text-balance text-3xl font-extrabold leading-tight text-ink sm:text-5xl">{project.overviewTitle[locale]}</h2>
        </div>
        <div className="grid gap-6">
          <p className="whitespace-pre-line text-lg leading-8 text-ink/72 sm:text-2xl sm:leading-10">{project.overviewBody[locale]}</p>
          <div className="grid gap-4 bg-white p-6 shadow-[0_18px_70px_rgba(37,61,143,0.08)] ring-1 ring-ink/10 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <p className="text-4xl font-extrabold text-basin">{metric.value}</p>
                <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.14em] text-ink/45">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="objectives" className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.42fr_1.58fr]">
          <div>
            <h2 className="text-balance text-3xl font-extrabold leading-tight text-ink sm:text-5xl">{project.objectivesTitle[locale]}</h2>
          </div>
          <ObjectiveGrid objectives={objectives} />
        </div>
      </section>

      <section id="timeline" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <h2 className="text-balance text-3xl font-extrabold leading-tight text-ink sm:text-5xl">{project.timelineTitle[locale]}</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {(timelineSignals.length ? timelineSignals : pageLabels.timelineSignals).map((item) => (
              <span key={item} className="border border-ink/10 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-basin shadow-sm">
                {item}
              </span>
            ))}
          </div>
        </div>
        <ProjectTimeline periods={timelinePeriods} locale={locale} />
      </section>

      <section id="programme-info" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.6fr_1.4fr] lg:items-center">
          <div className="grid gap-5 bg-white p-6 shadow-sm ring-1 ring-ink/10">
            <Image src={site.headerLogo} alt="Interreg NEXT Black Sea Basin and European Union logos" width={480} height={180} className="h-auto w-full object-contain" />
            <div className="grid grid-cols-3 gap-3 border-t border-ink/10 pt-5">
              {["a", "b", "g"].map((icon) => (
                <Image
                  key={icon}
                  src={`/assets/interreg-icons/interreg-icon-${icon}.png`}
                  alt=""
                  width={296}
                  height={296}
                  className="h-auto w-full object-contain"
                />
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-sky">{pageLabels.programmeInfo}</p>
            <h2 className="mt-5 text-balance text-3xl font-extrabold leading-tight text-ink sm:text-5xl">{project.programmeTitle[locale]}</h2>
            <p className="mt-6 max-w-3xl whitespace-pre-line text-base leading-8 text-ink/72 sm:text-lg">{project.programmeBody[locale]}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
