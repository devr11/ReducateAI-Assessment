"use client";

import { motion } from "framer-motion";
import { partners } from "@/lib/data";

export default function Partners() {
  return (
    <section className="section-pad bg-light">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-accent">Partners</p>
          <h2 className="font-display mt-4 text-4xl font-bold leading-tight sm:text-5xl">Our Industry Partners</h2>
        </motion.div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner, index) => (
            <motion.div key={partner} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="grid h-28 place-items-center rounded-2xl border border-primary/10 bg-white p-4 text-center font-display font-black uppercase tracking-[0.12em] text-primary/56 grayscale transition hover:scale-105 hover:text-accent hover:grayscale-0">
              {partner}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
