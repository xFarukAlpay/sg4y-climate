import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getManagedContentBySlug } from "@/lib/data";
import { isLocale } from "@/lib/i18n";
import { sanitizeLinkUrl, sanitizeLocalAssetPath } from "@/lib/security";
import { Locale } from "@/lib/types";

const copy: Record<Locale, { back: string; news: string; external: string }> = {
  tr: {
    back: "Haberlere dön",
    news: "Haberler",
    external: "İlgili bağlantıyı aç"
  },
  en: {
    back: "Back to news",
    news: "News",
    external: "Open related link"
  },
  ro: {
    back: "Înapoi la știri",
    news: "Știri",
    external: "Deschide linkul asociat"
  }
};

export default async function MediaUpdateDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const item = await getManagedContentBySlug(locale, slug);
  if (!item || item.type !== "news") notFound();

  const labels = copy[locale];
  const href = sanitizeLinkUrl(item.url || item.fileUrl);
  const images = [...new Set([item.image, ...(item.galleryImages || [])].map((image) => sanitizeLocalAssetPath(image)).filter(Boolean))] as string[];

  return (
    <main className="page-shell">
      <article className="mx-auto max-w-5xl px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-40 lg:px-8">
        <Link href={`/${locale}/media-updates#news`} className="inline-flex border-b-2 border-leaf pb-1 text-sm font-extrabold text-basin transition hover:border-amber hover:text-ink">
          {labels.back}
        </Link>
        <p className="mt-10 text-xs font-extrabold uppercase tracking-[0.2em] text-sky">{labels.news}</p>
        <h1 className="mt-4 max-w-4xl text-balance text-4xl font-extrabold leading-tight text-ink sm:text-6xl">{item.title[locale]}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-ink/68 sm:text-xl sm:leading-9">{item.excerpt[locale]}</p>

        {images[0] ? (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden bg-ink/5">
            <Image src={images[0]} alt={item.title[locale]} fill priority className="object-cover" />
          </div>
        ) : null}

        {item.content?.[locale] ? (
          <div className="mt-10 max-w-3xl whitespace-pre-line text-base leading-8 text-ink/78 sm:text-lg sm:leading-9">{item.content[locale]}</div>
        ) : null}

        {images.length > 1 ? (
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {images.slice(1).map((image) => (
              <div key={image} className="relative aspect-[4/3] overflow-hidden bg-ink/5">
                <Image src={image} alt="" fill className="object-cover" />
              </div>
            ))}
          </div>
        ) : null}

        {href ? (
          <Link href={href} className="mt-10 inline-flex border-b-2 border-leaf pb-1 text-sm font-extrabold text-basin transition hover:border-amber hover:text-ink">
            {labels.external}
          </Link>
        ) : null}
      </article>
    </main>
  );
}
