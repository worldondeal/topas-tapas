"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#definition", label: "Tòpas?" },
  { href: "#pincho", label: "Un pincho" },
  { href: "#carte", label: "La cuisine" },
  { href: "#horaires", label: "Horaires" },
  { href: "#ou", label: "Où" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`transition-all duration-300 ${
          solid ? "border-b border-ink/10 bg-white/90 backdrop-blur-md shadow-[0_10px_30px_-24px_rgba(23,17,15,0.4)]" : "border-b border-transparent"
        }`}
      >
        <div className="container-x flex h-[68px] items-center justify-between gap-5">
          <a href="#top" className="flex items-baseline gap-2.5">
            <span className="display text-[27px] leading-none text-red">Tòpas</span>
            <span className="hidden text-[11px] font-bold uppercase tracking-[0.2em] text-ink-soft sm:inline">
              by Topaze
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="cursor-pointer text-[14.5px] font-semibold text-ink-soft transition-colors duration-200 hover:text-red"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <p className="hidden text-[13px] font-semibold text-ink-soft md:block">
              Mer &amp; jeu 18h30 · Ven 17h
            </p>
            <a
              href="#horaires"
              className="rounded-full bg-red px-5 py-2.5 text-[13.5px] font-bold text-white shadow-[0_12px_24px_-12px_rgba(211,58,44,0.8)] transition duration-200 hover:bg-red-deep"
            >
              ¡Ven!
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
