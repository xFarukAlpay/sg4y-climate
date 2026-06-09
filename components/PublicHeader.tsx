"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRightIcon, MenuIcon, XIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { locales, navLabels } from "@/lib/i18n";
import { sanitizeLocalAssetPath } from "@/lib/security";
import { cn } from "@/lib/utils";
import { Locale } from "@/lib/types";

type MenuItem = {
  name: string;
  href: string;
  children?: Array<{ name: string; href: string }>;
};

const subLabels: Record<
  Locale,
  {
    overview: string;
    objectives: string;
    timeline: string;
    programmeInfo: string;
    projectPartners: string;
    projectTeam: string;
    policyRecommendations: string;
    goodPractices: string;
    pilotActions: string;
    outcomes: string;
    publications: string;
    reports: string;
    webpages: string;
    usefulLinks: string;
    news: string;
    events: string;
    gallery: string;
    newsletter: string;
    writeToUs: string;
    partnerAddresses: string;
    programLogos: string;
    interactiveMap: string;
    logicFlow: string;
    homeContact: string;
    openMenu: string;
    closeMenu: string;
  }
> = {
  tr: {
    overview: "Genel Bakış",
    objectives: "Hedefler",
    timeline: "Zaman Çizelgesi",
    programmeInfo: "Program Bilgisi",
    projectPartners: "Proje Ortakları",
    projectTeam: "Proje Ekibi",
    policyRecommendations: "Politika Önerileri",
    goodPractices: "İyi Uygulamalar",
    pilotActions: "Pilot Eylemler",
    outcomes: "Çıktılar",
    publications: "Yayınlar",
    reports: "Raporlar",
    webpages: "Web Sayfaları",
    usefulLinks: "Faydalı Bağlantılar",
    news: "Haberler",
    events: "Etkinlikler",
    gallery: "Galeri",
    newsletter: "Bülten",
    writeToUs: "Bize Yazın",
    partnerAddresses: "Partner Adresleri",
    programLogos: "Program ve Partner Logoları",
    interactiveMap: "İnteraktif Harita",
    logicFlow: "Akış Modeli",
    homeContact: "İletişim",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat"
  },
  en: {
    overview: "Overview",
    objectives: "Objectives",
    timeline: "Timeline",
    programmeInfo: "Programme Info",
    projectPartners: "Project Partners",
    projectTeam: "Project Team",
    policyRecommendations: "Policy Recommendations",
    goodPractices: "Good Practices",
    pilotActions: "Pilot Actions",
    outcomes: "Outcomes",
    publications: "Publications",
    reports: "Reports",
    webpages: "Webpages",
    usefulLinks: "Useful Links",
    news: "News",
    events: "Events",
    gallery: "Gallery",
    newsletter: "Newsletter",
    writeToUs: "Write to us",
    partnerAddresses: "Partner Addresses",
    programLogos: "Programme and Partner Logos",
    interactiveMap: "Interactive Map",
    logicFlow: "Logic Flow",
    homeContact: "Contact",
    openMenu: "Open Menu",
    closeMenu: "Close Menu"
  },
  ro: {
    overview: "Prezentare generală",
    objectives: "Obiective",
    timeline: "Calendar",
    programmeInfo: "Informații program",
    projectPartners: "Parteneri de proiect",
    projectTeam: "Echipa proiectului",
    policyRecommendations: "Recomandări de politici",
    goodPractices: "Bune practici",
    pilotActions: "Acțiuni-pilot",
    outcomes: "Rezultate",
    publications: "Publicații",
    reports: "Rapoarte",
    webpages: "Pagini web",
    usefulLinks: "Linkuri utile",
    news: "Știri",
    events: "Evenimente",
    gallery: "Galerie",
    newsletter: "Buletin informativ",
    writeToUs: "Scrieți-ne",
    partnerAddresses: "Adresele partenerilor",
    programLogos: "Siglele programului și partenerilor",
    interactiveMap: "Hartă interactivă",
    logicFlow: "Flux logic",
    homeContact: "Contact",
    openMenu: "Deschide meniul",
    closeMenu: "Închide meniul"
  }
};

