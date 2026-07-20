import Link from "next/link";
import { notFound } from "next/navigation";
import { GalleryPreloader } from "@/components/GalleryPreloader";
import { HomeHero } from "@/components/HomeHero";
import { MobileReveal } from "@/components/MobileReveal";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PartnerAddressMap } from "@/components/PartnerAddressMap";
import { PartnerOrderSlider } from "@/components/PartnerOrderSlider";
import { ProjectTimeline } from "@/components/ProjectTimeline";
import { CircularGallery, GalleryItem } from "@/components/ui/circular-gallery";
import { getHomeContent, getPartnerProfiles, getProjectSettings, getSiteSettings } from "@/lib/data";
import { getHomeGalleryFrames } from "@/lib/home-gallery";
import { isLocale, navLabels } from "@/lib/i18n";
import { parseMetrics, parseTimeline, splitLines } from "@/lib/project-settings";
import { Locale } from "@/lib/types";

const galleryLabels: Record<Locale, Record<string, { common: string; binomial: string; text: string; by: string; fallback: string; archive: string }>> = {
  tr: {
    opening: { common: "Açılış Oturumu", binomial: "SG4Y-CLIMATE", text: "SG4Y-CLIMATE açılış oturumu", by: "Proje ekibi", fallback: "Açılış Programı", archive: "Arşiv karesi" },
    dialogue: { common: "Partner Diyaloğu", binomial: "Kurumsal değişim", text: "Açılış programında partner diyaloğu", by: "Proje ekibi", fallback: "Açılış Programı", archive: "Arşiv karesi" },
    youth: { common: "Gençlik Katılımı", binomial: "Atölye anı", text: "Gençlik katılımı atölyesinden an", by: "Proje ekibi", fallback: "Açılış Programı", archive: "Arşiv karesi" },
    roundtable: { common: "Yuvarlak Masa", binomial: "Ortak yönetişim", text: "Yuvarlak masa görüşmesi", by: "Proje ekibi", fallback: "Açılış Programı", archive: "Arşiv karesi" },
    field: { common: "Saha Notları", binomial: "Açılış programı", text: "Açılış programından saha notları", by: "Proje ekibi", fallback: "Açılış Programı", archive: "Arşiv karesi" },
    capture: { common: "Program Kaydı", binomial: "İklim eylemi", text: "Program kaydı", by: "Proje ekibi", fallback: "Açılış Programı", archive: "Arşiv karesi" }
  },
  en: {
    opening: { common: "Opening Session", binomial: "SG4Y-CLIMATE", text: "SG4Y-CLIMATE opening session", by: "Project team", fallback: "Opening Programme", archive: "Archive frame" },
    dialogue: { common: "Partner Dialogue", binomial: "Institutional exchange", text: "Partner dialogue during opening programme", by: "Project team", fallback: "Opening Programme", archive: "Archive frame" },
    youth: { common: "Youth Participation", binomial: "Workshop moment", text: "Youth participation workshop moment", by: "Project team", fallback: "Opening Programme", archive: "Archive frame" },
    roundtable: { common: "Roundtable", binomial: "Shared governance", text: "Roundtable discussion", by: "Project team", fallback: "Opening Programme", archive: "Archive frame" },
    field: { common: "Field Notes", binomial: "Opening programme", text: "Field notes from the opening programme", by: "Project team", fallback: "Opening Programme", archive: "Archive frame" },
    capture: { common: "Programme Capture", binomial: "Climate action", text: "Programme capture", by: "Project team", fallback: "Opening Programme", archive: "Archive frame" }
  },
  ro: {
    opening: { common: "Sesiune de deschidere", binomial: "SG4Y-CLIMATE", text: "Sesiunea de deschidere SG4Y-CLIMATE", by: "Echipa proiectului", fallback: "Program de deschidere", archive: "Cadru de arhivă" },
    dialogue: { common: "Dialog între parteneri", binomial: "Schimb instituțional", text: "Dialog între parteneri în programul de deschidere", by: "Echipa proiectului", fallback: "Program de deschidere", archive: "Cadru de arhivă" },
    youth: { common: "Participarea tinerilor", binomial: "Moment de atelier", text: "Moment din atelierul de participare a tinerilor", by: "Echipa proiectului", fallback: "Program de deschidere", archive: "Cadru de arhivă" },
    roundtable: { common: "Masă rotundă", binomial: "Guvernanță comună", text: "Discuție la masa rotundă", by: "Echipa proiectului", fallback: "Program de deschidere", archive: "Cadru de arhivă" },
    field: { common: "Note de teren", binomial: "Program de deschidere", text: "Note de teren din programul de deschidere", by: "Echipa proiectului", fallback: "Program de deschidere", archive: "Cadru de arhivă" },
    capture: { common: "Înregistrare de program", binomial: "Acțiune climatică", text: "Înregistrare de program", by: "Echipa proiectului", fallback: "Program de deschidere", archive: "Cadru de arhivă" }
  }
};

