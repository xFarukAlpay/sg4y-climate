import Image from "next/image";
import Link from "next/link";
import type { PartnerProfile } from "@/lib/partners";
import { Locale } from "@/lib/types";

const title: Record<Locale, string> = {
  tr: "SG4Y-CLIMATE Proje Partnerleri",
  en: "SG4Y-CLIMATE Project Partners",
  ro: "Partenerii proiectului SG4Y-CLIMATE"
};

export function PartnerOrderSlider({ locale, partners }: { locale: Locale; partners: PartnerProfile[] }) {
  return (
    <div className="w-full overflow-hidden border-y border-ink/10 bg-white shadow-[0_22px_80px_rgba(37,61,143,0.08)]">
      <div className="mx-auto flex max-w-[92rem] items-center justify-between gap-4 border-b border-ink/10 px-5 py-4 sm:px-6 lg:px-8">
        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-sky sm:text-base">{title[locale]}</p>
        <span className="h-2 w-24 shrink-0 brand-rule" />
      </div>
      <div className="no-scrollbar flex touch-pan-x snap-x snap-mandatory gap-3 overflow-x-auto px-4 py-4 md:hidden">
        {partners.map((partner) => (
          <Link key={partner.name} href={`/${locale}/partnership#partner-${partner.slug}`} className="grid min-w-[76vw] snap-center gap-4 border border-ink/10 bg-[#f7faf4] p-4">
            <div className={`flex items-center justify-center bg-white p-4 ${partner.isProgramme ? "h-40" : "h-24"}`}>
              <Image src={partner.src} alt={partner.name} width={partner.width} height={partner.height} className={`${partner.isProgramme ? "max-h-40" : "max-h-20"} w-auto object-contain`} />
            </div>
            <div>
              <p className="text-[0.62rem] font-black uppercase tracking-[0.14em] text-leaf">
                {partner.role[locale]}
              </p>
              <h3 className="mt-2 text-lg font-black leading-tight text-ink">{partner.name}</h3>
            </div>
          </Link>
        ))}
      </div>
      <div className="hidden w-full divide-y divide-ink/10 md:grid md:grid-cols-2 md:divide-x md:[&>*:nth-child(odd)]:border-l-0 lg:grid-cols-5 lg:divide-y-0">
        {partners.map((partner) => (
          <Link key={partner.name} href={`/${locale}/partnership#partner-${partner.slug}`} className="grid min-h-56 content-between gap-6 bg-[#f7faf4] p-5 transition hover:bg-white sm:p-6 lg:min-h-72 xl:p-8">
            <div className={`flex items-center justify-center bg-white p-4 ${partner.isProgramme ? "h-44 xl:h-48" : "h-28 xl:h-32"}`}>
              <Image src={partner.src} alt={partner.name} width={partner.width} height={partner.height} className={`${partner.isProgramme ? "max-h-44 xl:max-h-48" : "max-h-24 xl:max-h-28"} w-auto object-contain`} />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-leaf">
                {partner.role[locale]}
              </p>
              <h3 className="mt-2 text-2xl font-black leading-tight text-ink lg:text-[1.65rem] xl:text-[2rem]">{partner.name}</h3>
            </div>
          </Link>
        ))}
      </div>
      <div className="relative hidden overflow-hidden border-t border-ink/10 py-4 md:block">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white sm:w-16" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white sm:w-16" />
        <div className="sea-drift flex w-max gap-3 px-4 sm:gap-4 sm:px-6">
          {[...partners, ...partners].map((partner, index) => (
            <Link
              key={`${partner.name}-${index}`}
              href={`/${locale}/partnership#partner-${partner.slug}`}
              className="flex h-20 w-72 shrink-0 items-center gap-4 border border-ink/10 bg-white px-4"
            >
              <div className={`flex shrink-0 items-center justify-center ${partner.isProgramme ? "h-20 w-44" : "h-14 w-24"}`}>
                <Image src={partner.src} alt="" width={partner.width} height={partner.height} className={`${partner.isProgramme ? "max-h-20 scale-125" : "max-h-12"} w-auto object-contain`} />
              </div>
              <p className="text-base font-black leading-tight text-ink">{partner.name}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
