import { Locale } from "@/lib/types";

const categoryLabels: Record<string, Record<Locale, string>> = {
  news: {
    tr: "Haberler",
    en: "News",
    ro: "Știri"
  },
  event: {
    tr: "Etkinlik",
    en: "Event",
    ro: "Eveniment"
  },
  events: {
    tr: "Etkinlikler",
    en: "Events",
    ro: "Evenimente"
  },
  youth: {
    tr: "Gençlik",
    en: "Youth",
    ro: "Tineri"
  },
  governance: {
    tr: "Yönetişim",
    en: "Governance",
    ro: "Guvernanță"
  }
};

export function categoryLabel(category: string | undefined, locale: Locale) {
  const key = (category || "news").trim().toLowerCase();
  return categoryLabels[key]?.[locale] || category || categoryLabels.news[locale];
}
