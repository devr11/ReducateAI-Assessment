"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { strengths } from "@/lib/data";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export default function About() {
  return (
    <section id="about" className="section-pad relative bg-white">
      <div className="absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-accent/12 to-gold/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <motion.p initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-sm font-black uppercase tracking-[0.25em] text-accent">
            About JG University
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }} className="font-display mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            A University Built for the Future
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.16 }} className="mt-6 max-w-3xl text-base leading-relaxed text-primary/68">
            JG University is a UGC-approved, new age tech-driven university in Ahmedabad. Its mission is to prepare students for employment and self-employment through experiential learning, industry-ready programmes, real projects and faculty mentorship that extends beyond the classroom.
          </motion.p>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-90px" }} variants={{ visible: { transition: { staggerChildren: 0.08 } } }} className="mt-8 grid gap-4 sm:grid-cols-2">
            {strengths.map(({ title, description, icon: Icon }) => (
              <motion.div key={title} variants={{ hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0 } }}>
                <Card className="h-full bg-white/76 p-6 backdrop-blur">
                  <Icon className="h-7 w-7 text-accent" />
                  <h3 className="font-display mt-5 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-primary/62">{description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          <Badge className="mt-8 border-gold/30 bg-gold/10 text-primary">Founded on 60 years of educational legacy</Badge>
        </div>

        <motion.div initial={{ opacity: 0, scale: 1.05, rotate: 2 }} whileInView={{ opacity: 1, scale: 1, rotate: 2 }} viewport={{ once: true }} className="rounded-2xl border border-white/70 bg-white/70 p-4 shadow-soft backdrop-blur">
          <div className="relative h-[440px] overflow-hidden rounded-2xl">
            <Image src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1200&auto=format&fit=crop" alt="Students walking on a university campus" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-primary/28" />
            <button aria-label="Play campus video" className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-accent shadow-glow transition hover:scale-110">
              <Play className="ml-1 h-8 w-8 fill-current" />
            </button>
          </div>
          <p className="mt-4 text-center text-sm font-bold text-primary/70">Watch: Life at JG University</p>
        </motion.div>
      </div>
    </section>
  );
}
