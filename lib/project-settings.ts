import { projectCopy, timelinePeriods } from "@/lib/project-content";
import { fundingText } from "@/lib/partners";
import { Locale, LocalizedText } from "@/lib/types";

export type TimelinePeriod = {
  period: string;
  title: string;
  workPackages: string[];
};

export type ProjectSettingsView = {
  overviewTitle: LocalizedText;
  overviewBody: LocalizedText;
  objectivesTitle: LocalizedText;
  objectivesText: LocalizedText;
  timelineTitle: LocalizedText;
  timelineText: LocalizedText;
  programmeTitle: LocalizedText;
  programmeBody: LocalizedText;
  fundingText: LocalizedText;
  metricsText: LocalizedText;
  timelineSignalsText: LocalizedText;
  audienceText: LocalizedText;
  climateCurrentsText: LocalizedText;
  climateSignalEyebrow: LocalizedText;
  climateSignalBody: LocalizedText;
  climateSignalTagsText: LocalizedText;
  climateSignalSummary: LocalizedText;
  climateSignalCycleText: LocalizedText;
  manifesto: LocalizedText;
  manifestoLead: LocalizedText;
  manifestoBody: LocalizedText;
  manifestoPointsText: LocalizedText;
  processTitle: LocalizedText;
  processText: LocalizedText;
  partnersBody: LocalizedText;
  galleryTitle: LocalizedText;
  galleryBody: LocalizedText;
  blogTitle: LocalizedText;
};

const locales: Locale[] = ["tr", "en", "ro"];

function fromCopy(key: keyof (typeof projectCopy)["tr"]): LocalizedText {
  return Object.fromEntries(locales.map((locale) => [locale, String(projectCopy[locale][key] || "")])) as LocalizedText;
}

function lines(values: string[]) {
  return values.join("\n");
}

function timelineToText(periods: TimelinePeriod[]) {
  return periods.map((item) => `${item.period} | ${item.title} | ${item.workPackages.join("; ")}`).join("\n");
}

