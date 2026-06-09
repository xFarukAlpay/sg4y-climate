import Link from "next/link";
import { saveHomeAction } from "@/app/actions";
import { AdminShell } from "@/components/AdminShell";
import { ImageListInput, LocalizedArea, LocalizedInput } from "@/components/AdminFields";
import { getAllPosts, getHomeContent, getManagedContent } from "@/lib/data";
import { defaultHomeGalleryImages } from "@/lib/home-gallery";
import { requireAdmin } from "@/lib/auth";

export default async function AdminHomePage() {
  await requireAdmin();
  const [home, resources, mediaItems, posts] = await Promise.all([
    getHomeContent(),
    getManagedContent("resources"),
    getManagedContent("media"),
    getAllPosts()
  ]);
  const homeGalleryImages = home.galleryImages?.length ? home.galleryImages : defaultHomeGalleryImages;

  const modules = [
    {
      title: "Ana Sayfa İçeriği",
      description: "Hero, proje tanıtımı, ana galeri ve iletişim çağrısı alanlarını düzenleyin.",
      href: "#ana-sayfa-icerigi"
    },
    {
      title: "Genel Site Ayarları",
      description: "Kaynaklar, medya, blog, iletişim ve footer metinlerini yönetin.",
      href: "/admin/site"
    },
    {
      title: "Proje Yönetimi",
      description: "Proje sayfası, hedefler, zaman çizelgesi, sayaçlar ve ana sayfa akışlarını düzenleyin.",
      href: "/admin/project"
    },
    {
      title: "Partner Yönetimi",
      description: "Partner logoları, kurum bilgileri, adresler ve harita koordinatlarını yönetin.",
      href: "/admin/partners"
    },
    {
      title: "Kaynaklar",
      description: "Yayın, rapor, web sayfası ve faydalı bağlantıları yönetin.",
      count: resources.length,
      href: "/admin/resources",
      action: "/admin/resources/new"
    },
    {
      title: "Medya ve Güncellemeler",
      description: "Haber, etkinlik, galeri ve bülten içeriklerini ekleyin.",
      count: mediaItems.length,
      href: "/admin/media",
      action: "/admin/media/new"
    },
    {
      title: "Blog Yazıları",
      description: "Saha notları ve proje duyuruları için blog içeriklerini yönetin.",
      count: posts.length,
      href: "/admin/blog",
      action: "/admin/blog/new"
    },
    {
      title: "Kampanya",
      description: "Kampanya sayfasının çok dilli metinlerini ve kapak görselini düzenleyin.",
      href: "/admin/pages/campaign"
    },
    {
      title: "Politika ve Sonuçlar",
      description: "Politika çıktıları ve sonuç sayfası içeriklerini yönetin.",
      href: "/admin/pages/policy-results"
    },
    {
      title: "İletişim Ayarları",
      description: "Adres, e-posta, telefon ve sosyal medya bağlantılarını güncelleyin.",
      href: "/admin/contact"
    },
    {
      title: "Bülten Aboneleri",
      description: "Bültene kayıt olan kullanıcıları ve tercih ettikleri dili görüntüleyin.",
      href: "/admin/newsletter"
    },
    {
      title: "Gelen Mesajlar",
      description: "İletişim formundan gelen başvuruları ve kurum bilgilerini takip edin.",
      href: "/admin/messages"
    }
  ];

  return (
    <AdminShell>
      <div className="mx-auto grid max-w-6xl gap-8">
        <section className="rounded-lg bg-basin p-6 text-white shadow-sm">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-leaf">SG4Y Yönetim Paneli</p>
          <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">Tüm site içeriğini buradan yönetin</h1>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-white/72">
                Ana sayfa, kaynaklar, medya, kampanya, politika çıktıları, blog, iletişim, bülten aboneleri ve mesajlar için hızlı yönetim alanı.
              </p>
            </div>
            <Link href="/tr" className="w-fit shrink-0 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-basin transition hover:bg-leaf hover:text-ink">
              Siteyi Görüntüle
            </Link>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {modules.map((module) => (
            <article key={module.title} className="grid gap-4 rounded-lg bg-white p-5 shadow-sm ring-1 ring-ink/10">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-xl font-extrabold text-ink">{module.title}</h2>
                  {"count" in module ? <span className="rounded-full bg-sky/10 px-3 py-1 text-xs font-extrabold text-basin">{module.count} kayıt</span> : null}
                </div>
                <p className="mt-3 text-sm leading-6 text-ink/60">{module.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={module.href} className="rounded-md bg-basin px-4 py-2 text-sm font-extrabold text-white">
                  Yönet
                </Link>
                {module.action ? (
                  <Link href={module.action} className="rounded-md bg-sky/10 px-4 py-2 text-sm font-extrabold text-basin">
                    Yeni Ekle
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </section>

        <section id="ana-sayfa-icerigi" className="scroll-mt-8">
          <h2 className="text-3xl font-extrabold text-ink">Ana Sayfa İçeriği</h2>
          <p className="mt-2 text-sm leading-6 text-ink/60">Hero metinleri, proje tanıtımı, partner alanı, ana galeri ve iletişim çağrısı bu bölümden güncellenir.</p>
          <form action={saveHomeAction} className="mt-6 grid gap-5 rounded-lg bg-white p-6 shadow-sm ring-1 ring-ink/10">
            <LocalizedInput label="Hero üst metin" name="heroEyebrow" value={home.heroEyebrow} />
            <LocalizedArea label="Hero başlık" name="heroTitle" value={home.heroTitle} rows={3} />
            <LocalizedArea label="Hero açıklama" name="heroSubtitle" value={home.heroSubtitle} />
            <LocalizedArea label="Proje tanıtım başlığı" name="projectIntroTitle" value={home.projectIntroTitle} rows={3} />
            <LocalizedArea label="Proje tanıtım metni" name="projectIntroBody" value={home.projectIntroBody} rows={6} />
            <LocalizedArea label="Etki/partner metni" name="impactTitle" value={home.impactTitle} />
            <ImageListInput
              label="Ana sayfa galeri görselleri"
              name="galleryImages"
              uploadName="galleryImageUploads"
              defaultValue={homeGalleryImages.join("\n")}
              previewImages={homeGalleryImages}
              helper="Bu listedeki yollar ana sayfada görünen galeriyi belirler. Görseli değiştirmek için ilgili satırı düzenleyin, silmek için satırı kaldırın veya cihazdan yeni görsel seçip kaydedin."
            />
            <LocalizedInput label="İletişim CTA başlığı" name="contactCtaTitle" value={home.contactCtaTitle} />
            <LocalizedArea label="İletişim CTA metni" name="contactCtaBody" value={home.contactCtaBody} />
            <button className="w-fit rounded-full bg-basin px-6 py-3 font-extrabold text-white">Kaydet</button>
          </form>
        </section>
      </div>
    </AdminShell>
  );
}
