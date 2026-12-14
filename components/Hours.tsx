"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";

type Row = { day: string; short: string; time: string; closed?: boolean; jsDay: number };

const ROWS: Row[] = [
  { day: "Lundi", short: "LUN", time: "Fermé", closed: true, jsDay: 1 },
  { day: "Mardi", short: "MAR", time: "Fermé", closed: true, jsDay: 2 },
  { day: "Mercredi", short: "MER", time: "18h30 → 22h30", jsDay: 3 },
  { day: "Jeudi", short: "JEU", time: "18h30 → 22h30", jsDay: 4 },
  { day: "Vendredi", short: "VEN", time: "17h00 → 22h30", jsDay: 5 },
  { day: "Samedi", short: "SAM", time: "Fermé", closed: true, jsDay: 6 },
  { day: "Dimanche", short: "DIM", time: "Fermé", closed: true, jsDay: 0 },
];

/** Opening hours — highlights today after mount (avoids hydration mismatch). */
export default function Hours() {
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    setToday(new Date().getDay());
  }, []);

  return (
    <section id="horaires" className="scroll-mt-20 border-t-[3px] border-ink bg-paper-2 py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <p className="text-[13px] font-extrabold uppercase tracking-[0.24em] text-red">
            La cuisine est ouverte
          </p>
          <h2 className="display mt-4 text-[clamp(2.6rem,7vw,5rem)] text-ink">
            Horaires
          </h2>
          <p className="mt-5 max-w-[40ch] text-[17px] leading-relaxed text-ink/75">
            Trois soirs par semaine, jusqu’à épuisement des pinchos. Le reste du
            temps, on fait sécher le linge.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="tel:+41324356415"
              className="rounded-full bg-red px-6 py-3.5 text-[14.5px] font-bold text-white shadow-[0_16px_32px_-16px_rgba(211,58,44,0.9)] transition duration-200 hover:bg-red-deep"
            >
              032 435 64 15
            </a>
            <a
              href="#ou"
              className="rounded-full border border-ink/15 px-6 py-3.5 text-[14.5px] font-bold text-ink transition duration-200 hover:border-red hover:text-red"
            >
              Itinéraire
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="soft-card overflow-hidden">
            <ul>
              {ROWS.map((r) => {
                const isToday = today === r.jsDay;
                return (
                  <li
                    key={r.short}
                    className={`flex items-center justify-between gap-4 border-b border-dashed border-ink/15 px-6 py-4 last:border-0 ${
                      isToday ? "bg-[#f7ecd6]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="w-14 text-[13px] font-bold uppercase tracking-wider text-ink-soft">
                        {r.short}
                      </span>
                      <span
                        className={`display text-[clamp(1.2rem,3vw,1.7rem)] ${
                          r.closed ? "text-ink/60" : "text-ink"
                        }`}
                      >
                        {r.day}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      {isToday && (
                        <span className="hand -rotate-3 text-[22px] text-olive">
                          ¡Hoy!
                        </span>
                      )}
                      <span
                        className={`text-[15.5px] font-bold ${
                          r.closed ? "text-ink-soft" : "text-red"
                        }`}
                      >
                        {r.time}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
