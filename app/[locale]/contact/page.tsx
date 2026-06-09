import { redirect } from "next/navigation";
import { isLocale } from "@/lib/i18n";

export default async function ContactAliasPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect(`/${isLocale(locale) ? locale : "en"}/iletisim`);
}
