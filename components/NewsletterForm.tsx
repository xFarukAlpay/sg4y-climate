import { subscribeNewsletterAction } from "@/app/actions";
import type { SiteSettingsView } from "@/lib/site-settings";
import { Locale } from "@/lib/types";

const copy: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    body: string;
    name: string;
    email: string;
    submit: string;
    sent: string;
    error: string;
  }
> = {
  tr: {
    eyebrow: "Bülten",
    title: "Proje bültenine abone olun",
    body: "Proje kilometre taşları, etkinlikler ve iklim eylemine katılım fırsatları hakkında güncellemeler almak için abone olun.",
    name: "Ad soyad",
    email: "E-posta",
    submit: "Abone ol",
    sent: "Kaydınız alındı.",
    error: "Lütfen geçerli bir e-posta girin."
  },
  en: {
    eyebrow: "Newsletter",
    title: "Subscribe to project updates",
    body: "Subscribe to receive updates on project milestones, events, and opportunities to engage in climate action.",
    name: "Full name",
    email: "Email",
    submit: "Subscribe",
    sent: "Your subscription has been saved.",
    error: "Please enter a valid email."
  },
  ro: {
    eyebrow: "Buletin informativ",
    title: "Abonați-vă la actualizările proiectului",
    body: "Abonați-vă pentru a primi noutăți despre etapele proiectului, evenimente și oportunități de implicare în acțiuni climatice.",
    name: "Nume complet",
    email: "E-mail",
    submit: "Abonare",
    sent: "Abonarea a fost salvată.",
    error: "Vă rugăm să introduceți un e-mail valid."
  }
};

export function NewsletterForm({ locale, returnTo, status, site }: { locale: Locale; returnTo: string; status?: string; site?: SiteSettingsView }) {
  const labels = {
    ...copy[locale],
    eyebrow: site?.newsletterEyebrow[locale] || copy[locale].eyebrow,
    title: site?.newsletterTitle[locale] || copy[locale].title,
    body: site?.newsletterBody[locale] || copy[locale].body,
    sent: site?.newsletterSent[locale] || copy[locale].sent,
    error: site?.newsletterError[locale] || copy[locale].error
  };

  return (
    <section className="bg-[#10233a] px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.92fr_1.08fr] md:items-end">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-leaf">{labels.eyebrow}</p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold leading-tight sm:text-5xl">{labels.title}</h2>
          <p className="mt-5 max-w-2xl text-base font-bold leading-7 text-white/80 sm:text-lg sm:leading-8">{labels.body}</p>
          {status === "sent" ? <p className="mt-5 border-l-4 border-leaf bg-white/8 px-4 py-3 text-sm font-bold text-white">{labels.sent}</p> : null}
          {status === "error" ? <p className="mt-5 border-l-4 border-amber bg-white/8 px-4 py-3 text-sm font-bold text-white">{labels.error}</p> : null}
        </div>
        <form action={subscribeNewsletterAction} className="grid gap-3 bg-white p-4 shadow-[0_20px_80px_rgba(0,0,0,0.18)] sm:grid-cols-[1fr_1fr_auto] sm:p-5">
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="returnTo" value={returnTo} />
          <label className="grid gap-2 text-sm font-extrabold uppercase tracking-[0.12em] text-ink/60">
            {labels.name}
            <input name="name" className="h-12 border border-ink/15 px-3 text-base font-bold normal-case tracking-normal text-ink outline-none focus:border-sky" />
          </label>
          <label className="grid gap-2 text-sm font-extrabold uppercase tracking-[0.12em] text-ink/60">
            {labels.email}
            <input required type="email" name="email" className="h-12 border border-ink/15 px-3 text-base font-bold normal-case tracking-normal text-ink outline-none focus:border-sky" />
          </label>
          <button className="h-12 self-end bg-leaf px-6 text-base font-extrabold text-ink transition hover:bg-basin hover:text-white">{labels.submit}</button>
        </form>
      </div>
    </section>
  );
}
