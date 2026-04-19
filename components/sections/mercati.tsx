"use client";

import { ClockIcon, MapPinIcon } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

import { markets } from "@/lib/sassalbini-data";
import { cn } from "@/lib/utils";

// Get current weekday (Mon=0..Sun=6)
function getTodayIndex() {
  const jsDay = new Date().getDay();
  return (jsDay + 6) % 7;
}

export default function Mercati() {
  // Defer client-only date computation to avoid SSR/static hydration mismatch
  const [todayIdx, setTodayIdx] = useState<number>(-1);
  useEffect(() => {
    setTodayIdx(getTodayIndex());
  }, []);

  return (
    <section
      id="mercati"
      className="relative overflow-hidden bg-bordeaux-deep py-20 text-crema-pale sm:py-28 lg:py-36"
    >
      {/* Top decorative line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      {/* Subtle radial light */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(at 20% 0%, rgba(200,165,90,0.18) 0px, transparent 50%), radial-gradient(at 80% 100%, rgba(122,26,40,0.5) 0px, transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        {/* ── Header bento ──────────────────────────────────── */}
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-5"
          >
            <p className="text-[0.7rem] font-medium uppercase tracking-eyebrow text-gold">
              ⟶ Dove trovarci
            </p>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.92] tracking-editorial text-crema-pale">
              Sette mattine,
              <br />
              <span className="italic text-gold">sette piazze.</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-5 lg:pb-3"
          >
            <p className="max-w-md text-base leading-relaxed text-crema-pale/70 sm:text-lg">
              Il banco di Marco gira la Lunigiana e la costa apuana ogni giorno
              feriale. Ti aspettiamo dalle 8 — domenica riposiamo.
            </p>
          </motion.div>
        </div>

        {/* ── Bento markets grid ────────────────────────────── */}
        <div className="mt-16 grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4">
          {markets.map((market, idx) => {
            const isToday = idx === todayIdx;
            // Bento spans: today is wider, weekends slimmer, sun smallest
            const colSpan = isToday
              ? "lg:col-span-6 lg:row-span-2"
              : market.closed
                ? "lg:col-span-3"
                : "lg:col-span-3";

            return (
              <motion.article
                key={market.day}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: idx * 0.05 }}
                className={cn(
                  "group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all duration-500",
                  colSpan,
                  isToday
                    ? "border-gold/40 bg-gradient-to-br from-bordeaux/40 via-bordeaux-deep to-bordeaux p-8"
                    : market.closed
                      ? "border-crema-pale/8 bg-crema-pale/[0.02]"
                      : "border-crema-pale/15 bg-crema-pale/[0.04] hover:-translate-y-1 hover:border-gold/40 hover:bg-crema-pale/[0.07]"
                )}
              >
                {/* Background giant day initial for "today" */}
                {isToday && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -bottom-12 -right-6 font-display text-[clamp(8rem,18vw,18rem)] leading-none tracking-editorial text-bordeaux-deep/80"
                  >
                    {market.dayShort}
                  </span>
                )}

                {/* Top row */}
                <div className="relative flex items-start justify-between">
                  <p className="font-display text-xs italic text-gold">
                    {String(idx + 1).padStart(2, "0")}
                  </p>
                  {isToday ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[0.6rem] font-medium uppercase tracking-eyebrow text-bordeaux-deep">
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-bordeaux opacity-75" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-bordeaux" />
                      </span>
                      Oggi
                    </span>
                  ) : (
                    !market.closed && (
                      <span className="size-1.5 rounded-full bg-gold/60" />
                    )
                  )}
                </div>

                {/* Day name */}
                <p
                  className={cn(
                    "relative font-display tracking-editorial",
                    isToday
                      ? "text-3xl text-crema-pale lg:text-4xl"
                      : market.closed
                        ? "text-2xl text-crema-pale/40"
                        : "text-2xl text-crema-pale"
                  )}
                >
                  {market.day}
                </p>

                {/* City + place */}
                <div className="relative space-y-2">
                  <p
                    className={cn(
                      "font-display leading-tight",
                      isToday
                        ? "text-4xl text-gold lg:text-5xl"
                        : market.closed
                          ? "text-xl italic text-crema-pale/30"
                          : "text-xl text-gold"
                    )}
                  >
                    {market.city}
                  </p>

                  <div
                    className={cn(
                      "space-y-1",
                      isToday ? "text-sm" : "text-xs"
                    )}
                  >
                    <p className="flex items-start gap-2 leading-snug text-crema-pale/70">
                      <MapPinIcon
                        className="mt-0.5 size-3 shrink-0"
                        strokeWidth={1.5}
                      />
                      <span>{market.place}</span>
                    </p>
                    <p className="flex items-center gap-2 leading-snug text-crema-pale/70">
                      <ClockIcon className="size-3 shrink-0" strokeWidth={1.5} />
                      <span>{market.hours}</span>
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* ── Footer note ────────────────────────────────────── */}
        <p className="mt-12 text-center font-display text-base italic text-crema-pale/50">
          « Vuoi indicazioni stradali?
          <a
            href="#mappa"
            className="ml-2 text-gold underline-offset-4 hover:underline"
          >
            apri la mappa
          </a>{" "}
          »
        </p>
      </div>
    </section>
  );
}
