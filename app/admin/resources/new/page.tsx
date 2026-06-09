import { AdminManagedContentForm } from "@/components/AdminManagedContentForm";
import { AdminShell } from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";

export default async function NewResourcePage() {
  await requireAdmin();

  return (
    <AdminShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-extrabold text-ink">Yeni Kaynak İçeriği</h1>
        <AdminManagedContentForm area="resources" />
      </div>
    </AdminShell>
  );
}
