"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { leaders, faculty } from "@/lib/data";

export default function Leadership() {
  const facultyLoop = [...faculty, ...faculty, ...faculty];

  return (
    <section className="section-pad bg-white">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-accent">Leadership</p>
          <h2 className="font-display mt-4 text-4xl font-bold leading-tight sm:text-5xl">Our Leaders</h2>
        </motion.div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {leaders.map((leader, index) => (
            <motion.article key={leader.name} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="rounded-2xl border border-primary/10 bg-light p-8 shadow-soft transition hover:scale-[1.015] hover:shadow-glow">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <Image src={leader.image} alt={leader.name} width={128} height={128} className="h-32 w-32 rounded-full border-4 border-accent object-cover" />
                <div>
                  <h3 className="font-display text-3xl font-semibold">{leader.name}</h3>
                  <p className="mt-2 font-bold text-accent">{leader.title}</p>
                  <p className="mt-4 leading-7 text-primary/62">{leader.bio}</p>
                  <a href="#contact" className="mt-5 inline-flex font-bold text-secondary underline-offset-4 hover:underline">Read Full Message →</a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="pause-marquee mt-14 overflow-hidden">
          <div className="flex min-w-max animate-marquee gap-8">
            {facultyLoop.map(([name, school], index) => (
              <div key={`${name}-${index}`} className="w-44 text-center">
                <Image src={`https://picsum.photos/seed/${encodeURIComponent(name)}/180/180`} alt={name} width={112} height={112} className="mx-auto h-28 w-28 rounded-full border-2 border-accent/60 object-cover grayscale transition hover:scale-105 hover:grayscale-0" />
                <p className="font-display mt-3 font-semibold">{name}</p>
                <p className="mt-1 text-xs font-bold text-primary/50">{school}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
