import { saveSiteSettingsAction } from "@/app/actions";
import { AdminFieldsGroup, ImageInput, LocalizedArea, LocalizedInput, TextInput } from "@/components/AdminFields";
import { AdminShell } from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { getSiteSettings } from "@/lib/data";

export default async function AdminSiteSettingsPage() {
  await requireAdmin();
  const site = await getSiteSettings();

  return (
    <AdminShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-extrabold text-ink">Genel Site Ayarları</h1>
        <p className="mt-2 text-sm leading-6 text-ink/60">Kaynaklar, medya, blog, iletişim ve footer metinleri ile genel görsel yolları buradan yönetilir.</p>
        <form action={saveSiteSettingsAction} className="mt-6 grid gap-5 rounded-lg bg-white p-6 shadow-sm ring-1 ring-ink/10">
          <AdminFieldsGroup title="Genel Görseller">
            <ImageInput label="Header logo yolu" name="headerLogo" uploadName="headerLogoUpload" defaultValue={site.headerLogo} />
            <TextInput label="Hero video yolu" name="heroVideo" defaultValue={site.heroVideo} />
            <ImageInput label="Hero poster görseli" name="heroPoster" uploadName="heroPosterUpload" defaultValue={site.heroPoster} />
          </AdminFieldsGroup>

          <AdminFieldsGroup title="Kaynaklar Sayfası">
            <LocalizedInput label="Başlık" name="resourcesTitle" value={site.resourcesTitle} />
            <LocalizedArea label="Açıklama" name="resourcesBody" value={site.resourcesBody} />
            <LocalizedInput label="Boş kategori metni" name="resourcesEmpty" value={site.resourcesEmpty} />
          </AdminFieldsGroup>

          <AdminFieldsGroup title="Medya ve Güncellemeler Sayfası">
            <LocalizedInput label="Başlık" name="mediaTitle" value={site.mediaTitle} />
            <LocalizedArea label="Açıklama" name="mediaBody" value={site.mediaBody} />
            <LocalizedInput label="Boş kategori metni" name="mediaEmpty" value={site.mediaEmpty} />
            <LocalizedInput label="Galeri açma etiketi" name="mediaGalleryOpenLabel" value={site.mediaGalleryOpenLabel} />
            <LocalizedInput label="Fotoğraflar etiketi" name="mediaPhotosLabel" value={site.mediaPhotosLabel} />
            <LocalizedInput label="Videolar etiketi" name="mediaVideosLabel" value={site.mediaVideosLabel} />
          </AdminFieldsGroup>

          <AdminFieldsGroup title="Ortaklık Sayfası">
            <LocalizedInput label="Başlık" name="partnershipTitle" value={site.partnershipTitle} />
            <LocalizedArea label="Açıklama" name="partnershipBody" value={site.partnershipBody} />
            <LocalizedInput label="Proje ortakları başlığı" name="partnershipPartnersTitle" value={site.partnershipPartnersTitle} />
            <LocalizedInput label="Proje ekibi başlığı" name="partnershipTeamTitle" value={site.partnershipTeamTitle} />
            <LocalizedArea label="Proje ekibi açıklaması" name="partnershipTeamBody" value={site.partnershipTeamBody} />
            <LocalizedArea
              label="Proje ekibi listesi: partner adı, alt satırlara kişi/rol/e-posta; partnerleri boş satırla ayırın"
              name="projectTeamText"
              value={site.projectTeamText}
              rows={10}
            />
            <LocalizedInput label="Program görünürlüğü başlığı" name="partnershipProgrammeTitle" value={site.partnershipProgrammeTitle} />
          </AdminFieldsGroup>

          <AdminFieldsGroup title="Bülten Alanı">
            <LocalizedInput label="Üst metin" name="newsletterEyebrow" value={site.newsletterEyebrow} />
            <LocalizedInput label="Başlık" name="newsletterTitle" value={site.newsletterTitle} />
            <LocalizedArea label="Açıklama" name="newsletterBody" value={site.newsletterBody} />
            <LocalizedInput label="Başarılı kayıt mesajı" name="newsletterSent" value={site.newsletterSent} />
            <LocalizedInput label="Hata mesajı" name="newsletterError" value={site.newsletterError} />
          </AdminFieldsGroup>

          <AdminFieldsGroup title="Partner Adres Haritası">
            <LocalizedInput label="Üst metin" name="partnerAddressesEyebrow" value={site.partnerAddressesEyebrow} />
            <LocalizedInput label="Başlık" name="partnerAddressesTitle" value={site.partnerAddressesTitle} />
            <LocalizedArea label="Açıklama" name="partnerAddressesBody" value={site.partnerAddressesBody} />
            <LocalizedInput label="Koordinat etiketi" name="partnerCoordinatesLabel" value={site.partnerCoordinatesLabel} />
            <LocalizedInput label="Web sitesi etiketi" name="partnerHomepageLabel" value={site.partnerHomepageLabel} />
            <LocalizedInput label="Harita büyüt erişilebilirlik metni" name="mapZoomInLabel" value={site.mapZoomInLabel} />
            <LocalizedInput label="Harita küçült erişilebilirlik metni" name="mapZoomOutLabel" value={site.mapZoomOutLabel} />
          </AdminFieldsGroup>

          <AdminFieldsGroup title="Blog Sayfası">
            <LocalizedInput label="Üst metin" name="blogEyebrow" value={site.blogEyebrow} />
            <LocalizedInput label="Başlık" name="blogTitle" value={site.blogTitle} />
            <LocalizedArea label="Açıklama" name="blogBody" value={site.blogBody} />
            <LocalizedInput label="Öne çıkan kayıt etiketi" name="blogFeatured" value={site.blogFeatured} />
            <LocalizedInput label="Yayın indeksi etiketi" name="blogIndex" value={site.blogIndex} />
            <LocalizedArea label="Filtre etiketleri, satır satır" name="blogFiltersText" value={site.blogFiltersText} rows={4} />
          </AdminFieldsGroup>

          <AdminFieldsGroup title="İletişim Sayfası">
            <LocalizedInput label="Üst metin" name="contactEyebrow" value={site.contactEyebrow} />
            <LocalizedInput label="Başarılı mesaj metni" name="contactSent" value={site.contactSent} />
            <LocalizedInput label="Hata mesajı" name="contactError" value={site.contactError} />
            <LocalizedInput label="İletişim akışı başlığı" name="contactResponse" value={site.contactResponse} />
            <LocalizedArea label="İletişim adımları, satır satır" name="contactStepsText" value={site.contactStepsText} rows={4} />
          </AdminFieldsGroup>

          <AdminFieldsGroup title="Footer">
            <LocalizedInput label="Footer proje başlığı" name="footerProjectTitle" value={site.footerProjectTitle} />
            <LocalizedInput label="Footer menü başlığı" name="footerMenuTitle" value={site.footerMenuTitle} />
            <LocalizedArea label="Telif hakkı metni" name="footerCopyright" value={site.footerCopyright} />
          </AdminFieldsGroup>

          <button className="w-fit rounded-full bg-basin px-6 py-3 font-extrabold text-white">Kaydet</button>
        </form>
      </div>
    </AdminShell>
  );
}
