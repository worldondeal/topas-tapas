"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import Reveal from "./Reveal";
import { scrollReduce } from "@/lib/motion";

type Dish = {
  name: string;
  es: string;
  desc: string;
  photo: string;
};

const MENU: Dish[] = [
  {
    name: "Le Suisse",
    es: "raclette · cornichon · oignon grelot",
    desc: "Sur son pain, planté sur son pic. À manger en une ou deux bouchées.",
    photo: "/photos/dish-raclette.jpg",
  },
  {
    name: "La Suissesse",
    es: "pommes de terre · petite cocotte",
    desc: "Même recette, autre façon — servie dans sa petite cocotte qui refroidit jamais.",
    photo: "/photos/dish-potato.jpg",
  },
  {
    name: "Le Chalutier",
    es: "crevettes · sauce cocktail · oignons crispy",
    desc: "Des crevettes qui croquent, une sauce qui n’en fait pas trop.",
    photo: "/photos/dish-shrimp.jpg",
  },
  {
    name: "La Chalutière",
    es: "crevettes · cazuela · crispy",
    desc: "La version mijotée, à racler jusqu’à la dernière cuillère.",
    photo: "/photos/dish-cazuela.jpg",
  },
  {
    name: "Le Pêcheur",
    es: "thon · mayo · persil",
    desc: "Simple, frais, et il disparaît en quatre bouchées.",
    photo: "/photos/dish-tuna.jpg",
  },
  {
    name: "La Sudiste",
    es: "olives · piment · huile d’olive",
    desc: "Pour accompagner la deuxième bière. Et la troisième.",
    photo: "/photos/dish-beer.jpg",
  },
];

/**
 * Photo gallery — cinematic layer: every photo settles from scale 1.18 → 1
 * as it enters the viewport (scroll-scrubbed), over the staggered card reveal.
 */
export default function Gallery() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (scrollReduce()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".g-img").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.18 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest("figure"),
              start: "top 96%",
              end: "top 42%",
              scrub: 0.6,
            },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="carte" ref={rootRef} className="scroll-mt-20 border-t border-ink/10 py-16 md:py-24">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.24em] text-red">
                La cuisine hispano-suisse du Topaze
              </p>
              <h2 className="display mt-4 text-[clamp(2.6rem,7vw,5rem)] text-ink">
                Mucho
                <span className="serif-italic text-red"> délicieuse.</span>
              </h2>
            </div>
            <p className="max-w-[38ch] text-[16.5px] leading-relaxed text-ink-soft">
              Pas de carte imprimée : les noms changent selon l’humeur du chef.
              Voici des indices.
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {MENU.map((d, i) => (
            <li key={d.name}>
              <Reveal delay={(i % 3) * 0.1} y={36}>
                <article className="group">
                  <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px]">
                    <Image
                      src={d.photo}
                      alt={d.name}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                      className="g-img photo rounded-none shadow-none"
                    />
                  </figure>

                  <div className="mt-5 flex items-baseline gap-3">
                    <h3 className="hand -rotate-1 text-[clamp(2rem,4vw,2.6rem)] text-red">
                      {d.name}
                    </h3>
                    <span className="flex-1 translate-y-[-6px] border-b border-dashed border-ink/25" />
                  </div>

                  <p className="mt-2 text-[13.5px] font-bold uppercase tracking-[0.08em] text-ink-soft">
                    {d.es}
                  </p>
                  <p className="mt-2.5 text-[15.5px] leading-relaxed text-ink-soft">{d.desc}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
