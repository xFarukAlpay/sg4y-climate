import Image from "next/image";
import { notFound } from "next/navigation";
import { PartnerAddressMap } from "@/components/PartnerAddressMap";
import { getPartnerProfiles, getProjectSettings, getSiteSettings } from "@/lib/data";
import { isLocale } from "@/lib/i18n";
import { Locale } from "@/lib/types";

const copy: Record<
  Locale,
  {
    title: string;
    body: string;
    partners: string;
    team: string;
    teamBody: string;
    programme: string;
  }
> = {
  tr: {
    title: "Proje ortaklığı",
    body: "Proje; akademik uzmanlığı, yerel yönetim deneyimini ve sivil toplum katılımını bir araya getiren ulusötesi bir konsorsiyum tarafından uygulanır.",
    partners: "Proje Ortakları",
    team: "Proje Ekibi",
    teamBody: "Partner kurumlar ve ekip iletişim bilgileri aşağıda listelenir. Fotoğraflar aynı yapı üzerinden daha sonra eklenebilir.",
    programme: "Program görünürlüğü"
  },
  en: {
    title: "Project partnership",
    body: "The project is implemented by a transnational consortium combining academic expertise, local governance experience, and civil society engagement.",
    partners: "Project Partners",
    team: "Project Team",
    teamBody: "Partner institutions and team contact details are listed below. Photos can be added later through the same structure.",
    programme: "Programme visibility"
  },
  ro: {
    title: "Parteneriatul proiectului",
    body: "Proiectul este implementat de un consorțiu transnațional care combină expertiza academică, experiența administrației locale și implicarea societății civile.",
    partners: "Parteneri de proiect",
    team: "Echipa proiectului",
    teamBody: "Instituțiile partenere și datele de contact ale echipei sunt listate mai jos. Fotografiile pot fi adăugate ulterior prin aceeași structură.",
    programme: "Vizibilitatea programului"
  }
};

type ProjectTeamGroup = {
  partner: string;
  slug: string;
  people: ProjectTeamMember[];
};

type ProjectTeamMember = {
  name: string;
  role?: string;
  email?: string;
  photo?: string;
};

