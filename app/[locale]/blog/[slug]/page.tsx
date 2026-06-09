import { notFound } from "next/navigation";

export default async function PostDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  await params;
  notFound();
}
