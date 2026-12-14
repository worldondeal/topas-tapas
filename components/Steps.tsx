"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";
import { scrollReduce } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { es: "El pan", fr: "Une tranche de pain, dorée." },
  { es: "La raclette", fr: "Qui fond. Lentement." },
  { es: "El pepinillo", fr: "Le cornichon, croquant." },
  { es: "La cebolla", fr: "Un oignon grelot, tout rond." },
  { es: "¡El pic!", fr: "Planté. Prêt. ¡Vamos!" },
];

/**
 * "Un pincho, c'est simple" — cinematic layer:
 *  - sticky photo settles from scale 1.14 → 1 (scrubbed)
 *  - the active step tracks scroll progress (01 → 05 highlight)
 */
export default function Steps() {
  const rootRef = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (scrollReduce()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".steps-photo img",
        { scale: 1.14 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 85%",
            end: "bottom 55%",
            scrub: 0.7,
          },
        }
      );

      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top 45%",
        end: "bottom 65%",
        onUpdate: (self) => {
          const idx = Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length));
          setStep((prev) => (prev === idx ? prev : idx));
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="pincho" ref={rootRef} className="scroll-mt-20 py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        {/* sticky photo */}
        <div className="lg:sticky lg:top-28">
          <Reveal>
            <figure className="steps-photo relative aspect-[4/5] w-full overflow-hidden rounded-[22px] shadow-[0_28px_56px_-26px_rgba(23,17,15,0.35)]">
              <Image
                src="/photos/steps-pincho.jpg"
                alt="Des tapas et un verre de bière sur une table"
                fill
                sizes="(max-width: 1024px) 92vw, 38vw"
                className="photo rounded-none shadow-none"
              />
            </figure>
            <p className="hand mt-4 -rotate-1 text-center text-[clamp(1.5rem,3vw,2rem)] text-red">
              cinq étapes, zéro stress
            </p>
          </Reveal>
        </div>

        {/* steps */}
        <div>
          <Reveal>
            <p className="text-[13px] font-bold uppercase tracking-[0.24em] text-red">
              Pinchos · Cazuelas
            </p>
            <h2 className="display mt-4 text-[clamp(2.4rem,6vw,4.5rem)] text-ink">
              Un pincho,
              <br />
              c’est <span className="serif-italic text-red">simple.</span>
            </h2>
          </Reveal>

          <ol className="mt-10">
            {STEPS.map((s, i) => {
              const active = i === step;
              return (
                <li key={s.es}>
                  <Reveal delay={i * 0.06}>
                    <div
                      className={`group -mx-4 flex items-baseline gap-5 rounded-2xl border-t border-dashed border-ink/20 px-4 py-6 transition-colors duration-300 md:gap-8 ${
                        active ? "bg-paper" : ""
                      }`}
                    >
                      <span
                        className={`display shrink-0 text-[clamp(2rem,5vw,3.2rem)] transition-all duration-300 ${
                          active ? "scale-110 text-red" : "text-ink/60"
                        }`}
                      >
                        0{i + 1}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`display text-[clamp(1.5rem,3.6vw,2.2rem)] transition-colors duration-300 ${
                            active ? "text-ink" : "text-ink/70"
                          }`}
                        >
                          {s.es}
                        </p>
                        <p className="mt-1.5 text-[16.5px] text-ink-soft md:text-[18px]">{s.fr}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
