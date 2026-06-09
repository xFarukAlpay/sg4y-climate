import { sendNewsletterAdminAction } from "@/app/actions";
import { AdminShell } from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { connectMongo } from "@/lib/mongodb";
import { NewsletterSubscriptionView } from "@/lib/types";
import { NewsletterSubscription } from "@/models/NewsletterSubscription";

export default async function AdminNewsletterPage({
  searchParams
}: {
  searchParams: Promise<{ sent?: string; error?: string }>;
}) {
  await requireAdmin();
  await connectMongo();
  const query = await searchParams;
  const subscriptions = JSON.parse(
    JSON.stringify(await NewsletterSubscription.find().sort({ createdAt: -1 }).lean())
  ) as NewsletterSubscriptionView[];

  const errorText: Record<string, string> = {
    content: "Konu ve mesaj alanları zorunludur.",
    recipients: "En az bir alıcı seçin veya tüm abonelere gönder seçeneğini kullanın.",
    smtp: "SMTP ayarları eksik. MAIL_HOST, MAIL_PORT, MAIL_USER, MAIL_PASS ve MAIL_FROM değerlerini kontrol edin.",
    attachment: "Ek dosya boyutu en fazla 10 MB olabilir."
  };

  return (
    <AdminShell>
      <div className="mx-auto grid max-w-6xl gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-ink">Bülten Aboneleri</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-ink/60">
            Newsletter alanından girilen e-postalar burada listelenir. SMTP ile seçili abonelere veya tüm abonelere mail ve doküman eki gönderebilirsiniz.
          </p>
        </div>

        {query.sent ? <p className="rounded-lg bg-leaf/15 p-4 text-sm font-bold text-ink">{query.sent} aboneye mail gönderildi.</p> : null}
        {query.error ? <p className="rounded-lg bg-amber/15 p-4 text-sm font-bold text-ink">{errorText[query.error] || "Gönderim sırasında hata oluştu."}</p> : null}

        <form action={sendNewsletterAdminAction} className="grid gap-5 rounded-lg bg-white p-6 shadow-sm ring-1 ring-ink/10">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold text-ink md:col-span-2">
              Mail konusu
              <input name="subject" required className="rounded-md border border-ink/15 px-3 py-2 font-normal outline-none focus:border-sky" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-ink md:col-span-2">
              Mail içeriği
              <textarea name="message" required rows={8} className="rounded-md border border-ink/15 px-3 py-2 font-normal outline-none focus:border-sky" />
            </label>
            <label className="grid gap-2 rounded-md border border-dashed border-ink/20 bg-ink/[0.02] p-3 text-sm font-bold text-ink">
              Doküman / dosya eki
              <input name="attachment" type="file" className="text-sm font-normal text-ink/65 file:mr-3 file:rounded-md file:border-0 file:bg-basin file:px-3 file:py-2 file:text-sm file:font-extrabold file:text-white" />
            </label>
            <div className="grid content-center gap-3 rounded-md border border-ink/10 p-3">
              <label className="inline-flex items-center gap-2 text-sm font-extrabold text-ink">
                <input type="radio" name="recipientMode" value="selected" defaultChecked className="h-4 w-4" />
                Sadece seçili abonelere gönder
              </label>
              <label className="inline-flex items-center gap-2 text-sm font-extrabold text-ink">
                <input type="radio" name="recipientMode" value="all" className="h-4 w-4" />
                Tüm abonelere gönder
              </label>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg ring-1 ring-ink/10">
            <div className="grid grid-cols-[42px_1fr_90px_130px] gap-4 border-b border-ink/10 bg-[#f4f7f3] px-4 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-ink/45">
              <span>Seç</span>
              <span>E-posta</span>
              <span>Dil</span>
              <span>Tarih</span>
            </div>
            {subscriptions.map((subscription) => (
              <label key={subscription._id || subscription.email} className="grid cursor-pointer grid-cols-[42px_1fr_90px_130px] gap-4 border-b border-ink/10 px-4 py-4 text-sm last:border-b-0 hover:bg-ink/[0.02]">
                <span>
                  <input type="checkbox" name="recipients" value={subscription.email} className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block break-all font-extrabold text-ink">{subscription.email}</span>
                  {subscription.name ? <span className="mt-1 block text-ink/55">{subscription.name}</span> : null}
                </span>
                <span className="font-bold uppercase text-basin">{subscription.locale}</span>
                <span className="text-ink/55">{subscription.createdAt ? new Date(subscription.createdAt).toLocaleDateString("tr-TR") : "-"}</span>
              </label>
            ))}
            {!subscriptions.length ? <p className="p-6 text-sm text-ink/60">Henüz bülten aboneliği yok.</p> : null}
          </div>

          <button className="w-fit rounded-full bg-basin px-6 py-3 font-extrabold text-white">SMTP ile Gönder</button>
        </form>
      </div>
    </AdminShell>
  );
}
