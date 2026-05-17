"use client";

import { motion } from "framer-motion";
import { features } from "@/lib/data";

export default function Features() {
  return (
    <section className="mesh-dark section-pad text-white">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-gold">Salient Features</p>
          <h2 className="font-display mt-4 text-4xl font-bold leading-tight sm:text-5xl">Why Choose JG University?</h2>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ visible: { transition: { staggerChildren: 0.07 } } }} className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map(([title, description, Icon]) => (
            <motion.article key={title as string} variants={{ hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0 } }} className="group rounded-2xl border border-white/10 bg-white/8 p-6 backdrop-blur transition duration-300 hover:-translate-y-2 hover:bg-accent">
              <Icon className="h-8 w-8 text-accent transition group-hover:text-white" />
              <h3 className="font-display mt-6 text-xl font-semibold">{title as string}</h3>
              <p className="mt-3 text-sm leading-6 text-white/58 group-hover:text-white/82">{description as string}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
