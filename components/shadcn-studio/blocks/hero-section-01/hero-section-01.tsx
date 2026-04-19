"use client";

import {
  ArrowRightIcon,
  ClockIcon,
  MapPinIcon,
  SparklesIcon,
} from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { markets, type Market } from "@/lib/sassalbini-data";

// ─────────────────────────────────────────────────────────────────
// Live "today's market" indicator computed client-side
// ─────────────────────────────────────────────────────────────────
function getTodayMarket(): Market {
  // JS getDay: 0=Sun..6=Sat. Our markets array is Mon..Sun.
  const jsDay = new Date().getDay();
  const idx = (jsDay + 6) % 7; // map to Mon=0..Sun=6
  return markets[idx];
}

const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  // Avoid SSR/static-prerender hydration mismatch — compute on mount.
  const [today, setToday] = useState<Market | null>(null);
  useEffect(() => {
    setToday(getTodayMarket());
  }, []);
  const isOpen = today ? !today.closed : true;

  return (
    <section
      ref={ref}
      id="top"
      className="paper grain relative overflow-hidden px-4 pt-10 pb-16 sm:px-6 sm:pt-16 lg:px-10 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1480px]">
        {/* ── Bento grid ──────────────────────────────────────── */}
        <div className="grid auto-rows-[minmax(140px,auto)] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4">
          {/* ── A. Massive title (col 1-8, row 1-2) ─────────── */}
          <motion.div
            style={{ y: titleY }}
            className="relative flex flex-col justify-between rounded-3xl border border-bordeaux/10 bg-crema-pale p-8 sm:col-span-2 sm:row-span-2 sm:p-10 lg:col-span-8 lg:row-span-2 lg:p-14"
          >
            <div className="flex items-center gap-3">
              <span className="size-1.5 rounded-full bg-bordeaux" />
              <span className="text-[0.7rem] font-medium uppercase tracking-eyebrow text-bordeaux">
                Castelnuovo Magra · Lunigiana · Dal 1968
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
              className="font-display text-[clamp(3rem,8vw,8rem)] leading-[0.9] tracking-editorial text-bordeaux-deep"
            >
              Quattro
              <br />
              generazioni
              <br />
              <span className="italic text-bordeaux">al banco.</span>
            </motion.h1>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#prodotti"
                className="group inline-flex items-center gap-2.5 rounded-full bg-bordeaux px-6 py-3.5 text-sm font-medium text-crema-pale shadow-[0_16px_36px_-16px_rgba(92,14,27,0.55)] transition-all hover:bg-bordeaux-deep"
              >
                Scopri i prodotti
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#mercati"
                className="group inline-flex items-center gap-2.5 rounded-full border border-bordeaux/25 bg-crema-pale px-6 py-3.5 text-sm font-medium text-bordeaux backdrop-blur transition-all hover:border-bordeaux/50 hover:bg-crema"
              >
                <MapPinIcon className="size-4" strokeWidth={1.6} />
                Trova il mercato di oggi
              </a>
            </div>
          </motion.div>

          {/* ── B. Live now market card (col 9-12, row 1) ───── */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-bordeaux/10 bg-bordeaux p-7 text-crema-pale lg:col-span-4"
          >
            <div
              aria-hidden
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(at 80% 20%, rgba(200,165,90,0.5), transparent 60%)",
              }}
            />
            <div className="relative flex items-start justify-between">
              <p className="flex items-center gap-2 text-[0.65rem] font-medium uppercase tracking-eyebrow text-gold">
                {isOpen ? (
                  <>
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-75" />
                      <span className="relative inline-flex size-2 rounded-full bg-gold" />
                    </span>
                    Oggi al banco
                  </>
                ) : (
                  <>
                    <span className="size-2 rounded-full bg-crema-pale/30" />
                    Banco chiuso
                  </>
                )}
              </p>
              <span className="font-display text-xs italic text-crema-pale/50">
                {today?.day ?? "—"}
              </span>
            </div>
            <div className="relative space-y-1">
              <p className="font-display text-3xl leading-tight text-crema-pale lg:text-4xl">
                {today?.city ?? "Lunigiana"}
              </p>
              <p className="text-sm text-crema-pale/70">
                {today?.place ?? "Sette mercati settimanali"}
              </p>
              <p className="flex items-center gap-1.5 pt-2 text-xs text-gold">
                <ClockIcon className="size-3" strokeWidth={1.8} />
                {today?.hours ?? "8:00 — 13:00"}
              </p>
            </div>
          </motion.aside>

          {/* ── C. Image showcase (col 9-12, row 2) ─────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative overflow-hidden rounded-3xl border border-bordeaux/10 lg:col-span-4"
          >
            <motion.img
              style={{ y: imageY }}
              src="https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=1200&q=85"
              alt="Tagliere di formaggi e salumi al banco Sassalbini"
              className="size-full min-h-[260px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bordeaux-deep/60 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="font-display text-xs italic text-crema-pale/80">
                Banco del mercato
              </p>
              <p className="font-display text-lg leading-tight text-crema-pale">
                Pecorini, parmigiani, salumi
              </p>
            </div>
          </motion.div>

          {/* ── D. Stat: anni (col 1-3, row 3) ──────────────── */}
          <StatCard
            value="58"
            label="Anni di banco"
            sub="dal 1968"
            delay={0.2}
          />

          {/* ── E. Stat: generazioni (col 4-6, row 3) ──────── */}
          <StatCard
            value="04"
            label="Generazioni"
            sub="di famiglia"
            delay={0.25}
            accent
          />

          {/* ── F. Stat: mercati (col 7-9, row 3) ──────────── */}
          <StatCard
            value="07"
            label="Piazze"
            sub="ogni settimana"
            delay={0.3}
          />

          {/* ── G. CTA tile (col 10-12, row 3) ──────────────── */}
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            href="#mappa"
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-gold/15 to-bordeaux/5 p-6 transition-all hover:border-gold/50 hover:from-gold/25 lg:col-span-3"
          >
            <SparklesIcon
              className="size-5 text-gold-deep"
              strokeWidth={1.6}
            />
            <div>
              <p className="font-display text-xl leading-tight text-bordeaux-deep">
                La mappa
              </p>
              <p className="mt-1 text-xs text-stone">
                Sette piazze pinnate
              </p>
              <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-bordeaux">
                Apri la mappa
                <ArrowRightIcon className="size-3 transition-transform group-hover:translate-x-0.5" />
              </p>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────
// Stat card primitive (kept inline — small + only used here)
// ─────────────────────────────────────────────────────────────────
function StatCard({
  value,
  label,
  sub,
  delay = 0,
  accent = false,
}: {
  value: string;
  label: string;
  sub: string;
  delay?: number;
  accent?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay }}
      className={
        "group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all hover:-translate-y-1 lg:col-span-3 " +
        (accent
          ? "border-bordeaux/15 bg-bordeaux text-crema-pale hover:bg-bordeaux-deep"
          : "border-bordeaux/10 bg-crema-pale text-bordeaux hover:bg-crema")
      }
    >
      <p
        className={
          "text-[0.65rem] font-medium uppercase tracking-eyebrow " +
          (accent ? "text-gold" : "text-bordeaux/60")
        }
      >
        {label}
      </p>
      <p className="font-display text-[clamp(3rem,5vw,4.5rem)] leading-none tracking-editorial">
        {value}
      </p>
      <p
        className={
          "text-xs " + (accent ? "text-crema-pale/60" : "text-stone")
        }
      >
        {sub}
      </p>
    </motion.div>
  );
}

export default HeroSection;
