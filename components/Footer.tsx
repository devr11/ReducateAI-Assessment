"use client";

import { ArrowUp, CirclePlay, Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";

export default function Footer() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useEffect(() => scrollY.on("change", (latest) => setVisible(latest > 300)), [scrollY]);

  return (
    <footer id="contact" className="relative border-t-2 border-accent bg-primary px-5 py-14 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="font-display text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-accent">JG University</h2>
          <p className="mt-4 leading-7 text-white/60">A new age tech-driven university in Ahmedabad built for experiential learning and employability.</p>
          <div className="mt-6 flex gap-3">
            {[Globe, CirclePlay, Share2].map((Icon, index) => (
              <a key={index} href="#" aria-label="Social link" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-accent">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold">Quick Links</h3>
          <div className="mt-5 grid gap-3 text-white/62">
            {["Programs", "About", "Campus", "Faculty", "Testimonials"].map((link) => <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-white">{link}</a>)}
          </div>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold">Programs</h3>
          <div className="mt-5 grid gap-3 text-white/62">
            {["B.Tech AI & Data Science", "MBA", "BCA", "Forensic Science", "MCA AI & Full Stack"].map((link) => <a key={link} href="#programs" className="hover:text-white">{link}</a>)}
          </div>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold">Contact</h3>
          <div className="mt-5 grid gap-3 text-white/62">
            <p className="flex gap-3"><MapPin className="h-5 w-5 text-accent" /> Ahmedabad, Gujarat, India</p>
            <p className="flex gap-3"><Phone className="h-5 w-5 text-accent" /> +91 00000 00000</p>
            <p className="flex gap-3"><Mail className="h-5 w-5 text-accent" /> admissions@jguni.in</p>
          </div>
          <div className="mt-5 h-28 rounded-2xl border border-white/10 bg-white/8 p-4 text-sm text-white/60">Google Maps embed placeholder · Drive-In Road, Ahmedabad</div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/50 md:flex-row">
        <p>© 2026 JG University</p>
        <p>Privacy · Terms · Sitemap</p>
      </div>
      <AnimatePresence>
        {visible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            aria-label="Scroll to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-accent text-white shadow-glow"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
