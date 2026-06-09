import { LocalizedText } from "@/lib/types";

export type SiteSettingsView = {
  resourcesTitle: LocalizedText;
  resourcesBody: LocalizedText;
  resourcesEmpty: LocalizedText;
  mediaTitle: LocalizedText;
  mediaBody: LocalizedText;
  mediaEmpty: LocalizedText;
  mediaGalleryOpenLabel: LocalizedText;
  mediaPhotosLabel: LocalizedText;
  mediaVideosLabel: LocalizedText;
  partnershipTitle: LocalizedText;
  partnershipBody: LocalizedText;
  partnershipPartnersTitle: LocalizedText;
  partnershipTeamTitle: LocalizedText;
  partnershipTeamBody: LocalizedText;
  projectTeamText: LocalizedText;
  partnershipProgrammeTitle: LocalizedText;
  newsletterEyebrow: LocalizedText;
  newsletterTitle: LocalizedText;
  newsletterBody: LocalizedText;
  newsletterSent: LocalizedText;
  newsletterError: LocalizedText;
  partnerAddressesEyebrow: LocalizedText;
  partnerAddressesTitle: LocalizedText;
  partnerAddressesBody: LocalizedText;
  partnerCoordinatesLabel: LocalizedText;
  partnerHomepageLabel: LocalizedText;
  mapZoomInLabel: LocalizedText;
  mapZoomOutLabel: LocalizedText;
  blogEyebrow: LocalizedText;
  blogTitle: LocalizedText;
  blogBody: LocalizedText;
  blogFeatured: LocalizedText;
  blogIndex: LocalizedText;
  blogFiltersText: LocalizedText;
  contactEyebrow: LocalizedText;
  contactSent: LocalizedText;
  contactError: LocalizedText;
  contactResponse: LocalizedText;
  contactStepsText: LocalizedText;
  footerProjectTitle: LocalizedText;
  footerMenuTitle: LocalizedText;
  footerCopyright: LocalizedText;
  heroVideo: string;
  heroPoster: string;
  headerLogo: string;
};

