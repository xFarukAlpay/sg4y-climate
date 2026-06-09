import Link from "next/link";
import { logoutAction } from "@/app/actions";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const navItems = [
    { href: "/admin", label: "Yönetim Merkezi" },
    { href: "/admin/site", label: "Genel Site Ayarları" },
    { href: "/admin/project", label: "Proje Yönetimi" },
    { href: "/admin/partners", label: "Partner Yönetimi" },
    { href: "/admin/resources", label: "Kaynaklar" },
    { href: "/admin/media", label: "Medya ve Güncellemeler" },
    { href: "/admin/pages/campaign", label: "Kampanya" },
    { href: "/admin/pages/policy-results", label: "Politika ve Sonuçlar" },
    { href: "/admin/blog", label: "Blog Yazıları" },
    { href: "/admin/contact", label: "İletişim Ayarları" },
    { href: "/admin/newsletter", label: "Bülten Aboneleri" },
    { href: "/admin/messages", label: "Gelen Mesajlar" }
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-ink/10 bg-white p-6 md:block">
        <Link href="/admin" className="text-xl font-extrabold text-basin">
          SG4Y Yönetim
        </Link>
        <p className="mt-2 text-xs font-bold leading-5 text-ink/45">Site içeriği, yayınlar, medya, bülten ve mesaj yönetimi</p>
        <nav className="mt-8 grid gap-2 text-sm font-bold text-ink/70">
          {navItems.map((item) => (
            <Link key={item.href} className="rounded-md px-3 py-2 hover:bg-sky/10" href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-6 left-6 right-6 grid gap-2">
          <Link href="/tr" className="rounded-md bg-sky/10 px-4 py-2 text-center text-sm font-bold text-basin">
            Siteyi Görüntüle
          </Link>
          <form action={logoutAction}>
            <button className="w-full rounded-md bg-ink px-4 py-2 text-sm font-bold text-white">Çıkış</button>
          </form>
        </div>
      </aside>
      <div className="border-b border-ink/10 bg-white px-4 py-4 md:hidden">
        <Link href="/admin" className="text-lg font-extrabold text-basin">
          SG4Y Yönetim
        </Link>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
          {navItems.map((item) => (
            <Link key={item.href} className="shrink-0 rounded-md bg-sky/10 px-3 py-2 text-xs font-bold text-ink" href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <Link href="/tr" className="mt-3 inline-flex rounded-md bg-sky/10 px-3 py-2 text-xs font-bold text-basin">
          Siteyi Görüntüle
        </Link>
      </div>
      <main className="px-4 py-6 md:ml-64 md:px-8">{children}</main>
    </div>
  );
}
