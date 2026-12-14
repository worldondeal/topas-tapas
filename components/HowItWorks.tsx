"use client";

import Image from "next/image";
import Reveal from "./Reveal";

const RULES = [
  { n: "1", t: "Tu coches tes envies", d: "Tu pointes ce qui te fait envie sur la grande ardoise du bar." },
  { n: "2", t: "Tu reçois un beeper", d: "Tu t’installes, tu bois un verre, le beeper vibre quand c’est prêt." },
  { n: "3", t: "Tu partages", d: "(ou pas — on ne juge pas, on goûte.)" },
];

/** How it works — the beeper system, on a warm dark band with the bar photo. */
export default function HowItWorks() {
  return (
    <section className="bg-ink py-16 text-cream md:py-24">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <figure className="relative aspect-[5/4] w-full">
              <Image
                src="/photos/bar-interior.jpg"
                alt="Intérieur chaleureux d'un bar à tapas"
                fill
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="photo"
              />
            </figure>
            <p className="hand mt-4 rotate-1 text-[clamp(1.5rem,3vw,2rem)] text-[#ffd97a]">
              ¡Ven a probar!
            </p>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-[13px] font-bold uppercase tracking-[0.24em] text-[#ffd97a]">
                Sans réservation, sans guindail
              </p>
              <h2 className="display mt-4 text-[clamp(2.2rem,5.5vw,4rem)]">
                Comment ça marche{" "}
                <span className="serif-italic text-[#ffd97a]">ici.</span>
              </h2>
              <p className="mt-5 max-w-[46ch] text-[16.5px] leading-relaxed text-cream/70">
                Tu arrives, tu pointes, tu patientes avec un verre. Le reste, c’est
                du boulot de beeper.
              </p>
            </Reveal>

            <ol className="mt-10 grid gap-5">
              {RULES.map((r, i) => (
                <li key={r.n}>
                  <Reveal delay={i * 0.1}>
                    <div className="flex gap-5 rounded-[22px] bg-cream/[0.06] p-6 transition-colors duration-200 hover:bg-cream/[0.1]">
                      <span className="display text-[42px] leading-none text-[#ffd97a]">{r.n}</span>
                      <div>
                        <h3 className="display text-[22px] leading-tight">{r.t}</h3>
                        <p className="mt-2 text-[15.5px] leading-relaxed text-cream/70">{r.d}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
