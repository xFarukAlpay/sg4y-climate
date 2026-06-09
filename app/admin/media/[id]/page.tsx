import { notFound } from "next/navigation";
import { AdminManagedContentForm } from "@/components/AdminManagedContentForm";
import { AdminShell } from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { mediaTypes } from "@/lib/managed-content";
import { getManagedContentItem } from "@/lib/data";

export default async function EditMediaPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const item = await getManagedContentItem(id);
  if (!item || !mediaTypes.includes(item.type as (typeof mediaTypes)[number])) notFound();

  return (
    <AdminShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-extrabold text-ink">Medya İçeriğini Düzenle</h1>
        <AdminManagedContentForm area="media" item={item} />
      </div>
    </AdminShell>
  );
}