function menuItems(locale: Locale, labels: Record<string, string>): MenuItem[] {
  const sub = subLabels[locale];

  return [
    {
      name: labels.home,
      href: `/${locale}`
    },
    {
      name: labels.project,
      href: `/${locale}/project`,
      children: [
        { name: sub.overview, href: `/${locale}/project#overview` },
        { name: sub.objectives, href: `/${locale}/project#objectives` },
        { name: sub.timeline, href: `/${locale}/project#timeline` },
        { name: sub.programmeInfo, href: `/${locale}/project#programme-info` }
      ]
    },
    {
      name: labels.partnership,
      href: `/${locale}/partnership`,
      children: [
        { name: sub.projectPartners, href: `/${locale}/partnership#project-partners` },
        { name: sub.projectTeam, href: `/${locale}/partnership#project-team` }
      ]
    },
    {
      name: labels.resources,
      href: `/${locale}/resources`,
      children: [
        { name: sub.publications, href: `/${locale}/resources#publications` },
        { name: sub.reports, href: `/${locale}/resources#reports` },
        { name: sub.webpages, href: `/${locale}/resources#webpages` },
        { name: sub.usefulLinks, href: `/${locale}/resources#useful-links` }
      ]
    },
    {
      name: labels.mediaUpdates,
      href: `/${locale}/media-updates`,
      children: [
        { name: sub.news, href: `/${locale}/media-updates#news` },
        { name: sub.events, href: `/${locale}/media-updates#events` },
        { name: sub.gallery, href: `/${locale}/media-updates#gallery` },
        { name: sub.newsletter, href: `/${locale}/media-updates#newsletter` }
      ]
    },
    {
      name: labels.contact,
      href: `/${locale}/iletisim`,
      children: [
        { name: sub.writeToUs, href: `/${locale}/iletisim#write-to-us` },
        { name: sub.partnerAddresses, href: `/${locale}/iletisim#partner-addresses` },
        { name: sub.newsletter, href: `/${locale}/iletisim#newsletter-contact` }
      ]
    }
  ];
}

