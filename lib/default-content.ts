import { ContactSettings, HomeContent, ManagedContentItemView, PageContentView } from "@/lib/types";

export const defaultHomeContent: HomeContent = {
  heroEyebrow: {
    tr: "EU Interreg NEXT Black Sea Basin Programı",
    en: "EU Interreg NEXT Black Sea Basin Programme",
    ro: "Programul EU Interreg NEXT Black Sea Basin"
  },
  heroTitle: {
    tr: "İklim Eyleminde Gençlik Katılımı için Akıllı Yönetişim",
    en: "Smart Governance for Youth Involvement in Climate Action",
    ro: "SG4Y-CLIMATE: Proiectul „Guvernanță inteligentă pentru implicarea tinerilor în acțiuni climatice”"
  },
  heroSubtitle: {
    tr: "SG4Y-CLIMATE, gençleri, belediyeleri, STK'ları ve akademiyi iklim eylemi için ortak karar alma zemini etrafında buluşturur.",
    en: "SG4Y-CLIMATE brings young people, municipalities, NGOs and academia together around smarter participation in climate action.",
    ro: "SG4Y-CLIMATE conectează tinerii, municipalitățile, ONG-urile și mediul academic pentru participare climatică inteligentă."
  },
  projectIntroTitle: {
    tr: "Genç katılımını iklim yönetişiminin merkezine taşıyoruz",
    en: "Putting youth participation at the centre of climate governance",
    ro: "Punem participarea tinerilor în centrul guvernanței climatice"
  },
  projectIntroBody: {
    tr: "SG4Y-CLIMATE projesi, Karadeniz bölgesindeki ülkeler arasında iş birliğini güçlendirmek için tasarlanan bir Avrupa Birliği girişimi olan Interreg VI-B NEXT Karadeniz Havzası Programı kapsamında uygulanır. Program; İstanbul Nişantaşı Üniversitesi, ALDA Moldova, Galați Belediyesi ve Tekirdağ Büyükşehir Belediyesi ortaklığında, 18 ay içinde ortak sorunlara yanıt veren sınır ötesi iş birlikleriyle güven, dayanıklılık ve iş birliğini geliştirmeye odaklanır.",
    en: "The SG4Y-CLIMATE project is implemented under the Interreg VI-B NEXT Black Sea Basin Programme, a European Union initiative designed to strengthen cooperation among countries in the Black Sea region. The programme focuses on fostering trust, resilience, and collaboration through cross-border partnerships of Istanbul Nisantasi University, ALDA Moldova, Galati Municipality, and Tekirdag Metropolitan Municipality that address shared challenges within 18 months.",
    ro: "Proiectul SG4Y-CLIMATE este implementat în cadrul Programului Interreg VI-B NEXT Black Sea Basin, o inițiativă a Uniunii Europene concepută pentru a consolida cooperarea între țările din regiunea Mării Negre. Programul se concentrează pe dezvoltarea încrederii, rezilienței și colaborării prin parteneriate transfrontaliere între Istanbul Nişantaşı University, ALDA Moldova, Municipiul Galați și Tekirdağ Metropolitan Municipality, care abordează provocări comune în 18 luni."
  },
  impactTitle: {
    tr: "Gençler, iklim örgütleri, belediyeler, STK'lar ve akademi için ortak bir platform",
    en: "A shared platform for youth, climate groups, municipalities, NGOs and academia",
    ro: "O platformă comună pentru tineri, organizații climatice, municipalități, ONG-uri și mediul academic"
  },
  galleryImages: [],
  contactCtaTitle: {
    tr: "Bize yazın",
    en: "Write to Us",
    ro: "Scrieți-ne"
  },
  contactCtaBody: {
    tr: "Sorularınız, iş birlikleri veya katılım fırsatları için proje ekibimizle iletişime geçebilirsiniz.",
    en: "For inquiries, collaborations, or opportunities to participate, feel free to contact our project team.",
    ro: "Pentru întrebări, colaborări sau oportunități de participare, puteți contacta echipa proiectului."
  }
};

const localized = (tr: string, en: string, ro: string) => ({ tr, en, ro });
const same = (value: string) => localized(value, value, value);

