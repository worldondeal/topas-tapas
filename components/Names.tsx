"use client";

import Reveal from "./Reveal";

const MASCULINE = ["Le Suisse", "Le Piqo", "Le Berger", "Le Chef", "Le Doux", "Le Pêcheur", "Le Chalutier", "Le Sudiste"];
const FEMININE = ["La Suissesse", "La Bergère", "La Cheffe", "La Douce", "La Pêcheuse", "La Chalutière", "La Sudiste", "La Forestière"];

/**
 * "Seize noms, un seul conseil" — two counter-scrolling name bands
 * (like the reference's lettering rows). Bands pause on hover/focus and
 * shear with scroll velocity via .skew-band. Tap a name → it jumps.
 */
function NameBand({
  names,
  reverse = false,
  delay = 0,
}: {
  names: string[];
  reverse?: boolean;
  delay?: number;
}) {
  const row = [...names, ...names];
  return (
    <div
      className={`marquee relative overflow-hidden border-y border-ink/10 py-3 ${
        reverse ? "marquee-reverse" : ""
      }`}
    >
      <div className="skew-band">
        <div className="marquee-track items-baseline" style={{ animationDelay: `${delay}s` }}>
          {row.map((n, i) => {
            const duplicate = i >= names.length;
            const inner = (
              <span
                className={`mx-5 inline-block cursor-pointer text-[clamp(1.7rem,4vw,2.8rem)] transition-colors duration-200 hover:text-red active:scale-110 ${
                  i % 2 ? "serif-italic text-ink-soft" : "display text-ink"
                }`}
              >
                {n}
              </span>
            );
            return duplicate ? (
              <span key={`${n}-dup-${i}`} aria-hidden="true">
                {inner}
              </span>
            ) : (
              <span key={n}>{inner}</span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Names() {
  return (
    <section className="border-t border-ink/10 bg-paper py-16 md:py-24">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-[760px] text-center">
            <p className="text-[13px] font-bold uppercase tracking-[0.24em] text-red">
              ¡Ven a probar! — Viens goûter.
            </p>
            <h2 className="display mt-5 text-[clamp(2.4rem,6.5vw,4.5rem)] text-ink">
              Pas de carte ici.
              <br />
              <span className="serif-italic text-red">Seize noms,</span> un seul conseil :
            </h2>
            <p className="hand mt-4 -rotate-1 text-[clamp(1.5rem,3vw,2.1rem)] text-olive">
              touche un nom, il saute
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10 grid gap-1">
          <NameBand names={MASCULINE} />
          <NameBand names={FEMININE} reverse delay={4} />
        </div>
      </Reveal>

      <div className="container-x">
        <Reveal delay={0.2}>
          <p className="mt-12 text-center text-[17px] text-ink-soft">
            <span className="display text-[28px] text-red">16</span> noms ·{" "}
            <span className="serif-italic text-red">1 seul conseil :</span> commande un
            peu plus que prévu.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
