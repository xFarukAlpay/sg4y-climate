import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsletterForm } from "@/components/NewsletterForm";
import { getManagedContent, getSiteSettings } from "@/lib/data";
import { managedTypeLabels, mediaTypes } from "@/lib/managed-content";
import { isLocale } from "@/lib/i18n";
import { sanitizeLinkUrl, sanitizeLocalAssetPath } from "@/lib/security";
import { Locale, ManagedContentItemView } from "@/lib/types";

const copy: Record<Locale, { title: string; body: string; empty: string; open: string; galleryOpen: string; photos: string; videos: string }> = {
  tr: {
    title: "Medya ve Güncellemeler",
    body: "Haberler, etkinlikler, galeri kayıtları ve proje bültenleri bu alanda yayınlanır.",
    empty: "Bu kategori için içerik yakında eklenecek.",
    open: "Detay",
    galleryOpen: "Fotoğraf ve videoları göster",
    photos: "Fotoğraflar",
    videos: "Videolar"
  },
  en: {
    title: "Media & Updates",
    body: "News, events, gallery records and newsletters are published here.",
    empty: "Content for this category will be added soon.",
    open: "Details",
    galleryOpen: "Show photos and videos",
    photos: "Photos",
    videos: "Videos"
  },
  ro: {
    title: "Media și noutăți",
    body: "Știrile, evenimentele, galeria și newsletterele proiectului sunt publicate aici.",
    empty: "Conținutul pentru această categorie va fi adăugat în curând.",
    open: "Detalii",
    galleryOpen: "Afișează fotografii și videoclipuri",
    photos: "Fotografii",
    videos: "Videoclipuri"
  }
};

const anchors: Record<(typeof mediaTypes)[number], string> = {
  news: "news",
  event: "events",
  gallery: "gallery",
  newsletter: "newsletter-items"
};

