import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { PublicHeader } from "@/components/PublicHeader";
import { getContactSettings, getSiteSettings } from "@/lib/data";
import { isLocale } from "@/lib/i18n";

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [contact, site] = await Promise.all([getContactSettings(), getSiteSettings()]);

  return (
    <>
      <PublicHeader locale={locale} headerLogo={site.headerLogo} />
      {children}
      <Footer locale={locale} contact={contact} site={site} />
    </>
  );
}