export const defaultProjectSettings: ProjectSettingsView = {
  overviewTitle: fromCopy("overviewTitle"),
  overviewBody: fromCopy("overviewBody"),
  objectivesTitle: fromCopy("objectivesTitle"),
  objectivesText: Object.fromEntries(locales.map((locale) => [locale, lines(projectCopy[locale].objectives)])) as LocalizedText,
  timelineTitle: fromCopy("timelineTitle"),
  timelineText: Object.fromEntries(locales.map((locale) => [locale, timelineToText(timelinePeriods[locale])])) as LocalizedText,
  programmeTitle: fromCopy("programmeTitle"),
  programmeBody: fromCopy("programmeBody"),
  fundingText,
  metricsText: {
    tr: "18 | aylık uygulama\n4 | kurumsal ortak\n3 | ülkeli iş birliği",
    en: "18 | month programme\n4 | institutional partners\n3 | country collaboration",
    ro: "18 | luni de implementare\n4 | parteneri instituționali\n3 | țări în colaborare"
  },
  timelineSignalsText: {
    tr: "18 ay\nKilometre taşları\nAşamalar (WP)\nAşamaların açıklaması",
    en: "18 months\nMilestones\nPhases (WP)\nDescription of the phases",
    ro: "18 luni\nEtape-cheie\nFaze (WP)\nDescrierea fazelor"
  },
  audienceText: {
    tr: "Gençler\nİklim örgütleri\nBelediyeler\nSTK'lar\nUluslararası paydaşlar\nAkademi",
    en: "Youth\nClimate groups\nMunicipalities\nNGOs\nInternational stakeholders\nAcademia",
    ro: "Tineri\nOrganizații climatice\nMunicipalități\nONG-uri\nParteneri internaționali\nAcademia"
  },
  climateCurrentsText: {
    tr: "Gençlik çalışmaları\nYerel iklim gündemi\nAçılış programı\nProje haberleri\nKaradeniz iş birliği\nPaydaş iletişimi",
    en: "Youth activities\nLocal climate agenda\nOpening programme\nProject news\nBlack Sea cooperation\nStakeholder communication",
    ro: "Activități pentru tineri\nAgenda climatică locală\nProgram de deschidere\nNoutăți de proiect\nCooperare la Marea Neagră\nComunicare cu stakeholderii"
  },
  climateSignalEyebrow: {
    tr: "İklim sinyali",
    en: "Climate signal",
    ro: "Semnal climatic"
  },
  climateSignalBody: {
    tr: "Bu alan, projenin yürüttüğü etkinlikleri, haberleri ve ortak görünürlüğünü ziyaretçiye hızlıca anlatır.",
    en: "This area gives visitors a quick view of the project activities, updates and shared partner visibility.",
    ro: "Această zonă oferă vizitatorilor o imagine rapidă asupra activităților, noutăților și vizibilității comune a partenerilor."
  },
  climateSignalTagsText: {
    tr: "Açılış programı\nGençlik etkinlikleri\nYerel paydaşlar\nPartner haberleri\n18 aylık uygulama\nKaradeniz havzası",
    en: "Opening programme\nYouth activities\nLocal stakeholders\nPartner news\n18-month programme\nBlack Sea Basin",
    ro: "Program de deschidere\nActivități pentru tineri\nStakeholderi locali\nNoutăți ale partenerilor\nProgram de 18 luni\nBazinul Mării Negre"
  },
  climateSignalSummary: {
    tr: "SG4Y-CLIMATE web sitesi; etkinlik duyuruları, haberler, görsel kayıtlar ve partner bilgileri için ortak bir proje vitrini olarak çalışır.",
    en: "The SG4Y-CLIMATE website works as a shared project showcase for event announcements, news, visual records and partner information.",
    ro: "Site-ul SG4Y-CLIMATE funcționează ca o vitrină comună pentru anunțuri de evenimente, noutăți, arhivă vizuală și informații despre parteneri."
  },
  climateSignalCycleText: {
    tr: "Açılış Programı\nGençlik Katılımı\nProje Haberleri\nKaradeniz Havzası",
    en: "Opening Programme\nYouth Involvement\nProject Updates\nBlack Sea Basin",
    ro: "Program de Deschidere\nImplicarea Tinerilor\nActualizări de Proiect\nBazinul Mării Negre"
  },
  manifesto: {
    tr: "Genç katılımı görünür olsun.",
    en: "Make youth involvement visible.",
    ro: "Implicarea tinerilor trebuie să fie vizibilă."
  },
  manifestoLead: {
    tr: "SG4Y-CLIMATE, yerel iklim çalışmalarını gençlerin sesiyle daha açık, düzenli ve paylaşılabilir hale getirir.",
    en: "SG4Y-CLIMATE makes local climate work clearer, more consistent and easier to share through youth involvement.",
    ro: "SG4Y-CLIMATE face activitatea climatică locală mai clară, mai constantă și mai ușor de împărtășit prin implicarea tinerilor."
  },
  manifestoBody: {
    tr: "Proje; üniversite, belediye ve sivil toplum ortaklığını etkinlikler, haberler ve görsel kayıtlarla tek bir kamusal alanda toplar.",
    en: "The project brings university, municipal and civil society partners together through events, news and visual records in one public space.",
    ro: "Proiectul reunește partenerii universitari, municipali și ai societății civile prin evenimente, noutăți și arhive vizuale într-un spațiu public comun."
  },
  manifestoPointsText: {
    tr: "Yerel ihtiyaçları gençlerle birlikte dinler.\nProgram etkinliklerini ve proje çıktılarını görünür kılar.\nOrtakların kurumsal bilgisini tek proje diliyle sunar.",
    en: "Listens to local needs together with young people.\nMakes programme activities and project outputs visible.\nPresents partner expertise through one shared project language.",
    ro: "Ascultă nevoile locale împreună cu tinerii.\nFace vizibile activitățile programului și rezultatele proiectului.\nPrezintă expertiza partenerilor printr-un limbaj comun de proiect."
  },
  processTitle: {
    tr: "Proje bilgisini sahaya, etkinliklere ve paylaşıma taşıyan akış",
    en: "A practical flow from project knowledge to events, outputs and public updates",
    ro: "Un flux practic de la cunoștințe de proiect la evenimente, rezultate și actualizări publice"
  },
  processText: {
    tr: "Dinle | Gençler, belediyeler ve sivil toplum temsilcileriyle ihtiyaçları, beklentileri ve yerel iklim önceliklerini toplar.\nPlanla | Toplanan görüşleri proje ortaklarının uzmanlığıyla değerlendirir ve uygulanabilir etkinlik, eğitim ve iletişim adımlarına dönüştürür.\nPaylaş | Açılış programı, saha etkinlikleri, haberler ve proje çıktılarıyla iyi uygulamaları Karadeniz havzasındaki paydaşlara ulaştırır.",
    en: "Listen | Collects needs, expectations and local climate priorities through dialogue with youth, municipalities and civil society representatives.\nPlan | Turns partner expertise and stakeholder input into practical events, trainings, communication work and project outputs.\nShare | Publishes programme updates, field notes and visual records so good practices can travel across the Black Sea Basin.",
    ro: "Ascultă | Colectează nevoile, așteptările și prioritățile climatice locale prin dialog cu tineri, municipalități și societatea civilă.\nPlanifică | Transformă contribuțiile partenerilor și ale stakeholderilor în evenimente, instruiri, comunicare și rezultate de proiect.\nDistribuie | Publică actualizări, note de teren și înregistrări vizuale pentru ca bunele practici să circule în bazinul Mării Negre."
  },
  partnersBody: {
    tr: "Resmi partner sırası, program ve kurum görünürlüğünü koruyarak proje ortaklığını tek bakışta anlaşılır hale getirir.",
    en: "The official partner order keeps programme and institutional visibility clear while presenting the project partnership at a glance.",
    ro: "Ordinea oficială a partenerilor păstrează vizibilitatea programului și a instituțiilor, prezentând clar parteneriatul proiectului."
  },
  galleryTitle: {
    tr: "Açılış Programımızdan Görüntüler",
    en: "Visual record from the opening programme",
    ro: "Înregistrare vizuală din programul de deschidere"
  },
  galleryBody: {
    tr: "Bu alan, açılış programı fotoğraflarını proje arşivi gibi sunar: otomatik akar, elle gezilir ve her görsel açılırken sahne değişimi hissi verir.",
    en: "This gallery turns opening programme photography into a project archive with autoplay, manual browsing and a clear sense of scene change.",
    ro: "Galeria transformă fotografiile programului de deschidere într-o arhivă vizuală a proiectului, cu autoplay și control manual."
  },
  blogTitle: {
    tr: "Saha notları ve proje güncellemeleri",
    en: "Field notes and project updates",
    ro: "Note de teren și actualizări de proiect"
  }
};

export function splitLines(value: string) {
  return value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean);
}

export function parseMetrics(value: string) {
  return splitLines(value).map((line) => {
    const [rawValue, ...labelParts] = line.split("|");
    return { value: rawValue.trim(), label: labelParts.join("|").trim() };
  }).filter((item) => item.value && item.label);
}

export function parseTimeline(value: string): TimelinePeriod[] {
  return splitLines(value).map((line) => {
    const [period = "", title = "", packages = ""] = line.split("|").map((item) => item.trim());
    const workPackages = packages
      .split(/[;,]\s*(?=(?:WP|İş Paketi|Is Paketi)\s*\d+\s*[-–—])/i)
      .map((item) => item.trim())
      .filter(Boolean);

    return {
      period,
      title,
      workPackages
    };
  }).filter((item) => item.period && item.title);
}

export function parseProcess(value: string) {
  return splitLines(value).map((line) => {
    const [title = "", body = ""] = line.split("|").map((item) => item.trim());
    return { title, body };
  }).filter((item) => item.title && item.body);
}
