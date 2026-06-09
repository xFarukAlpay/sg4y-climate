import { saveManagedContentAction } from "@/app/actions";
import { ImageInput, ImageListInput, LocalizedArea, LocalizedInput, TextInput } from "@/components/AdminFields";
import { ContentArea, contentAreaConfig, managedTypeLabels } from "@/lib/managed-content";
import { ManagedContentItemView } from "@/lib/types";

export function AdminManagedContentForm({ area, item }: { area: ContentArea; item?: ManagedContentItemView }) {
  const date = item?.publishedAt ? new Date(item.publishedAt).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);
  const types = contentAreaConfig[area].types;

  return (
    <form action={saveManagedContentAction} className="mt-6 grid gap-5 rounded-lg bg-white p-6 shadow-sm ring-1 ring-ink/10">
      {item?._id ? <input type="hidden" name="id" value={String(item._id)} /> : null}
      <label className="grid gap-2 text-sm font-bold text-ink">
        İçerik tipi
        <select name="type" defaultValue={item?.type || types[0]} className="rounded-md border border-ink/15 px-3 py-2 font-normal outline-none focus:border-sky">
          {types.map((type) => (
            <option key={type} value={type}>
              {managedTypeLabels[type].tr}
            </option>
          ))}
        </select>
      </label>
      <LocalizedInput label="Başlık" name="title" value={item?.title} />
      <LocalizedInput label="Slug" name="slug" value={item?.slug} />
      <LocalizedArea label="Özet" name="excerpt" value={item?.excerpt} />
      <LocalizedArea label="İçerik" name="content" value={item?.content} rows={8} />
      <div className="grid gap-4 md:grid-cols-2">
        <TextInput label="Dış bağlantı URL" name="url" defaultValue={item?.url || ""} />
        <TextInput label="Dosya URL" name="fileUrl" defaultValue={item?.fileUrl || ""} />
        <ImageInput label="Görsel yolu" name="image" defaultValue={item?.image || ""} />
        <TextInput label="Yayın tarihi" name="publishedAt" defaultValue={date} />
      </div>
      <ImageListInput label="Galeri görselleri, satır satır veya virgülle" name="galleryImages" uploadName="galleryImageUploads" defaultValue={(item?.galleryImages || []).join("\n")} rows={4} />
      <label className="flex items-center gap-3 text-sm font-bold text-ink">
        <input type="checkbox" name="isPublished" defaultChecked={item?.isPublished ?? true} className="h-5 w-5" />
        Yayında
      </label>
      <button className="w-fit rounded-full bg-basin px-6 py-3 font-extrabold text-white">Kaydet</button>
    </form>
  );
}
