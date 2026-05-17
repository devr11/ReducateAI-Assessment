"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { programs, type ProgramCategory } from "@/lib/data";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const tabs: ProgramCategory[] = ["Undergraduate", "Postgraduate", "Doctoral", "Certificate"];

export default function Programs() {
  const [active, setActive] = useState<ProgramCategory>("Undergraduate");
  const visible = useMemo(() => programs.filter((program) => program.category === active), [active]);

  return (
    <section id="programs" className="section-pad bg-light">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-accent">Programs</p>
          <h2 className="font-display mt-4 text-4xl font-bold leading-tight sm:text-5xl">Explore Our Programs</h2>
          <p className="mt-5 text-primary/64">A clean programme browser designed for fast scanning across undergraduate, postgraduate, doctoral and certificate pathways.</p>
        </motion.div>

        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3 rounded-full bg-white p-2 shadow-soft">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActive(tab)} className={cn("relative rounded-full px-5 py-3 text-sm font-bold transition", active === tab ? "text-white" : "text-primary/64 hover:text-primary")}>
              {active === tab && <motion.span layoutId="active-program-tab" className="absolute inset-0 rounded-full bg-accent" />}
              <span className="relative">{tab}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: 20 }}
            variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
            className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {visible.map((program) => (
              <motion.div key={program.name} variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } }}>
                <Card className="h-full overflow-hidden p-6">
                  <div className="h-1.5 w-24 rounded-full" style={{ backgroundColor: program.color }} />
                  <div className="mt-6 flex items-start justify-between gap-3">
                    <program.icon className="h-8 w-8" style={{ color: program.color }} />
                    <div className="flex gap-2">
                      {program.popular && <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-black text-accent">Popular</span>}
                      {program.hot && <span className="rounded-full bg-gold/16 px-3 py-1 text-xs font-black text-gold">HOT</span>}
                    </div>
                  </div>
                  <h3 className="font-display mt-6 text-2xl font-semibold">{program.name}</h3>
                  <p className="mt-2 text-sm font-bold text-secondary">{program.duration} · {program.school}</p>
                  <p className="mt-4 leading-7 text-primary/62">{program.description}</p>
                  <a href="#contact" className="mt-6 inline-flex font-bold text-accent underline-offset-4 hover:underline">View Details →</a>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