export function PublicHeader({ locale, headerLogo }: { locale: Locale; headerLogo: string }) {
  const [menuState, setMenuState] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const labels = navLabels[locale];
  const sub = subLabels[locale];
  const items = menuItems(locale, labels);
  const safeHeaderLogo = sanitizeLocalAssetPath(headerLogo, "/assets/partners/00-interreg-next.png");
  const headerIsDark = !scrolled;

  React.useEffect(() => {
    const onScroll = () => {
      const progress = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrolled(progress > 0.05);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header>
      <nav data-state={menuState ? "active" : undefined} className="group fixed z-50 w-full pt-1 sm:pt-2">
        <div
          className={cn(
            "mx-auto max-w-[96rem] bg-[#f9fbf7]/18 px-3 shadow-[0_10px_40px_rgba(21,34,53,0.05)] ring-1 ring-white/16 backdrop-blur-md transition-all duration-300 sm:px-5 lg:px-6",
            scrolled && "bg-[#f9fbf7]/88 shadow-[0_12px_50px_rgba(21,34,53,0.12)] ring-ink/10 backdrop-blur-2xl"
          )}
        >
          <div className={cn("relative flex flex-wrap items-center justify-between gap-4 py-2 duration-200 lg:gap-5 lg:py-4", scrolled && "lg:py-2")}>
            <div className="flex w-full items-center justify-between gap-4 lg:w-auto">
              <Link href={`/${locale}`} aria-label="home" className="flex min-h-14 items-center gap-3 overflow-visible">
                <Image
                  src={safeHeaderLogo}
                  alt="Interreg NEXT Black Sea Basin"
                  width={300}
                  height={112}
                  priority
                  className="h-16 w-auto object-contain drop-shadow-[0_2px_8px_rgba(255,255,255,0.5)] sm:h-20 lg:h-24"
                />
                <span aria-hidden="true" className="h-12 w-px bg-[#113b7a] sm:h-14" />
                <Image
                  src="/assets/logos/SG4Y_LOGO-dikey.png"
                  alt="SG4Y-CLIMATE"
                  width={685}
                  height={1213}
                  priority
                  className="h-10 w-auto object-contain drop-shadow-[0_2px_8px_rgba(255,255,255,0.5)] sm:h-12 lg:h-14"
                />
              </Link>

              <button
                onClick={() => setMenuState(!menuState)}
                aria-label={menuState ? sub.closeMenu : sub.openMenu}
                className="relative z-20 -m-2 -mr-2 block cursor-pointer p-2 text-ink lg:hidden"
              >
                <MenuIcon className="m-auto size-6 duration-200 group-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0" />
                <XIcon className="absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200 group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100" />
              </button>
            </div>

            <div className="hidden flex-1 items-center justify-end gap-4 lg:flex">
              <ul className="flex items-center gap-1 text-[13px] font-black xl:text-sm">
                {items.map((item) => (
                  <li key={item.href} className="group/item relative">
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-1 px-2 py-3 duration-150 xl:px-3",
                        headerIsDark ? "text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.72)] hover:text-leaf" : "text-ink hover:text-basin"
                      )}
                    >
                      {item.name}
                      {item.children ? <ChevronRightIcon className="size-3 rotate-90" /> : null}
                    </Link>
                    {item.children ? (
                      <div className="pointer-events-none absolute left-0 top-full min-w-56 translate-y-2 bg-white p-2 opacity-0 shadow-2xl shadow-ink/12 ring-1 ring-ink/10 transition group-hover/item:pointer-events-auto group-hover/item:translate-y-0 group-hover/item:opacity-100">
                        {item.children.map((child) => (
                          <Link key={child.href} href={child.href} className="block px-3 py-2 text-sm font-extrabold text-ink/72 transition hover:bg-sky/10 hover:text-basin">
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>

              <div
                className={cn(
                  "flex items-center gap-1 border text-xs font-extrabold shadow-sm backdrop-blur",
                  headerIsDark ? "border-white/15 bg-white/10" : "border-ink/10 bg-white/88"
                )}
              >
                {locales.map((item) => (
                  <Link
                    key={item}
                    href={`/${item}`}
                    className={cn(
                      "px-3 py-2 transition",
                      item === locale
                        ? "bg-basin text-white shadow-sm"
                        : headerIsDark
                          ? "text-white/78 hover:bg-white/12 hover:text-white"
                          : "text-ink/85 hover:bg-ink/5 hover:text-ink"
                    )}
                  >
                    {item.toUpperCase()}
                  </Link>
                ))}
              </div>

            </div>

            <div className="hidden w-full border border-ink/10 bg-[#f9fbf7] p-4 shadow-2xl shadow-ink/10 group-data-[state=active]:block lg:hidden">
              <div className="grid gap-2">
                {items.map((item) =>
                  item.children ? (
                    <details key={item.href} className="border-b border-ink/10 pb-2">
                      <summary className="cursor-pointer list-none py-2 text-base font-extrabold text-ink">
                        <Link onClick={() => setMenuState(false)} href={item.href}>
                          {item.name}
                        </Link>
                      </summary>
                      <div className="grid gap-1 pb-2 pl-3">
                        {item.children.map((child) => (
                          <Link key={child.href} onClick={() => setMenuState(false)} href={child.href} className="py-2 text-sm font-bold text-ink/65">
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <Link key={item.href} onClick={() => setMenuState(false)} href={item.href} className="border-b border-ink/10 py-3 text-base font-extrabold text-ink">
                      {item.name}
                    </Link>
                  )
                )}
              </div>

              <div className="mt-5 flex items-center gap-1 border border-ink/10 bg-white/88 text-xs font-extrabold shadow-sm backdrop-blur">
                {locales.map((item) => (
                  <Link key={item} onClick={() => setMenuState(false)} href={`/${item}`} className={cn("px-3 py-2 transition", item === locale ? "bg-basin text-white shadow-sm" : "text-ink/85 hover:bg-ink/5 hover:text-ink")}>
                    {item.toUpperCase()}
                  </Link>
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="sm">
                  <Link onClick={() => setMenuState(false)} href={`/${locale}/iletisim`}>{labels.contact}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
