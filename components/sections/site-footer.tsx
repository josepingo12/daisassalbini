import { brand, navigationItems, markets } from "@/lib/sassalbini-data";

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-crema-pale">
      {/* Top decorative line */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        {/* ── Top row: brand statement ──────────────────────────── */}
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <p className="text-[0.7rem] font-medium uppercase tracking-eyebrow text-gold">
              ⟶ {brand.short} · {brand.region}
            </p>
            <p className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-[0.95] tracking-editorial">
              <span className="text-crema-pale">Sassalbini.</span>
              <br />
              <span className="italic text-gold">
                Da quattro generazioni.
              </span>
            </p>
            <p className="max-w-md text-sm leading-relaxed text-crema-pale/60">
              Formaggi DOP, salumi artigianali e selezioni della Lunigiana — da
              Giuseppe nel ’68 a Marco nel 2026. Ti aspettiamo al banco, sette
              giorni su sei.
            </p>
          </div>

          {/* Nav columns */}
          <div className="grid grid-cols-2 gap-10 lg:col-span-4 lg:grid-cols-2">
            <div>
              <p className="mb-5 text-[0.65rem] font-medium uppercase tracking-eyebrow text-gold">
                Naviga
              </p>
              <ul className="space-y-3 text-sm">
                {navigationItems.map((item) => (
                  <li key={item.title}>
                    <a
                      href={item.href}
                      className="nav-link text-crema-pale/80 hover:text-gold"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-5 text-[0.65rem] font-medium uppercase tracking-eyebrow text-gold">
                Mercati
              </p>
              <ul className="space-y-3 text-sm">
                {markets
                  .filter((m) => !m.closed)
                  .slice(0, 6)
                  .map((m) => (
                    <li key={m.day} className="text-crema-pale/70">
                      <span className="text-gold">{m.dayShort}</span> ·{" "}
                      {m.city}
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          {/* Newsletter / contact */}
          <div className="space-y-5 lg:col-span-3">
            <p className="text-[0.65rem] font-medium uppercase tracking-eyebrow text-gold">
              Stagioni & novità
            </p>
            <p className="text-sm leading-relaxed text-crema-pale/70">
              Dodici email all&apos;anno: stagionature, nuovi arrivi al banco,
              piccole storie dai produttori.
            </p>
            <form className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <input
                type="email"
                placeholder="la tua email"
                className="flex-1 rounded-full border border-crema-pale/15 bg-crema-pale/[0.04] px-5 py-3 text-sm text-crema-pale placeholder:text-crema-pale/40 focus:border-gold focus:outline-none"
              />
              <button
                type="button"
                className="rounded-full bg-gold px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-crema-pale"
              >
                Iscriviti
              </button>
            </form>
          </div>
        </div>

        {/* ── Big editorial wordmark ────────────────────────────── */}
        <div className="mt-24 overflow-hidden">
          <p
            aria-hidden
            className="font-display text-[clamp(4rem,18vw,16rem)] leading-[0.85] tracking-editorial text-bordeaux-deep/40"
          >
            Sassalbini
          </p>
        </div>

        {/* ── Bottom row ────────────────────────────────────────── */}
        <div className="mt-12 flex flex-col gap-4 border-t border-crema-pale/10 pt-8 text-xs text-crema-pale/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {brand.currentYear} {brand.name} · {brand.city} · P.IVA {brand.vat}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={brand.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold"
            >
              Facebook
            </a>
            <a href={`mailto:${brand.email}`} className="hover:text-gold">
              {brand.email}
            </a>
            <a href={`tel:${brand.phone.replace(/\s/g, "")}`} className="hover:text-gold">
              {brand.phone}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
