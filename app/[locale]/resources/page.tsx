import Link from "next/link";
import { notFound } from "next/navigation";
import { getManagedContent, getSiteSettings } from "@/lib/data";
import { managedTypeLabels, resourceTypes } from "@/lib/managed-content";
import { isLocale } from "@/lib/i18n";
import { sanitizeLinkUrl } from "@/lib/security";
import { Locale, ManagedContentItemView } from "@/lib/types";

const copy: Record<Locale, { title: string; body: string; empty: string; open: string }> = {
  tr: {
    title: "Kaynaklar",
    body: "Proje yayınları, raporları, web sayfaları ve faydalı bağlantılar bu alanda yayınlanır.",
    empty: "Bu kategori için içerik yakında eklenecek.",
    open: "Aç"
  },
  en: {
    title: "Resources",
    body: "Project publications, reports, webpages and useful links are published here.",
    empty: "Content for this category will be added soon.",
    open: "Open"
  },
  ro: {
    title: "Resurse",
    body: "Publicațiile, rapoartele, paginile web și linkurile utile ale proiectului sunt publicate aici.",
    empty: "Conținutul pentru această categorie va fi adăugat în curând.",
    open: "Deschide"
  }
};

const anchors: Record<(typeof resourceTypes)[number], string> = {
  publication: "publications",
  report: "reports",
  webpage: "webpages",
  "useful-link": "useful-links"
};

function ContentItem({ item, locale, openLabel }: { item: ManagedContentItemView; locale: Locale; openLabel: string }) {
  const href = sanitizeLinkUrl(item.fileUrl || item.url);

  return (
    <article className="grid gap-3 border border-ink/10 bg-white p-4 shadow-sm">
      <div>
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-sky">{managedTypeLabels[item.type as keyof typeof managedTypeLabels]?.[locale] || item.type}</p>
        <h3 className="mt-2 text-lg font-extrabold leading-snug text-ink">
          {href ? (
            <Link href={href} className="transition hover:text-basin">
              {item.title[locale]}
            </Link>
          ) : (
            item.title[locale]
          )}
        </h3>
      </div>
      {href ? (
        <Link href={href} className="w-fit border-b-2 border-leaf pb-0.5 text-xs font-extrabold text-basin transition hover:border-amber hover:text-ink">
          {openLabel}
        </Link>
      ) : null}
    </article>
  );
}

function normalizeExternalTarget(value: string) {
  return value.trim().toLowerCase().replace(/\/+$/, "");
}

function uniqueResourceItems(items: ManagedContentItemView[], locale: Locale) {
  const seen = new Set<string>();

  return items.filter((item) => {
    const href = normalizeExternalTarget(sanitizeLinkUrl(item.fileUrl || item.url || ""));
    const fallback = item.slug?.[locale] || item.title?.[locale] || "";
    const key = `${item.type}:${href || normalizeExternalTarget(fallback)}`;

    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export default async function ResourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [items, site] = await Promise.all([getManagedContent("resources", true, locale), getSiteSettings()]);
  const page = {
    ...copy[locale],
    title: site.resourcesTitle[locale],
    body: site.resourcesBody[locale],
    empty: site.resourcesEmpty[locale]
  };
  const uniqueItems = uniqueResourceItems(items, locale);

  return (
    <main className="page-shell">
      <section className="relative isolate overflow-hidden bg-[#152235] px-4 pb-16 pt-32 text-white sm:px-6 sm:pb-20 sm:pt-40 lg:px-8">
        <video autoPlay loop muted playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover opacity-35">
          <source src={site.heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#152235]/78" />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-leaf">{page.title}</p>
          <h1 className="mt-5 max-w-5xl text-balance text-4xl font-extrabold leading-[1.04] sm:text-7xl">{page.title}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/75 sm:text-xl sm:leading-9">{page.body}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {resourceTypes.map((type) => {
          const list = uniqueItems.filter((item) => item.type === type);
          return (
            <section id={anchors[type]} key={type} className="scroll-mt-32">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-5">
                <h2 className="text-3xl font-extrabold leading-tight text-ink sm:text-5xl">{managedTypeLabels[type][locale]}</h2>
                <span className="h-2 w-28 brand-rule" />
              </div>
              {list.length ? (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((item) => (
                    <ContentItem key={item._id || item.slug[locale]} item={item} locale={locale} openLabel={page.open} />
                  ))}
                </div>
              ) : (
                <div className="min-h-10" aria-hidden="true" />
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}