export const defaultManagedContent: ManagedContentItemView[] = [
  {
    type: "publication",
    title: localized("#ClimateOfChange kampanyacıları için Harekete Geçme Zamanı rehberi", "Time to Act - Guide for #ClimateOfChange Campaigners", "Ghidul E timpul să acționăm pentru campania #ClimateOfChange"),
    slug: localized("climateofchange-kampanyacilari-icin-harekete-gecme-zamani-rehberi", "time-to-act-guide-for-climateofchange-campaigners", "ghidul-e-timpul-sa-actionam-pentru-climateofchange"),
    excerpt: localized("İklim kampanyacılığı ve gençlik eylemi üzerine ALDA kaynağı.", "ALDA resource on climate campaigning and youth action.", "Resursă ALDA despre campanii climatice și acțiunea tinerilor."),
    content: same(""),
    url: "https://www.alda-europe.eu/resources/time-to-act-guide-for-climateofchange-campaigners/",
    galleryImages: [],
    isPublished: true
  },
  {
    type: "publication",
    title: localized("Avrupa için Bölgesel Gençlik Mutabakatı proje raporu", "Regional Youth Compact for Europe Project Report", "Raportul proiectului Regional Youth Compact for Europe"),
    slug: localized("avrupa-icin-bolgesel-genclik-mutabakati-proje-raporu", "regional-youth-compact-for-europe-project-report", "raportul-proiectului-regional-youth-compact-for-europe"),
    excerpt: localized("Avrupa'da bölgesel gençlik katılımı üzerine proje raporu.", "Project report on regional youth engagement in Europe.", "Raport de proiect despre implicarea regională a tinerilor în Europa."),
    content: same(""),
    url: "https://www.alda-europe.eu/resources/regional-youth-compact-for-europe-project-report/",
    galleryImages: [],
    isPublished: true
  },
  {
    type: "publication",
    title: localized("Yerel Demokrasi Ajansları - Barış ve katılım için kanıtlanmış bir model", "Local Democracy Agencies - A proven model for Peace and Participation", "Agențiile pentru democrație locală - un model dovedit pentru pace și participare"),
    slug: localized("yerel-demokrasi-ajanslari-baris-ve-katilim-icin-kanitlanmis-model", "local-democracy-agencies-a-proven-model-for-peace-and-participation", "agentiile-pentru-democratie-locala-model-pentru-pace-si-participare"),
    excerpt: localized("Yerel demokrasi, barış ve katılım üzerine ALDA yayını.", "ALDA publication on local democracy, peace and participation.", "Publicație ALDA despre democrație locală, pace și participare."),
    content: same(""),
    url: "https://www.alda-europe.eu/resources/local-democracy-agencies-a-proven-model-for-peace-and-participation/",
    galleryImages: [],
    isPublished: true
  },
  {
    type: "publication",
    title: localized("Daha yükseği hedeflemek: İklim eyleminde anlamlı gençlik katılımını güçlendirmek", "Aiming Higher: Elevating Meaningful Youth Engagement for Climate Action", "Țintind mai sus: consolidarea implicării semnificative a tinerilor în acțiuni climatice"),
    slug: localized("iklim-eyleminde-anlamli-genclik-katilimini-guclendirmek", "aiming-higher-elevating-meaningful-youth-engagement-for-climate-action", "consolidarea-implicarii-tinerilor-in-actiuni-climatice"),
    excerpt: localized("İklim eyleminde anlamlı gençlik katılımı üzerine UNDP yayını.", "UNDP publication on meaningful youth engagement for climate action.", "Publicație UNDP despre implicarea semnificativă a tinerilor în acțiuni climatice."),
    content: same(""),
    url: "https://www.undp.org/publications/aiming-higher-elevating-meaningful-youth-engagement-climate-action",
    galleryImages: [],
    isPublished: true
  },
  {
    type: "publication",
    title: localized("Adaletsiz iklim: iklim değişikliğinin kırsal yoksullar, kadınlar ve gençler üzerindeki etkilerini ölçmek", "The unjust climate: measuring the impacts of climate change on rural poor, women and youth", "Climatul nedrept: măsurarea impactului schimbărilor climatice asupra săracilor din mediul rural, femeilor și tinerilor"),
    slug: localized("adaletsiz-iklim", "the-unjust-climate", "climatul-nedrept"),
    excerpt: localized("İklim etkileri üzerine Birleşmiş Milletler dijital kütüphane kaynağı.", "United Nations digital library resource on climate impacts.", "Resursă din biblioteca digitală ONU despre impactul climatic."),
    content: same(""),
    url: "https://digitallibrary.un.org/record/4039849?ln=en&v=pdf",
    galleryImages: [],
    isPublished: true
  },
  {
    type: "publication",
    title: localized("Çocuklar ve gençlerle birlikte iklim ve çevre politikaları geliştirmek", "Making climate and environment policies for and with children and young people", "Elaborarea politicilor de climă și mediu pentru și împreună cu copiii și tinerii"),
    slug: localized("cocuklar-ve-genclerle-iklim-ve-cevre-politikalari", "making-climate-and-environment-policies-for-and-with-children-and-young-people", "politici-de-clima-si-mediu-cu-copii-si-tineri"),
    excerpt: localized("Kapsayıcı iklim ve çevre politikası üzerine Birleşmiş Milletler dijital kütüphane kaynağı.", "United Nations digital library resource on inclusive climate and environment policy.", "Resursă din biblioteca digitală ONU despre politici climatice și de mediu incluzive."),
    content: same(""),
    url: "https://digitallibrary.un.org/record/3949013?ln=en&v=pdf",
    galleryImages: [],
    isPublished: true
  },
  {
    type: "publication",
    title: localized("İklim değişikliği ve yaşam tarzları: Youthxchange rehber kitap serisi", "Climate change and lifestyles: Youthxchange guidebook series", "Schimbările climatice și stilurile de viață: seria de ghiduri Youthxchange"),
    slug: localized("iklim-degisikligi-ve-yasam-tarzlari-youthxchange", "climate-change-and-lifestyles-youthxchange-guidebook-series", "schimbari-climatice-si-stiluri-de-viata-youthxchange"),
    excerpt: localized("İklim değişikliği ve yaşam tarzları üzerine Birleşmiş Milletler dijital kütüphane rehberi.", "United Nations digital library guidebook on climate change and lifestyles.", "Ghid din biblioteca digitală ONU despre schimbările climatice și stilurile de viață."),
    content: same(""),
    url: "https://digitallibrary.un.org/record/770224?ln=en&v=pdf",
    galleryImages: [],
    isPublished: true
  },
  {
    type: "publication",
    title: localized("Uzmanlık birikimi - Yerel yönetimler için yurttaş katılımı araç seti", "Wealth of Expertise - Toolkit for Local Authorities to successfully engage citizens", "Bogăție de expertiză - set de instrumente pentru autorități locale privind implicarea cetățenilor"),
    slug: localized("yerel-yonetimler-icin-yurttas-katilimi-arac-seti", "wealth-of-expertise-toolkit-for-local-authorities", "set-instrumente-autoritati-locale-implicarea-cetatenilor"),
    excerpt: localized("Yerel yönetimler ve yurttaş katılımı için ALDA araç seti.", "ALDA toolkit for local authorities and citizen engagement.", "Set de instrumente ALDA pentru autorități locale și implicarea cetățenilor."),
    content: same(""),
    url: "https://www.alda-europe.eu/resources/wealth-of-expertise/",
    galleryImages: [],
    isPublished: true
  },
  ...[
    {
      title: localized("İstanbul Nişantaşı Üniversitesi", "Istanbul Nisantasi University", "Universitatea Istanbul Nişantaşı"),
      slug: localized("istanbul-nisantasi-universitesi", "istanbul-nisantasi-university", "universitatea-istanbul-nisantasi"),
      url: "https://www.nisantasi.edu.tr"
    },
    {
      title: localized("Tekirdağ Büyükşehir Belediyesi", "Tekirdag Metropolitan Municipality", "Municipalitatea Metropolitană Tekirdağ"),
      slug: localized("tekirdag-buyuksehir-belediyesi", "tekirdag-metropolitan-municipality", "municipalitatea-metropolitana-tekirdag"),
      url: "https://www.tekirdag.bel.tr"
    },
    {
      title: localized("ALDA Moldova - Facebook", "ALDA Moldova - Facebook", "ALDA Moldova - Facebook"),
      slug: localized("alda-moldova-facebook", "alda-moldova-facebook", "alda-moldova-facebook"),
      url: "https://www.facebook.com/alda.east"
    },
    {
      title: localized("Avrupa Yerel Demokrasi Derneği", "European Association for Local Democracy", "Asociația Europeană pentru Democrație Locală"),
      slug: localized("avrupa-yerel-demokrasi-dernegi", "european-association-for-local-democracy", "asociatia-europeana-pentru-democratie-locala"),
      url: "https://www.aldaintranet.org"
    },
    {
      title: localized("Galați Belediyesi", "Galati Municipality", "Municipiul Galați"),
      slug: localized("galati-belediyesi", "galati-municipality", "municipiul-galati"),
      url: "https://www.primariagalati.ro"
    },
    {
      title: localized("Türkiye Cumhuriyeti Dışişleri Bakanlığı Avrupa Birliği Başkanlığı", "Republic of Türkiye Ministry of Foreign Affairs Directorate for EU Affairs", "Direcția pentru Afaceri UE a Ministerului Afacerilor Externe al Republicii Türkiye"),
      slug: localized("turkiye-disisleri-bakanligi-avrupa-birligi-baskanligi", "republic-of-turkiye-ministry-of-foreign-affairs-directorate-for-eu-affairs", "directia-pentru-afaceri-ue-a-republicii-turkiye"),
      url: "https://www.ab.gov.tr/index_en.php"
    },
    {
      title: localized("Avrupa Birliği Türkiye Delegasyonu", "Delegation of the European Union to Türkiye", "Delegația Uniunii Europene în Türkiye"),
      slug: localized("avrupa-birligi-turkiye-delegasyonu", "delegation-of-the-european-union-to-turkiye", "delegatia-uniunii-europene-in-turkiye"),
      url: "https://www.eeas.europa.eu/delegations/türkiye_en?s=230"
    },
    {
      title: localized("Birleşmiş Milletler Kalkınma Programı Türkiye", "United Nations Development Programme Türkiye", "Programul Națiunilor Unite pentru Dezvoltare Türkiye"),
      slug: localized("birlesmis-milletler-kalkinma-programi-turkiye", "united-nations-development-programme-turkiye", "programul-natiunilor-unite-pentru-dezvoltare-turkiye"),
      url: "https://www.undp.org/turkiye"
    },
    {
      title: localized("Avrupa Komisyonu", "European Commission", "Comisia Europeană"),
      slug: localized("avrupa-komisyonu", "european-commission", "comisia-europeana"),
      url: "https://commission.europa.eu/index_en"
    },
    {
      title: localized("Avrupa Parlamentosu", "European Parliament", "Parlamentul European"),
      slug: localized("avrupa-parlamentosu", "european-parliament", "parlamentul-european"),
      url: "https://www.europarl.europa.eu/portal/en"
    }
  ].map(({ title, slug, url }) => ({
    type: "webpage",
    title,
    slug,
    excerpt: localized("SG4Y-CLIMATE ortakları ve kurumsal bağlamla ilişkili dış web sayfası.", "External webpage related to SG4Y-CLIMATE partners and institutional context.", "Pagină web externă legată de partenerii SG4Y-CLIMATE și contextul instituțional."),
    content: same(""),
    url,
    galleryImages: [],
    isPublished: true
  })),
  {
    type: "news",
    title: localized("Gençlerle iklimin geleceğini şekillendirmek", "Shaping the Future of Climate with Youth", "Modelăm viitorul climei împreună cu tinerii"),
    slug: localized("genclerle-iklimin-gelecegini-sekillendirmek", "shaping-the-future-of-climate-with-youth", "modelam-viitorul-climei-cu-tinerii"),
    excerpt: localized("SG4Y-CLIMATE projesinin güncel gelişmeleri, başarıları ve kilometre taşlarını takip edin.", "Stay updated with the latest developments, achievements, and milestones of the SG4Y-CLIMATE project.", "Urmăriți cele mai noi evoluții, realizări și etape ale proiectului SG4Y-CLIMATE."),
    content: localized(
      "Interreg NEXT Karadeniz Havzası Programı Projesi / AB eş finansmanlı\n\nİklim Eyleminde Gençlik için Akıllı Yönetişim Projesi'nin Açılış Konferansı'nı 5-7 Mart 2026 tarihlerinde İstanbul Nişantaşı Üniversitesi NeoTech Kampüsü'nde gerçekleştirdik.\n\nTürkiye, Romanya ve Moldova'dan proje ortaklarımız Tekirdağ Büyükşehir Belediyesi, Galați Belediyesi ve ALDA Moldova ile bir araya gelerek gençlerin iklim politikalarındaki ve katılımcı yönetişimdeki rolünü ele aldık.\n\nInterreg NEXT Karadeniz Havzası Programı kapsamında Avrupa Birliği tarafından eş finansman sağlanan bu proje ile gençlerin iklim eylemine katılımını güçlendirmeyi hedefliyoruz.",
      "Interreg NEXT Black Sea Basin Programme Project / co-funded by the EU\n\nWe held the Opening Conference of the Smart Governance for Youth in Climate Action Project at Istanbul Nişantaşı University NeoTech Campus on 5-7 March 2026.\n\nWe came together with our project partners from Türkiye, Romania, and Moldova; Tekirdağ Metropolitan Municipality, Galați Municipality, and ALDA Moldova; to discuss the role of youth in climate policies and participatory governance.\n\nThrough this project, co-funded by the European Union under the Interreg NEXT Black Sea Basin Programme, we aim to strengthen youth engagement in climate action.",
      "Proiect Interreg NEXT Black Sea Basin / cofinanțat de UE\n\nAm organizat Conferința de deschidere a proiectului Smart Governance for Youth in Climate Action la Istanbul Nişantaşı University NeoTech Campus în perioada 5-7 martie 2026.\n\nNe-am reunit cu partenerii proiectului din Türkiye, România și Moldova; Tekirdağ Metropolitan Municipality, Municipiul Galați și ALDA Moldova; pentru a discuta rolul tinerilor în politicile climatice și guvernanța participativă.\n\nPrin acest proiect, cofinanțat de Uniunea Europeană în cadrul Programului Interreg NEXT Black Sea Basin, ne propunem să consolidăm implicarea tinerilor în acțiuni climatice."
    ),
    image: "/assets/gallery/DSC09507.JPG",
    galleryImages: ["/assets/gallery/DSC09507.JPG", "/assets/gallery/DSC09583.JPG", "/assets/gallery/DSC09577.JPG", "/assets/gallery/DSC09576.JPG"],
    isPublished: true
  },
  {
    type: "gallery",
    title: localized("Açılış Programı Galerisi", "Opening Program Gallery", "Galeria programului de deschidere"),
    slug: localized("acilis-programi-galerisi", "opening-program-gallery", "galeria-programului-de-deschidere"),
    excerpt: localized("Partner ülkelerdeki proje faaliyetlerinden önemli anları gösteren fotoğraf ve videoları inceleyin.", "Explore photos and videos capturing key moments from project activities across partner countries.", "Explorați fotografii și videoclipuri care surprind momente-cheie din activitățile proiectului în țările partenere."),
    content: localized("Fotoğraf ve video kayıtları aynı etkinlik ekranında birlikte sunulur. İlgili kayıtları görmek için etkinlik görselini seçin.", "Photo and video records are presented together on each event screen. Select an event image to view the related records.", "Înregistrările foto și video sunt prezentate împreună pe ecranul fiecărui eveniment. Selectați imaginea evenimentului pentru a vedea materialele asociate."),
    image: "/assets/gallery/DSC09583.JPG",
    galleryImages: ["/assets/gallery/DSC09583.JPG", "/assets/gallery/DSC09585.JPG", "/assets/gallery/DSC09578.JPG", "/assets/gallery/DSC09573.JPG", "/assets/gallery/DSC09967.JPG"],
    isPublished: true
  }
];

