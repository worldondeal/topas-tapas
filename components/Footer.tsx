"use client";

import { useState } from "react";
import { Pincho } from "./Illustrations";

/**
 * Easter egg — "Psst… touche les pinchos."
 * Tap the pinchos: each one jumps and stamps a counter.
 */
function PinchoTouch() {
  const [count, setCount] = useState(0);
  const [lastTap, setLastTap] = useState<number | null>(null);

  const tap = (i: number) => {
    setCount((c) => c + 1);
    setLastTap(i);
    window.setTimeout(() => setLastTap((cur) => (cur === i ? null : cur)), 600);
  };

  return (
    <div className="rounded-[22px] bg-white/70 p-6 shadow-[0_18px_40px_-26px_rgba(23,17,15,0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="hand -rotate-1 text-[24px] text-red">Psst… touche les pinchos.</p>
        <p
          aria-live="polite"
          className="text-[13.5px] font-semibold text-ink-soft"
        >
          {count === 0 ? "0 — personne n’a goûté" : `¡Uno más! × ${count}`}
        </p>
      </div>

      <div className="mt-4 flex items-end gap-5">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => tap(i)}
            aria-label={`Toucher le pincho ${i + 1}`}
            className={`w-20 cursor-pointer transition-transform duration-300 md:w-24 ${
              lastTap === i ? "-translate-y-3 scale-110 rotate-[-8deg]" : "hover:-translate-y-1.5"
            }`}
          >
            <Pincho className="w-full" />
          </button>
        ))}
      </div>
    </div>
  );
}

const COLUMNS = [
  { title: "Tòpas", links: ["Un pincho", "La cuisine", "Seize noms", "Horaires"] },
  { title: "Le Topaze", links: ["La terrasse", "Les concerts", "Les quiz", "bar-topaze.ch"] },
  { title: "Suivre", links: ["@topas_food", "@barletopaze", "Itinéraire", "Nous appeler"] },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-paper pt-16 text-ink">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          {/* sign-off + easter egg */}
          <div>
            <p className="display text-[clamp(3rem,9vw,5.5rem)] leading-none text-ink">
              ¡<span className="serif-italic text-red">Salud!</span>
            </p>
            <p className="mt-5 max-w-[42ch] text-[16px] leading-relaxed text-ink-soft">
              Tòpas by Topaze — tapas &amp; bar dans le Jura. On ouvre trois soirs,
              on ferme quand il n’y a plus de pain.
            </p>
            <div className="mt-8 max-w-[430px]">
              <PinchoTouch />
            </div>
          </div>

          {/* link columns */}
          <div className="grid gap-8 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-red">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#top"
                        className="cursor-pointer text-[14.5px] text-ink-soft transition-colors duration-200 hover:text-red"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-ink/10 py-6 text-[13px] text-ink-soft md:flex-row">
          <p>© 2026 Tòpas by Topaze — Rte Principale 28, 2824 Vicques</p>
          <p className="hand text-[19px] text-red">Traduction : aux fourneaux, gamin !</p>
        </div>
        <p className="pb-6 text-[11.5px] text-ink-soft">
          Photos : contributeurs Wikimedia Commons (CC0 / CC BY / CC BY-SA) — crédits dans
          public/photos/credits.txt · Démo de portfolio, non affiliée au Bar Le Topaze.
        </p>
      </div>
    </footer>
  );
}
