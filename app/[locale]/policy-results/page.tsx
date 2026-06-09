import Image from "next/image";
import { notFound } from "next/navigation";
import { getPageContent } from "@/lib/data";
import { hasLocaleSpecificContent, isLocale } from "@/lib/i18n";
import { Locale } from "@/lib/types";

const labels: Record<Locale, string> = {
  tr: "Politika ve Sonuçlar",
  en: "Policy & Results",
  ro: "Politici și rezultate"
};

const sectionCopy: Record<Locale, Array<{ id: string; title: string; body: string[] }>> = {
  tr: [
    { id: "policy-recommendations", title: "Politika Önerileri", body: ["Politika önerileri, istişare süreçleri ve proje çıktıları tamamlandıkça burada yayınlanacaktır."] },
    { id: "good-practices", title: "İyi Uygulamalar", body: ["İyi uygulama örnekleri, saha çalışmaları ve ortak değerlendirmeleri ilerledikçe bu alana eklenecektir."] },
    { id: "pilot-actions", title: "Pilot Eylemler", body: ["Pilot eylemler, uygulama aşamaları netleştikçe bu bölümde paylaşılacaktır."] },
    {
      id: "outcomes",
      title: "Çıktılar",
      body: [
        "İklim politikalarında gençlik katılımının artması",
        "Belediyelerin yönetişim kapasitesinin gelişmesi",
        "Operasyonel dijital katılım platformu",
        "Ulusötesi iş birliği çerçevesi"
      ]
    }
  ],
  en: [
    { id: "policy-recommendations", title: "Policy Recommendations", body: ["Policy recommendations will be published here as consultation processes and project outputs are finalized."] },
    { id: "good-practices", title: "Good Practices", body: ["Good practice examples will be added as field activities and partner reviews progress."] },
    { id: "pilot-actions", title: "Pilot Actions", body: ["Pilot actions will be shared here as implementation stages are confirmed."] },
    {
      id: "outcomes",
      title: "Outcomes",
      body: [
        "Increased youth participation in climate policies",
        "Improved municipal governance capacity",
        "Operational digital participation platform",
        "Transnational collaboration framework"
      ]
    }
  ],
  ro: [
    { id: "policy-recommendations", title: "Recomandări de politici", body: ["Recomandările de politici vor fi publicate aici pe măsură ce procesele de consultare și rezultatele proiectului sunt finalizate."] },
    { id: "good-practices", title: "Bune practici", body: ["Exemplele de bune practici vor fi adăugate pe măsură ce activitățile de teren și evaluările partenerilor avansează."] },
    { id: "pilot-actions", title: "Acțiuni-pilot", body: ["Acțiunile-pilot vor fi prezentate aici pe măsură ce etapele de implementare sunt confirmate."] },
    {
      id: "outcomes",
      title: "Rezultate",
      body: [
        "Creșterea participării tinerilor în politicile climatice",
        "Îmbunătățirea capacității de guvernanță municipală",
        "Platformă digitală de participare operațională",
        "Cadru de colaborare transnațională"
      ]
    }
  ]
};

function normalizeTitle(value: string) {
  return value.toLocaleLowerCase("en-US").replace(/\s+/g, " ").trim();
}

function parseSections(value: string, fallback: Array<{ id: string; title: string; body: string[] }>) {
  const blocks = value
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  if (!blocks.length) return fallback;

  const parsed = blocks.map((block, index) => {
    const [heading = "", ...body] = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const [maybeId, ...titleParts] = heading.split("|").map((part) => part.trim());
    const title = titleParts.length ? titleParts.join(" | ") : maybeId || fallback[index]?.title || "";
    const matchedFallback = fallback.find((section) => section.id === maybeId || normalizeTitle(section.title) === normalizeTitle(title));
    const id = titleParts.length && maybeId ? maybeId : matchedFallback?.id || fallback[index]?.id || `section-${index + 1}`;

    return {
      id,
      title,
      body: body.length ? body : fallback[index]?.body || []
    };
  });

  const parsedById = new Map(parsed.map((section) => [section.id, section]));
  const fallbackIds = new Set(fallback.map((section) => section.id));
  const merged = fallback.map((section) => parsedById.get(section.id) || section);
  const extras = parsed.filter((section) => !fallbackIds.has(section.id));

  return [...merged, ...extras];
}

const draftOnlySectionIds = new Set(["policy-recommendations", "good-practices", "pilot-actions"]);

function isPlaceholderOnlySection(section: { id: string; body: string[] }, locale: Locale) {
  if (!draftOnlySectionIds.has(section.id)) return false;
  const fallback = sectionCopy[locale].find((item) => item.id === section.id);
  return Boolean(
    fallback &&
      section.body.length === fallback.body.length &&
      section.body.every((item, index) => item === fallback.body[index])
  );
}

export default async function PolicyResultsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const page = await getPageContent("policy-results");
  if (!page?.isPublished || !hasLocaleSpecificContent([page.title, page.excerpt, page.content], locale)) notFound();
  const sections = parseSections(page.content[locale], sectionCopy[locale]);

  return (
    <main className="page-shell">
      <section className="relative isolate overflow-hidden bg-[#152235] px-4 pb-16 pt-32 text-white sm:px-6 sm:pb-20 sm:pt-40 lg:px-8">
        {page.image ? <Image src={page.image} alt="" fill className="object-cover opacity-35" /> : null}
        <div className="absolute inset-0 bg-[#152235]/78" />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-leaf">{labels[locale]}</p>
          <h1 className="mt-5 max-w-5xl text-balance text-4xl font-extrabold leading-[1.04] sm:text-7xl">{page.title[locale]}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/75 sm:text-xl sm:leading-9">{page.excerpt[locale]}</p>
        </div>
      </section>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {sections.map((section) => {
          const isBlank = isPlaceholderOnlySection(section, locale);

          return (
            <section key={section.id} id={section.id} className="scroll-mt-32 border border-ink/10 bg-white p-6 shadow-sm">
              <div className="brand-rule mb-6 h-2 w-32" />
              <h2 className="text-3xl font-extrabold leading-tight text-ink sm:text-5xl">{section.title}</h2>
              {isBlank ? (
                <div className="min-h-10" aria-hidden="true" />
              ) : (
                <ul className="mt-6 grid gap-3 text-base font-bold leading-7 text-ink/70 sm:text-lg">
                  {section.body.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}
