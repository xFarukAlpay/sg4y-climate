import { notFound } from "next/navigation";
import { AdminManagedContentForm } from "@/components/AdminManagedContentForm";
import { AdminShell } from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { resourceTypes } from "@/lib/managed-content";
import { getManagedContentItem } from "@/lib/data";

export default async function EditResourcePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const item = await getManagedContentItem(id);
  if (!item || !resourceTypes.includes(item.type as (typeof resourceTypes)[number])) notFound();

  return (
    <AdminShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-extrabold text-ink">Kaynak İçeriğini Düzenle</h1>
        <AdminManagedContentForm area="resources" item={item} />
      </div>
    </AdminShell>
  );
}