export const defaultPageContent: Record<PageContentView["key"], PageContentView> = {
  campaign: {
    key: "campaign",
    title: localized("Kampanya", "Campaign", "Campanie"),
    slug: localized("kampanya", "campaign", "campanie"),
    excerpt: localized("SG4Y-CLIMATE kampanya hedefleri.", "Campaign objectives for SG4Y-CLIMATE.", "Obiectivele campaniei SG4Y-CLIMATE."),
    content: localized(
      "İklim değişikliği ve gençlik katılımı konusunda farkındalık oluşturmak\nYerel yönetişimde demokratik katılımı teşvik etmek\nAkıllı yönetişim metodolojisini test etmek ve doğrulamak\nGençler arasında sınır ötesi iş birliğini güçlendirmek",
      "Raise awareness on climate change and youth participation\nPromote democratic engagement in local governance\nTest and validate the smart governance methodology\nStrengthen cross-border collaboration among youth",
      "Creșterea gradului de conștientizare privind schimbările climatice și participarea tinerilor\nPromovarea implicării democratice în guvernanța locală\nTestarea și validarea metodologiei de guvernanță inteligentă\nConsolidarea colaborării transfrontaliere între tineri"
    ),
    isPublished: false
  },
  "policy-results": {
    key: "policy-results",
    title: localized("Politika ve Sonuçlar", "Policy & Results", "Politici și rezultate"),
    slug: localized("politika-ve-sonuclar", "policy-results", "politici-si-rezultate"),
    excerpt: localized("SG4Y-CLIMATE projesinin politika önerileri, iyi uygulamaları, pilot eylemleri ve çıktıları.", "Policy recommendations, good practices, pilot actions and outcomes of the SG4Y-CLIMATE project.", "Recomandări de politici, bune practici, acțiuni-pilot și rezultate ale proiectului SG4Y-CLIMATE."),
    content: localized(
      "policy-recommendations | Politika Önerileri\nPolitika önerileri, istişare süreçleri ve proje çıktıları tamamlandıkça burada yayınlanacaktır.\n\ngood-practices | İyi Uygulamalar\nİyi uygulama örnekleri, saha çalışmaları ve ortak değerlendirmeleri ilerledikçe bu alana eklenecektir.\n\npilot-actions | Pilot Eylemler\nPilot eylemler, uygulama aşamaları netleştikçe bu bölümde paylaşılacaktır.\n\noutcomes | Çıktılar\nİklim politikalarında gençlik katılımının artması\nBelediyelerin yönetişim kapasitesinin gelişmesi\nOperasyonel dijital katılım platformu\nUlusötesi iş birliği çerçevesi",
      "policy-recommendations | Policy Recommendations\nPolicy recommendations will be published here as consultation processes and project outputs are finalized.\n\ngood-practices | Good Practices\nGood practice examples will be added as field activities and partner reviews progress.\n\npilot-actions | Pilot Actions\nPilot actions will be shared here as implementation stages are confirmed.\n\noutcomes | Outcomes\nIncreased youth participation in climate policies\nImproved municipal governance capacity\nOperational digital participation platform\nTransnational collaboration framework",
      "policy-recommendations | Recomandări de politici\nRecomandările de politici vor fi publicate aici pe măsură ce procesele de consultare și rezultatele proiectului sunt finalizate.\n\ngood-practices | Bune practici\nExemplele de bune practici vor fi adăugate pe măsură ce activitățile de teren și evaluările partenerilor avansează.\n\npilot-actions | Acțiuni-pilot\nAcțiunile-pilot vor fi prezentate aici pe măsură ce etapele de implementare sunt confirmate.\n\noutcomes | Rezultate\nCreșterea participării tinerilor în politicile climatice\nÎmbunătățirea capacității de guvernanță municipală\nPlatformă digitală de participare operațională\nCadru de colaborare transnațională"
    ),
    isPublished: true
  }
};

