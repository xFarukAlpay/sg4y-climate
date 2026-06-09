import { AdminShell } from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { connectMongo } from "@/lib/mongodb";
import { ContactMessageView } from "@/lib/types";
import { ContactMessage } from "@/models/ContactMessage";

export default async function MessagesPage() {
  await requireAdmin();
  await connectMongo();
  const messages = JSON.parse(JSON.stringify(await ContactMessage.find().sort({ createdAt: -1 }).lean())) as ContactMessageView[];

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-extrabold text-ink">Gelen Mesajlar</h1>
        <div className="mt-6 grid gap-4">
          {messages.map((message) => (
            <article key={message._id} className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-ink/10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-extrabold text-ink">{message.name}</h2>
                <p className="text-xs font-bold text-ink/50">{new Date(message.createdAt).toLocaleString("tr-TR")}</p>
              </div>
              <p className="mt-1 text-sm text-basin">{message.email}</p>
              <p className="mt-1 text-sm text-ink/60">{message.phone} {message.institution ? `• ${message.institution}` : ""}</p>
              <p className="mt-4 whitespace-pre-line leading-7 text-ink/76">{message.message}</p>
            </article>
          ))}
          {!messages.length ? <p className="rounded-lg bg-white p-6 text-sm text-ink/60 ring-1 ring-ink/10">Henüz gelen mesaj yok.</p> : null}
        </div>
      </div>
    </AdminShell>
  );
}
