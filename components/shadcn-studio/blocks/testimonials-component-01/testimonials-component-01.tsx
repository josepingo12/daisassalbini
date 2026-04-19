"use client";

import { motion } from "motion/react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Rating } from "@/components/ui/rating";

export type TestimonialItem = {
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  content: string;
};

type TestimonialsComponentProps = {
  testimonials: TestimonialItem[];
};

const TestimonialsComponent = ({ testimonials }: TestimonialsComponentProps) => {
  return (
    <section
      id="recensioni"
      className="relative overflow-hidden bg-crema-pale py-20 sm:py-28 lg:py-36"
    >
      <Carousel
        className="mx-auto flex max-w-7xl gap-12 px-4 max-sm:flex-col sm:items-center sm:gap-16 sm:px-6 lg:gap-24 lg:px-8"
        opts={{
          align: "start",
          slidesToScroll: 1,
        }}
      >
        {/* ── Left content ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-6 sm:w-1/2 lg:w-1/3"
        >
          <p className="text-[0.7rem] font-medium uppercase tracking-eyebrow text-bordeaux">
            ⟶ Quattro generazioni di clienti
          </p>

          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-[0.95] tracking-editorial text-bordeaux-deep">
            La voce
            <br />
            <span className="italic">di chi torna.</span>
          </h2>

          <p className="max-w-md text-base leading-relaxed text-stone sm:text-lg">
            Recensioni di clienti che ci seguono — alcuni dal banco di Giuseppe
            negli anni Settanta. Niente algoritmi: solo persone che ci aspettano
            in piazza ogni settimana.
          </p>

          <div className="flex items-center gap-3 pt-2">
            <CarouselPrevious
              variant="default"
              className="static translate-y-0 rounded-full border-bordeaux/20 bg-crema text-bordeaux hover:bg-bordeaux hover:text-crema-pale disabled:bg-bordeaux/5 disabled:text-bordeaux/40 disabled:opacity-100"
            />
            <CarouselNext
              variant="default"
              className="static translate-y-0 rounded-full border-bordeaux/20 bg-crema text-bordeaux hover:bg-bordeaux hover:text-crema-pale disabled:bg-bordeaux/5 disabled:text-bordeaux/40 disabled:opacity-100"
            />
          </div>
        </motion.div>

        {/* ── Right testimonial carousel ────────────────────────── */}
        <div className="relative max-w-196 sm:w-1/2 lg:w-2/3">
          <CarouselContent className="sm:-ml-6">
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="sm:pl-6 lg:basis-1/2">
                <Card className="h-full border-bordeaux/10 bg-crema transition-all duration-500 hover:-translate-y-1 hover:border-bordeaux/30 hover:shadow-[0_30px_60px_-30px_rgba(92,14,27,0.25)]">
                  <CardContent className="space-y-5 p-7">
                    <div className="flex items-center gap-3">
                      <Avatar className="size-11 rounded-full border border-bordeaux/15">
                        <AvatarImage
                          src={testimonial.avatar}
                          alt={testimonial.name}
                        />
                        <AvatarFallback className="rounded-full bg-bordeaux text-sm text-crema-pale">
                          {testimonial.name
                            .split(" ", 2)
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <h4 className="font-display text-lg text-ink">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-stone">
                          {testimonial.role}{" "}
                          <span className="font-semibold text-bordeaux">
                            {testimonial.company}
                          </span>
                        </p>
                      </div>
                    </div>

                    <Rating
                      readOnly
                      variant="yellow"
                      size={20}
                      value={testimonial.rating}
                      precision={0.5}
                    />

                    <p className="font-display text-lg leading-snug italic text-ink">
                      « {testimonial.content} »
                    </p>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </div>
      </Carousel>
    </section>
  );
};

export default TestimonialsComponent;
