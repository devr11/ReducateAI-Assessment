"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { BookOpen, Brain, Cpu, GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";

const menuItems = [
  ["Undergraduate", "B.Tech, BBA, BCA, B.Com, Design", GraduationCap],
  ["Postgraduate", "MBA, MCA, M.Com, Cyber Security", BookOpen],
  ["Doctoral", "Commerce, Management, Computing, Law", Brain],
  ["Certificates", "AI-ML, Blockchain, DevOps, IIoT", Cpu],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 50], ["rgba(255,255,255,0)", "rgba(255,255,255,0.86)"]);
  const shadow = useTransform(scrollY, [0, 50], ["0 0 0 rgba(0,0,0,0)", "0 18px 40px rgba(26,26,46,0.12)"]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      style={{ backgroundColor: navBg, boxShadow: shadow }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/20 px-4 py-4 backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <span className="font-display text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent sm:text-2xl">
            JG University
          </span>
          <Badge className="hidden border-accent/20 bg-accent/10 px-3 py-1 text-xs text-accent sm:inline-flex">UGC Approved</Badge>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((item) => (
            <div key={item} className="relative" onMouseEnter={() => item === "Programs" && setProgramsOpen(true)} onMouseLeave={() => setProgramsOpen(false)}>
              <a href={`#${item.toLowerCase()}`} className="group relative py-3 text-sm font-bold text-primary/75 transition hover:text-primary">
                {item}
                <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
              {item === "Programs" && (
                <AnimatePresence>
                  {programsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute left-1/2 top-11 w-[760px] -translate-x-1/2 rounded-2xl border border-white/50 bg-white/92 p-4 shadow-soft backdrop-blur-xl"
                    >
                      <div className="grid grid-cols-4 gap-3">
                        {menuItems.map(([title, text, Icon]) => (
                          <a href="#programs" key={title as string} className="rounded-2xl p-4 transition hover:bg-light">
                            <Icon className="mb-4 h-6 w-6 text-accent" />
                            <p className="font-display font-bold">{title as string}</p>
                            <p className="mt-2 text-sm leading-6 text-primary/60">{text as string}</p>
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <LinkButton href="#admission" className="rounded-full px-5 py-3 hover:scale-105">Apply Now 2026</LinkButton>
        </div>

        <button aria-label="Open navigation" className="grid h-11 w-11 place-items-center rounded-full border border-primary/10 bg-white lg:hidden" onClick={() => setOpen((value) => !value)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="fixed inset-0 z-50 bg-primary px-6 py-6 text-white lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-black">JG University</span>
              <button aria-label="Close navigation" className="grid h-11 w-11 place-items-center rounded-full bg-white/10" onClick={() => setOpen(false)}>
                <X />
              </button>
            </div>
            <div className="mt-16 grid gap-5">
              {navLinks.map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setOpen(false)}
                  className="font-display text-4xl font-bold"
                >
                  {item}
                </motion.a>
              ))}
            </div>
            <LinkButton href="#admission" className={cn("mt-10 w-full rounded-full")} onClick={() => setOpen(false)}>
              Apply Now 2026
            </LinkButton>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
