"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { storyEvents } from "@/lib/sassalbini-data";

// Bento span configuration per event
type BentoSpan = {
  cols: string;
  rows: string;
  variant: "primary" | "neutral" | "accent" | "dark";
};

const layout: BentoSpan[] = [
  // 1968 — bookend, large
  { cols: "lg:col-span-7", rows: "lg:row-span-2", variant: "primary" },
  // 1985
  { cols: "lg:col-span-5", rows: "lg:row-span-1", variant: "neutral" },
  // 1995
  { cols: "lg:col-span-5", rows: "lg:row-span-1", variant: "accent" },
  // 2010
  { cols: "lg:col-span-4", rows: "lg:row-span-1", variant: "neutral" },
  // 2020
  { cols: "lg:col-span-8", rows: "lg:row-span-1", variant: "dark" },
  // 2026 — bookend, large
  { cols: "lg:col-span-12", rows: "lg:row-span-1", variant: "primary" },
];

export default function Storia() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const progress = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "100%"]);

  return (
    <section
      ref={ref}
      id="storia"
      className="paper grain relative overflow-hidden py-20 sm:py-28 lg:py-36"
    >
      {/* Top decorative line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bordeaux/15 to-transparent" />

      {/* Scroll progress bar */}
      <motion.div
        style={{ width: progress }}
        className="absolute left-0 top-0 z-10 h-[3px] bg-gradient-to-r from-bordeaux via-gold to-bordeaux"
      />

      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        {/* ── Header bento ─────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8"
          >
            <p className="text-[0.7rem] font-medium uppercase tracking-eyebrow text-bordeaux">
              ⟶ Dal 1968 al 2026
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.92] tracking-editorial text-bordeaux-deep">
              Quattro generazioni,
              <br />
              <span className="italic">un solo banco.</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-end lg:col-span-4"
          >
            <p className="text-base leading-relaxed text-stone sm:text-lg">
              Da Giuseppe a Marco, attraverso bilancie d&apos;ottone, furgoni
              di seconda mano e cantine in pietra che non sono mai cambiate
              davvero.
            </p>
          </motion.div>
        </div>

        {/* ── Bento year grid ──────────────────────────────── */}
        <div className="mt-16 grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {storyEvents.map((event, idx) => {
            const span = layout[idx];
            return (
              <YearBento
                key={event.year}
                event={event}
                span={span}
                index={idx}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function YearBento({
  event,
  span,
  index,
}: {
  event: (typeof storyEvents)[number];
  span: BentoSpan;
  index: number;
}) {
  const variantStyles: Record<BentoSpan["variant"], string> = {
    primary:
      "border-bordeaux/15 bg-crema-pale text-bordeaux hover:border-bordeaux/30",
    neutral:
      "border-bordeaux/10 bg-crema text-bordeaux hover:border-bordeaux/30",
    accent:
      "border-gold/40 bg-gradient-to-br from-gold/15 to-crema text-bordeaux hover:border-gold/60",
    dark: "border-bordeaux/20 bg-bordeaux text-crema-pale hover:border-gold/40",
  };

  const isDark = span.variant === "dark";

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.06 }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-8 transition-all duration-500 hover:-translate-y-1 sm:col-span-2 ${span.cols} ${span.rows} ${variantStyles[span.variant]}`}
    >
      {/* Background decorative gigantic year */}
      <span
        aria-hidden
        className={`pointer-events-none absolute -bottom-10 -right-6 font-display text-[clamp(8rem,18vw,18rem)] leading-none tracking-editorial transition-transform duration-700 group-hover:scale-105 ${
          isDark ? "text-bordeaux-deep/60" : "text-bordeaux/[0.06]"
        }`}
      >
        {event.year}
      </span>

      <div className="relative flex items-center justify-between">
        {event.generation && (
          <p
            className={`text-[0.65rem] font-medium uppercase tracking-eyebrow ${
              isDark ? "text-gold" : "text-gold-deep"
            }`}
          >
            {event.generation}
          </p>
        )}
        <p
          className={`font-display text-xs italic ${
            isDark ? "text-crema-pale/40" : "text-bordeaux/40"
          }`}
        >
          n° {String(index + 1).padStart(2, "0")}
        </p>
      </div>

      <div className="relative space-y-3">
        <p
          className={`font-display text-[clamp(3rem,5vw,4.5rem)] leading-none tracking-editorial ${
            isDark ? "text-crema-pale" : "text-bordeaux-deep"
          }`}
        >
          {event.year}
        </p>
        <h3
          className={`font-display text-xl leading-tight sm:text-2xl ${
            isDark ? "text-crema-pale" : "text-ink"
          }`}
        >
          {event.title}
        </h3>
        <p
          className={`max-w-md text-sm leading-relaxed ${
            isDark ? "text-crema-pale/70" : "text-stone"
          }`}
        >
          {event.body}
        </p>
      </div>
    </motion.article>
  );
}
