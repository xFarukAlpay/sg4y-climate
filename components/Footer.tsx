import Link from "next/link";
import { navLabels } from "@/lib/i18n";
import { sanitizeEmail, sanitizeLinkUrl, sanitizePhone } from "@/lib/security";
import type { SiteSettingsView } from "@/lib/site-settings";
import { ContactSettings, Locale } from "@/lib/types";

const responsibilityNotice: Record<Locale, string> = {
  tr: "Bu internet sitesinin içeriğinden yalnızca yazar(lar) sorumludur. Bu internet sitesinin içeriği, Avrupa Birliği'nin resmi görüşünü temsil etmez.",
  en: "The content of this website is the sole responsibility of the author(s) and does not necessarily represent the official position of the European Union.",
  ro: "Conținutul acestui site web este responsabilitatea exclusivă a autorului (autorilor) și nu reprezintă neapărat poziția oficială a Uniunii Europene."
};

export function Footer({ locale, contact, site }: { locale: Locale; contact: ContactSettings; site: SiteSettingsView }) {
  const labels = navLabels[locale];
  const email = sanitizeEmail(contact.email);
  const phone = sanitizePhone(contact.phone);
  const linkedin = sanitizeLinkUrl(contact.linkedin);

  return (
    <footer className="bg-[#152235] text-white">
      <div className="brand-rule h-1 w-full" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.35fr_0.65fr_0.85fr] lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-leaf">SG4Y-CLIMATE</p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold leading-tight">{site.footerProjectTitle[locale]}</h2>
        </div>
        <div>
          <h3 className="text-sm font-extrabold uppercase text-white">{site.footerMenuTitle[locale]}</h3>
          <div className="mt-5 grid gap-3 text-base font-bold text-white/75">
            <Link className="transition hover:text-leaf" href={`/${locale}/project`}>{labels.project}</Link>
            <Link className="transition hover:text-leaf" href={`/${locale}/partnership`}>{labels.partnership}</Link>
            <Link className="transition hover:text-leaf" href={`/${locale}/resources`}>{labels.resources}</Link>
            <Link className="transition hover:text-leaf" href={`/${locale}/media-updates`}>{labels.mediaUpdates}</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-extrabold uppercase text-white">{labels.contact}</h3>
          <div className="mt-5 grid gap-3 text-base font-bold text-white/75">
            {email ? <a className="transition hover:text-leaf" href={`mailto:${email}`}>{email}</a> : null}
            {phone ? <a className="transition hover:text-leaf" href={`tel:${phone}`}>{phone}</a> : null}
            {linkedin ? <a className="transition hover:text-leaf" href={linkedin}>LinkedIn</a> : null}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-sm font-bold text-white/65">
        {site.footerCopyright[locale]}
      </div>
      <p className="border-t border-white/10 px-4 py-5 text-center text-xs leading-5 text-white/55">
        {responsibilityNotice[locale]}
      </p>
    </footer>
  );
}
