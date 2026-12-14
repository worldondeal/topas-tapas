/** Infinite marquee ticker. CSS-driven: pauses on hover, static under reduced motion. */
export default function Marquee({
  items,
  reverse = false,
  tone = "red",
  separator = "·",
  className = "",
}: {
  items: string[];
  reverse?: boolean;
  tone?: "red" | "ink" | "cream";
  separator?: string;
  className?: string;
}) {
  const row = [...items, ...items];

  const tones = {
    red: "bg-red text-cream",
    ink: "bg-ink text-cream",
    cream: "bg-paper-2 text-ink border-y-[3px] border-ink",
  } as const;

  return (
    <div
      className={`marquee relative overflow-hidden ${reverse ? "marquee-reverse" : ""} ${tones[tone]} ${className}`}
      aria-label="Annonces"
    >
      <div className="skew-band">
        <div className="marquee-track py-3">
          {row.map((item, i) => (
            <span
              key={i}
              aria-hidden={i >= items.length || undefined}
              className="mx-5 inline-flex items-center gap-5 text-[15px] font-extrabold uppercase tracking-[0.08em] md:text-[17px]"
            >
              {item}
              <span aria-hidden="true" className="opacity-70">
                {separator}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
