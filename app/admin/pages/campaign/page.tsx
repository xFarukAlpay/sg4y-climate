import { AdminPageContentForm } from "@/components/AdminPageContentForm";
import { AdminShell } from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { getPageContent } from "@/lib/data";

export default async function AdminCampaignPage() {
  await requireAdmin();
  const page = await getPageContent("campaign");

  return (
    <AdminShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-extrabold text-ink">Kampanya</h1>
        <AdminPageContentForm pageKey="campaign" page={page} />
      </div>
    </AdminShell>
  );
}