function buildGalleryData(locale: Locale, uploadedImages: string[] = []): GalleryItem[] {
  const frames = getHomeGalleryFrames(uploadedImages);

  return frames.map((item, index) => {
    const frame = String(index + 1).padStart(2, "0");
    const firstLabel = galleryLabels[locale].opening;
    const label = item.key ? galleryLabels[locale][item.key] : undefined;

    return {
      common: label?.common || firstLabel.fallback,
      binomial: label?.binomial || `${firstLabel.archive} ${frame}`,
      photo: {
        url: item.url,
        text: label?.text || `${firstLabel.fallback} ${firstLabel.archive.toLowerCase()} ${frame}`,
        pos: item.pos || "50% 42%",
        by: label?.by || firstLabel.by
      }
    };
  });
}

const copy: Record<
  Locale,
  {
    partnersBody: string;
    galleryTitle: string;
    galleryBody: string;
    blogTitle: string;
    contactKicker: string;
    timeline: string;
    timelineSignals: string[];
  }
> = {
  tr: {
    partnersBody: "Resmi partner sırası, program ve kurum görünürlüğünü koruyarak proje ortaklığını tek bakışta anlaşılır hale getirir.",
    galleryTitle: "Açılış Programımızdan Görüntüler",
    galleryBody: "Bu alan, açılış programı fotoğraflarını proje arşivi gibi sunar: otomatik akar, elle gezilir ve her görsel açılırken sahne değişimi hissi verir.",
    blogTitle: "Saha notları ve proje güncellemeleri",
    contactKicker: "İletişim",
    timeline: "Zaman Çizelgesi",
    timelineSignals: ["18 ay", "Kilometre taşları", "Aşamalar (WP)", "Aşamaların açıklaması"]
  },
  en: {
    partnersBody: "The official partner order keeps programme and institutional visibility clear while presenting the project partnership at a glance.",
    galleryTitle: "Visual record from the opening programme",
    galleryBody: "This gallery turns opening programme photography into a project archive with autoplay, manual browsing and a clear sense of scene change.",
    blogTitle: "Field notes and project updates",
    contactKicker: "Contact",
    timeline: "Timeline",
    timelineSignals: ["18 months", "Milestones", "Phases (WP)", "Description of the phases"]
  },
  ro: {
    partnersBody: "Ordinea oficială a partenerilor păstrează vizibilitatea programului și a instituțiilor, prezentând clar parteneriatul proiectului.",
    galleryTitle: "Înregistrare vizuală din programul de deschidere",
    galleryBody: "Galeria transformă fotografiile programului de deschidere într-o arhivă vizuală a proiectului, cu autoplay și control manual.",
    blogTitle: "Note de teren și actualizări de proiect",
    contactKicker: "Contact",
    timeline: "Calendar",
    timelineSignals: ["18 luni", "Etape-cheie", "Faze (WP)", "Descrierea fazelor"]
  }
};

