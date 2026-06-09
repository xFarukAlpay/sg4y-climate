import { AdminManagedContentForm } from "@/components/AdminManagedContentForm";
import { AdminShell } from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";

export default async function NewMediaPage() {
  await requireAdmin();

  return (
    <AdminShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-extrabold text-ink">Yeni Medya İçeriği</h1>
        <AdminManagedContentForm area="media" />
      </div>
    </AdminShell>
  );
}
