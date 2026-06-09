import Image from "next/image";
import Link from "next/link";
import { deletePostAction } from "@/app/actions";
import { AdminShell } from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { getAllPosts } from "@/lib/data";

export default async function AdminBlogPage() {
  await requireAdmin();
  const posts = await getAllPosts();

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-extrabold text-ink">Blog Yazıları</h1>
          <Link className="rounded-full bg-basin px-5 py-3 font-extrabold text-white" href="/admin/blog/new">
            Yeni Yazı
          </Link>
        </div>
        <div className="mt-6 grid gap-4">
          {posts.map((post) => (
            <div key={post._id} className="grid gap-4 rounded-lg bg-white p-4 shadow-sm ring-1 ring-ink/10 md:grid-cols-[120px_1fr_auto]">
              <div className="relative aspect-[16/10] min-h-28 overflow-hidden rounded-md md:aspect-auto">
                <Image src={post.image || "/assets/gallery/DSC09507.JPG"} alt="" fill className="object-cover" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase text-sky">{post.isPublished ? "Yayında" : "Pasif"}</p>
                <h2 className="mt-1 text-xl font-extrabold text-ink">{post.title?.tr || post.title?.en}</h2>
                <p className="mt-2 text-sm text-ink/60">{post.excerpt?.tr}</p>
              </div>
              <div className="flex items-center gap-2">
                <Link className="rounded-md bg-sky/10 px-3 py-2 text-sm font-bold text-basin" href={`/admin/blog/${post._id}`}>
                  Düzenle
                </Link>
                <form action={deletePostAction}>
                  <input type="hidden" name="id" value={String(post._id)} />
                  <button className="rounded-md bg-amber/15 px-3 py-2 text-sm font-bold text-ink">Sil</button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
