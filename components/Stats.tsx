"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";
import CountUp from "@/components/ui/CountUp";

export default function Stats() {
  return (
    <section className="mesh-blue relative overflow-hidden px-5 py-24 text-white lg:px-8">
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle,rgba(255,255,255,.28)_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="relative mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="text-center">
            <p className="font-display text-5xl font-black sm:text-6xl"><CountUp value={stat.value} suffix={stat.suffix} /></p>
            <div className="mx-auto my-5 h-1 w-12 rounded-full bg-accent" />
            <p className="font-bold text-white/62">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
