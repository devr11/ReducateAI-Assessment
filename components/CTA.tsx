"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { LinkButton } from "@/components/ui/Button";

function getRemaining(target: Date) {
  const diff = Math.max(target.getTime() - Date.now(), 0);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CTA() {
  const target = useMemo(() => new Date("2026-05-17T23:59:59+05:30"), []);
  const [remaining, setRemaining] = useState(() => getRemaining(target));

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getRemaining(target)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  return (
    <section id="admission" className="relative overflow-hidden bg-gradient-to-br from-accent via-secondary to-primary px-5 py-24 text-white lg:px-8">
      <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle,rgba(255,255,255,.45)_1px,transparent_1px)] [background-size:34px_34px]" />
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative mx-auto max-w-4xl text-center">
        <h2 className="font-display text-4xl font-black leading-tight sm:text-6xl">Ready to Begin Your Journey?</h2>
        <p className="mt-5 text-lg text-white/76">Admissions open for 2026-27. Limited seats available.</p>
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-4 gap-3">
          {Object.entries(remaining).map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white/14 p-4 backdrop-blur">
              <p className="font-display text-3xl font-black">{String(value).padStart(2, "0")}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-white/62">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <LinkButton href="#contact" variant="light">Apply Now</LinkButton>
          <LinkButton href="#programs" variant="outline">Download Brochure <Download className="h-5 w-5" /></LinkButton>
        </div>
      </motion.div>
    </section>
  );
}
