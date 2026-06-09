import Image from "next/image";
import { notFound } from "next/navigation";
import { getPageContent } from "@/lib/data";
import { hasLocaleSpecificContent, isLocale } from "@/lib/i18n";
import { Locale } from "@/lib/types";

const labels: Record<Locale, string> = {
  tr: "Kampanya",
  en: "Campaign",
  ro: "Campanie"
};

export default async function CampaignPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const page = await getPageContent("campaign");
  if (!page?.isPublished || !hasLocaleSpecificContent([page.title, page.excerpt, page.content], locale)) notFound();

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
      <article className="mx-auto max-w-5xl px-4 py-16 text-base leading-8 text-ink/78 sm:px-6 sm:py-20 sm:text-xl sm:leading-10 lg:px-8">
        <div className="brand-rule mb-10 h-2 w-40" />
        <div className="whitespace-pre-line">{page.content[locale]}</div>
      </article>
    </main>
  );
}
