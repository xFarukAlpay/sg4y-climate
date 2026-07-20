import { BrainCircuit, Globe2, Landmark, UsersRound } from "lucide-react";

const icons = [UsersRound, Landmark, BrainCircuit, Globe2];

const styles = [
  { accent: "bg-leaf", hoverBorder: "hover:border-leaf", badge: "bg-leaf text-ink", soft: "bg-leaf/10" },
  { accent: "bg-sky", hoverBorder: "hover:border-sky", badge: "bg-sky text-white", soft: "bg-sky/10" },
  { accent: "bg-amber", hoverBorder: "hover:border-amber", badge: "bg-amber text-ink", soft: "bg-amber/10" },
  { accent: "bg-basin", hoverBorder: "hover:border-basin", badge: "bg-basin text-white", soft: "bg-basin/10" }
];

export function ObjectiveGrid({ objectives }: { objectives: string[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {objectives.map((objective, index) => {
        const style = styles[index % styles.length];
        const Icon = icons[index % icons.length];

        return (
          <article
            key={objective}
            className={`group relative grid min-h-56 min-w-0 content-between overflow-hidden border border-ink/10 bg-white p-4 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(37,61,143,0.14)] ${style.hoverBorder}`}
          >
            <span className={`absolute inset-x-0 top-0 h-1 transition-all duration-300 group-hover:h-2 ${style.accent}`} />
            <span className="flex items-start justify-between gap-3">
              <span className={`grid h-10 w-10 shrink-0 place-items-center text-xs font-extrabold ${style.badge}`}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={`grid h-10 w-10 place-items-center transition duration-300 group-hover:scale-110 ${style.soft}`}>
                <Icon className="h-5 w-5 text-basin" aria-hidden="true" />
              </span>
            </span>
            <span className="mt-7 min-w-0 break-words text-base font-extrabold leading-6 text-ink transition group-hover:text-basin">{objective}</span>
            <span className="mt-5 flex items-center gap-2">
              <span className={`h-1.5 w-8 transition-all duration-300 group-hover:w-12 ${style.accent}`} />
              <span className="h-1.5 w-1.5 bg-ink/15" />
            </span>
          </article>
        );
      })}
    </div>
  );
}
