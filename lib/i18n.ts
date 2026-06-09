import { Locale } from "@/lib/types";

export const locales: Locale[] = ["tr", "en", "ro"];

export const languageNames: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English",
  ro: "Română"
};

export const navLabels: Record<Locale, Record<string, string>> = {
  tr: {
    home: "Ana Sayfa",
    project: "Proje",
    partnership: "Ortaklık",
    campaign: "Kampanya",
    policyResults: "Politika ve Sonuçlar",
    resources: "Kaynaklar",
    mediaUpdates: "Medya ve Güncellemeler",
    blog: "Blog",
    contact: "İletişim",
    admin: "Yönetim",
    readMore: "Detaylar",
    latest: "Son Yazılar",
    partners: "Partnerler",
    gallery: "Açılış Programı",
    send: "Gönder",
    name: "Ad Soyad",
    email: "E-posta",
    phone: "Telefon",
    institution: "Kurum",
    message: "Mesaj"
  },
  en: {
    home: "Home",
    project: "Project",
    partnership: "Partnership",
    campaign: "Campaign",
    policyResults: "Policy & Results",
    resources: "Resources",
    mediaUpdates: "Media & Updates",
    blog: "Blog",
    contact: "Contact",
    admin: "Admin",
    readMore: "Details",
    latest: "Latest Posts",
    partners: "Partners",
    gallery: "Opening Programme",
    send: "Send",
    name: "Full Name",
    email: "Email",
    phone: "Phone",
    institution: "Institution",
    message: "Message"
  },
  ro: {
    home: "Acasă",
    project: "Proiect",
    partnership: "Parteneriat",
    campaign: "Campanie",
    policyResults: "Politici și rezultate",
    resources: "Resurse",
    mediaUpdates: "Media și noutăți",
    blog: "Blog",
    contact: "Contact",
    admin: "Admin",
    readMore: "Detalii",
    latest: "Ultimele Articole",
    partners: "Parteneri",
    gallery: "Programul de Deschidere",
    send: "Trimite",
    name: "Nume complet",
    email: "E-mail",
    phone: "Telefon",
    institution: "Instituție",
    message: "Mesaj"
  }
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localizedValue(value: Partial<Record<Locale, string>> | undefined, locale: Locale) {
  return String(value?.[locale] || "").trim();
}

export function hasLocalizedValue(value: Partial<Record<Locale, string>> | undefined, locale: Locale) {
  return localizedValue(value, locale).length > 0;
}

export function hasLocaleSpecificContent(values: Array<Partial<Record<Locale, string>> | undefined>, locale: Locale) {
  const hasCurrentLocale = values.some((value) => hasLocalizedValue(value, locale));
  if (!hasCurrentLocale) return false;
  if (locale === "en") return true;

  const hasEnglishBase = values.some((value) => hasLocalizedValue(value, "en"));
  const hasDifferentLocaleText = values.some((value) => {
    const current = localizedValue(value, locale);
    return current.length > 0 && current !== localizedValue(value, "en");
  });

  return !hasEnglishBase || hasDifferentLocaleText;
}
