"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";
import { scrollReduce } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

type Token = { text: string; hl: boolean };

/** Splits text into word tokens; «…» marks the red-italic highlight chunks. */
function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  let hl = false;
  for (const raw of text.split(" ")) {
    if (raw.includes("«")) hl = true;
    const clean = raw.replace(/[«»]/g, "");
    if (clean) tokens.push({ text: clean, hl });
    if (raw.includes("»")) hl = false;
  }
  return tokens;
}

const P1 =
  "Petit lieu où l’on vient «\"juste boire un verre\",» avant de commander un tapas, puis un deuxième, puis quelque chose à partager, puis de finalement rester beaucoup plus longtemps que prévu.";
const P2 =
  "Endroit connu pour provoquer une augmentation soudaine de l’appétit, des «\"allez, encore un\"» et des soirées qui finissent rarement à l’heure annoncée.";

function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {tokenize(text).map((t, i) => (
        <span
          key={i}
          className={`def-word ${t.hl ? "serif-italic text-red" : ""} ${className}`}
        >
          {t.text}{" "}
        </span>
      ))}
    </>
  );
}

/**
 * Dictionary block — scrubbed word-by-word reveal:
 * words sit dimmed and ink in as you scroll through the section.
 */
export default function Definition() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (scrollReduce()) return;
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".def-word");
      gsap.set(words, { opacity: 0.16 });
      gsap.to(words, {
        opacity: 1,
        ease: "none",
        stagger: 0.4,
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 72%",
          end: "bottom 62%",
          scrub: 0.6,
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="definition"
      ref={rootRef}
      className="scroll-mt-20 border-y border-ink/10 bg-paper py-16 md:py-24"
    >
      <div className="container-x max-w-[900px]">
        <Reveal>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <h2 className="display text-[clamp(3rem,9vw,6rem)] text-red">Tòpas</h2>
            <p className="font-mono text-[15px] font-semibold tracking-wider text-ink-soft">
              [TÒ-PAS]
            </p>
            <p className="text-[15px] font-bold uppercase tracking-wide text-ink-soft">
              nom masculin
            </p>
            <p className="serif-italic text-[17px] text-olive">• presque espagnol</p>
          </div>
        </Reveal>

        <div className="dashed-rule my-8" />

        <p className="display text-[clamp(1.3rem,3vw,2rem)] font-medium leading-[1.55] text-ink">
          <Words text={P1} />
        </p>

        <p className="mt-6 text-[17px] leading-[1.85] text-ink-soft">
          <Words text={P2} />
        </p>

        <Reveal delay={0.1}>
          <div className="soft-card mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 px-6 py-5">
            <span className="text-[13px] font-bold uppercase tracking-[0.14em] text-red">
              Synonymes :
            </span>
            {["piège délicieux", "bande d’amigos", "faim soudaine"].map((s) => (
              <span
                key={s}
                className="serif-italic rounded-full border border-ink/15 bg-paper px-4 py-1.5 text-[16px] text-ink"
              >
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
