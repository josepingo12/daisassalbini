"use client";

import { ClockIcon, ExternalLinkIcon, MapPinIcon } from "lucide-react";
import { motion } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { markets } from "@/lib/sassalbini-data";
import { cn } from "@/lib/utils";

// Dynamically load the map (Leaflet uses window — no SSR)
const MappaMap = dynamic(() => import("./mappa-map"), {
  ssr: false,
  loading: () => (
    <div className="flex size-full min-h-[480px] items-center justify-center rounded-3xl bg-crema-deep/40">
      <span className="font-display text-sm italic text-stone">
        Caricamento mappa…
      </span>
    </div>
  ),
});

function getTodayIndex() {
  const jsDay = new Date().getDay();
  return (jsDay + 6) % 7;
}

export default function Mappa() {
  const [todayIdx, setTodayIdx] = useState<number>(-1);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  useEffect(() => {
    const t = getTodayIndex();
    setTodayIdx(t);
    // Default selection: today (if it's not Sunday/closed)
    if (markets[t] && !markets[t].closed) setSelectedIdx(t);
  }, []);

  return (
    <section
      id="mappa"
      className="relative overflow-hidden bg-crema py-20 sm:py-28 lg:py-32"
    >
      {/* Top decorative line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bordeaux/15 to-transparent" />

      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        {/* ── Header bento ──────────────────────────────────── */}
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8 space-y-5"
          >
            <p className="text-[0.7rem] font-medium uppercase tracking-eyebrow text-bordeaux">
              ⟶ La mappa dei mercati
            </p>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.92] tracking-editorial text-bordeaux-deep">
              Sette piazze,
              <br />
              <span className="italic">una mappa.</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-4 lg:pb-3"
          >
            <p className="text-base leading-relaxed text-stone sm:text-lg">
              Tocca un giorno per centrare la mappa sul banco. Il pin{" "}
              <span className="font-medium text-bordeaux">dorato</span> è
              quello di oggi.
            </p>
          </motion.div>
        </div>

        {/* ── Map bento ─────────────────────────────────────── */}
        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {/* Sidebar list */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-2 lg:col-span-4"
          >
            {markets.map((m, idx) => {
              const isSelected = selectedIdx === idx;
              const isToday = todayIdx === idx;
              const isClickable = !m.closed;

              return (
                <button
                  key={m.day}
                  type="button"
                  disabled={!isClickable}
                  onClick={() => isClickable && setSelectedIdx(idx)}
                  className={cn(
                    "group relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-2xl border p-5 text-left transition-all duration-400",
                    m.closed
                      ? "border-bordeaux/5 bg-crema-pale/40 text-stone/40 cursor-default"
                      : isSelected
                        ? "border-bordeaux/40 bg-bordeaux text-crema-pale shadow-[0_20px_40px_-24px_rgba(92,14,27,0.6)]"
                        : "border-bordeaux/10 bg-crema-pale text-bordeaux hover:-translate-y-0.5 hover:border-bordeaux/30"
                  )}
                >
                  {/* Left: day + city */}
                  <div className="flex items-center gap-4">
                    <span
                      className={cn(
                        "font-display text-xs italic",
                        m.closed
                          ? "text-stone/30"
                          : isSelected
                            ? "text-gold"
                            : "text-bordeaux/40"
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p
                        className={cn(
                          "text-[0.65rem] font-medium uppercase tracking-eyebrow",
                          m.closed
                            ? "text-stone/40"
                            : isSelected
                              ? "text-gold"
                              : "text-bordeaux/60"
                        )}
                      >
                        {m.day}
                      </p>
                      <p
                        className={cn(
                          "font-display text-xl leading-tight",
                          m.closed
                            ? "italic text-stone/40"
                            : isSelected
                              ? "text-crema-pale"
                              : "text-ink"
                        )}
                      >
                        {m.city}
                      </p>
                      {!m.closed && (
                        <p
                          className={cn(
                            "mt-0.5 flex items-center gap-2 text-[0.7rem]",
                            isSelected
                              ? "text-crema-pale/70"
                              : "text-stone"
                          )}
                        >
                          <ClockIcon className="size-3" strokeWidth={1.6} />
                          {m.hours}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right: today badge / arrow */}
                  {isToday && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.55rem] font-medium uppercase tracking-eyebrow",
                        isSelected
                          ? "bg-gold text-bordeaux-deep"
                          : "bg-gold/15 text-gold-deep"
                      )}
                    >
                      <span className="size-1 rounded-full bg-current" />
                      Oggi
                    </span>
                  )}
                </button>
              );
            })}
          </motion.aside>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative overflow-hidden rounded-3xl border border-bordeaux/15 lg:col-span-8"
          >
            <MappaMap
              selectedIdx={selectedIdx}
              todayIdx={todayIdx}
              onSelect={setSelectedIdx}
            />

            {/* Selected overlay caption */}
            {selectedIdx !== null && markets[selectedIdx] && (
              <motion.div
                key={selectedIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="pointer-events-auto absolute bottom-5 left-5 right-5 flex flex-col gap-3 rounded-2xl border border-bordeaux/15 bg-crema-pale/95 p-5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <MapPinIcon
                    className="mt-1 size-4 shrink-0 text-bordeaux"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="font-display text-xs italic text-bordeaux/60">
                      {markets[selectedIdx].day} · {markets[selectedIdx].hours}
                    </p>
                    <p className="font-display text-xl leading-tight text-ink">
                      {markets[selectedIdx].city}
                    </p>
                    <p className="text-xs text-stone">
                      {markets[selectedIdx].place}
                    </p>
                  </div>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${markets[selectedIdx].place}, ${markets[selectedIdx].city}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-bordeaux/20 bg-crema-pale px-4 py-2.5 text-xs font-medium text-bordeaux transition-all hover:border-bordeaux/50 hover:bg-bordeaux hover:text-crema-pale"
                >
                  Apri in Maps
                  <ExternalLinkIcon
                    className="size-3 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.6}
                  />
                </a>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* ── Bottom note ───────────────────────────────────── */}
        <p className="mt-10 text-center font-display text-base italic text-stone/70">
          « Mappa OpenStreetMap · per indicazioni precise apri Google Maps dal pin »
        </p>
      </div>
    </section>
  );
}
