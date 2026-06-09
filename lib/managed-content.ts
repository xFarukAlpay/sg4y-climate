import { Locale } from "@/lib/types";

export const resourceTypes = ["publication", "report", "webpage", "useful-link"] as const;
export const mediaTypes = ["news", "event", "gallery", "newsletter"] as const;
export const managedContentTypes = [...resourceTypes, ...mediaTypes] as const;

export type ManagedContentType = (typeof managedContentTypes)[number];
export type ContentArea = "resources" | "media";
export type PageContentKey = "campaign" | "policy-results";

export const managedTypeLabels: Record<ManagedContentType, Record<Locale, string>> = {
  publication: {
    tr: "Yayınlar",
    en: "Publications",
    ro: "Publicații"
  },
  report: {
    tr: "Raporlar",
    en: "Reports",
    ro: "Rapoarte"
  },
  webpage: {
    tr: "Web sayfaları",
    en: "Webpages",
    ro: "Pagini web"
  },
  "useful-link": {
    tr: "Faydalı Bağlantılar",
    en: "Useful Links",
    ro: "Linkuri utile"
  },
  news: {
    tr: "Haberler",
    en: "News",
    ro: "Știri"
  },
  event: {
    tr: "Etkinlikler",
    en: "Events",
    ro: "Evenimente"
  },
  gallery: {
    tr: "Galeri",
    en: "Gallery",
    ro: "Galerie"
  },
  newsletter: {
    tr: "Bülten",
    en: "Newsletter",
    ro: "Buletin informativ"
  }
};

export const contentAreaConfig: Record<
  ContentArea,
  {
    adminTitle: string;
    basePath: string;
    types: ManagedContentType[];
  }
> = {
  resources: {
    adminTitle: "Kaynaklar",
    basePath: "/admin/resources",
    types: [...resourceTypes]
  },
  media: {
    adminTitle: "Medya ve Güncellemeler",
    basePath: "/admin/media",
    types: [...mediaTypes]
  }
};

export function isManagedContentType(value: string): value is ManagedContentType {
  return managedContentTypes.includes(value as ManagedContentType);
}

export function areaForType(type: ManagedContentType): ContentArea {
  return resourceTypes.includes(type as (typeof resourceTypes)[number]) ? "resources" : "media";
}