export const defaultSiteSettings: SiteSettingsView = {
  resourcesTitle: {
    tr: "Kaynaklar",
    en: "Resources",
    ro: "Resurse"
  },
  resourcesBody: {
    tr: "Proje yayınları, raporları, web sayfaları ve faydalı bağlantılar bu alanda yayınlanır.",
    en: "Project publications, reports, webpages and useful links are published here.",
    ro: "Publicațiile, rapoartele, paginile web și linkurile utile ale proiectului sunt publicate aici."
  },
  resourcesEmpty: {
    tr: "Bu kategori için içerik yakında eklenecek.",
    en: "Content for this category will be added soon.",
    ro: "Conținutul pentru această categorie va fi adăugat în curând."
  },
  mediaTitle: {
    tr: "Medya ve Güncellemeler",
    en: "Media & Updates",
    ro: "Media și noutăți"
  },
  mediaBody: {
    tr: "SG4Y-CLIMATE projesinin güncel gelişmeleri, başarıları ve kilometre taşları bu alanda paylaşılır.",
    en: "Stay updated with the latest developments, achievements, and milestones of the SG4Y-CLIMATE project.",
    ro: "Urmăriți cele mai noi evoluții, realizări și etape ale proiectului SG4Y-CLIMATE."
  },
  mediaEmpty: {
    tr: "Bu kategori için içerik yakında eklenecek.",
    en: "Content for this category will be added soon.",
    ro: "Conținutul pentru această categorie va fi adăugat în curând."
  },
  mediaGalleryOpenLabel: {
    tr: "Fotoğraf ve videoları göster",
    en: "Show photos and videos",
    ro: "Afișează fotografii și videoclipuri"
  },
  mediaPhotosLabel: {
    tr: "Fotoğraflar",
    en: "Photos",
    ro: "Fotografii"
  },
  mediaVideosLabel: {
    tr: "Videolar",
    en: "Videos",
    ro: "Videoclipuri"
  },
  partnershipTitle: {
    tr: "Proje ortaklığı",
    en: "Project partnership",
    ro: "Parteneriatul proiectului"
  },
  partnershipBody: {
    tr: "Proje; akademik uzmanlığı, yerel yönetim deneyimini ve sivil toplum katılımını bir araya getiren ulusötesi bir konsorsiyum tarafından uygulanır.",
    en: "The project is implemented by a transnational consortium combining academic expertise, local governance experience, and civil society engagement.",
    ro: "Proiectul este implementat de un consorțiu transnațional care combină expertiza academică, experiența administrației locale și implicarea societății civile."
  },
  partnershipPartnersTitle: {
    tr: "Proje Ortakları",
    en: "Project Partners",
    ro: "Parteneri de proiect"
  },
  partnershipTeamTitle: {
    tr: "Proje Ekibi",
    en: "Project Team",
    ro: "Echipa proiectului"
  },
  partnershipTeamBody: {
    tr: "Partner kurumlar ve ekip iletişim bilgileri aşağıda listelenir. Fotoğraflar aynı yapı üzerinden daha sonra eklenebilir.",
    en: "Partner institutions and team contact details are listed below. Photos can be added later through the same structure.",
    ro: "Instituțiile partenere și datele de contact ale echipei sunt listate mai jos. Fotografiile pot fi adăugate ulterior prin aceeași structură."
  },
  projectTeamText: {
    tr: "Istanbul Nisantasi University\nErdal Bayraktar, Proje Koordinatörü, erdal.bayraktar@nisantasi.edu.tr\nBaşak Zeynep Tüzün Gördük, Gençlik Katılımı ve Savunuculuk Uzmanı, basakzeynep.tuzun@nisantasi.edu.tr\nUmut Dumangür, Raporlama Uzmanı, umut.dumangur@nisantasi.edu.tr\nAnılcan Arslan, Finans Yöneticisi, anilcan.arslan@nisantasi.edu.tr\nÇiğdem Üstün, Yönetişim Uzmanı, cigdem.ustun@nisantasi.edu.tr\nMelek Kılıçgedik, İletişim Yöneticisi, melek.kilicgedik@nisantasi.edu.tr\nSıla Cirav, Proje Asistanı, silacirav@gmail.com\nGökhan Fidan, İletişim Asistanı, gokhan.fidan@nisantasi.edu.tr\n\nALDA Moldova\nEcaterina Popa, Proje Yöneticisi, ecaterina@aldaintranet.org\nNatalia Karmanova, Finans Yöneticisi, natalia.karmanova@aldaintranet.org\nStefan Gorban, İletişim Yöneticisi, stefan.gorban@aldaintranet.org\nViorica Tudos, Ekip Yöneticisi, viorica.tudos@aldaintranet.org\n\nGalati Municipality\nCristi Ochiu, Proje Yöneticisi, cristi.ochiu@primariagalati.ro\nAlina Radu, İletişim Sorumlusu, alina.bocaneala@primariagalati.ro\nMădălina Panteliana Susma, Finans Sorumlusu, madalina.costin@primariagalati.ro\nNicoleta Daniela Holban, Kamu Yönetimi Uzmanı, manole.nicoleta@primariagalati.ro\nAnca Reves, Gençlik Uzmanı, anca.reves@primariagalati.ro\nAnca Marcu, Raporlama ve Kalite Kontrol Sorumlusu, anca.marcu@primariagalati.ro\n\nTekirdag Metropolitan Municipality\nNilgün Erkmen Gökaş, İklim Değişikliği ve Sıfır Atık Dairesi Başkanı, nilgun.erkmen@tekirdag.bel.tr\nDuygu Özer, Proje Sorumlusu, duygu.ozer@tekirdag.bel.tr\nTuğçe Sezen, İklim Uzmanı, tugce.sezen@tekirdag.bel.tr\nNazım Güveloğlu, Proje Koordinatörü, nguveloglu@hotmail.com\nEce Kalyoncuoğlu, İletişim Asistanı, ecekalyoncuoglu@gmail.com",
    en: "Istanbul Nisantasi University\nErdal Bayraktar, Project Coordinator, erdal.bayraktar@nisantasi.edu.tr\nBaşak Zeynep Tüzün Gördük, Youth Participation and Advocacy Expert, basakzeynep.tuzun@nisantasi.edu.tr\nUmut Dumangür, Reporting Expert, umut.dumangur@nisantasi.edu.tr\nAnılcan Arslan, Financial Manager, anilcan.arslan@nisantasi.edu.tr\nÇiğdem Üstün, Governance Expert, cigdem.ustun@nisantasi.edu.tr\nMelek Kılıçgedik, Communication Manager, melek.kilicgedik@nisantasi.edu.tr\nSıla Cirav, Project Assistant, silacirav@gmail.com\nGökhan Fidan, Communication Assistant, gokhan.fidan@nisantasi.edu.tr\n\nALDA Moldova\nEcaterina Popa, Project Manager, ecaterina@aldaintranet.org\nNatalia Karmanova, Financial Manager, natalia.karmanova@aldaintranet.org\nStefan Gorban, Communication Manager, stefan.gorban@aldaintranet.org\nViorica Tudos, Team Manager, viorica.tudos@aldaintranet.org\n\nGalati Municipality\nCristi Ochiu, Project Manager, cristi.ochiu@primariagalati.ro\nAlina Radu, Communication Responsible, alina.bocaneala@primariagalati.ro\nMădălina Panteliana Susma, Financial Responsible, madalina.costin@primariagalati.ro\nNicoleta Daniela Holban, Public Administration Expert, manole.nicoleta@primariagalati.ro\nAnca Reves, Youth Expert, anca.reves@primariagalati.ro\nAnca Marcu, Reporting & Quality Control Responsible, anca.marcu@primariagalati.ro\n\nTekirdag Metropolitan Municipality\nNilgün Erkmen Gökaş, Head of Climate Change and Zero Waste Department, nilgun.erkmen@tekirdag.bel.tr\nDuygu Özer, Project Officer, duygu.ozer@tekirdag.bel.tr\nTuğçe Sezen, Climate Expert, tugce.sezen@tekirdag.bel.tr\nNazım Güveloğlu, Project Coordinator, nguveloglu@hotmail.com\nEce Kalyoncuoğlu, Communication Assistant, ecekalyoncuoglu@gmail.com",
    ro: "Istanbul Nisantasi University\nErdal Bayraktar, Coordonator de proiect, erdal.bayraktar@nisantasi.edu.tr\nBaşak Zeynep Tüzün Gördük, Expert participarea tinerilor și advocacy, basakzeynep.tuzun@nisantasi.edu.tr\nUmut Dumangür, Expert raportare, umut.dumangur@nisantasi.edu.tr\nAnılcan Arslan, Manager financiar, anilcan.arslan@nisantasi.edu.tr\nÇiğdem Üstün, Expert guvernanță, cigdem.ustun@nisantasi.edu.tr\nMelek Kılıçgedik, Manager comunicare, melek.kilicgedik@nisantasi.edu.tr\nSıla Cirav, Asistent de proiect, silacirav@gmail.com\nGökhan Fidan, Asistent comunicare, gokhan.fidan@nisantasi.edu.tr\n\nALDA Moldova\nEcaterina Popa, Manager de proiect, ecaterina@aldaintranet.org\nNatalia Karmanova, Manager financiar, natalia.karmanova@aldaintranet.org\nStefan Gorban, Manager comunicare, stefan.gorban@aldaintranet.org\nViorica Tudos, Manager de echipă, viorica.tudos@aldaintranet.org\n\nGalati Municipality\nCristi Ochiu, Manager de proiect, cristi.ochiu@primariagalati.ro\nAlina Radu, Responsabil comunicare, alina.bocaneala@primariagalati.ro\nMădălina Panteliana Susma, Responsabil financiar, madalina.costin@primariagalati.ro\nNicoleta Daniela Holban, Expert administrație publică, manole.nicoleta@primariagalati.ro\nAnca Reves, Expert tineret, anca.reves@primariagalati.ro\nAnca Marcu, Responsabil raportare și controlul calității, anca.marcu@primariagalati.ro\n\nTekirdag Metropolitan Municipality\nNilgün Erkmen Gökaş, Șef Departament schimbări climatice și zero deșeuri, nilgun.erkmen@tekirdag.bel.tr\nDuygu Özer, Ofițer de proiect, duygu.ozer@tekirdag.bel.tr\nTuğçe Sezen, Expert climă, tugce.sezen@tekirdag.bel.tr\nNazım Güveloğlu, Coordonator de proiect, nguveloglu@hotmail.com\nEce Kalyoncuoğlu, Asistent comunicare, ecekalyoncuoglu@gmail.com"
  },
  partnershipProgrammeTitle: {
    tr: "Program görünürlüğü",
    en: "Programme visibility",
    ro: "Vizibilitatea programului"
  },
  newsletterEyebrow: {
    tr: "Bülten",
    en: "Newsletter",
    ro: "Buletin informativ"
  },
  newsletterTitle: {
    tr: "Proje bültenine abone olun",
    en: "Subscribe to project updates",
    ro: "Abonați-vă la actualizările proiectului"
  },
  newsletterBody: {
    tr: "Proje kilometre taşları, etkinlikler ve iklim eylemine katılım fırsatları hakkında güncellemeler almak için abone olun.",
    en: "Subscribe to receive updates on project milestones, events, and opportunities to engage in climate action.",
    ro: "Abonați-vă pentru a primi noutăți despre etapele proiectului, evenimente și oportunități de implicare în acțiuni climatice."
  },
  newsletterSent: {
    tr: "Kaydınız alındı.",
    en: "Your subscription has been saved.",
    ro: "Abonarea a fost salvată."
  },
  newsletterError: {
    tr: "Lütfen geçerli bir e-posta girin.",
    en: "Please enter a valid email.",
    ro: "Vă rugăm să introduceți un e-mail valid."
  },
  partnerAddressesEyebrow: {
    tr: "Partner adresleri",
    en: "Partner addresses",
    ro: "Adresele partenerilor"
  },
  partnerAddressesTitle: {
    tr: "Proje ortaklarının bölgesel konumları",
    en: "Regional locations of project partners",
    ro: "Localizarea regională a partenerilor"
  },
  partnerAddressesBody: {
    tr: "Harita, partner kurumların açık adreslerini gerçek harita üzerinde gösterir.",
    en: "The map shows partner addresses on a real map view.",
    ro: "Harta arată adresele partenerilor pe o hartă reală."
  },
  partnerCoordinatesLabel: {
    tr: "Koordinat",
    en: "Coordinate",
    ro: "Coordonate"
  },
  partnerHomepageLabel: {
    tr: "Web sitesi",
    en: "Homepage",
    ro: "Pagină web"
  },
  mapZoomInLabel: {
    tr: "Haritayı büyüt",
    en: "Zoom in",
    ro: "Mărește harta"
  },
  mapZoomOutLabel: {
    tr: "Haritayı küçült",
    en: "Zoom out",
    ro: "Micșorează harta"
  },
  blogEyebrow: {
    tr: "Bilgi akışı",
    en: "Knowledge flow",
    ro: "Flux de cunoștințe"
  },
  blogTitle: {
    tr: "İklim yönetişimi için proje günlüğü",
    en: "Project journal for climate governance",
    ro: "Jurnal de proiect pentru guvernanța climatică"
  },
  blogBody: {
    tr: "SG4Y-CLIMATE saha çalışmaları, etkinlikleri, ortaklık duyuruları ve gençlik katılımına dair güncel içerikler.",
    en: "Updates from SG4Y-CLIMATE field work, events, partnership news and youth participation in climate action.",
    ro: "Actualizări din activitățile SG4Y-CLIMATE, evenimente, parteneriate și participarea tinerilor."
  },
  blogFeatured: {
    tr: "Öne çıkan kayıt",
    en: "Featured record",
    ro: "Înregistrare recomandată"
  },
  blogIndex: {
    tr: "Yayın indeksi",
    en: "Publication index",
    ro: "Index publicații"
  },
  blogFiltersText: {
    tr: "Tümü\nEtkinlikler\nGençlik\nYönetişim",
    en: "All\nEvents\nYouth\nGovernance",
    ro: "Toate\nEvenimente\nTineri\nGuvernanță"
  },
  contactEyebrow: {
    tr: "Bize yazın",
    en: "Write to Us",
    ro: "Scrieți-ne"
  },
  contactSent: {
    tr: "Mesajınız alındı.",
    en: "Your message has been received.",
    ro: "Mesajul dvs. a fost primit."
  },
  contactError: {
    tr: "Lütfen form alanlarını kontrol edin.",
    en: "Please check the form fields.",
    ro: "Vă rugăm să verificați câmpurile formularului."
  },
  contactResponse: {
    tr: "İletişim akışı",
    en: "Contact flow",
    ro: "Flux de contact"
  },
  contactStepsText: {
    tr: "Mesaj alınır\nİlgili proje ekibine yönlenir\nYanıt ve takip planlanır",
    en: "Message received\nRouted to the project team\nResponse and follow-up planned",
    ro: "Mesaj primit\nDirecționat către echipă\nRăspuns și urmărire planificate"
  },
  footerProjectTitle: {
    tr: "İklim Eyleminde Gençlik Katılımı için Akıllı Yönetişim",
    en: "Smart Governance for Youth Involvement in Climate Action",
    ro: "Guvernanță inteligentă pentru implicarea tinerilor în acțiuni climatice"
  },
  footerMenuTitle: {
    tr: "Menü",
    en: "Menu",
    ro: "Meniu"
  },
  footerCopyright: {
    tr: "Telif hakkı © 2026 SG4Y-CLIMATE. Bu proje, Interreg NEXT Karadeniz Havzası Programı tarafından desteklenmekte olup Avrupa Birliği tarafından eş finansman sağlanmaktadır.",
    en: "Copyright © 2026 SG4Y-CLIMATE. Co-funded by the European Union.",
    ro: "Drepturi de autor © 2026 SG4Y-CLIMATE. Cofinanțat de Uniunea Europeană."
  },
  heroVideo: "/assets/video/iklim.mp4",
  heroPoster: "/assets/gallery/DSC09507.JPG",
  headerLogo: "/assets/partners/00-interreg-next.png"
};

export function splitSettingLines(value: string) {
  return value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean);
}
