import Image from "next/image";
import { savePartnersAction } from "@/app/actions";
import { AdminFieldsGroup } from "@/components/AdminFields";
import { AdminShell } from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { getPartnerProfiles } from "@/lib/data";
import { Locale, LocalizedText } from "@/lib/types";

const locales: Locale[] = ["tr", "en", "ro"];

type PartnerFormItem = {
  slug: string;
  name: string;
  role?: Partial<LocalizedText>;
  country?: Partial<LocalizedText>;
  description?: Partial<LocalizedText>;
  src: string;
  width: number;
  height: number;
  isProgramme?: boolean;
  address?: Partial<LocalizedText>;
  homepage?: string;
  coordinates?: {
    lat?: number;
    lng?: number;
  };
  order?: number;
};

function emptyPartner(order: number): PartnerFormItem {
  return {
    slug: "",
    name: "",
    role: { tr: "", en: "", ro: "" },
    country: { tr: "", en: "", ro: "" },
    description: { tr: "", en: "", ro: "" },
    src: "",
    width: 180,
    height: 90,
    isProgramme: false,
    address: { tr: "", en: "", ro: "" },
    homepage: "",
    coordinates: undefined,
    order
  };
}

function toFormItem(partner: PartnerFormItem, index: number): PartnerFormItem {
  return {
    slug: partner.slug || "",
    name: partner.name || "",
    role: partner.role || { tr: "", en: "", ro: "" },
    country: partner.country || { tr: "", en: "", ro: "" },
    description: partner.description || { tr: "", en: "", ro: "" },
    src: partner.src || "",
    width: partner.width || 180,
    height: partner.height || 90,
    isProgramme: Boolean(partner.isProgramme),
    address: partner.address || { tr: "", en: "", ro: "" },
    homepage: partner.homepage || "",
    coordinates: partner.coordinates,
    order: partner.order ?? index
  };
}

function localizedValue(value: Partial<LocalizedText> | undefined, locale: Locale) {
  return value?.[locale] || "";
}

function Field({
  label,
  name,
  defaultValue = "",
  type = "text",
  step
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  type?: string;
  step?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-ink">
      {label}
      <input
        name={name}
        type={type}
        step={step}
        defaultValue={defaultValue}
        className="rounded-md border border-ink/15 px-3 py-2 font-normal outline-none focus:border-sky"
      />
    </label>
  );
}

