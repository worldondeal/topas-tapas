import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <p className="text-[13px] font-extrabold uppercase tracking-[0.24em] text-red">404</p>
      <h1 className="display mt-5 max-w-[16ch] text-[clamp(2.6rem,8vw,5rem)] text-ink">
        Ici, c’est <span className="serif-italic text-red">fermé.</span>
      </h1>
      <p className="mt-5 max-w-[44ch] text-[17px] text-ink/70">
        Cette page n’existe pas — mais les pinchos, eux, existent bien.
      </p>
      <Link
        href="/"
        className="mt-9 rounded-full bg-red px-8 py-4 text-[15px] font-extrabold uppercase tracking-wide text-cream shadow-[4px_4px_0_var(--color-ink)] transition-transform duration-200 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none"
      >
        Retour au bar →
      </Link>
    </main>
  );
}
