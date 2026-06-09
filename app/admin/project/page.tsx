import { saveProjectSettingsAction } from "@/app/actions";
import { AdminFieldsGroup, LocalizedArea, LocalizedInput } from "@/components/AdminFields";
import { AdminShell } from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { getProjectSettings } from "@/lib/data";

export default async function AdminProjectSettingsPage() {
  await requireAdmin();
  const project = await getProjectSettings();

  return (
    <AdminShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-extrabold text-ink">Proje Yönetimi</h1>
        <p className="mt-2 text-sm leading-6 text-ink/60">Proje sayfası, ana sayfa manifesto/akış alanları, sayaçlar, hedefler ve zaman çizelgesi buradan yönetilir.</p>
        <form action={saveProjectSettingsAction} className="mt-6 grid gap-5 rounded-lg bg-white p-6 shadow-sm ring-1 ring-ink/10">
          <AdminFieldsGroup title="Proje Sayfası">
            <LocalizedInput label="Genel bakış başlığı" name="overviewTitle" value={project.overviewTitle} />
            <LocalizedArea label="Genel bakış metni" name="overviewBody" value={project.overviewBody} />
            <LocalizedInput label="Hedefler başlığı" name="objectivesTitle" value={project.objectivesTitle} />
            <LocalizedArea label="Hedefler, satır satır" name="objectivesText" value={project.objectivesText} rows={5} />
            <LocalizedInput label="Zaman çizelgesi başlığı" name="timelineTitle" value={project.timelineTitle} />
            <LocalizedArea label="Zaman çizelgesi: dönem | başlık | iş paketleri" name="timelineText" value={project.timelineText} rows={6} />
            <LocalizedInput label="Program bilgisi başlığı" name="programmeTitle" value={project.programmeTitle} />
            <LocalizedArea label="Program bilgisi metni" name="programmeBody" value={project.programmeBody} />
            <LocalizedArea label="Fonlama/eş finansman metni" name="fundingText" value={project.fundingText} />
            <LocalizedArea label="Sayaçlar: değer | etiket" name="metricsText" value={project.metricsText} rows={4} />
            <LocalizedArea label="Zaman çizelgesi sinyalleri, satır satır" name="timelineSignalsText" value={project.timelineSignalsText} rows={4} />
          </AdminFieldsGroup>

          <AdminFieldsGroup title="Ana Sayfa Akış Alanları">
            <LocalizedArea label="Hedef kitle etiketleri, satır satır" name="audienceText" value={project.audienceText} rows={4} />
            <LocalizedArea label="Kayan gündem etiketleri, satır satır" name="climateCurrentsText" value={project.climateCurrentsText} rows={4} />
            <LocalizedInput label="İklim sinyali üst metni" name="climateSignalEyebrow" value={project.climateSignalEyebrow} />
            <LocalizedArea label="İklim sinyali açıklaması" name="climateSignalBody" value={project.climateSignalBody} />
            <LocalizedArea label="İklim sinyali etiketleri, satır satır" name="climateSignalTagsText" value={project.climateSignalTagsText} rows={4} />
            <LocalizedArea label="İklim sinyali özet metni" name="climateSignalSummary" value={project.climateSignalSummary} />
            <LocalizedArea label="İklim sinyali animasyon metinleri, satır satır" name="climateSignalCycleText" value={project.climateSignalCycleText} rows={4} />
            <LocalizedInput label="Manifesto başlığı" name="manifesto" value={project.manifesto} />
            <LocalizedArea label="Manifesto giriş metni" name="manifestoLead" value={project.manifestoLead} />
            <LocalizedArea label="Manifesto açıklaması" name="manifestoBody" value={project.manifestoBody} />
            <LocalizedArea label="Manifesto maddeleri, satır satır" name="manifestoPointsText" value={project.manifestoPointsText} rows={4} />
            <LocalizedInput label="Çalışma modeli başlığı" name="processTitle" value={project.processTitle} />
            <LocalizedArea label="Çalışma modeli: başlık | metin" name="processText" value={project.processText} rows={5} />
            <LocalizedArea label="Partner alanı açıklaması" name="partnersBody" value={project.partnersBody} />
            <LocalizedInput label="Galeri başlığı" name="galleryTitle" value={project.galleryTitle} />
            <LocalizedArea label="Galeri açıklaması" name="galleryBody" value={project.galleryBody} />
            <LocalizedInput label="Blog alanı başlığı" name="blogTitle" value={project.blogTitle} />
          </AdminFieldsGroup>

          <button className="w-fit rounded-full bg-basin px-6 py-3 font-extrabold text-white">Kaydet</button>
        </form>
      </div>
    </AdminShell>
  );
}
