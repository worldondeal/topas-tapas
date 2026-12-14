"use client";

import { useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Cinematic motion layer:
 *  - Lenis inertia scrolling piped into GSAP's ticker
 *  - scroll velocity → CSS `--skew` (marquee bands shear while you scroll)
 *  - in-page anchors routed through Lenis
 *  - full reduced-motion fallback: native scroll, no skew
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    document.body.classList.add("cursor-custom");

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.3,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // scroll velocity → band shear + lateral shift (the "4D" band drag)
    let skew = 0;
    let shift = 0;
    const skewTick = () => {
      const velocity = (lenis as unknown as { velocity?: number }).velocity ?? 0;
      const targetSkew = gsap.utils.clamp(-3.5, 3.5, velocity * 0.05);
      const targetShift = gsap.utils.clamp(-24, 24, velocity * 0.45);
      skew += (targetSkew - skew) * 0.12;
      shift += (targetShift - shift) * 0.12;
      document.documentElement.style.setProperty("--skew", `${skew.toFixed(3)}deg`);
      document.documentElement.style.setProperty("--band-shift", `${shift.toFixed(2)}px`);
    };
    gsap.ticker.add(skewTick);

    // smooth in-page anchors
    const onAnchor = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]'
      );
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -60, duration: 1.3 });
    };
    document.addEventListener("click", onAnchor);

    return () => {
      document.removeEventListener("click", onAnchor);
      gsap.ticker.remove(skewTick);
      gsap.ticker.remove(raf);
      lenis.destroy();
      document.documentElement.style.removeProperty("--skew");
      document.documentElement.style.removeProperty("--band-shift");
      document.body.classList.remove("cursor-custom");
    };
  }, []);

  return <>{children}</>;
}
