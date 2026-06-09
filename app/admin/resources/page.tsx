import Link from "next/link";
import { deleteManagedContentAction } from "@/app/actions";
import { AdminShell } from "@/components/AdminShell";
import { contentAreaConfig, managedTypeLabels } from "@/lib/managed-content";
import { requireAdmin } from "@/lib/auth";
import { getManagedContent } from "@/lib/data";

export default async function AdminResourcesPage() {
  await requireAdmin();
  const items = await getManagedContent("resources");

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-extrabold text-ink">Kaynaklar</h1>
          <Link className="rounded-full bg-basin px-5 py-3 font-extrabold text-white" href="/admin/resources/new">
            Yeni İçerik
          </Link>
        </div>
        <div className="mt-6 grid gap-4">
          {items.map((item) => (
            <article key={item._id} className="grid gap-4 rounded-lg bg-white p-4 shadow-sm ring-1 ring-ink/10 md:grid-cols-[1fr_auto]">
              <div>
                <p className="text-xs font-extrabold uppercase text-sky">
                  {managedTypeLabels[item.type as keyof typeof managedTypeLabels]?.tr || item.type} / {item.isPublished ? "Yayında" : "Pasif"}
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-ink">{item.title?.tr || item.title?.en}</h2>
                <p className="mt-2 text-sm text-ink/60">{item.excerpt?.tr}</p>
              </div>
              <div className="flex items-center gap-2">
                <Link className="rounded-md bg-sky/10 px-3 py-2 text-sm font-bold text-basin" href={`/admin/resources/${item._id}`}>
                  Düzenle
                </Link>
                <form action={deleteManagedContentAction}>
                  <input type="hidden" name="id" value={String(item._id)} />
                  <input type="hidden" name="type" value={item.type} />
                  <button className="rounded-md bg-amber/15 px-3 py-2 text-sm font-bold text-ink">Sil</button>
                </form>
              </div>
            </article>
          ))}
          {!items.length ? <p className="rounded-lg bg-white p-6 text-sm text-ink/60 ring-1 ring-ink/10">{contentAreaConfig.resources.adminTitle} için henüz içerik yok.</p> : null}
        </div>
      </div>
    </AdminShell>
  );
}