function isVideoUrl(value?: string) {
  return /\.(mp4|webm|ogg)(\?|#|$)/i.test(String(value || ""));
}

function MediaItem({
  item,
  locale,
  labels
}: {
  item: ManagedContentItemView;
  locale: Locale;
  labels: { open: string; galleryOpen: string; photos: string; videos: string };
}) {
  const href = sanitizeLinkUrl(item.url || item.fileUrl);
  const images = [...new Set([item.image, ...(item.galleryImages || [])].map((image) => sanitizeLocalAssetPath(image)).filter(Boolean))] as string[];

  if (item.type === "gallery") {
    const preview = images[0];

    return (
      <details className="group overflow-hidden bg-white shadow-sm ring-1 ring-ink/10">
        <summary className="grid cursor-pointer list-none overflow-hidden md:grid-cols-[0.42fr_0.58fr]">
          {preview ? (
            <div className="relative aspect-[16/10] bg-ink/5 md:aspect-auto">
              <Image src={preview} alt={item.title[locale]} fill className="object-cover transition duration-500 group-open:scale-[1.03]" />
            </div>
          ) : null}
          <div className="grid content-between gap-5 p-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sky">{managedTypeLabels[item.type as keyof typeof managedTypeLabels]?.[locale] || item.type}</p>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight text-ink">{item.title[locale]}</h3>
              <p className="mt-4 text-sm leading-7 text-ink/65">{item.excerpt[locale]}</p>
            </div>
            <span className="w-fit border-b-2 border-leaf pb-1 text-sm font-extrabold text-basin transition group-hover:border-amber group-hover:text-ink">
              {labels.galleryOpen}
            </span>
          </div>
        </summary>
        <div className="grid gap-6 border-t border-ink/10 p-5">
          {item.content?.[locale] ? <p className="whitespace-pre-line text-sm font-bold leading-7 text-ink/72">{item.content[locale]}</p> : null}
          {images.length ? (
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sky">{labels.photos}</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {images.map((image) => (
                  <div key={image} className="relative aspect-[4/3] overflow-hidden bg-ink/5">
                    <Image src={image} alt={item.title[locale]} fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          ) : null}
          {href ? (
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sky">{labels.videos}</p>
              {isVideoUrl(href) ? (
                <video controls className="mt-3 aspect-video w-full bg-ink">
                  <source src={href} />
                </video>
              ) : (
                <Link href={href} className="mt-3 inline-flex border-b-2 border-leaf pb-1 text-sm font-extrabold text-basin transition hover:border-amber hover:text-ink">
                  {labels.open}
                </Link>
              )}
            </div>
          ) : null}
        </div>
      </details>
    );
  }

  if (item.type === "news") {
    const detailHref = `/${locale}/media-updates/${item.slug[locale]}`;

    return (
      <Link href={detailHref} className="group grid overflow-hidden border border-ink/10 bg-white shadow-sm transition hover:bg-white/70 sm:grid-cols-[minmax(12rem,0.36fr)_minmax(0,0.64fr)]">
        {images[0] ? (
          <div className="relative aspect-[16/10] bg-ink/5 sm:aspect-auto sm:min-h-52">
            <Image src={images[0]} alt={item.title[locale]} fill className="object-cover transition duration-500 group-hover:scale-[1.03]" />
          </div>
        ) : null}
        <div className="grid content-between gap-5 p-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sky">{managedTypeLabels[item.type][locale]}</p>
            <h3 className="mt-3 text-2xl font-extrabold leading-tight text-ink transition group-hover:text-basin">{item.title[locale]}</h3>
            <p className="mt-4 text-sm leading-7 text-ink/65">{item.excerpt[locale]}</p>
          </div>
          <span className="w-fit border-b-2 border-leaf pb-1 text-sm font-extrabold text-basin transition group-hover:border-amber group-hover:text-ink">
            {labels.open}
          </span>
        </div>
      </Link>
    );
  }

  return (
    <article className="overflow-hidden border border-ink/10 bg-white shadow-sm">
      {images[0] ? (
        <div className="relative aspect-[16/9] bg-ink/5">
          <Image src={images[0]} alt={item.title[locale]} fill className="object-cover" />
        </div>
      ) : null}
      <div className="p-5">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sky">{managedTypeLabels[item.type as keyof typeof managedTypeLabels]?.[locale] || item.type}</p>
        <h3 className="mt-3 text-2xl font-extrabold leading-tight text-ink">{item.title[locale]}</h3>
        <p className="mt-4 text-sm leading-7 text-ink/65">{item.excerpt[locale]}</p>
        {item.content?.[locale] ? <p className="mt-4 whitespace-pre-line text-sm font-bold leading-7 text-ink/72">{item.content[locale]}</p> : null}
        {images.length > 1 ? (
          <div className="mt-4 grid grid-cols-4 gap-2">
            {images.slice(1, 5).map((image) => (
              <div key={image} className="relative aspect-square bg-ink/5">
                <Image src={image} alt="" fill className="object-cover" />
              </div>
            ))}
          </div>
        ) : null}
        {href ? (
          <Link href={href} className="mt-5 inline-flex border-b-2 border-leaf pb-1 text-sm font-extrabold text-basin transition hover:border-amber hover:text-ink">
            {labels.open}
          </Link>
        ) : null}
      </div>
    </article>
  );
}

export default async function MediaUpdatesPage({
  params,
  searchParams
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ newsletter?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  if (!isLocale(locale)) notFound();
  const [items, site] = await Promise.all([getManagedContent("media", true, locale), getSiteSettings()]);
  const page = {
    ...copy[locale],
    title: site.mediaTitle[locale],
    body: site.mediaBody[locale],
    empty: site.mediaEmpty[locale],
    galleryOpen: site.mediaGalleryOpenLabel[locale],
    photos: site.mediaPhotosLabel[locale],
    videos: site.mediaVideosLabel[locale]
  };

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
        {mediaTypes.map((type) => {
          const list = items.filter((item) => item.type === type);
          return (
            <section id={anchors[type]} key={type} className="scroll-mt-32">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-5">
                <h2 className="text-3xl font-extrabold leading-tight text-ink sm:text-5xl">{managedTypeLabels[type][locale]}</h2>
                <span className="h-2 w-28 brand-rule" />
              </div>
              {list.length ? (
                <div className={`grid gap-4 ${type === "news" ? "" : "md:grid-cols-2 lg:grid-cols-3"}`}>
                  {list.map((item) => (
                    <MediaItem key={item._id || item.slug[locale]} item={item} locale={locale} labels={page} />
                  ))}
                </div>
              ) : (
                <div className="min-h-10" aria-hidden="true" />
              )}
            </section>
          );
        })}
      </div>

      <div id="newsletter" className="scroll-mt-32">
        <NewsletterForm locale={locale} returnTo={`/${locale}/media-updates#newsletter`} status={query.newsletter} site={site} />
      </div>
    </main>
  );
}
