"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { heroImages } from "@/lib/data";
import Badge from "@/components/ui/Badge";
import CountUp from "@/components/ui/CountUp";
import SwiperCarousel from "@/components/ui/SwiperCarousel";
import { LinkButton } from "@/components/ui/Button";

const words = "Shape Your Future at".split(" ");

export default function Hero() {
  return (
    <section id="home" className="grain mesh-dark relative min-h-screen px-5 pb-20 pt-32 text-white lg:px-8 lg:pt-36">
      <motion.div className="absolute left-[10%] top-24 h-72 w-72 rounded-full bg-accent/35 blur-3xl" animate={{ x: [0, 36, -10, 0], y: [0, -24, 18, 0] }} transition={{ duration: 12, repeat: Infinity }} />
      <motion.div className="absolute right-[14%] top-36 h-80 w-80 rounded-full bg-gold/25 blur-3xl" animate={{ x: [0, -42, 22, 0], y: [0, 30, -18, 0] }} transition={{ duration: 14, repeat: Infinity }} />
      <motion.div className="absolute bottom-8 left-[46%] h-72 w-72 rounded-full bg-secondary/60 blur-3xl" animate={{ x: [0, 24, -28, 0], y: [0, -18, 34, 0] }} transition={{ duration: 13, repeat: Infinity }} />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:min-h-[calc(100vh-9rem)] lg:grid-cols-[1.25fr_0.85fr] lg:items-center">
        <div>
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="animate-pulse border-gold/25 bg-gold/12 text-gold">Admissions Open 2026-27</Badge>
          </motion.div>
          <h1 className="font-display mt-7 max-w-5xl text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-[72px]">
            <span className="block">
              {words.map((word, index) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 42 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + index * 0.05, duration: 0.55 }}
                  className="mr-4 inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <motion.span
              initial={{ opacity: 0, y: 42 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="block bg-gradient-to-r from-accent to-gold bg-clip-text text-transparent"
            >
              JG University
            </motion.span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.52 }} className="mt-7 max-w-3xl text-lg leading-8 text-white/74">
            A New Age Tech-Driven University | UGC Approved | 17 Colleges | 3000+ Alumni
          </motion.p>

          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }} className="mt-9 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              [3000, "+", "Alumni"],
              [50, "+", "Programs"],
              [10, "+", "Partners"],
              [100, "%", "Placement Support"],
            ].map(([value, suffix, label]) => (
              <motion.div key={label as string} variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }} className="glass-card rounded-2xl p-4">
                <p className="font-display text-2xl font-black text-white"><CountUp value={value as number} suffix={suffix as string} /></p>
                <p className="mt-1 text-sm text-white/62">{label as string}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.72 }} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <LinkButton href="#programs">Explore Programs <ArrowRight className="h-5 w-5" /></LinkButton>
            <LinkButton href="#campus" variant="secondary">Virtual Campus Tour <PlayCircle className="h-5 w-5" /></LinkButton>
          </motion.div>
          <p className="mt-5 text-sm text-white/58">NAAC | UGC Approved University, Ahmedabad</p>
        </div>

        <motion.div initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35, duration: 0.7 }} className="relative">
          <SwiperCarousel slides={heroImages} className="shadow-soft" />
          <div className="glass-card absolute bottom-8 left-5 rounded-2xl px-5 py-4 text-sm font-bold">Best University Ahmedabad 2024</div>
          <div className="absolute right-5 top-5 rounded-full bg-white/88 px-4 py-2 text-sm font-bold text-primary">Ahmedabad, Gujarat</div>
        </motion.div>
      </div>
    </section>
  );
}
