"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

const TITLE = "¡Tòpas!";
const ease = [0.34, 1.4, 0.64, 1] as const;

/**
 * Hero — cinematic layer:
 *  - masked character reveal on the poster headline
 *  - scrubbed parallax: copy drifts down, collage drifts up, "¡Hola!" rotates
 */
export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      const trigger = { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: 0.6 } as const;
      gsap.to(".hero-copy", { yPercent: 9, ease: "none", scrollTrigger: { ...trigger } });
      gsap.to(".hero-collage", { yPercent: -13, ease: "none", scrollTrigger: { ...trigger } });
      gsap.to(".hero-hola", { y: -46, rotate: -10, ease: "none", scrollTrigger: { ...trigger } });
      gsap.to(".hero-scroll-cue", {
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "25% top", scrub: true },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reduce]);

  const pop = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 30, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.75, delay, ease },
  });

  return (
    <section id="top" ref={rootRef} className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
        {/* ── copy ── */}
        <div className="hero-copy">
          <motion.p {...pop(0.05)} className="text-[13px] font-bold uppercase tracking-[0.24em] text-red">
            Vicques · JU — Tapas &amp; Bar
          </motion.p>

          {/* masked character reveal */}
          <h1 className="display-black mt-5 flex text-[clamp(3.6rem,12vw,8.5rem)] text-ink" aria-label="¡Tòpas!">
            {TITLE.split("").map((c, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em]" aria-hidden="true">
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: "115%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: 0.12 + i * 0.055, ease: [0.16, 1, 0.3, 1] }}
                >
                  {c}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            {...pop(0.34)}
            className="hand mt-2 -rotate-2 text-[clamp(2rem,5vw,3.4rem)] text-red"
          >
            la cuisine hispano-suisse du Topaze
          </motion.p>

          <motion.p {...pop(0.44)} className="mt-8 max-w-[48ch] text-[17.5px] leading-relaxed text-ink-soft">
            Pinchos, cazuelas et cerveza dans un petit lieu où l’on vient
            “juste boire un verre”… avant de rester beaucoup plus longtemps que
            prévu.
          </motion.p>

          <motion.div {...pop(0.54)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#horaires"
              className="rounded-full bg-red px-7 py-3.5 text-[14.5px] font-bold text-white shadow-[0_16px_34px_-16px_rgba(194,46,32,0.9)] transition duration-200 hover:bg-red-deep"
            >
              Horaires &amp; adresse
            </a>
            <a
              href="#carte"
              className="rounded-full border border-ink/15 bg-white px-7 py-3.5 text-[14.5px] font-bold text-ink transition duration-200 hover:border-red hover:text-red"
            >
              Miam →
            </a>
          </motion.div>

          <motion.p {...pop(0.64)} className="mt-8 flex flex-wrap items-center gap-3 text-[14.5px] font-semibold text-ink-soft">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-olive" aria-hidden="true" />
            La cuisine est ouverte
            <span className="text-ink-soft">—</span>
            pas de carte, on sert jusqu’à épuisement
          </motion.p>

          <a
            href="#definition"
            className="hero-scroll-cue mt-10 flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.22em] text-ink-soft"
          >
            <motion.span
              aria-hidden="true"
              animate={reduce ? undefined : { y: [0, 7, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="block h-10 w-px bg-gradient-to-b from-red to-transparent"
            />
            Scroll
          </a>
        </div>

        {/* ── photo collage ── */}
        <div className="hero-collage relative mx-auto aspect-[4/4.4] w-full max-w-[540px]">
          <motion.figure {...pop(0.3)} className="absolute inset-x-0 top-0 h-[64%] rotate-[-1.5deg]">
            <Image
              src="/photos/pincho-hero.jpg"
              alt="Assiette de tapas partagée"
              fill
              sizes="(max-width: 1024px) 92vw, 46vw"
              priority
              className="photo"
            />
          </motion.figure>

          <motion.figure
            {...pop(0.44)}
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 left-[4%] h-[46%] w-[58%] rotate-[2deg]"
          >
            <Image
              src="/photos/dish-potato.jpg"
              alt="Patatas bravas"
              fill
              sizes="(max-width: 1024px) 55vw, 26vw"
              className="photo"
            />
          </motion.figure>

          <motion.figure
            {...pop(0.56)}
            animate={reduce ? undefined : { y: [0, 12, 0] }}
            transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="absolute bottom-[6%] right-[2%] h-[40%] w-[44%] rotate-[-3deg]"
          >
            <Image
              src="/photos/dish-beer.jpg"
              alt="Un verre de bière"
              fill
              sizes="(max-width: 1024px) 42vw, 22vw"
              className="photo"
            />
          </motion.figure>

          <span className="hero-hola pointer-events-none absolute right-[6%] top-[2%]">
            <motion.span
              {...pop(0.68)}
              className="hand block rotate-[8deg] text-[clamp(2.2rem,5vw,3.2rem)] text-red"
              aria-hidden="true"
            >
              ¡Hola!
            </motion.span>
          </span>
        </div>
      </div>
    </section>
  );
}
