import { Locale, LocalizedText } from "@/lib/types";

const locales: Locale[] = ["tr", "en", "ro"];

export function AdminFieldsGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 rounded-lg border border-ink/10 p-4">
      <h2 className="text-xl font-extrabold text-ink">{title}</h2>
      <div className="grid gap-4">{children}</div>
    </section>
  );
}

export function TextInput({
  label,
  name,
  defaultValue = "",
  required,
  type = "text"
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-ink">
      {label}
      <input type={type} required={required} name={name} defaultValue={defaultValue} className="rounded-md border border-ink/15 px-3 py-2 font-normal outline-none focus:border-sky" />
    </label>
  );
}

export function TextArea({ label, name, defaultValue = "", rows = 4 }: { label: string; name: string; defaultValue?: string; rows?: number }) {
  return (
    <label className="grid gap-2 text-sm font-bold text-ink">
      {label}
      <textarea name={name} defaultValue={defaultValue} rows={rows} className="rounded-md border border-ink/15 px-3 py-2 font-normal outline-none focus:border-sky" />
    </label>
  );
}

export function ImageInput({
  label,
  name,
  uploadName = `${name}Upload`,
  defaultValue = "",
  helper = "Yol yazabilir veya cihazdan görsel seçebilirsiniz. Dosya seçilirse kayıtta otomatik kullanılır."
}: {
  label: string;
  name: string;
  uploadName?: string;
  defaultValue?: string;
  helper?: string;
}) {
  return (
    <div className="grid gap-3 text-sm font-bold text-ink">
      <TextInput label={label} name={name} defaultValue={defaultValue} />
      <label className="grid gap-2 rounded-md border border-dashed border-ink/20 bg-ink/[0.02] p-3 text-sm font-bold text-ink">
        Cihazdan görsel seç
        <input name={uploadName} type="file" accept="image/*" className="text-sm font-normal text-ink/65 file:mr-3 file:rounded-md file:border-0 file:bg-basin file:px-3 file:py-2 file:text-sm file:font-extrabold file:text-white" />
      </label>
      <p className="text-xs font-normal leading-5 text-ink/55">{helper}</p>
    </div>
  );
}

export function ImageListInput({
  label,
  name,
  uploadName,
  defaultValue = "",
  previewImages = [],
  rows = 4,
  helper = "Mevcut görsel yollarını satır satır bırakabilir, ayrıca cihazdan birden fazla görsel seçebilirsiniz. Yeni dosyalar listeye eklenir."
}: {
  label: string;
  name: string;
  uploadName: string;
  defaultValue?: string;
  previewImages?: string[];
  rows?: number;
  helper?: string;
}) {
  return (
    <div className="grid gap-3 text-sm font-bold text-ink">
      {previewImages.length ? (
        <div className="grid gap-3 rounded-lg border border-ink/10 bg-white p-4">
          <p className="text-sm font-extrabold text-ink">Mevcut görseller</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {previewImages.map((image, index) => (
              <figure key={`${image}-${index}`} className="overflow-hidden rounded-md border border-ink/10 bg-[#f4f7f3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt={`Mevcut görsel ${index + 1}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <figcaption className="break-all px-3 py-2 text-[0.68rem] font-bold leading-4 text-ink/55">{image}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      ) : null}
      <TextArea label={label} name={name} defaultValue={defaultValue} rows={rows} />
      <label className="grid gap-2 rounded-md border border-dashed border-ink/20 bg-ink/[0.02] p-3 text-sm font-bold text-ink">
        Cihazdan galeri görselleri seç
        <input name={uploadName} type="file" accept="image/*" multiple className="text-sm font-normal text-ink/65 file:mr-3 file:rounded-md file:border-0 file:bg-basin file:px-3 file:py-2 file:text-sm file:font-extrabold file:text-white" />
      </label>
      <p className="text-xs font-normal leading-5 text-ink/55">{helper}</p>
    </div>
  );
}

export function LocalizedInput({ label, name, value }: { label: string; name: string; value?: LocalizedText }) {
  return (
    <div className="grid gap-3 rounded-lg border border-ink/10 p-4">
      <p className="text-sm font-extrabold text-ink">{label}</p>
      <div className="grid gap-3 md:grid-cols-3">
        {locales.map((locale) => (
          <TextInput key={locale} label={locale.toUpperCase()} name={`${name}.${locale}`} defaultValue={value?.[locale] || ""} />
        ))}
      </div>
    </div>
  );
}

export function LocalizedArea({ label, name, value, rows = 4 }: { label: string; name: string; value?: LocalizedText; rows?: number }) {
  return (
    <div className="grid gap-3 rounded-lg border border-ink/10 p-4">
      <p className="text-sm font-extrabold text-ink">{label}</p>
      <div className="grid gap-3 md:grid-cols-3">
        {locales.map((locale) => (
          <TextArea key={locale} label={locale.toUpperCase()} name={`${name}.${locale}`} defaultValue={value?.[locale] || ""} rows={rows} />
        ))}
      </div>
    </div>
  );
}
