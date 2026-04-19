"use client";

import { ArrowUpRightIcon, HeartIcon, ShoppingBagIcon } from "lucide-react";
import { motion } from "motion/react";

import { Checkbox as CheckboxPrimitive } from "radix-ui";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

export type ProductItem = {
  image: string;
  imgAlt: string;
  name: string;
  price: number;
  salePrice?: number;
  badges: string[];
};

type ProductProps = {
  products: ProductItem[];
};

const ProductList = ({ products }: ProductProps) => {
  const featured = products[0];
  const rest = products.slice(1);

  // Marquee items: product names + bullet separator, repeated
  const marqueeItems = [
    ...products.map((p) => p.name),
    "DOP · IGP",
    "selezione settimanale",
    "stagionato in cantina",
    "ritiro al banco",
  ];

  return (
    <section
      id="prodotti"
      className="relative overflow-hidden bg-crema py-20 sm:py-28 lg:py-32"
    >
      {/* Decorative top frame */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bordeaux/15 to-transparent" />

      {/* ── Marquee tape ─────────────────────────────────────── */}
      <div
        className="relative mb-16 overflow-hidden border-y border-bordeaux/10 bg-bordeaux py-5 text-crema-pale"
        style={{ ["--marquee-duration" as string]: "55s" }}
      >
        <div className="marquee-track gap-12 whitespace-nowrap">
          {[...Array(2)].map((_, dup) => (
            <div
              key={dup}
              className="flex items-center gap-12 pr-12 font-display text-2xl italic"
            >
              {marqueeItems.map((item, i) => (
                <span key={`${dup}-${i}`} className="flex items-center gap-12">
                  {item}
                  <span aria-hidden className="text-gold">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        {/* ── Section header bento ──────────────────────────── */}
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-5"
          >
            <p className="text-[0.7rem] font-medium uppercase tracking-eyebrow text-bordeaux">
              ⟶ I nostri prodotti
            </p>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.92] tracking-editorial text-bordeaux-deep">
              Selezionati ogni
              <br />
              <span className="italic">settimana, a mano.</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-5 lg:pb-3"
          >
            <p className="max-w-md text-base leading-relaxed text-stone sm:text-lg">
              Sei selezioni dal banco — formaggi DOP e salumi artigianali della
              Lunigiana. Disponibili in piazza, ordinabili dagli account
              business.
            </p>
          </motion.div>
        </div>

        {/* ── Bento product grid ────────────────────────────── */}
        <div className="mt-16 grid auto-rows-[minmax(280px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {/* Featured product (large) */}
          <FeaturedProduct product={featured} />

          {/* 5 smaller products in a 6-col strip */}
          {rest.map((p, idx) => (
            <ProductBento key={idx} product={p} index={idx} />
          ))}

          {/* Stat tile: DOP/IGP */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-gold/15 to-crema p-7 sm:col-span-2 lg:col-span-4"
          >
            <p className="text-[0.65rem] font-medium uppercase tracking-eyebrow text-gold-deep">
              ⟶ Solo DOP / IGP
            </p>
            <div>
              <p className="font-display text-[clamp(2rem,3.5vw,3.5rem)] leading-none tracking-editorial text-bordeaux-deep">
                100%
              </p>
              <p className="mt-2 max-w-xs text-sm text-stone">
                Tutti i nostri formaggi sono DOP, tutti i salumi sono di
                produttori artigianali sotto le 10 persone.
              </p>
            </div>
          </motion.div>

          {/* CTA tile: Trovaci sulla mappa */}
          <motion.a
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.35 }}
            href="#mappa"
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-bordeaux/15 bg-bordeaux p-7 text-crema-pale transition-all hover:-translate-y-1 hover:bg-bordeaux-deep sm:col-span-2 lg:col-span-4"
          >
            <ArrowUpRightIcon
              className="size-5 text-gold transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={1.6}
            />
            <div>
              <p className="font-display text-2xl leading-tight">
                Vuoi assaggiarli? Vieni al banco di oggi.
              </p>
              <p className="mt-3 text-xs uppercase tracking-eyebrow text-gold">
                Apri la mappa →
              </p>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────
// Featured product card (large bento tile)
// ─────────────────────────────────────────────────────────────────
function FeaturedProduct({ product }: { product: ProductItem }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-bordeaux/15 bg-crema-pale transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_50px_100px_-50px_rgba(92,14,27,0.3)] sm:col-span-2 sm:row-span-2 lg:col-span-7 lg:row-span-2"
    >
      {/* Large image */}
      <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:flex-1">
        <img
          src={product.image}
          alt={product.imgAlt}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bordeaux-deep/40 via-transparent to-transparent" />
        <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-crema-pale/90 px-3 py-1.5 backdrop-blur">
          <span className="size-1.5 rounded-full bg-gold" />
          <span className="text-[0.6rem] font-medium uppercase tracking-eyebrow text-bordeaux">
            In evidenza
          </span>
        </div>
      </div>

      {/* Bottom content */}
      <div className="space-y-4 p-7 lg:p-9">
        <div className="flex flex-wrap items-center gap-2">
          {product.badges.map((b, i) => (
            <Badge
              key={i}
              className="rounded-sm border border-bordeaux/20 bg-bordeaux/5 px-2 py-0.5 text-[0.65rem] uppercase tracking-eyebrow text-bordeaux"
            >
              {b}
            </Badge>
          ))}
        </div>
        <h3 className="font-display text-3xl leading-tight text-ink lg:text-4xl">
          {product.name}
        </h3>
        <div className="flex items-end justify-between gap-4">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-4xl text-bordeaux">
              €{product.price.toFixed(2)}
            </span>
            <span className="text-xs uppercase tracking-eyebrow text-stone">
              / kg
            </span>
          </div>
          <ProductActions />
        </div>
      </div>
    </motion.article>
  );
}

// ─────────────────────────────────────────────────────────────────
// Small product bento tile
// ─────────────────────────────────────────────────────────────────
function ProductBento({
  product,
  index,
}: {
  product: ProductItem;
  index: number;
}) {
  const span = index < 3 ? "lg:col-span-5" : "lg:col-span-5";
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: 0.1 + index * 0.05 }}
      className={cn(
        "group relative flex overflow-hidden rounded-3xl border border-bordeaux/10 bg-crema-pale transition-all duration-500 hover:-translate-y-1 hover:border-bordeaux/30 hover:shadow-[0_30px_60px_-30px_rgba(92,14,27,0.25)]",
        span
      )}
    >
      {/* Image left */}
      <div className="relative aspect-square w-2/5 shrink-0 overflow-hidden">
        <img
          src={product.image}
          alt={product.imgAlt}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.salePrice && (
          <Badge className="absolute left-3 top-3 rounded-sm bg-bordeaux px-2 py-0.5 text-[0.6rem] uppercase tracking-eyebrow text-crema-pale">
            Promo
          </Badge>
        )}
      </div>

      {/* Content right */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {product.badges.map((b, i) => (
              <span
                key={i}
                className="rounded-sm border border-bordeaux/15 bg-bordeaux/5 px-1.5 py-0.5 text-[0.6rem] uppercase tracking-eyebrow text-bordeaux"
              >
                {b}
              </span>
            ))}
          </div>
          <h3 className="font-display text-xl leading-tight text-ink">
            {product.name}
          </h3>
        </div>

        <div className="flex items-end justify-between gap-2">
          <div className="flex items-baseline gap-1">
            {product.salePrice ? (
              <>
                <span className="font-display text-2xl text-bordeaux">
                  €{product.salePrice.toFixed(2)}
                </span>
                <span className="text-xs text-stone line-through">
                  €{product.price.toFixed(2)}
                </span>
              </>
            ) : (
              <span className="font-display text-2xl text-bordeaux">
                €{product.price.toFixed(2)}
              </span>
            )}
            <span className="text-[0.65rem] uppercase tracking-eyebrow text-stone">
              /kg
            </span>
          </div>
          <ProductActions compact />
        </div>
      </div>
    </motion.article>
  );
}

// ─────────────────────────────────────────────────────────────────
// Product action buttons (heart + cart)
// ─────────────────────────────────────────────────────────────────
function ProductActions({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-1">
      <CheckboxPrimitive.Root
        data-slot="checkbox"
        className="group/h focus-visible:ring-bordeaux/30 rounded-full p-2 outline-none transition-colors hover:bg-bordeaux/5 focus-visible:ring-3"
        aria-label="Salva"
      >
        <span className="group-data-[state=checked]/h:hidden">
          <HeartIcon className="size-4 text-stone" strokeWidth={1.6} />
        </span>
        <span className="group-data-[state=unchecked]/h:hidden">
          <HeartIcon className="size-4 fill-bordeaux stroke-bordeaux" />
        </span>
      </CheckboxPrimitive.Root>

      <Button
        variant="ghost"
        className={cn(
          "rounded-full text-bordeaux hover:bg-bordeaux hover:text-crema-pale",
          compact ? "size-9" : "size-10"
        )}
        aria-label="Aggiungi al carrello"
      >
        <ShoppingBagIcon strokeWidth={1.6} />
      </Button>
    </div>
  );
}

export default ProductList;
