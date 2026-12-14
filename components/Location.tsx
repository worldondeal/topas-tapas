"use client";

import Reveal from "./Reveal";

/** Stylized village map — drawn, not embedded (no external tiles). */
function VillageMap() {
  return (
    <svg viewBox="0 0 440 330" className="h-full w-full" role="img" aria-label="Plan stylisé de Vicques avec le Bar Le Topaze">
      <rect width="440" height="330" fill="#f6e9d6" />

      {/* fields */}
      <rect x="0" y="0" width="150" height="120" fill="#dfe3c4" />
      <rect x="300" y="210" width="140" height="120" fill="#dfe3c4" />
      <rect x="330" y="0" width="110" height="90" fill="#e7dcc2" />

      {/* roads */}
      <path d="M-10 210 L450 168" stroke="#26100c" strokeWidth="16" fill="none" />
      <path d="M-10 210 L450 168" stroke="#fbf3e7" strokeWidth="9" fill="none" strokeDasharray="18 14" />
      <path d="M170 -10 L205 340" stroke="#26100c" strokeWidth="11" fill="none" />
      <path d="M170 -10 L205 340" stroke="#fbf3e7" strokeWidth="6" fill="none" strokeDasharray="14 12" />
      <path d="M60 330 L120 120" stroke="#8f1f10" strokeWidth="7" fill="none" opacity="0.55" />

      {/* buildings */}
      <g stroke="#26100c" strokeWidth="4">
        <rect x="60" y="228" width="46" height="38" fill="#c6321c" />
        <rect x="230" y="200" width="52" height="44" fill="#fffdf8" />
        <rect x="248" y="66" width="44" height="40" fill="#d98e04" />
        <rect x="70" y="60" width="50" height="42" fill="#fffdf8" />
        <rect x="330" y="120" width="46" height="40" fill="#c6321c" />
      </g>

      {/* church */}
      <g stroke="#26100c" strokeWidth="4">
        <rect x="140" y="238" width="34" height="34" fill="#fffdf8" />
        <path d="M146 238 L157 220 L168 238 Z" fill="#8f1f10" />
      </g>

      {/* the bar marker */}
      <g>
        <path
          d="M300 130 c0 -16 -13 -29 -29 -29 s-29 13 -29 29 c0 21 29 47 29 47 s29 -26 29 -47 Z"
          fill="#c6321c"
          stroke="#26100c"
          strokeWidth="5"
        />
        <circle cx="271" cy="130" r="10" fill="#fbf3e7" stroke="#26100c" strokeWidth="4" />
        <rect x="248" y="186" width="118" height="34" rx="17" fill="#26100c" />
        <text
          x="307"
          y="209"
          textAnchor="middle"
          fontFamily="Fraunces, serif"
          fontWeight="700"
          fontSize="18"
          fill="#fbf3e7"
        >
          ¡Aquí!
        </text>
      </g>

      {/* labels */}
      <g fontFamily="Nunito, sans-serif" fontWeight="700" fontSize="12" fill="#26100c" opacity="0.75">
        <text x="196" y="286">École</text>
        <text x="30" y="176">Église</text>
        <text x="344" y="76">Observatoire</text>
        <text x="252" y="52">Volg</text>
        <text x="60" y="316" opacity="0.5">Rte Principale</text>
      </g>
    </svg>
  );
}

export default function Location() {
  return (
    <section id="ou" className="scroll-mt-20 border-t-[3px] border-ink py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <Reveal>
          <p className="text-[13px] font-extrabold uppercase tracking-[0.24em] text-red">
            El gusto por lo bueno
          </p>
          <h2 className="display mt-4 text-[clamp(2.4rem,6vw,4.5rem)] text-ink">
            Tòpas, c’est au
            <br />
            <span className="serif-italic text-red">Bar Le Topaze.</span>
          </h2>

          <div className="soft-card mt-8 p-7">
            <p className="display text-[24px] text-ink">Rte Principale 28</p>
            <p className="mt-1 text-[17px] text-ink-soft">2824 Vicques · JU</p>
            <div className="dashed-rule my-5" />
            <p className="text-[15.5px] text-ink-soft">
              Terrasse · Cerveza &amp; vino · Un poco picante · Twint
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Bar%20Le%20Topaze%2C%20Rte%20Principale%2028%2C%202824%20Vicques"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-red px-6 py-3.5 text-[14.5px] font-bold text-white shadow-[0_16px_32px_-16px_rgba(211,58,44,0.9)] transition duration-200 hover:bg-red-deep"
            >
              Itinéraire
            </a>
            <a
              href="tel:+41324356415"
              className="rounded-full border border-ink/15 px-6 py-3.5 text-[14.5px] font-bold text-ink transition duration-200 hover:border-red hover:text-red"
            >
              032 435 64 15
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ink/15 px-6 py-3.5 text-[14.5px] font-bold text-ink transition duration-200 hover:border-red hover:text-red"
            >
              @topas_food
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="overflow-hidden rounded-[26px] shadow-[0_30px_60px_-30px_rgba(23,17,15,0.4)]">
            <VillageMap />
          </div>
          <p className="mt-3 text-right text-[12.5px] text-ink/50">
            Plan dessiné pour la démo — Vicques, canton du Jura
          </p>
        </Reveal>
      </div>
    </section>
  );
}
