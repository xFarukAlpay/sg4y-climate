import { notFound } from "next/navigation";

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  await params;
  notFound();
}
