"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import SwiperCarousel from "@/components/ui/SwiperCarousel";

export default function Testimonials() {
  return (
    <section id="testimonials" className="stripe-bg section-pad">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-accent">Alumni</p>
          <h2 className="font-display mt-4 text-4xl font-bold leading-tight sm:text-5xl">Voices of Our Alumni</h2>
        </motion.div>

        <motion.article initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-12 grid overflow-hidden rounded-2xl border-l-4 border-accent bg-white shadow-soft lg:grid-cols-[0.42fr_0.58fr]">
          <div className="relative min-h-80">
            <Image src={testimonials[0].image} alt={testimonials[0].name} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="p-8 lg:p-12">
            <span className="rounded-full bg-accent/10 px-4 py-2 text-sm font-black text-accent">Famous Alumni</span>
            <Quote className="mt-8 h-10 w-10 text-accent" />
            <p className="mt-5 text-xl leading-9 text-primary/72">{testimonials[0].quote}</p>
            <h3 className="font-display mt-8 text-3xl font-semibold">{testimonials[0].name}</h3>
            <p className="mt-2 font-bold text-secondary">{testimonials[0].role}</p>
          </div>
        </motion.article>

        <div className="mt-10 grid gap-5 lg:grid-cols-4">
          {testimonials.map((story, index) => (
            <motion.article key={story.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="rounded-2xl border border-white/80 bg-white/78 p-6 shadow-soft backdrop-blur transition hover:-translate-y-2 hover:shadow-glow">
              <Quote className="h-8 w-8 text-accent" />
              <p className="mt-4 min-h-36 text-sm leading-7 text-primary/64">{story.quote}</p>
              <div className="mt-6 flex items-center gap-4">
                <Image src={story.image} alt={story.name} width={56} height={56} className="h-14 w-14 rounded-full border-2 border-accent object-cover" />
                <div>
                  <h3 className="font-display font-semibold">{story.name}</h3>
                  <p className="text-xs font-bold text-primary/55">{story.degree} · {story.role}</p>
                </div>
              </div>
              <div className="mt-4 flex text-gold">
                {Array.from({ length: 5 }).map((_, starIndex) => <Star key={starIndex} className="h-4 w-4 fill-current" />)}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
