import { notFound } from "next/navigation";
import { AdminShell } from "@/components/AdminShell";
import { AdminPostForm } from "@/components/AdminPostForm";
import { requireAdmin } from "@/lib/auth";
import { connectMongo } from "@/lib/mongodb";
import { PostView } from "@/lib/types";
import { Post } from "@/models/Post";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  await connectMongo();
  const post = JSON.parse(JSON.stringify(await Post.findById(id).lean())) as PostView | null;
  if (!post) notFound();

  return (
    <AdminShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-extrabold text-ink">Blog Yazısı Düzenle</h1>
        <AdminPostForm post={post} />
      </div>
    </AdminShell>
  );
}
