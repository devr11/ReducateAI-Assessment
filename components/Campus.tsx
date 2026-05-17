"use client";

import { motion } from "framer-motion";
import { campusImages, facilities } from "@/lib/data";
import SwiperCarousel from "@/components/ui/SwiperCarousel";

export default function Campus() {
  return (
    <section id="campus" className="section-pad bg-white">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-accent">Campus Life</p>
          <h2 className="font-display mt-4 text-4xl font-bold leading-tight sm:text-5xl">Experience Campus Life</h2>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 1.05 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative mt-12">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent" />
          <SwiperCarousel
            controls
            autoplayMs={3000}
            slides={campusImages.map((src, index) => ({ src, alt: `JG University campus life ${index + 1}` }))}
            imageClassName="h-[520px]"
          />
        </motion.div>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {facilities.map(([label, Icon]) => (
            <div key={label as string} className="flex items-center gap-3 rounded-full border border-primary/10 bg-white px-5 py-3 font-bold shadow-soft">
              <Icon className="h-5 w-5 text-accent" />
              {label as string}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