export const defaultContactSettings: ContactSettings = {
  address: {
    tr: "",
    en: "",
    ro: ""
  },
  email: "info@sg4y-climate.com",
  phone: "",
  linkedin: "",
  instagram: "",
  facebook: "",
  youtube: "",
  x: "",
  mailTo: "",
  mailHost: "",
  mailPort: "587",
  mailUser: "",
  mailFrom: ""
};

export const defaultPosts = [
  {
    title: {
      tr: "Gençlerle iklimin geleceğini şekillendirmek",
      en: "Shaping the Future of Climate with Youth",
      ro: "Modelăm viitorul climei împreună cu tinerii"
    },
    slug: {
      tr: "genclerle-iklimin-gelecegini-sekillendirmek",
      en: "shaping-the-future-of-climate-with-youth",
      ro: "modelam-viitorul-climei-cu-tinerii"
    },
    excerpt: {
      tr: "İstanbul Nişantaşı Üniversitesi NeoTech Kampüsü'nde düzenlenen İklim Eyleminde Gençlik için Akıllı Yönetişim Projesi Açılış Konferansı'ndan güncel notlar.",
      en: "Stay updated with the Opening Conference of the Smart Governance for Youth in Climate Action Project at Istanbul Nişantaşı University NeoTech Campus.",
      ro: "Urmăriți noutățile de la Conferința de deschidere a proiectului Smart Governance for Youth in Climate Action, organizată la Istanbul Nişantaşı University NeoTech Campus."
    },
    content: {
      tr: "Interreg NEXT Karadeniz Havzası Programı Projesi / AB eş finansmanlı\n\nİklim Eyleminde Gençlik için Akıllı Yönetişim Projesi'nin Açılış Konferansı'nı 5-7 Mart 2026 tarihlerinde İstanbul Nişantaşı Üniversitesi NeoTech Kampüsü'nde gerçekleştirdik.\n\nTürkiye, Romanya ve Moldova'dan proje ortaklarımız Tekirdağ Büyükşehir Belediyesi, Galați Belediyesi ve ALDA Moldova ile bir araya gelerek gençlerin iklim politikalarındaki ve katılımcı yönetişimdeki rolünü ele aldık.\n\nInterreg NEXT Karadeniz Havzası Programı kapsamında Avrupa Birliği tarafından eş finansman sağlanan bu proje ile gençlerin iklim eylemine katılımını güçlendirmeyi hedefliyoruz.",
      en: "Interreg NEXT Black Sea Basin Programme Project / co-funded by the EU\n\nWe held the Opening Conference of the Smart Governance for Youth in Climate Action Project at Istanbul Nişantaşı University NeoTech Campus on 5-7 March 2026.\n\nWe came together with our project partners from Türkiye, Romania, and Moldova; Tekirdağ Metropolitan Municipality, Galați Municipality, and ALDA Moldova; to discuss the role of youth in climate policies and participatory governance.\n\nThrough this project, co-funded by the European Union under the Interreg NEXT Black Sea Basin Programme, we aim to strengthen youth engagement in climate action.",
      ro: "Proiect Interreg NEXT Black Sea Basin / cofinanțat de UE\n\nAm organizat Conferința de deschidere a proiectului Smart Governance for Youth in Climate Action la Istanbul Nişantaşı University NeoTech Campus în perioada 5-7 martie 2026.\n\nNe-am reunit cu partenerii proiectului din Türkiye, România și Moldova; Tekirdağ Metropolitan Municipality, Municipiul Galați și ALDA Moldova; pentru a discuta rolul tinerilor în politicile climatice și guvernanța participativă.\n\nPrin acest proiect, cofinanțat de Uniunea Europeană în cadrul Programului Interreg NEXT Black Sea Basin, ne propunem să consolidăm implicarea tinerilor în acțiuni climatice."
    },
    seoTitle: {
      tr: "Gençlerle iklimin geleceğini şekillendirmek",
      en: "Shaping the Future of Climate with Youth",
      ro: "Modelăm viitorul climei împreună cu tinerii"
    },
    seoDescription: {
      tr: "SG4Y-CLIMATE projesinden Açılış Konferansı haberi.",
      en: "Opening Conference news from the SG4Y-CLIMATE project.",
      ro: "Știre despre Conferința de deschidere a proiectului SG4Y-CLIMATE."
    },
    image: "/assets/gallery/DSC09507.JPG",
    category: "News",
    tags: ["SG4Y-CLIMATE", "Youth", "Climate"],
    isPublished: true
  }
];
