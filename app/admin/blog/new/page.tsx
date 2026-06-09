import { AdminShell } from "@/components/AdminShell";
import { AdminPostForm } from "@/components/AdminPostForm";
import { requireAdmin } from "@/lib/auth";

export default async function NewPostPage() {
  await requireAdmin();

  return (
    <AdminShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-extrabold text-ink">Yeni Blog Yazısı</h1>
        <AdminPostForm />
      </div>
    </AdminShell>
  );
}