function LocalizedFields({
  label,
  name,
  value,
  textarea = false
}: {
  label: string;
  name: string;
  value?: Partial<LocalizedText>;
  textarea?: boolean;
}) {
  return (
    <div className="grid gap-3 rounded-lg border border-ink/10 p-4">
      <p className="text-sm font-extrabold text-ink">{label}</p>
      <div className="grid gap-3 md:grid-cols-3">
        {locales.map((locale) => (
          <label key={locale} className="grid gap-2 text-sm font-bold text-ink">
            {locale.toUpperCase()}
            {textarea ? (
              <textarea
                name={`${name}.${locale}`}
                defaultValue={localizedValue(value, locale)}
                rows={4}
                className="rounded-md border border-ink/15 px-3 py-2 font-normal outline-none focus:border-sky"
              />
            ) : (
              <input
                name={`${name}.${locale}`}
                defaultValue={localizedValue(value, locale)}
                className="rounded-md border border-ink/15 px-3 py-2 font-normal outline-none focus:border-sky"
              />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}

function PartnerEditor({ partner, index, isNew }: { partner: PartnerFormItem; index: number; isNew: boolean }) {
  return (
    <section className="grid gap-5 rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sky">{isNew ? "Yeni partner" : `Partner ${index + 1}`}</p>
          <h2 className="mt-2 break-words text-2xl font-extrabold leading-tight text-ink">{partner.name || "Yeni kayıt"}</h2>
          <p className="mt-1 break-all text-xs font-bold text-ink/45">{partner.slug || "slug girilecek"}</p>
        </div>
        {!isNew ? (
          <label className="inline-flex items-center gap-2 rounded-md bg-amber/10 px-3 py-2 text-sm font-extrabold text-ink">
            <input name={`partner.${index}.delete`} type="checkbox" className="h-4 w-4" />
            Sil
          </label>
        ) : null}
      </div>

      {partner.src ? (
        <div className="flex min-h-32 items-center justify-center rounded-md bg-[#f4f7f3] p-5 ring-1 ring-ink/10">
          <Image src={partner.src} alt={partner.name || ""} width={partner.width || 180} height={partner.height || 90} className={`${partner.isProgramme ? "max-h-32" : "max-h-24"} w-auto object-contain`} />
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="Kurum adı" name={`partner.${index}.name`} defaultValue={partner.name} />
        <Field label="Slug / bağlantı adı" name={`partner.${index}.slug`} defaultValue={partner.slug} />
        <Field label="Logo yolu" name={`partner.${index}.src`} defaultValue={partner.src} />
        <label className="grid gap-2 rounded-md border border-dashed border-ink/20 bg-ink/[0.02] p-3 text-sm font-bold text-ink">
          Cihazdan logo seç
          <input
            name={`partner.${index}.logoUpload`}
            type="file"
            accept="image/*"
            className="text-sm font-normal text-ink/65 file:mr-3 file:rounded-md file:border-0 file:bg-basin file:px-3 file:py-2 file:text-sm file:font-extrabold file:text-white"
          />
        </label>
        <Field label="Logo genişlik" name={`partner.${index}.width`} type="number" defaultValue={partner.width} />
        <Field label="Logo yükseklik" name={`partner.${index}.height`} type="number" defaultValue={partner.height} />
        <Field label="Homepage URL'leri, birden fazlaysa ; ile ayırın" name={`partner.${index}.homepage`} defaultValue={partner.homepage || ""} />
        <Field label="Sıra" name={`partner.${index}.order`} type="number" defaultValue={partner.order ?? index} />
        <label className="inline-flex items-center gap-2 rounded-md border border-ink/10 px-3 py-2 text-sm font-extrabold text-ink">
          <input name={`partner.${index}.isProgramme`} type="checkbox" defaultChecked={Boolean(partner.isProgramme)} className="h-4 w-4" />
          Program logosu / ana destekçi
        </label>
      </div>

      <LocalizedFields label="Rol" name={`partner.${index}.role`} value={partner.role} />
      <LocalizedFields label="Ülke" name={`partner.${index}.country`} value={partner.country} />
      <LocalizedFields label="Açıklama" name={`partner.${index}.description`} value={partner.description} textarea />
      <LocalizedFields label="Adres" name={`partner.${index}.address`} value={partner.address} textarea />

      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="Harita latitude" name={`partner.${index}.lat`} type="number" step="any" defaultValue={partner.coordinates?.lat ?? ""} />
        <Field label="Harita longitude" name={`partner.${index}.lng`} type="number" step="any" defaultValue={partner.coordinates?.lng ?? ""} />
      </div>
    </section>
  );
}

export default async function AdminPartnersPage() {
  await requireAdmin();
  const partners = await getPartnerProfiles(true);
  const existingPartners = partners.map((partner, index) => toFormItem(partner as PartnerFormItem, index));
  const allPartnerForms = [
    ...existingPartners,
    emptyPartner(existingPartners.length),
    emptyPartner(existingPartners.length + 1),
    emptyPartner(existingPartners.length + 2)
  ];

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-extrabold text-ink">Partner Yönetimi</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-ink/60">
          Partner logoları, kurum adları, roller, açıklamalar, adresler ve harita koordinatları buradan yönetilir. JSON alanı kaldırıldı; her kayıt ayrı input alanlarıyla düzenlenir.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {existingPartners.map((partner) => (
            <article key={partner.slug} className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-ink/10">
              <div className={`flex items-center justify-center bg-[#f4f7f3] p-4 ${partner.isProgramme ? "h-36" : "h-28"}`}>
                {partner.src ? <Image src={partner.src} alt={partner.name} width={partner.width} height={partner.height} className={`${partner.isProgramme ? "max-h-32" : "max-h-20"} w-auto object-contain`} /> : null}
              </div>
              <h2 className="mt-4 text-lg font-extrabold leading-tight text-ink">{partner.name}</h2>
              <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.12em] text-sky">{partner.slug}</p>
            </article>
          ))}
        </div>

        <form action={savePartnersAction} className="mt-6 grid gap-5">
          <input type="hidden" name="partnerCount" value={allPartnerForms.length} />
          <AdminFieldsGroup title="Partner Kayıtları">
            {allPartnerForms.map((partner, index) => (
              <PartnerEditor key={`${partner.slug || "new"}-${index}`} partner={partner} index={index} isNew={index >= existingPartners.length} />
            ))}
          </AdminFieldsGroup>
          <button className="w-fit rounded-full bg-basin px-6 py-3 font-extrabold text-white">Kaydet</button>
        </form>
      </div>
    </AdminShell>
  );
}
