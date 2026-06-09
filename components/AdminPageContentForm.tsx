import { savePageContentAction } from "@/app/actions";
import { ImageInput, LocalizedArea, LocalizedInput } from "@/components/AdminFields";
import { PageContentKey } from "@/lib/managed-content";
import { PageContentView } from "@/lib/types";

const labels: Record<PageContentKey, string> = {
  campaign: "Kampanya",
  "policy-results": "Politika ve Sonuçlar"
};

const contentLabels: Record<PageContentKey, string> = {
  campaign: "İçerik",
  "policy-results": "Bölümler: anchor | başlık, alt satırlara içerik; bölümleri boş satırla ayırın"
};

export function AdminPageContentForm({ pageKey, page }: { pageKey: PageContentKey; page?: PageContentView | null }) {
  return (
    <form action={savePageContentAction} className="mt-6 grid gap-5 rounded-lg bg-white p-6 shadow-sm ring-1 ring-ink/10">
      <input type="hidden" name="key" value={pageKey} />
      <div className="rounded-lg border border-amber/30 bg-amber/10 p-4 text-sm leading-6 text-ink/75">
        <strong className="text-ink">{labels[pageKey]}</strong> public tarafta varsayılan olarak gizlidir. Yayında kutusu işaretlenirse direkt URL görünür olur; ana menüye yine otomatik eklenmez.
      </div>
      <LocalizedInput label="Başlık" name="title" value={page?.title} />
      <LocalizedInput label="Slug" name="slug" value={page?.slug} />
      <LocalizedArea label="Özet" name="excerpt" value={page?.excerpt} />
      <LocalizedArea label={contentLabels[pageKey]} name="content" value={page?.content} rows={10} />
      <ImageInput label="Kapak görsel yolu" name="image" defaultValue={page?.image || ""} />
      <label className="flex items-center gap-3 text-sm font-bold text-ink">
        <input type="checkbox" name="isPublished" defaultChecked={page?.isPublished ?? false} className="h-5 w-5" />
        Yayında
      </label>
      <button className="w-fit rounded-full bg-basin px-6 py-3 font-extrabold text-white">Kaydet</button>
    </form>
  );
}
