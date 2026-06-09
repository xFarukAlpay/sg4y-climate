import { Locale, LocalizedText } from "@/lib/types";

export type PartnerProfile = {
  slug: string;
  name: string;
  role: LocalizedText;
  country: LocalizedText;
  description: LocalizedText;
  src: string;
  width: number;
  height: number;
  isProgramme?: boolean;
  address?: LocalizedText;
  homepage?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
};

export const fundingText: Record<Locale, string> = {
  tr: "Bu proje, Interreg NEXT Karadeniz Havzası Programı tarafından desteklenmekte ve toplam 548.716,33 avro bütçeyle Avrupa Birliği tarafından eş finanse edilmektedir.",
  en: "This project is supported by the Interreg NEXT Black Sea Basin Programme and co-financed by the European Union, with a total budget of €548,716.33.",
  ro: "Acest proiect este sprijinit de Programul Interreg NEXT Black Sea Basin și cofinanțat de Uniunea Europeană, cu un buget total de 548.716,33 euro."
};

export const defaultPartnerProfiles: PartnerProfile[] = [
  {
    slug: "interreg-next-black-sea-basin",
    name: "Interreg NEXT Black Sea Basin",
    role: {
      tr: "Program",
      en: "Programme",
      ro: "Program"
    },
    country: {
      tr: "Karadeniz Havzası",
      en: "Black Sea Basin",
      ro: "Bazinul Mării Negre"
    },
    description: {
      tr: "Interreg NEXT Karadeniz Havzası Programı, projenin program görünürlüğünü ve Avrupa Birliği eş finansman bilgisini taşıyan ana destek çerçevesidir.",
      en: "The Interreg NEXT Black Sea Basin Programme is the main visibility and co-financing framework supporting the project.",
      ro: "Programul Interreg NEXT Bazinul Mării Negre este cadrul principal de vizibilitate și cofinanțare care sprijină proiectul."
    },
    src: "/assets/partners/00-interreg-next.png",
    width: 300,
    height: 112,
    isProgramme: true
  },
  {
    slug: "istanbul-nisantasi-university",
    name: "Istanbul Nişantaşı University",
    role: {
      tr: "Lider Ortak",
      en: "Lead Partner",
      ro: "Partener lider"
    },
    country: {
      tr: "Türkiye",
      en: "Türkiye",
      ro: "Turcia"
    },
    description: {
      tr: "İstanbul Nişantaşı Üniversitesi (INU), 20.000'den fazla öğrenciye ev sahipliği yapan dinamik ve yenilikçi bir kurumdur. 46 lisans bölümü, 45 ön lisans programı ve 21 yüksek lisans ve doktora bölümünden oluşan kapsamlı akademik yapısıyla INU, projenin entelektüel ve teknolojik merkezi olarak görev yapar.",
      en: "Istanbul Nisantasi University (INU) is a dynamic and forward-thinking institution home to over 20,000 students. With a comprehensive academic structure consisting of 46 undergraduate departments, 45 associate degree programs, and 21 master's and doctoral departments, INU serves as the project's intellectual and technological hub.",
      ro: "Istanbul Nişantaşı University (INU) este o instituție dinamică și orientată spre viitor, cu peste 20.000 de studenți. Cu o structură academică amplă, formată din 46 de departamente de licență, 45 de programe de studii asociate și 21 de departamente de masterat și doctorat, INU este centrul intelectual și tehnologic al proiectului."
    },
    src: "/assets/partners/01-inu.png",
    width: 180,
    height: 82,
    address: {
      tr: "Maslak Mahallesi, Taşyoncası Sokak, No 1V ve No 1Y 34398, Sarıyer İstanbul",
      en: "Maslak Mahallesi, Taşyoncası Sokak, No 1V and No 1Y 34398, Sarıyer Istanbul",
      ro: "Maslak Mahallesi, Tașyoncası Sokak, No 1V și No 1Y 34398, Sarıyer Istanbul"
    },
    homepage: "https://www.nisantasi.edu.tr",
    coordinates: { lat: 41.11749, lng: 29.00846 }
  },
  {
    slug: "alda-moldova",
    name: "ALDA Moldova",
    role: {
      tr: "Proje Ortağı",
      en: "Project Partner",
      ro: "Partener de proiect"
    },
    country: {
      tr: "Moldova",
      en: "Moldova",
      ro: "Moldova"
    },
    description: {
      tr: "Avrupa Yerel Demokrasi Derneği (ALDA), Avrupa'da, komşu bölgelerde ve dünya genelinde yerel demokrasi, aktif yurttaşlık ve yerel otoriteler ile sivil toplum arasındaki iş birliği alanında önemli bir paydaştır. ALDA, ağırlıklı olarak katılımcı yöntemler ve merkezi olmayan iş birliği aracılığıyla çalışır.",
      en: "European Association for Local Democracy (ALDA) is a key stakeholder in the field of local democracy, active citizenship, and cooperation between local authorities and civil society in Europe, its Neighborhood, and all around the World, mainly acting through participative methods and decentralized cooperation.",
      ro: "Asociația Europeană pentru Democrație Locală (ALDA) este un actor-cheie în domeniul democrației locale, cetățeniei active și cooperării dintre autoritățile locale și societatea civilă în Europa, vecinătatea acesteia și la nivel global, acționând în principal prin metode participative și cooperare descentralizată."
    },
    src: "/assets/partners/02-alda.png",
    width: 210,
    height: 92,
    address: {
      tr: "Bucureşti Street. Nr. 93, of. 3. MD-2000 Chisinau",
      en: "Bucureşti Street. Nr. 93, of. 3. MD-2000 Chisinau",
      ro: "Bucureşti Street. Nr. 93, of. 3. MD-2000 Chisinau"
    },
    homepage: "https://www.facebook.com/alda.east; https://www.aldaintranet.org",
    coordinates: { lat: 47.03004, lng: 28.82655 }
  },
  {
    slug: "galati-municipality",
    name: "Galati Municipality",
    role: {
      tr: "Proje Ortağı",
      en: "Project Partner",
      ro: "Partener de proiect"
    },
    country: {
      tr: "Romanya",
      en: "Romania",
      ro: "România"
    },
    description: {
      tr: "Galați Belediyesi (GM), Romanya'nın doğusunda Tuna Nehri üzerinde yer alan Galați kentini temsil eder. Galați, nehir üzerindeki altıncı en büyük şehir ve 2021 sayımına göre Romanya'nın en kalabalık sekizinci kentidir. Limanı, tersanesi ve büyük çelik fabrikasıyla bilinen önemli bir ekonomik merkezdir.",
      en: "Galati Municipality (GM) Galați is a port city in eastern Romania on the Danube River, the sixth-largest city on the river and the 8th most populous city in Romania according to the 2021 census. It is an important economic hub known for its port, naval shipyard, and large steel factory.",
      ro: "Municipiul Galați (GM) este un oraș-port din estul României, situat pe Dunăre, al șaselea oraș ca mărime de pe fluviu și al optulea cel mai populat oraș din România conform recensământului din 2021. Este un centru economic important, cunoscut pentru portul său, șantierul naval și marea uzină siderurgică."
    },
    src: "/assets/partners/03-galati.jpg",
    width: 180,
    height: 86,
    address: {
      tr: "Domneasca St. 54 800008 Galati",
      en: "Domneasca St. 54 800008 Galati",
      ro: "Domneasca St. 54 800008 Galati"
    },
    homepage: "https://www.primariagalati.ro",
    coordinates: { lat: 45.44023, lng: 28.05705 }
  },
  {
    slug: "tekirdag-metropolitan-municipality",
    name: "Tekirdağ Metropolitan Municipality",
    role: {
      tr: "Proje Ortağı",
      en: "Project Partner",
      ro: "Partener de proiect"
    },
    country: {
      tr: "Türkiye",
      en: "Türkiye",
      ro: "Turcia"
    },
    description: {
      tr: "Tekirdağ Büyükşehir Belediyesi (TBB), Türkiye'de Tekirdağ ili ve kentinin yerel yönetim kurumudur. Doğu Trakya bölgesinde yer alan belediyenin 2022'de tamamlanan yeni kompleksi, idari birimlerin yanı sıra kent meydanı ve park alanlarına da ev sahipliği yapar.",
      en: "Tekirdag Metropolitan Municipality (TMM) is the governing body for the province and city of Tekirdağ in Türkiye. Located in the East Thrace region, the municipality's new complex, completed in 2022, houses administrative functions as well as a city square and park.",
      ro: "Municipalitatea Metropolitană Tekirdağ (TMM) este autoritatea de guvernare pentru provincia și orașul Tekirdağ din Türkiye. Situată în regiunea Traciei de Est, noul complex al municipalității, finalizat în 2022, găzduiește funcții administrative, precum și o piață urbană și un parc."
    },
    src: "/assets/partners/04-tbb.png",
    width: 190,
    height: 88,
    address: {
      tr: "57. Alay Avenue, Atatürk Street 6, 59510 Süleymanpaşa /Tekirdağ",
      en: "57. Alay Avenue, Atatürk Street 6, 59510 Süleymanpaşa /Tekirdağ",
      ro: "57. Alay Avenue, Atatürk Street 6, 59510 Süleymanpaşa /Tekirdağ"
    },
    homepage: "https://www.tekirdag.bel.tr",
    coordinates: { lat: 40.9878, lng: 27.5346 }
  }
];

export const partnerProfiles = defaultPartnerProfiles;
export const projectPartners = partnerProfiles.filter((partner) => !partner.isProgramme);
