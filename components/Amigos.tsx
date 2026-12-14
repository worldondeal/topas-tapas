"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import Reveal from "./Reveal";
import { scrollReduce } from "@/lib/motion";

/**
 * Amigos band — cinematic layer: the photo drifts vertically inside its
 * frame while the section scrolls past (classic parallax window).
 */
export default function Amigos() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (scrollReduce()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".amigos-img",
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="border-t border-ink/10 py-16 md:py-24">
      <div className="container-x">
        <Reveal>
          <figure className="relative aspect-[16/9] w-full overflow-hidden rounded-[26px] md:aspect-[21/9]">
            <div className="amigos-img absolute inset-x-0 -top-[12%] h-[124%]">
              <Image
                src="/photos/amigos.jpg"
                alt="Amis trinquant autour d'une table au bar"
                fill
                sizes="(max-width: 1240px) 96vw, 1160px"
                className="photo rounded-none shadow-none"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[26px]"
              style={{
                background:
                  "linear-gradient(to top, rgba(23,17,15,0.72) 0%, rgba(23,17,15,0.15) 45%, transparent 70%)",
              }}
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 md:p-10">
              <p className="hand text-[clamp(1.9rem,5vw,3.4rem)] leading-none text-[#ffd97a]">
                Un poco de todo, mucho de bueno
              </p>
              <p className="mt-3 max-w-[52ch] text-[15.5px] text-white/85">
                Synonyme : bande d’amigos. Dessiné par Piqo, vécu au Topaze.
              </p>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center">
            {["¡Salud!", "Terrasse", "Cerveza & vino", "Un poco picante", "Twint"].map((t) => (
              <span
                key={t}
                className="serif-italic text-[clamp(1.1rem,2.4vw,1.5rem)] text-ink-soft transition-colors duration-200 hover:text-red"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
