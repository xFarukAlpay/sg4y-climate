import { AdminPageContentForm } from "@/components/AdminPageContentForm";
import { AdminShell } from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { getPageContent } from "@/lib/data";

export default async function AdminPolicyResultsPage() {
  await requireAdmin();
  const page = await getPageContent("policy-results");

  return (
    <AdminShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-extrabold text-ink">Politika ve Sonuçlar</h1>
        <AdminPageContentForm pageKey="policy-results" page={page} />
      </div>
    </AdminShell>
  );
}