export default async function HomePage({
  params,
  searchParams
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ newsletter?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  if (!isLocale(locale)) notFound();
  const [home, project, partners, site] = await Promise.all([
    getHomeContent(),
    getProjectSettings(),
    getPartnerProfiles(),
    getSiteSettings()
  ]);
  const labels = navLabels[locale];
  const page = {
    ...copy[locale],
    partnersBody: project.partnersBody[locale],
    galleryTitle: project.galleryTitle[locale],
    galleryBody: project.galleryBody[locale],
    blogTitle: project.blogTitle[locale],
    timelineSignals: splitLines(project.timelineSignalsText[locale])
  };
  const pageMetrics = parseMetrics(project.metricsText[locale]);
  const timelinePeriods = parseTimeline(project.timelineText[locale]);
  const galleryData = buildGalleryData(locale, home.galleryImages || []);
  const galleryUrls = galleryData.map((item) => item.photo.url);

  return (
    <main className="page-shell">
      <GalleryPreloader urls={galleryUrls} />
      <HomeHero
        locale={locale}
        home={home}
        metrics={pageMetrics}
        partners={partners}
        fundingText={project.fundingText[locale]}
        heroVideo={site.heroVideo}
        heroPoster={site.heroPoster}
      />

      <PartnerAddressMap locale={locale} partners={partners.filter((partner) => !partner.isProgramme)} site={site} />

      <section className="py-14 sm:py-20">
        <MobileReveal direction="left" className="mx-auto mb-8 grid max-w-[92rem] gap-5 px-4 sm:mb-10 sm:gap-6 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <p className="text-base font-extrabold uppercase tracking-[0.22em] text-sky sm:text-lg">{labels.partners}</p>
          <div>
            <h2 className="text-balance text-3xl font-extrabold leading-tight text-ink sm:text-4xl">{home.impactTitle[locale]}</h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-ink/60">{page.partnersBody}</p>
          </div>
        </MobileReveal>
        <div className="relative w-full overflow-hidden">
          <PartnerOrderSlider locale={locale} partners={partners} />
        </div>
      </section>

      <section id="timeline" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-sky">{page.timeline}</p>
          <h2 className="mt-5 text-balance text-3xl font-extrabold leading-tight text-ink sm:text-5xl">{project.timelineTitle[locale]}</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {page.timelineSignals.map((item) => (
              <span key={item} className="border border-ink/10 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-basin shadow-sm">
                {item}
              </span>
            ))}
          </div>
        </div>
        <ProjectTimeline periods={timelinePeriods} locale={locale} />
      </section>

      <section className="bg-[#152235] px-4 py-14 text-white md:hidden">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-balance text-3xl font-extrabold leading-tight">{page.galleryTitle}</h2>
        </div>
        <div className="no-scrollbar -mx-4 mt-8 flex touch-pan-x snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2">
          {galleryData.map((item) => (
            <article key={item.photo.url} className="min-w-[78vw] snap-center overflow-hidden rounded-lg border border-white/15 bg-white/10 shadow-2xl shadow-black/20">
              <div className="relative aspect-[4/5] bg-white/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.photo.url} alt={item.photo.text} loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: item.photo.pos || "center" }} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="hidden min-h-[165vh] bg-[#152235] text-white md:block">
        <div className="sticky top-0 flex h-[100svh] min-h-[640px] w-full flex-col items-center overflow-hidden pb-8 pt-[10rem] lg:pt-[14rem] xl:pt-[clamp(10rem,18svh,11rem)]">
          <div className="relative z-30 mx-auto w-full max-w-5xl shrink-0 px-6 text-center">
            <h2 className="text-balance text-4xl font-extrabold leading-[1.05] sm:text-6xl">{page.galleryTitle}</h2>
          </div>
          <div className="relative mt-28 h-[46svh] min-h-[320px] max-h-[440px] w-full shrink-0 lg:mt-32">
            <CircularGallery items={galleryData} radius={740} autoRotateSpeed={0.11} />
          </div>
        </div>
      </section>

      <div id="newsletter" className="scroll-mt-32">
        <NewsletterForm locale={locale} returnTo={`/${locale}#newsletter`} status={query.newsletter} site={site} />
      </div>

      <section id="contact" className="scroll-mt-32 bg-basin px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-leaf">{page.contactKicker}</p>
            <h2 className="mt-5 max-w-3xl text-balance text-5xl font-extrabold leading-none">{home.contactCtaTitle[locale]}</h2>
            <p className="mt-6 max-w-2xl text-lg font-bold leading-8 text-white/85 sm:text-xl sm:leading-9">{home.contactCtaBody[locale]}</p>
          </div>
          <Link href={`/${locale}/iletisim`} className="w-fit shrink-0 bg-white px-7 py-3 text-base font-extrabold text-basin transition hover:bg-leaf hover:text-ink">
            {labels.contact}
          </Link>
        </div>
      </section>
    </main>
  );
}
