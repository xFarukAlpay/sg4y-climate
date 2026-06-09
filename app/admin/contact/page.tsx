import { saveContactSettingsAction } from "@/app/actions";
import { AdminShell } from "@/components/AdminShell";
import { LocalizedArea, TextInput } from "@/components/AdminFields";
import { requireAdmin } from "@/lib/auth";
import { getContactSettings } from "@/lib/data";

export default async function AdminContactPage() {
  await requireAdmin();
  const contact = await getContactSettings();
  const mailDefaults = {
    mailTo: contact.mailTo || process.env.CONTACT_TO || "",
    mailHost: contact.mailHost || process.env.MAIL_HOST || "",
    mailPort: contact.mailPort || process.env.MAIL_PORT || "587",
    mailUser: contact.mailUser || process.env.MAIL_USER || "",
    mailFrom: contact.mailFrom || process.env.MAIL_FROM || "",
    hasMailPass: Boolean(contact.mailPass || process.env.MAIL_PASS)
  };

  return (
    <AdminShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-extrabold text-ink">İletişim Ayarları</h1>
        <form action={saveContactSettingsAction} className="mt-6 grid gap-5 rounded-lg bg-white p-6 shadow-sm ring-1 ring-ink/10">
          <LocalizedArea label="Adres" name="address" value={contact.address} />
          <section className="grid gap-4 rounded-lg border border-ink/10 p-4">
            <h2 className="text-xl font-extrabold text-ink">Görünen İletişim Bilgileri</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <TextInput label="E-posta" name="email" defaultValue={contact.email} type="email" />
              <TextInput label="Telefon" name="phone" defaultValue={contact.phone} />
              <TextInput label="Facebook" name="facebook" defaultValue={contact.facebook} />
              <TextInput label="Instagram" name="instagram" defaultValue={contact.instagram} />
              <TextInput label="LinkedIn" name="linkedin" defaultValue={contact.linkedin} />
              <TextInput label="YouTube" name="youtube" defaultValue={contact.youtube} />
              <TextInput label="X" name="x" defaultValue={contact.x} />
            </div>
          </section>

          <section className="grid gap-4 rounded-lg border border-ink/10 p-4">
            <div>
              <h2 className="text-xl font-extrabold text-ink">Mail Gönderim Ayarları</h2>
              <p className="mt-1 text-sm font-medium leading-6 text-ink/60">
                İletişim formu bu alıcıya gider; bülten gönderimi aynı SMTP hesabını kullanır.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <TextInput label="Form mesajlarının gideceği e-posta" name="mailTo" defaultValue={mailDefaults.mailTo} type="email" />
              <TextInput label="SMTP host" name="mailHost" defaultValue={mailDefaults.mailHost} />
              <TextInput label="SMTP port" name="mailPort" defaultValue={mailDefaults.mailPort} />
              <TextInput label="SMTP kullanıcı e-postası" name="mailUser" defaultValue={mailDefaults.mailUser} type="email" />
              <label className="grid gap-2 text-sm font-bold text-ink">
                SMTP şifresi / Gmail uygulama şifresi
                <input name="mailPass" type="password" autoComplete="new-password" placeholder={mailDefaults.hasMailPass ? "Kayıtlı şifre korunacak" : ""} className="rounded-md border border-ink/15 px-3 py-2 font-normal outline-none focus:border-sky" />
                <span className="text-xs font-normal leading-5 text-ink/55">
                  Boş bırakırsanız mevcut şifre korunur. Gmail uygulama şifresini boşluksuz ya da boşluklu yapıştırabilirsiniz.
                </span>
              </label>
              <TextInput label="Gönderici" name="mailFrom" defaultValue={mailDefaults.mailFrom} />
            </div>
          </section>
          <button className="w-fit rounded-full bg-basin px-6 py-3 font-extrabold text-white">Kaydet</button>
        </form>
      </div>
    </AdminShell>
  );
}
