import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PartnerAddressMap } from "@/components/PartnerAddressMap";
import { getContactSettings, getHomeContent, getPartnerProfiles, getSiteSettings } from "@/lib/data";
import { isLocale, navLabels } from "@/lib/i18n";
import { sanitizeEmail } from "@/lib/security";
import { Locale } from "@/lib/types";

const copy: Record<
  Locale,
  {
    eyebrow: string;
    sent: string;
    error: string;
    email: string;
  }
> = {
  tr: {
    eyebrow: "Kurumsal iletişim",
    sent: "Mesajınız alındı.",
    error: "Lütfen form alanlarını kontrol edin.",
    email: "E-posta"
  },
  en: {
    eyebrow: "Institutional contact",
    sent: "Your message has been received.",
    error: "Please check the form fields.",
    email: "Email"
  },
  ro: {
    eyebrow: "Contact instituțional",
    sent: "Mesajul dvs. a fost primit.",
    error: "Vă rugăm să verificați câmpurile formularului.",
    email: "E-mail"
  }
};

export default async function ContactPage({
  params,
  searchParams
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ sent?: string; error?: string; newsletter?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  if (!isLocale(locale)) notFound();
  const [contact, home, partners, site] = await Promise.all([getContactSettings(), getHomeContent(), getPartnerProfiles(), getSiteSettings()]);
  const contactEmail = sanitizeEmail(contact.email);
  const labels = navLabels[locale];
  const page = {
    ...copy[locale],
    eyebrow: site.contactEyebrow[locale],
    sent: site.contactSent[locale],
    error: site.contactError[locale]
  };

  return (
    <main className="page-shell">
      <section className="relative isolate overflow-hidden bg-[#152235] px-4 pb-16 pt-32 text-white sm:px-6 sm:pb-20 sm:pt-36 lg:px-8">
        <video autoPlay loop muted playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover opacity-35">
          <source src={site.heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#152235]/74" />
        <div className="relative mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.22em] text-leaf">{page.eyebrow}</p>
          <h1 className="max-w-4xl break-words text-balance text-3xl font-extrabold leading-[1.08] sm:text-7xl sm:leading-tight">{home.contactCtaTitle[locale]}</h1>
          <p className="mt-5 max-w-2xl break-words text-base leading-7 text-white/75 sm:mt-6 sm:text-lg sm:leading-8">{home.contactCtaBody[locale]}</p>
        </div>
      </section>

      <section id="write-to-us" className="mx-auto grid max-w-7xl scroll-mt-32 gap-10 px-4 py-14 sm:gap-14 sm:px-6 sm:py-20 lg:grid-cols-[0.72fr_1.28fr] lg:px-8">
        <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-sky">SG4Y-CLIMATE</p>
          <dl className="mt-8 min-w-0 divide-y divide-ink/10 border-y border-ink/10">
            <div className="grid min-w-0 gap-2 py-5 sm:grid-cols-[120px_1fr]">
              <dt className="text-xs font-extrabold uppercase tracking-[0.16em] text-ink/45">{page.email}</dt>
              <dd className="min-w-0">
                {contactEmail ? (
                  <a className="break-all text-base font-extrabold text-basin transition hover:text-ink sm:break-words sm:text-lg" href={`mailto:${contactEmail}`}>
                    {contactEmail}
                  </a>
                ) : (
                  "-"
                )}
              </dd>
            </div>
          </dl>
        </aside>

        <section className="min-w-0 overflow-hidden bg-white px-4 py-7 sm:px-8 sm:py-8 lg:px-12 lg:py-12">
          <div className="mb-8 flex items-center justify-between gap-4 border-b border-ink/10 pb-5">
            <h2 className="min-w-0 break-words text-2xl font-extrabold text-ink sm:text-3xl">{labels.contact}</h2>
            <span className="hidden h-2 w-28 brand-rule sm:block" />
          </div>
          {query.sent ? <p className="mb-6 border-l-4 border-leaf bg-leaf/10 px-4 py-3 font-bold text-ink">{page.sent}</p> : null}
          {query.error ? <p className="mb-6 border-l-4 border-amber bg-amber/10 px-4 py-3 font-bold text-ink">{page.error}</p> : null}
          <ContactForm locale={locale} />
        </section>
      </section>

      <PartnerAddressMap locale={locale} partners={partners} site={site} />

      <div id="newsletter-contact" className="scroll-mt-32">
        <NewsletterForm locale={locale} returnTo={`/${locale}/iletisim#newsletter-contact`} status={query.newsletter} site={site} />
      </div>
    </main>
  );
}