const defaultProjectTeam: ProjectTeamGroup[] = [
  {
    partner: "Istanbul Nisantasi University",
    slug: "istanbul-nisantasi-university",
    people: [
      { name: "Erdal Bayraktar", role: "Project Coordinator", email: "erdal.bayraktar@nisantasi.edu.tr" },
      { name: "Başak Zeynep Tüzün Gördük", role: "Youth Participation and Advocacy Expert", email: "basakzeynep.tuzun@nisantasi.edu.tr" },
      { name: "Umut Dumangür", role: "Reporting Expert", email: "umut.dumangur@nisantasi.edu.tr" },
      { name: "Anılcan Arslan", role: "Financial Manager", email: "anilcan.arslan@nisantasi.edu.tr" },
      { name: "Çiğdem Üstün", role: "Governance Expert", email: "cigdem.ustun@nisantasi.edu.tr" },
      { name: "Melek Kılıçgedik", role: "Communication Manager", email: "melek.kilicgedik@nisantasi.edu.tr" },
      { name: "Sıla Cirav", role: "Project Assistant", email: "silacirav@gmail.com" },
      { name: "Gökhan Fidan", role: "Communication Assistant", email: "gokhan.fidan@nisantasi.edu.tr" }
    ]
  },
  {
    partner: "ALDA Moldova",
    slug: "alda-moldova",
    people: [
      { name: "Ecaterina Popa", role: "Project Manager", email: "ecaterina@aldaintranet.org" },
      { name: "Natalia Karmanova", role: "Financial Manager", email: "natalia.karmanova@aldaintranet.org" },
      { name: "Stefan Gorban", role: "Communication Manager", email: "stefan.gorban@aldaintranet.org" },
      { name: "Viorica Tudos", role: "Team Manager", email: "viorica.tudos@aldaintranet.org" }
    ]
  },
  {
    partner: "Galati Municipality",
    slug: "galati-municipality",
    people: [
      { name: "Cristi Ochiu", role: "Project Manager", email: "cristi.ochiu@primariagalati.ro" },
      { name: "Alina Radu", role: "Communication Responsible", email: "alina.bocaneala@primariagalati.ro" },
      { name: "Mădălina Panteliana Susma", role: "Financial Responsible", email: "madalina.costin@primariagalati.ro" },
      { name: "Nicoleta Daniela Holban", role: "Public Administration Expert", email: "manole.nicoleta@primariagalati.ro" },
      { name: "Anca Reves", role: "Youth Expert", email: "anca.reves@primariagalati.ro" },
      { name: "Anca Marcu", role: "Reporting & Quality Control Responsible", email: "anca.marcu@primariagalati.ro" }
    ]
  },
  {
    partner: "Tekirdag Metropolitan Municipality",
    slug: "tekirdag-metropolitan-municipality",
    people: [
      { name: "Nilgün Erkmen Gökaş", role: "Head of Climate Change and Zero Waste Department", email: "nilgun.erkmen@tekirdag.bel.tr" },
      { name: "Duygu Özer", role: "Project Officer", email: "duygu.ozer@tekirdag.bel.tr" },
      { name: "Tuğçe Sezen", role: "Climate Expert", email: "tugce.sezen@tekirdag.bel.tr" },
      { name: "Nazım Güveloğlu", role: "Project Coordinator", email: "nguveloglu@hotmail.com" },
      { name: "Ece Kalyoncuoğlu", role: "Communication Assistant", email: "ecekalyoncuoglu@gmail.com" }
    ]
  }
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseTeamMember(value: string): ProjectTeamMember {
  const parts = value.split(",").map((part) => part.trim()).filter(Boolean);
  const photo = parts.find((part) => /^https?:\/\//.test(part) || part.startsWith("/"));
  const email = parts.find((part) => part.includes("@"));
  const contentParts = parts.filter((part) => part !== photo && part !== email);
  const [name = value, ...roleParts] = contentParts;

  return {
    name,
    role: roleParts.join(", ") || undefined,
    email,
    photo
  };
}

function parseProjectTeamText(value: string): ProjectTeamGroup[] {
  const blocks = value
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  if (!blocks.length) return defaultProjectTeam;

  return blocks
    .map((block) => {
      const [partner = "", ...people] = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      return {
        partner,
        slug: slugify(partner),
        people: people.map(parseTeamMember)
      };
    })
    .filter((item) => item.partner && item.people.length);
}

export default async function PartnershipPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [partners, project, site] = await Promise.all([getPartnerProfiles(), getProjectSettings(), getSiteSettings()]);
  const page = {
    ...copy[locale],
    title: site.partnershipTitle[locale],
    body: site.partnershipBody[locale],
    partners: site.partnershipPartnersTitle[locale],
    team: site.partnershipTeamTitle[locale],
    teamBody: site.partnershipTeamBody[locale],
    programme: site.partnershipProgrammeTitle[locale]
  };
  const programme = partners.find((partner) => partner.isProgramme);
  const projectPartners = partners.filter((partner) => !partner.isProgramme);
  const projectTeam = parseProjectTeamText(site.projectTeamText[locale]);
  const projectTeamBySlug = new Map(projectTeam.map((team) => [team.slug, team]));

  return (
    <main className="page-shell">
      <section className="relative isolate overflow-hidden bg-[#152235] px-4 pb-16 pt-32 text-white sm:px-6 sm:pb-20 sm:pt-40 lg:px-8">
        <video autoPlay loop muted playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover opacity-35">
          <source src={site.heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#152235]/78" />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-leaf">{page.title}</p>
          <h1 className="mt-5 max-w-5xl text-balance text-4xl font-extrabold leading-[1.04] sm:text-7xl">{page.title}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/75 sm:text-xl sm:leading-9">{page.body}</p>
        </div>
      </section>

      {programme ? (
        <section id={`partner-${programme.slug}`} className="bg-white px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.58fr_1.42fr] lg:items-center">
            <div className="flex min-h-64 items-center justify-center bg-[#f4f7f3] p-7 ring-1 ring-ink/10">
              <Image src={programme.src} alt={programme.name} width={programme.width} height={programme.height} className="max-h-60 w-auto object-contain" />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-sky">{page.programme}</p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-ink sm:text-5xl">{programme.name}</h2>
              <p className="mt-5 max-w-3xl text-base leading-8 text-ink/70">{programme.description[locale]}</p>
              <p className="mt-5 max-w-3xl border-l-4 border-leaf bg-leaf/10 px-5 py-4 text-sm font-bold leading-7 text-ink/75">{project.fundingText[locale]}</p>
            </div>
          </div>
        </section>
      ) : null}

      <section id="project-partners" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-9 max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-sky">{page.title}</p>
          <h2 className="mt-5 text-balance text-3xl font-extrabold leading-tight text-ink sm:text-5xl">{page.partners}</h2>
        </div>
        <div className="grid items-stretch gap-5 md:grid-cols-2">
          {projectPartners.map((partner, index) => {
            const team = projectTeamBySlug.get(partner.slug);

            return (
              <article
                id={`partner-${partner.slug}`}
                key={partner.slug}
                className="flex scroll-mt-32 flex-col bg-white p-5 shadow-[0_18px_70px_rgba(37,61,143,0.08)] ring-1 ring-ink/10"
              >
                <div className="flex min-h-32 items-center justify-center bg-[#f4f7f3] p-5">
                  <Image src={partner.src} alt={partner.name} width={partner.width} height={partner.height} className="max-h-24 w-auto object-contain" />
                </div>
                <div className="mt-5 flex flex-1 flex-col">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-leaf">
                    {String(index + 1).padStart(2, "0")} / {partner.role[locale]} / {partner.country[locale]}
                  </p>
                  <h3 className="mt-3 text-2xl font-extrabold leading-tight text-ink">{partner.name}</h3>
                  <p className="mt-4 text-sm leading-7 text-ink/68">{partner.description[locale]}</p>

                  {team ? (
                    <details className="group mt-5 border-y border-ink/10 py-1">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-extrabold uppercase tracking-[0.14em] text-basin">
                        <span>{page.team}</span>
                        <span className="grid h-8 w-8 shrink-0 place-items-center border border-ink/15 text-lg text-leaf transition group-open:rotate-45">+</span>
                      </summary>
                      <ul className="grid gap-3 pb-4">
                        {team.people.map((person) => (
                          <li key={`${partner.slug}-${person.email ?? person.name}`} className="flex min-w-0 gap-3 bg-[#f7faf6] p-3">
                            <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden bg-white ring-1 ring-ink/10">
                              {person.photo ? (
                                <Image src={person.photo} alt={person.name} width={96} height={96} className="h-full w-full object-cover" />
                              ) : (
                                <span className="text-sm font-extrabold text-basin/45">{person.name.slice(0, 1)}</span>
                              )}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-extrabold leading-5 text-ink">{person.name}</span>
                              {person.role ? <span className="mt-1 block text-xs font-bold leading-5 text-ink/60">{person.role}</span> : null}
                              {person.email ? <span className="mt-1 block break-words text-xs font-bold leading-5 text-basin">{person.email}</span> : null}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : null}

                  {partner.address ? <p className="mt-auto border-t border-ink/10 pt-4 text-sm font-bold leading-6 text-basin">{partner.address[locale]}</p> : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <PartnerAddressMap locale={locale} partners={projectPartners} site={site} />
    </main>
  );
}
