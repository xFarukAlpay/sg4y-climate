import Image from "next/image";

const partners = [
  { name: "Interreg NEXT Black Sea Basin", src: "/assets/partners/00-interreg-next.png", isProgramme: true },
  { name: "Istanbul Nişantaşı University", src: "/assets/partners/01-inu.png" },
  { name: "ALDA Moldova", src: "/assets/partners/02-alda.png" },
  { name: "Galati Municipality", src: "/assets/partners/03-galati.jpg" },
  { name: "Tekirdağ Metropolitan Municipality", src: "/assets/partners/04-tbb.png" }
];

export function PartnerStrip() {
  const items = [...partners, ...partners];

  return (
    <div className="logo-rail border-y border-ink/10 bg-white py-6">
      <div className="logo-track">
        {items.map((partner, index) => (
          <div key={`${partner.name}-${index}`} className={`mx-8 flex shrink-0 items-center justify-center ${partner.isProgramme ? "h-28 w-80 sm:w-96" : "h-20 w-44 sm:w-56"}`}>
            <Image src={partner.src} alt={partner.name} width={partner.isProgramme ? 420 : 190} height={partner.isProgramme ? 157 : 84} className={`${partner.isProgramme ? "max-h-28" : "max-h-14"} w-auto object-contain grayscale transition duration-300 hover:grayscale-0`} />
          </div>
        ))}
      </div>
    </div>
  );
}
