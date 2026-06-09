"use client";

import { useState } from "react";
import { BrainCircuit, Globe2, Landmark, UsersRound } from "lucide-react";

const icons = [UsersRound, Landmark, BrainCircuit, Globe2];

const styles = [
  { accent: "bg-leaf", border: "border-leaf", badge: "bg-leaf text-ink", soft: "bg-leaf/10" },
  { accent: "bg-sky", border: "border-sky", badge: "bg-sky text-white", soft: "bg-sky/10" },
  { accent: "bg-amber", border: "border-amber", badge: "bg-amber text-ink", soft: "bg-amber/10" },
  { accent: "bg-basin", border: "border-basin", badge: "bg-basin text-white", soft: "bg-basin/10" }
];

export function ObjectiveGrid({ objectives }: { objectives: string[] }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {objectives.map((objective, index) => {
          const style = styles[index % styles.length];
          const Icon = icons[index % icons.length];
          const isActive = active === index;

          return (
            <button
              key={objective}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={isActive}
              className={`group relative grid min-h-56 min-w-0 content-between overflow-hidden border bg-white p-4 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(37,61,143,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky ${
                isActive ? `${style.border} -translate-y-1 shadow-[0_18px_45px_rgba(37,61,143,0.14)]` : "border-ink/10"
              }`}
            >
              <span className={`absolute inset-x-0 top-0 h-1 transition-all duration-300 ${style.accent} ${isActive ? "h-2" : ""}`} />
              <span className="flex items-start justify-between gap-3">
                <span className={`grid h-10 w-10 shrink-0 place-items-center text-xs font-extrabold ${style.badge}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={`grid h-10 w-10 place-items-center transition duration-300 ${style.soft} ${isActive ? "scale-110" : "group-hover:scale-110"}`}>
                  <Icon className="h-5 w-5 text-basin" aria-hidden="true" />
                </span>
              </span>
              <span className="mt-7 min-w-0 break-words text-base font-extrabold leading-6 text-ink transition group-hover:text-basin">{objective}</span>
              <span className="mt-5 flex items-center gap-2">
                <span className={`h-1.5 transition-all duration-300 ${style.accent} ${isActive ? "w-16" : "w-8 group-hover:w-12"}`} />
                <span className="h-1.5 w-1.5 bg-ink/15" />
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid min-h-24 grid-cols-[auto_1fr] items-center gap-4 border border-ink/10 bg-white px-5 py-4 shadow-sm">
        <span className={`grid h-12 w-12 place-items-center text-sm font-extrabold ${styles[active % styles.length].badge}`}>
          {String(active + 1).padStart(2, "0")}
        </span>
        <p className="min-w-0 break-words text-base font-extrabold leading-6 text-ink sm:text-lg">{objectives[active]}</p>
      </div>
    </div>
  );
}
