import { savePostAction } from "@/app/actions";
import { ImageInput, LocalizedArea, LocalizedInput, TextInput } from "@/components/AdminFields";
import { PostView } from "@/lib/types";

export function AdminPostForm({ post }: { post?: PostView }) {
  const date = post?.publishedAt ? new Date(post.publishedAt).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);

  return (
    <form action={savePostAction} className="mt-6 grid gap-5 rounded-lg bg-white p-6 shadow-sm ring-1 ring-ink/10">
      {post?._id ? <input type="hidden" name="id" value={String(post._id)} /> : null}
      <LocalizedInput label="Başlık" name="title" value={post?.title} />
      <LocalizedInput label="Slug" name="slug" value={post?.slug} />
      <LocalizedArea label="Özet" name="excerpt" value={post?.excerpt} />
      <LocalizedArea label="İçerik" name="content" value={post?.content} rows={10} />
      <LocalizedInput label="SEO Başlık" name="seoTitle" value={post?.seoTitle} />
      <LocalizedArea label="SEO Açıklama" name="seoDescription" value={post?.seoDescription} />
      <div className="grid gap-4 md:grid-cols-2">
        <ImageInput label="Kapak görsel yolu" name="image" defaultValue={post?.image || "/assets/gallery/DSC09507.JPG"} />
        <TextInput label="Kategori" name="category" defaultValue={post?.category || "News"} />
        <TextInput label="Etiketler, virgülle" name="tags" defaultValue={(post?.tags || []).join(", ")} />
        <TextInput label="Yayın tarihi" name="publishedAt" defaultValue={date} />
      </div>
      <label className="flex items-center gap-3 text-sm font-bold text-ink">
        <input type="checkbox" name="isPublished" defaultChecked={post?.isPublished ?? true} className="h-5 w-5" />
        Yayında
      </label>
      <button className="w-fit rounded-full bg-basin px-6 py-3 font-extrabold text-white">Kaydet</button>
    </form>
  );
}
