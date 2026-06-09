import { submitContactAction } from "@/app/actions";
import { navLabels } from "@/lib/i18n";
import { Locale } from "@/lib/types";

export function ContactForm({ locale }: { locale: Locale }) {
  const labels = navLabels[locale];

  return (
    <form action={submitContactAction} className="grid min-w-0 gap-6 bg-transparent">
      <input type="hidden" name="locale" value={locale} />
      <input required name="name" placeholder={labels.name} className="min-w-0 border-0 border-b border-ink/20 bg-transparent px-0 py-4 text-base font-semibold outline-none transition placeholder:text-ink/45 focus:border-basin sm:text-lg" />
      <input required name="email" type="email" placeholder={labels.email} className="min-w-0 border-0 border-b border-ink/20 bg-transparent px-0 py-4 text-base font-semibold outline-none transition placeholder:text-ink/45 focus:border-basin sm:text-lg" />
      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        <input name="phone" placeholder={labels.phone} className="min-w-0 border-0 border-b border-ink/20 bg-transparent px-0 py-4 text-base font-semibold outline-none transition placeholder:text-ink/45 focus:border-basin sm:text-lg" />
        <input name="institution" placeholder={labels.institution} className="min-w-0 border-0 border-b border-ink/20 bg-transparent px-0 py-4 text-base font-semibold outline-none transition placeholder:text-ink/45 focus:border-basin sm:text-lg" />
      </div>
      <textarea required name="message" minLength={10} placeholder={labels.message} rows={6} className="min-w-0 resize-none border-0 border-b border-ink/20 bg-transparent px-0 py-4 text-base font-semibold outline-none transition placeholder:text-ink/45 focus:border-basin sm:text-lg" />
      <button className="mt-2 w-full bg-basin px-7 py-3 font-extrabold text-white transition hover:bg-ink sm:w-fit" type="submit">
        {labels.send}
      </button>
    </form>
  );
}
