import Image from "next/image";
import Link from "next/link";
import type { PartnerProfile } from "@/lib/partners";
import { Locale } from "@/lib/types";

const title: Record<Locale, string> = {
  tr: "SG4Y-CLIMATE Proje Partnerleri",
  en: "SG4Y-CLIMATE Project Partners",
  ro: "Partenerii proiectului SG4Y-CLIMATE"
};

const logoBalanceClass = (partner: PartnerProfile) =>
  partner.slug === "galati-municipality" ? "scale-[0.78]" : "";

export function PartnerOrderSlider({ locale, partners }: { locale: Locale; partners: PartnerProfile[] }) {
  return (
    <div className="w-full overflow-hidden border-y border-ink/10 bg-white shadow-[0_22px_80px_rgba(37,61,143,0.08)]">
      <div className="mx-auto flex max-w-[92rem] items-center justify-between gap-4 border-b border-ink/10 px-5 py-4 sm:px-6 lg:px-8">
        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-sky sm:text-base">{title[locale]}</p>
        <span className="h-2 w-24 shrink-0 brand-rule" />
      </div>
      <div className="no-scrollbar flex touch-pan-x snap-x snap-mandatory gap-3 overflow-x-auto px-4 py-4 xl:hidden">
        {partners.map((partner) => (
          <Link key={partner.name} href={`/${locale}/partnership#partner-${partner.slug}`} className="grid min-w-[76vw] snap-center grid-rows-[11rem_1fr] gap-4 border border-ink/10 bg-[#f7faf4] p-4 sm:min-w-[22rem] md:min-w-[24rem]">
            <div className={`flex h-44 items-center justify-center bg-white p-3 ${partner.isProgramme ? "overflow-visible" : "overflow-hidden"}`}>
              <Image src={partner.src} alt={partner.name} width={partner.isProgramme ? partner.width * 2 : partner.width} height={partner.isProgramme ? partner.height * 2 : partner.height} className={`${partner.isProgramme ? "max-h-none max-w-none" : "max-h-20 max-w-[78%]"} w-auto object-contain ${logoBalanceClass(partner)}`} />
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
      <div className="hidden w-full divide-y divide-ink/10 xl:grid xl:grid-cols-[2fr_repeat(4,minmax(0,0.8fr))] xl:divide-x xl:divide-y-0">
        {partners.map((partner) => (
          <Link key={partner.name} href={`/${locale}/partnership#partner-${partner.slug}`} className="grid min-h-72 grid-rows-[15rem_1fr] gap-6 bg-[#f7faf4] p-8 transition hover:bg-white">
            <div className={`flex h-60 items-center justify-center bg-white ${partner.isProgramme ? "overflow-visible p-0.5" : "overflow-hidden p-3"}`}>
              <Image src={partner.src} alt={partner.name} width={partner.isProgramme ? partner.width * 2 : partner.width} height={partner.isProgramme ? partner.height * 2 : partner.height} className={`${partner.isProgramme ? "max-h-none max-w-none" : "max-h-28 max-w-[82%]"} w-auto object-contain ${logoBalanceClass(partner)}`} />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-leaf">
                {partner.role[locale]}
              </p>
              <h3 className="mt-2 text-2xl font-black leading-tight text-ink xl:text-[2rem]">{partner.name}</h3>
            </div>
          </Link>
        ))}
      </div>
      <div className="relative hidden overflow-hidden border-t border-ink/10 py-4 xl:block">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white sm:w-16" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white sm:w-16" />
        <div className="no-scrollbar flex w-full justify-start gap-3 overflow-x-auto px-4 sm:gap-4 sm:px-6 2xl:justify-center">
          {partners.map((partner) => (
            <Link
              key={partner.name}
              href={`/${locale}/partnership#partner-${partner.slug}`}
              className={`flex shrink-0 items-center gap-4 border border-ink/10 bg-white px-4 ${partner.isProgramme ? "h-40 w-[56rem]" : "h-20 w-72"}`}
            >
              <div className={`flex shrink-0 items-center justify-center ${partner.isProgramme ? "h-32 w-[38rem]" : "h-16 w-32 overflow-hidden"}`}>
                <Image src={partner.src} alt="" width={partner.isProgramme ? partner.width * 2 : partner.width} height={partner.isProgramme ? partner.height * 2 : partner.height} className={`${partner.isProgramme ? "max-h-32 max-w-full" : "max-h-12 max-w-[82%]"} w-auto object-contain ${logoBalanceClass(partner)}`} />
              </div>
              <p className={`min-w-0 font-black text-ink ${partner.isProgramme ? "text-sm leading-snug" : "text-base leading-tight"}`}>{partner.name}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
