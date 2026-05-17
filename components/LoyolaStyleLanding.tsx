"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Camera,
  CalendarDays,
  ChevronDown,
  CirclePause,
  ClipboardList,
  Compass,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Menu,
  Search,
  Sparkles,
  Users,
  X,
  Link as LinkIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navGroups = [
  ["About", ["University Profile", "Rankings & Recognition", "Campus", "Mission & Vision", "Leadership"]],
  ["Admission & Aid", ["Undergraduate Admission", "Graduate Admission", "Fees & Scholarships", "Visit & Tours", "Apply Now"]],
  ["Academics", ["Academic Programs", "Undergraduate", "Postgraduate", "Doctoral", "Certificate Courses"]],
  ["Life at JG", ["First-Year Experience", "Clubs & Activities", "Ahmedabad", "Wellness & Support"]],
  ["Life After JG", ["Career Preparation", "Placement Support", "Alumni Outcomes", "Industry Mentors"]],
] as const;

const newsItems = [
  "JG University opens admissions for future-ready programmes for 2026-27",
  "New AI, Data Science and Cyber Security tracks introduced for emerging careers",
  "Students build capstone projects with mentors from IBM, ISRO, SAC and local industry",
];

const storyItems = [
  {
    category: "News",
    title: "JG University opens admissions for future-ready programmes for 2026-27",
    meta: "Admissions · May 2026",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=500&auto=format&fit=crop",
  },
  {
    category: "Events",
    title: "Innovation week brings founders, technologists and student creators to campus",
    meta: "Campus Event · June 2026",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=500&auto=format&fit=crop",
  },
  {
    category: "Stories",
    title: "Students build capstone projects with mentors from IBM, ISRO, SAC and local industry",
    meta: "Student Story · Project Studio",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=500&auto=format&fit=crop",
  },
  {
    category: "News",
    title: "New AI, Data Science and Cyber Security tracks introduced for emerging careers",
    meta: "Academics · Future Skills",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=500&auto=format&fit=crop",
  },
] as const;

const helpfulColumns = [
  {
    title: "Future Students",
    subtitle: "Find the right path for you",
    icon: GraduationCap,
    links: ["Undergraduate Studies", "Graduate Studies", "Certificate Courses", "See all pathways"],
  },
  {
    title: "Visit & Explore",
    subtitle: "Experience JG before you apply",
    icon: MapPin,
    links: ["Visit Opportunities", "Virtual Campus Tour", "Send Me Information", "Admission Counselor"],
  },
  {
    title: "Academic Programs",
    subtitle: "Compare degrees and career tracks",
    icon: BookOpen,
    links: ["B.Tech AI & Data Science", "MBA - Management", "BCA - Computer Applications", "Forensic Science"],
  },
  {
    title: "Admission",
    subtitle: "Deadlines, aid and application steps",
    icon: ClipboardList,
    links: ["First-Year Applicants", "International Applicants", "Transfer Applicants", "Financial Aid"],
  },
] as const;

const gatewayCards = [
  ["UG Studies", "Future-ready degrees, labs and mentorship."],
  ["PG Studies", "Applied postgraduate programmes for career growth."],
  ["Skill Courses", "Focused certificates in technology and industry skills."],
] as const;
const audiences = [
  ["Students", "Campus services, academics and student life"],
  ["Faculty & Staff", "Resources, systems and academic support"],
  ["Alumni", "Network, mentor and stay connected"],
  ["Parents", "Admission support and student wellbeing"],
] as const;

const gatewayStats = [
  ["50+", "Programs"],
  ["17", "Colleges"],
  ["3000+", "Alumni"],
  ["100%", "Support"],
] as const;

const differenceStats = [
  [3200, "+", "Students enrolled"],
  [92, "%", "Placement support"],
  [18, "+", "Industry partners"],
  [50, "+", "Programmes offered"],
] as const;

const bentoPhotos = [
  {
    label: "Labs & learning",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=900&auto=format&fit=crop",
    className: "lg:col-start-1 lg:row-start-1",
  },
  {
    label: "Milestone moments",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=900&auto=format&fit=crop",
    className: "lg:col-start-2 lg:row-span-2 lg:row-start-1",
  },
  {
    label: "Campus collaboration",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=900&auto=format&fit=crop",
    className: "lg:col-start-1 lg:row-start-2",
  },
] as const;

const alumniTestimonials = [
  {
    name: "Jigardan Gadhvi",
    role: "Celebrity Singer",
    quote: "JG gave me space to explore my creative side while building the discipline and confidence I still carry into my career.",
    image: "https://images.unsplash.com/photo-1521119989659-a83eee488004?q=80&w=500&auto=format&fit=crop",
  },
  {
    name: "Disha Thaker",
    role: "Project Associate, Cognizant",
    quote: "Project-based learning helped me connect classroom ideas with real professional work from the start.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500&auto=format&fit=crop",
  },
  {
    name: "Parth Raval",
    role: "Creative Producer, Colors Gujarati",
    quote: "Internships, faculty support and a practical learning culture gave me the confidence to step into industry.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500&auto=format&fit=crop",
  },
] as const;

const outcomes = [
  "60+ years of educational legacy through the ASIA Charitable Trust",
  "17 colleges in the network with a strong interdisciplinary ecosystem",
  "Industry-focused programmes designed for employment and self-employment",
];

const factors = [
  {
    title: "Academic Rigor & Excellence",
    text: "Deep disciplinary learning with applied projects, labs and cross-domain exposure.",
    icon: BookOpen,
  },
  {
    title: "Advising & Mentorship",
    text: "Guidance from faculty, industry mentors and programme advisors throughout the journey.",
    icon: Users,
  },
  {
    title: "Career Preparation",
    text: "Capstones, internships, on-the-job training and placement support connected to outcomes.",
    icon: BriefcaseBusiness,
  },
];

const highlights = [
  {
    title: "Innovation & Entrepreneurship",
    text: "Labs, incubation and project studios help students turn ideas into prototypes and ventures.",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Anchored in Ahmedabad",
    text: "The city becomes an extended classroom for business, technology, design and civic learning.",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Diversity & Inclusion",
    text: "A student-first community that supports ambition, belonging and purposeful growth.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
  },
];

const campusTourImages = [
  {
    label: "Campus energy",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=720&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    label: "Project studios",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=720&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    label: "Student community",
    image: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=720&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    label: "Labs and mentoring",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=720&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    label: "Life in Ahmedabad",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=720&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    label: "Graduation moments",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=720&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    label: "Mentor circles",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=720&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    label: "Cultural life",
    image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=720&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    label: "Student clubs",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=720&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    label: "Future ready",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=720&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    label: "Campus moments",
    image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=720&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    label: "Ready for more",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=720&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
] as const;

function VideoFrame({ className = "" }: { className?: string }) {
  return (
    <iframe
      className={className}
      src="https://www.youtube.com/embed/XDrhquUezKw?start=7&end=51&autoplay=1&mute=1&controls=0&loop=1&playlist=XDrhquUezKw&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1"
      title="JG University campus video"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-black uppercase tracking-[0.26em] text-[#0b6b43]">{children}</p>;
}

function HeroShield() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 36 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="hero-crest relative h-[270px] w-[226px] sm:h-[340px] sm:w-[284px]"
    >
      <svg viewBox="0 0 360 430" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path
          d="M20 18H340V270C340 314 311 345 270 360C236 372 205 385 180 414C155 385 124 372 90 360C49 345 20 314 20 270V18Z"
          fill="rgba(0, 63, 42, 0.82)"
          stroke="#f2b705"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path
          d="M42 42H318V265C318 300 296 325 260 338C226 350 201 362 180 385C159 362 134 350 100 338C64 325 42 300 42 265V42Z"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="2"
        />
      </svg>
      <div className="absolute inset-x-7 top-11 text-center sm:top-13">
        <p className="font-display text-[40px] font-black uppercase leading-[0.88] tracking-tight text-white/84 sm:text-[52px]">
          More<br />Than<br />Ready
        </p>
        <p className="mt-6 text-xs font-black uppercase tracking-[0.18em] text-[#f2b705] sm:mt-7">Since 1965</p>
        <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.16em] text-white/62 sm:mt-5">UGC Approved · Ahmedabad</p>
      </div>
    </motion.div>
  );
}

function CountNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const start = performance.now();
        const duration = 800;
        const tick = (time: number) => {
          const progress = Math.min((time - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          node.textContent = `${Math.round(value * eased).toLocaleString()}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [suffix, value]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function LoyolaStyleLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [showExploreRail, setShowExploreRail] = useState(false);
  const [activeExploreTool, setActiveExploreTool] = useState<"search" | "tools" | "az">("search");
  const [activeExploreGroup, setActiveExploreGroup] = useState<string>("About");
  const filteredStories = activeFilter === "All" ? storyItems : storyItems.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const onScroll = () => setShowExploreRail(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-[#f7f3ea] text-[#123222]">
      <motion.header initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} className="absolute inset-x-0 top-0 z-50 px-4 py-4 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 rounded-full border border-white/12 bg-[#073820]/34 px-4 py-3 shadow-[0_18px_55px_rgba(0,0,0,0.18)] backdrop-blur-md lg:rounded-[28px] lg:px-5">
          <a href="#home" className="group flex items-center overflow-hidden rounded-full bg-white/95 px-3 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.12)] transition hover:bg-white">
            <Image
              src="/jg-university-logo-premium.png"
              alt="JG University"
              width={220}
              height={126}
              priority
              className="h-12 w-auto object-contain sm:h-14"
            />
          </a>

          <div className="flex items-center gap-3">
            <div className="hidden items-center rounded-full border border-white/12 bg-white/8 p-1 text-xs font-black uppercase tracking-[0.12em] lg:flex">
              {["Visit", "Apply", "Give"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="rounded-full px-4 py-2.5 text-white/82 transition hover:bg-white hover:text-[#073820]">
                  {item}
                </a>
              ))}
              <a href="#admission" className="ml-1 flex items-center gap-1 rounded-full bg-[#f2b705] px-4 py-2.5 text-[#073820] transition hover:bg-white">
                Info For... <ChevronDown className="h-4 w-4" />
              </a>
            </div>
            <button
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="group hidden h-14 items-center gap-3 rounded-full border border-[#f2b705]/40 bg-white px-4 pl-5 text-left text-[#073820] shadow-[0_14px_36px_rgba(0,0,0,0.16)] transition hover:-translate-y-0.5 hover:border-[#f2b705] hover:bg-[#f7f3ea] lg:flex"
            >
              <span className="font-display text-sm font-black uppercase tracking-[0.08em]">Explore JG</span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0b6b43] text-white ring-4 ring-[#0b6b43]/10 transition group-hover:bg-[#073820] group-hover:ring-[#f2b705]/30">
                <Search className="h-5 w-5" />
              </span>
            </button>
            <button aria-label="Open menu" onClick={() => setMenuOpen(true)} className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-black uppercase tracking-[0.12em] text-[#0b4b2c] shadow-[0_12px_30px_rgba(0,0,0,0.16)] lg:hidden">
              <Menu className="h-5 w-5" /> Explore
            </button>
          </div>
        </div>

        <div className="mx-auto mt-3 hidden max-w-7xl justify-center lg:flex">
          <div className="flex rounded-full border border-white/10 bg-black/16 px-4 py-2 text-[11px] font-black uppercase tracking-[0.14em] text-white/72 backdrop-blur">
            {navGroups.map(([title]) => (
              <a key={title} href="#difference" className="rounded-full px-4 py-1.5 transition hover:bg-white/10 hover:text-[#f2b705]">{title}</a>
            ))}
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {showExploreRail && (
          <motion.button
            type="button"
            aria-label="Open Explore JG menu"
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 28 }}
            onClick={() => setMenuOpen(true)}
            className="group fixed right-5 top-1/2 z-50 hidden -translate-y-1/2 overflow-hidden rounded-[28px] border border-[#f2b705]/30 bg-[#073820] p-2 text-white shadow-[0_24px_60px_rgba(7,56,32,0.32)] transition hover:-translate-y-[calc(50%+4px)] hover:border-[#f2b705] lg:flex"
          >
            <span className="absolute inset-x-0 top-0 h-1 bg-[#f2b705]" />
            <span className="flex min-h-[150px] flex-col items-center justify-between gap-4 rounded-[22px] bg-white/8 px-3 py-4">
              <span className="[writing-mode:vertical-rl] rotate-180 font-display text-[11px] font-black uppercase tracking-[0.24em] text-white">Explore JG</span>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-[#073820] shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition group-hover:bg-[#f2b705] group-hover:text-[#073820]">
                <Search className="h-5 w-5" />
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] overflow-hidden bg-[#052d1c] text-white"
          >
            <div className="absolute inset-y-0 left-0 hidden w-[73%] overflow-hidden lg:block">
              <Image
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1800&auto=format&fit=crop"
                alt="JG student life"
                fill
                unoptimized
                className="object-cover opacity-38"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,45,28,0.96),rgba(5,45,28,0.82)_55%,rgba(5,45,28,0.52))]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_28%,rgba(35,169,111,0.22),transparent_30%)]" />
              <div className="absolute bottom-0 left-0 h-[48%] w-[38%] bg-[#23a36f] [clip-path:polygon(0_0,100%_100%,0_100%)]" />

              <div className="relative z-10 flex h-full flex-col justify-center px-[8.5vw]">
                <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                  <p className="font-display text-2xl font-black uppercase tracking-tight text-white">Explore</p>
                  <h2 className="font-display mt-1 max-w-2xl text-[76px] font-black uppercase leading-[0.9] tracking-tight text-[#23a36f] xl:text-[92px]">
                    JG<br />Nation
                  </h2>
                </motion.div>

                <div className="mt-24 grid max-w-5xl gap-7 md:grid-cols-3">
                  {storyItems.slice(0, 3).map((item, index) => (
                    <motion.a
                      key={item.title}
                      href="#news"
                      onClick={() => setMenuOpen(false)}
                      initial={{ opacity: 0, y: 26 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + index * 0.08 }}
                      className="group relative min-h-[210px] overflow-hidden rounded-md bg-black/40 shadow-[0_22px_50px_rgba(0,0,0,0.24)]"
                    >
                      <Image src={item.image} alt={item.title} fill unoptimized className="object-cover opacity-72 transition duration-500 group-hover:scale-105 group-hover:opacity-88" />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/28 to-transparent" />
                      <span className="absolute bottom-5 left-5 right-5">
                        <span className="mb-2 inline-flex bg-[#23a36f] px-2 py-1 text-[11px] font-black uppercase tracking-[0.08em] text-white">{item.category}</span>
                        <span className="block font-display text-lg font-black leading-snug text-white">{item.title}</span>
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 260 }}
              className="absolute inset-y-0 right-0 flex w-full bg-white text-[#123222] shadow-[-30px_0_80px_rgba(0,0,0,0.26)] lg:w-[34%] lg:min-w-[500px]"
            >
              <div className="hidden w-[120px] shrink-0 border-r border-[#dfe6df] bg-[#f4f7f3] pt-[122px] lg:block">
                {[
                  { id: "search" as const, icon: Search, label: "Search" },
                  { id: "tools" as const, icon: Compass, label: "Tools" },
                  { id: "az" as const, icon: BookOpen, label: "A-Z" },
                ].map(({ id, icon: Icon, label }) => (
                  <button
                    key={id}
                    type="button"
                    aria-label={label}
                    onClick={() => setActiveExploreTool(id)}
                    className={`grid h-[120px] w-full place-items-center border-b border-[#dfe6df] transition ${activeExploreTool === id ? "bg-white text-[#0b6b43]" : "text-[#0b4b2c] hover:bg-white"}`}
                  >
                    <Icon className="h-8 w-8" />
                  </button>
                ))}
              </div>

              <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
                <div className="flex h-[122px] shrink-0 items-center justify-between border-b border-[#dfe6df] px-8">
                  <button type="button" onClick={() => setActiveExploreTool("search")} className="grid h-12 w-12 place-items-center text-[#0b4b2c]">
                    <Menu className="h-8 w-8" />
                  </button>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-lg font-black uppercase tracking-[0.12em] text-[#123222]">Main Menu</span>
                    <span className="h-5 w-12 bg-[repeating-linear-gradient(45deg,#23a36f_0,#23a36f_3px,transparent_3px,transparent_8px)]" />
                  </div>
                  <button aria-label="Close menu" onClick={() => setMenuOpen(false)} className="grid h-12 w-12 place-items-center text-[#8b908b] transition hover:text-[#0b4b2c]">
                    <X className="h-10 w-10 stroke-1" />
                  </button>
                </div>

                <div className="px-8 py-8">
                  {activeExploreTool === "search" && (
                    <div className="flex overflow-hidden rounded-full border border-[#dfe6df] bg-white shadow-[0_8px_22px_rgba(0,0,0,0.08)]">
                      <input aria-label="Search" placeholder="Search" className="min-w-0 flex-1 px-6 py-4 text-base outline-none" />
                      <button type="button" aria-label="Submit search" className="grid w-16 place-items-center bg-[#0b4b2c] text-white">
                        <Search className="h-6 w-6" />
                      </button>
                    </div>
                  )}

                  {activeExploreTool === "tools" && (
                    <div className="grid gap-3">
                      {["Visit campus", "Tuition & aid", "Academic calendar"].map((item) => (
                        <a key={item} href="#" className="rounded-xl border border-[#dfe6df] px-4 py-3 font-display font-bold text-[#0b4b2c] transition hover:border-[#23a36f] hover:bg-[#f4f7f3]">{item}</a>
                      ))}
                    </div>
                  )}

                  {activeExploreTool === "az" && (
                    <div className="rounded-xl bg-[#f4f7f3] p-5">
                      <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0b6b43]">A-Z Index</p>
                      <p className="mt-2 text-sm font-semibold leading-6 text-[#123222]/68">Find schools, services, admissions resources and student support in one place.</p>
                    </div>
                  )}

                  <div className="mt-8 divide-y divide-[#e6ebe5] border-y border-[#e6ebe5]">
                    {navGroups.map(([title, links]) => {
                      const isOpen = activeExploreGroup === title;
                      return (
                        <div key={title}>
                          <button
                            type="button"
                            onClick={() => setActiveExploreGroup(isOpen ? "" : title)}
                            className="flex w-full items-center justify-between py-4 text-left font-display text-2xl font-black text-[#0b4b2c]"
                          >
                            {title}
                            <span className={`grid h-14 w-14 place-items-center rounded-md bg-[#f1f2f1] transition ${isOpen ? "rotate-180 text-[#0b6b43]" : ""}`}>
                              <ChevronDown className="h-6 w-6" />
                            </span>
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                <div className="grid gap-2 pb-5">
                                  {links.map((link) => (
                                    <a key={link} href="#" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm font-bold text-[#123222]/68 transition hover:bg-[#f4f7f3] hover:text-[#0b6b43]">
                                      {link}
                                    </a>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-auto grid grid-cols-3 border-t border-[#dfe6df] bg-[#f4f7f3] font-display text-sm font-black uppercase tracking-[0.08em] text-[#0b6b43]">
                  {["Visit", "Request Info", "Apply"].map((item) => (
                    <a key={item} href="#apply" onClick={() => setMenuOpen(false)} className="grid min-h-24 place-items-center border-r border-[#dfe6df] transition hover:bg-white">
                      {item}
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="home" className="relative min-h-[760px] overflow-visible bg-[#073820] text-white lg:min-h-[840px]">
        <div className="absolute inset-0 overflow-hidden">
          <VideoFrame className="video-cover-frame pointer-events-none border-0" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,30,18,0.62),rgba(3,30,18,0.22)_45%,rgba(3,30,18,0.55)),linear-gradient(180deg,rgba(0,0,0,0.42),rgba(0,0,0,0.08)_38%,rgba(3,54,34,0.88))]" />
        <div className="liquid-wave">
          <svg viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 58C180 96 280 118 470 92C660 66 788 2 990 42C1170 78 1280 112 1440 86V220H0V58Z" fill="#0b4b2c" />
          </svg>
          <svg viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 98C160 74 286 40 470 70C690 106 826 136 1042 96C1222 62 1330 50 1440 68V220H0V98Z" fill="#0b6b43" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto flex min-h-[590px] max-w-7xl items-center justify-center px-5 pb-28 pt-28 text-center lg:min-h-[670px] lg:px-8">
          <HeroShield />
        </div>

        <div className="hero-news-card absolute bottom-[-40px] left-1/2 z-20 w-[min(1308px,calc(100%-32px))] overflow-hidden rounded-md bg-white text-[#073820] shadow-[0_20px_70px_rgba(0,0,0,0.22)]">
          <div className="grid lg:grid-cols-3 lg:divide-x lg:divide-[#d8d0c0]">
            {newsItems.map((item, index) => (
              <a key={item} href="#admission" className="group block bg-white px-6 py-7 transition hover:bg-[#f5f7f3] lg:px-12">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0b6b43]">News</p>
                <h2 className="mt-2 font-display text-lg font-black leading-snug text-[#073820] group-hover:text-[#0b6b43]">
                  {item}
                </h2>
                {index === 1 && <span className="mt-4 block h-1 w-12 bg-[#f2b705]" />}
              </a>
            ))}
          </div>
          <div className="grid border-t border-[#e2dbcf] bg-white shadow-[inset_0_8px_18px_rgba(0,0,0,0.04)] md:grid-cols-[78px_repeat(4,1fr)]">
            <a href="#news" aria-label="News hub" className="grid h-20 place-items-center text-[#0b4b2c]">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0b4b2c] text-white">
                <LinkIcon className="h-5 w-5" />
              </span>
            </a>
            {["All News", "All Events", "JG Today", "Stories"].map((item) => (
              <a key={item} href="#news" className="relative flex h-20 items-center px-6 font-display font-bold text-[#0b4b2c] transition hover:bg-[#f7f3ea]">
                {item}
                <span className="absolute right-0 top-1/2 h-10 w-px -translate-y-1/2 rotate-[-38deg] bg-[#e2dbcf]" />
              </a>
            ))}
          </div>
        </div>

        <button aria-label="Pause video" className="absolute bottom-16 right-10 z-30 hidden h-14 w-14 place-items-center rounded-full bg-black/45 text-white backdrop-blur transition hover:bg-black/70 lg:grid">
          <CirclePause className="h-8 w-8" />
        </button>
      </section>

      

<section id="difference" className="bg-[#f5f3ec] px-5 py-24 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-90px" }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-center"
        >
          <div>
            <motion.p variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }} className="text-[11px] font-black uppercase tracking-[0.1em] text-[#0b4b2c]">
              The JG Difference
            </motion.p>
            <motion.h2 variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }} className="font-display mt-4 max-w-xl text-[38px] font-bold leading-[1.15] text-[#123222] sm:text-[40px]">
              More than ready. JG Ready.
            </motion.h2>
            <motion.p variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }} className="mt-6 max-w-xl text-base leading-8 text-[#123222]/78">
              JG University prepares students for academic achievement, the new world of work and a balanced, purposeful life. From strong academic programmes to thoughtful mentorship and hands-on learning, JG helps students discover their potential and graduate ready for anything.
            </motion.p>

            <motion.div variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }} className="mt-8 grid max-w-xl grid-cols-2 gap-4">
              {differenceStats.map(([value, suffix, label]) => (
                <div key={label} className="group rounded-[18px] border border-[#0b4b2c]/20 bg-white p-5 shadow-[0_12px_28px_rgba(18,50,34,0.06)] transition duration-300 hover:-translate-y-1 hover:border-[#0b6b43]/35 hover:shadow-[0_22px_50px_rgba(18,50,34,0.1)]">
                  <p className="font-display text-3xl font-bold text-[#0b4b2c]">
                    <CountNumber value={value} suffix={suffix} />
                  </p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.08em] text-[#123222]/58">{label}</p>
                </div>
              ))}
            </motion.div>

            <motion.a variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }} href="#campus" className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-[#0b4b2c] px-6 py-4 text-sm font-black uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#123222]">
              Explore the JG Experience
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>
          </div>

          <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr] lg:grid-rows-2">
            {bentoPhotos.map((photo, index) => (
              <motion.a
                key={photo.label}
                href="#campus"
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: 0.15 + index * 0.1, duration: 0.5, ease: "easeOut" }}
                className={`group relative min-h-56 overflow-hidden rounded-[14px] ${photo.className}`}
              >
                <Image src={photo.image} alt={photo.label} fill unoptimized sizes="(min-width: 1024px) 36vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.06]" />
                <span className="absolute inset-0 bg-[#123222]/0 transition-colors duration-300 group-hover:bg-[#123222]/40" />
                <span className="absolute bottom-5 left-5 translate-y-1 text-sm font-black uppercase tracking-[0.14em] text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {photo.label}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </section>

      

<section id="campus" className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative pb-8">
            <Image src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop" alt="JG student community" width={760} height={620} className="w-full object-cover" />
            <div className="absolute bottom-0 right-6 max-w-sm bg-[#f2b705] p-7 text-[#123222] shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
              <p className="font-display text-2xl font-black">This is JG Nation</p>
              <p className="mt-3 font-semibold leading-7">A diverse, vibrant community shaped by campus culture, student ambition and Ahmedabad's energy.</p>
            </div>
          </div>
          <div>
            <SectionLabel>Student Story</SectionLabel>
            <h2 className="font-display mt-4 text-5xl font-black leading-tight">Community that shapes who you become.</h2>
            <blockquote className="mt-8 border-l-4 border-[#0b4b2c] pl-6 text-2xl font-semibold leading-10 text-[#123222]/78">
              "The university and the people here have helped shape me into the person I am now."
            </blockquote>
            <p className="mt-5 font-bold text-[#0b6b43]">Student voice, inspired by Loyola University Maryland</p>
          </div>
        </div>
      </section>

      

<section className="relative overflow-hidden bg-[#0b4b2c] px-5 pb-24 pt-48 text-white lg:px-8">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_30%,#f2b705_0,transparent_28%),radial-gradient(circle_at_90%_80%,#f2b705_0,transparent_20%)]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(135deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <div>
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.28em] text-[#f2b705]">Start Here</p>
                <h2 className="font-display mt-2 text-3xl font-black uppercase tracking-[0.04em]">Future JG Students</h2>
              </div>
              <div className="flex gap-2">
                <span className="h-1 w-12 bg-[#f2b705]" />
                <span className="h-1 w-7 bg-[#f2b705]" />
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {gatewayCards.map(([title, text]) => (
                <a key={title} href="#admission" className="group relative flex min-h-48 flex-col overflow-hidden rounded-[24px] border border-[#f2b705]/50 bg-[#0a5a3a]/58 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.14)] transition duration-300 hover:-translate-y-2 hover:border-[#f2b705] hover:bg-[#073820] hover:shadow-[0_24px_70px_rgba(0,0,0,0.24)]">
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#f2b705] transition-transform duration-300 group-hover:scale-x-100" />
                  <span className="absolute right-0 top-0 h-24 w-24 translate-x-10 -translate-y-10 rounded-full bg-[#f2b705]/25 transition group-hover:bg-[#f2b705]/25" />
                  <h3 className="font-display relative max-w-full break-words text-[27px] font-black uppercase leading-[1.02] tracking-normal text-white lg:text-[25px] xl:text-[27px]">
                    {title}
                  </h3>
                  <p className="relative mt-5 max-w-[16rem] text-sm font-semibold leading-6 text-white/68 group-hover:text-white/84">{text}</p>
                  <span className="absolute bottom-4 right-4 h-10 w-10 [clip-path:polygon(100%_0,100%_100%,0_100%)] bg-[#f2b705] transition group-hover:bg-[#f2b705]" />
                  <span className="relative mt-auto pt-7 text-xs font-black uppercase tracking-[0.18em] text-[#f2b705] group-hover:text-[#f2b705]">Explore</span>
                </a>
              ))}
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[28px] border border-white/12 bg-white/8 p-7 shadow-[0_18px_50px_rgba(0,0,0,0.12)] backdrop-blur">
                <p className="text-xs font-black uppercase tracking-[0.28em] text-[#f2b705]">Admissions 2026-27</p>
                <h3 className="font-display mt-3 max-w-2xl text-3xl font-black leading-tight">Find the path that fits your ambition.</h3>
                <p className="mt-4 max-w-2xl text-sm font-semibold leading-7 text-white/64">
                  Explore programmes, scholarships, campus visits and career-focused learning built around technology, management, science and design.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#admission" className="bg-[#f2b705] px-5 py-3 text-xs font-black uppercase tracking-[0.16em] text-[#073820] transition hover:bg-white">Apply Now</a>
                  <a href="#video" className="border border-white/24 px-5 py-3 text-xs font-black uppercase tracking-[0.16em] text-white transition hover:border-[#f2b705] hover:text-[#f2b705]">Virtual Tour</a>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {gatewayStats.map(([value, label]) => (
                  <div key={label} className="group rounded-2xl border border-white/10 bg-[#073820]/40 p-5 transition duration-300 hover:-translate-y-1 hover:border-[#f2b705]/50 hover:bg-[#073820]/70 hover:shadow-[0_16px_40px_rgba(0,0,0,0.16)]">
                    <p className="font-display text-3xl font-black text-[#f2b705]">{value}</p>
                    <p className="mt-1 text-xs font-black uppercase tracking-[0.16em] text-white/56">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-[28px] border border-white/12 bg-white/8 p-7 shadow-[0_18px_50px_rgba(0,0,0,0.12)] backdrop-blur lg:mt-[74px]">
            <div className="mb-8">
              <p className="text-xs font-black uppercase tracking-[0.28em] text-[#f2b705]">For You</p>
              <h2 className="font-display mt-2 text-[28px] font-black uppercase leading-[1.05] tracking-normal">Current JG Community</h2>
              <div className="mt-5 h-1 w-16 bg-[#f2b705]" />
            </div>
            <div className="grid gap-3">
              {audiences.map(([title, text]) => (
                <a key={title} href="#admission" className="group flex items-center justify-between gap-5 rounded-2xl border border-white/10 bg-[#073820]/40 p-4 transition duration-300 hover:-translate-y-1 hover:border-[#f2b705]/70 hover:bg-[#f2b705] hover:shadow-[0_18px_42px_rgba(0,0,0,0.2)]">
                  <span>
                    <span className="font-display block text-xl font-black text-white group-hover:text-[#073820]">{title}</span>
                    <span className="mt-1 block text-xs font-semibold text-white/50 group-hover:text-[#073820]/70">{text}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-[#f2b705] transition group-hover:translate-x-1 group-hover:text-[#073820]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      

<section id="admission" className="bg-[#f7f3ea] px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <SectionLabel>Quick Navigation</SectionLabel>
              <h2 className="font-display mt-3 text-4xl font-black leading-tight text-[#123222]">Where would you like to go?</h2>
            </div>
            <p className="max-w-md text-sm font-semibold leading-7 text-[#123222]/58">
              Choose an audience or academic path to jump into the most useful JG University resources.
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
          >
            {helpfulColumns.map(({ title, subtitle, icon: Icon, links }) => (
              <motion.article
                key={title}
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                className="group relative flex min-h-[430px] flex-col overflow-hidden rounded-[26px] border border-[#e0d8ca] bg-white p-7 shadow-[0_16px_40px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-[#0b6b43]/30 hover:shadow-[0_24px_60px_rgba(18,50,34,0.12)]"
              >
                <span className="absolute left-0 top-0 h-1.5 w-0 bg-[#0b6b43] transition-all duration-300 group-hover:w-full" />
                <div className="flex items-start justify-between gap-5">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#0b6b43]/10 text-[#0b6b43] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#0b4b2c] group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <Compass className="h-5 w-5 text-[#d9d2c4]" />
                </div>
                <h3 className="font-display mt-6 text-2xl font-black leading-tight text-[#123222]">{title}</h3>
                <p className="mt-2 min-h-10 text-sm font-semibold leading-6 text-[#123222]/58">{subtitle}</p>
                <div className="mt-6 grid gap-3">
                  {links.map((link) => (
                    <a key={link} href="#" title={link} className="group/link relative flex items-start justify-between gap-4 border-b border-[#e5ded0] pb-3 text-sm font-bold leading-6 text-[#123222]/76 transition hover:text-[#0b6b43]">
                      <span className="relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#0b6b43] after:transition-all after:duration-200 group-hover/link:after:w-full">
                        {link}
                      </span>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 transition-transform duration-180 group-hover/link:translate-x-[5px]" />
                    </a>
                  ))}
                </div>
                <a href="#" className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-black uppercase tracking-[0.16em] text-[#0b6b43] transition hover:text-[#073820]">
                  See all <ArrowRight className="h-4 w-4" />
                </a>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      

      <section className="bg-[#f7f3ea] px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#0b6b43]">JG Education</p>
              <h2 className="font-display mt-3 max-w-4xl text-4xl font-black leading-tight md:text-5xl">
                The distinguishing factors of a JG education
              </h2>
            </div>
            <p className="max-w-md text-sm font-semibold leading-7 text-[#123222]/62">
              Three pillars shape the academic experience: rigorous learning, close mentorship and career-ready outcomes.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {factors.map(({ title, text, icon: Icon }) => (
              <motion.a
                key={title}
                href="#campus"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-[26px] border border-[#e0d8ca] bg-white p-8 shadow-[0_18px_45px_rgba(18,50,34,0.08)] transition duration-300 hover:-translate-y-2 hover:border-[#0b6b43]/35 hover:shadow-[0_28px_70px_rgba(18,50,34,0.14)]"
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#f2b705] transition-transform duration-300 group-hover:scale-x-100" />
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#0b6b43]/10 text-[#0b6b43] transition duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#0b4b2c] group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="font-display mt-8 text-3xl font-black">{title}</h3>
                <p className="mt-4 leading-7 text-[#123222]/68">{text}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-8 font-black uppercase tracking-[0.12em] text-[#0b6b43]">
                  Explore <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      

<section className="relative overflow-hidden bg-[#f7f3ea] px-5 py-24 lg:px-8">
        <div className="absolute inset-x-0 top-0 h-px bg-[#0b4b2c]/12" />
        <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-[#0b6b43]/6 blur-3xl" />
        <div className="mx-auto max-w-7xl">
          <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#0b6b43]">JG Experience</p>
              <h2 className="font-display mt-3 max-w-3xl text-4xl font-black leading-tight md:text-5xl">University Highlights</h2>
            </div>
            <p className="max-w-md text-sm font-semibold leading-7 text-[#123222]/62">
              A quick look at the spaces, city connections and community moments that shape everyday learning at JG.
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-90px" }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="relative mt-12 grid gap-7 lg:grid-cols-3"
          >
            {highlights.map((highlight, index) => (
              <motion.a
                key={highlight.title}
                href="#video"
                variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }}
                className="group relative overflow-hidden rounded-[22px] border border-[#0b4b2c]/10 bg-white shadow-[0_18px_45px_rgba(7,56,32,0.08)] transition duration-300 hover:-translate-y-2 hover:border-[#0b6b43]/35 hover:shadow-[0_26px_70px_rgba(7,56,32,0.14)]"
              >
                <span className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-[#f2b705] transition-transform duration-300 group-hover:scale-x-100" />
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={highlight.image}
                    alt={highlight.title}
                    width={640}
                    height={420}
                    unoptimized
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.08]"
                  />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,45,28,0.05),rgba(5,45,28,0.48))] opacity-70 transition group-hover:opacity-90" />
                  <span className="absolute left-5 top-5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-[#0b4b2c]">
                    0{index + 1}
                  </span>
                </div>
                <div className="flex min-h-[245px] flex-col p-8">
                  <h3 className="font-display text-3xl font-black leading-tight text-[#073820] transition group-hover:text-[#0b6b43]">{highlight.title}</h3>
                  <p className="mt-4 leading-7 text-[#123222]/68">{highlight.text}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 text-xs font-black uppercase tracking-[0.18em] text-[#0b6b43]">
                    Explore
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      

<section id="video" className="relative min-h-[170vh] scroll-mt-28 bg-[#052d1c]">
        <motion.div
          id="campus-gallery"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-110px" }}
          variants={{ visible: { transition: { staggerChildren: 0.055 } } }}
          className="sticky top-0 h-screen overflow-hidden"
        >
          <div className="grid h-screen grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-3">
            {campusTourImages.map((item) => (
              <motion.a
                key={item.label}
                href="#campus"
                variants={{ hidden: { opacity: 0, scale: 1.04 }, visible: { opacity: 1, scale: 1 } }}
                className={`group relative min-h-[210px] overflow-hidden ${item.className}`}
              >
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.08]"
                />
                <span className="absolute inset-0 bg-[#052d1c]/34 transition duration-300 group-hover:bg-[#0b4b2c]/16" />
                <span className="absolute bottom-5 left-5 translate-y-3 rounded-full bg-white/94 px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-[#0b4b2c] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {item.label}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <div className="relative z-10 -mt-[100vh] min-h-[170vh] px-5 py-[20vh] lg:px-8">
          <motion.div
            variants={{ hidden: { opacity: 0, y: 24, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1 } }}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative mx-auto max-w-[720px] bg-white p-8 text-[#123222] shadow-[0_28px_80px_rgba(0,0,0,0.22)] sm:p-10 lg:ml-[8.5%] lg:mr-0 lg:p-12"
          >
            <span className="absolute left-0 top-0 hidden h-full w-12 bg-[repeating-linear-gradient(45deg,#0b6b43_0,#0b6b43_8px,#75d8a4_8px,#75d8a4_16px)] md:block" />
            <div className="md:pl-10">
              <div className="flex items-center gap-4">
                <p className="text-lg font-black uppercase tracking-tight text-[#23a36f]">This is</p>
                <span className="h-px flex-1 bg-[repeating-linear-gradient(90deg,#c8cfc6_0,#c8cfc6_4px,transparent_4px,transparent_8px)]" />
              </div>
              <h3 className="font-display mt-3 text-[54px] font-black uppercase leading-[0.9] tracking-tight text-[#0b4b2c] sm:text-[70px] lg:text-[82px]">
                JG<br />Nation
              </h3>
              <div className="mt-4 h-px w-full bg-[repeating-linear-gradient(90deg,#c8cfc6_0,#c8cfc6_4px,transparent_4px,transparent_8px)]" />
              <p className="mt-7 max-w-xl text-base leading-8 text-[#123222]/78">
                Our diverse, vibrant, close-knit community brings together technology, culture, mentorship and hands-on learning in the heart of Ahmedabad.
              </p>
              <div className="mt-7 h-px w-full bg-[#d6ddd5]" />
              <a href="#campus" className="group mt-7 inline-flex items-center gap-5 font-display text-base font-black text-[#0b4b2c]">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#0b4b2c] p-3 text-white transition group-hover:bg-[#073820]">
                  <Camera className="h-5 w-5" />
                </span>
                See JG Nation in photos
                <ArrowRight className="h-5 w-5 text-[#23a36f] transition group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      

<section id="news" className="bg-[#f5f7f3] px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[360px_minmax(0,1fr)]">
          <aside className="group relative overflow-hidden rounded-[28px] border border-[#d9d2c4] bg-white p-7 shadow-[0_18px_45px_rgba(18,50,34,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#0b6b43]/30 hover:shadow-[0_26px_70px_rgba(18,50,34,0.12)] lg:sticky lg:top-32 lg:self-start">
            <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#f2b705] transition-transform duration-300 group-hover:scale-x-100" />
            <SectionLabel>News, Events, and Stories</SectionLabel>
            <h2 className="font-display mt-4 text-4xl font-black leading-tight text-[#123222]">Explore JG Nation</h2>
            <p className="mt-5 text-sm font-semibold leading-7 text-[#123222]/68">
              Discover the people, programmes and moments shaping JG University, from student projects to campus events and academic milestones.
            </p>
            <div className="mt-7 rounded-2xl bg-[#0b4b2c] p-5 text-white">
              <p className="font-display text-4xl font-black text-[#f2b705]">3000+</p>
              <p className="mt-1 text-xs font-black uppercase tracking-[0.18em] text-white/62">Alumni stories and growing</p>
            </div>
            <a href="#news" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0b6b43] px-5 py-3 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:bg-[#073820]">
              Explore all stories <ArrowRight className="h-4 w-4" />
            </a>
          </aside>

          <div>
            <div className="mb-6 flex flex-wrap gap-3">
              {["All", "News", "Events", "Stories"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-black uppercase tracking-[0.12em] transition ${
                    activeFilter === filter
                      ? "border-[#0b6b43] bg-[#0b6b43] text-white"
                      : "border-[#d9d2c4] bg-white text-[#123222]/70 hover:border-[#0b6b43] hover:text-[#0b6b43]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="overflow-hidden rounded-[28px] border border-[#d9d2c4] bg-white shadow-[0_18px_45px_rgba(18,50,34,0.08)]">
              {filteredStories.map((item, index) => (
                <motion.a
                  key={item.title}
                  href="#news"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="group grid gap-5 border-b border-[#e7dfd1] p-5 transition duration-300 last:border-b-0 hover:bg-[#f7f3ea] md:grid-cols-[132px_120px_minmax(0,1fr)_32px] md:items-center md:hover:pl-7"
                >
                  <div className="relative h-28 overflow-hidden rounded-2xl md:h-24">
                    <Image src={item.image} alt={item.title} fill unoptimized sizes="132px" className="object-cover transition duration-500 group-hover:scale-110" />
                  </div>
                  <div>
                    <span className="rounded-full bg-[#0b6b43]/10 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#0b6b43]">
                      {item.category}
                    </span>
                    <p className="mt-3 text-xs font-bold text-[#123222]/48">{item.meta}</p>
                  </div>
                  <h3 className="font-display text-xl font-black leading-snug text-[#123222] group-hover:text-[#0b6b43] lg:text-2xl">
                    {item.title}
                  </h3>
                  <ArrowRight className="hidden h-6 w-6 text-[#0b4b2c] transition group-hover:translate-x-1 md:block" />
                </motion.a>
              ))}
            </div>

            <a href="#news" className="mt-7 inline-flex items-center gap-2 font-display text-lg font-black text-[#0b6b43] underline-offset-4 hover:underline">
              View all news <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      

<section className="bg-[#123222] px-5 py-24 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:sticky lg:top-32">
            <p className="text-[11px] font-black uppercase tracking-[0.1em] text-[#f2b705]">Alumni Voices</p>
            <h2 className="font-display mt-4 max-w-xl text-[38px] font-bold leading-[1.15] text-white sm:text-[40px]">
              Outcomes told by the people who lived them.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/68">
              JG alumni carry the university's applied, mentor-led learning into technology, media, business and public-facing careers.
            </p>
            <div className="group mt-8 rounded-[20px] border border-white/16 bg-white p-6 text-[#123222] shadow-[0_18px_45px_rgba(0,0,0,0.14)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(0,0,0,0.18)]">
              <p className="text-xs font-black uppercase tracking-[0.12em] text-[#0b4b2c]/70">Featured alumnus</p>
              <blockquote className="font-display mt-4 text-2xl font-bold leading-snug">
                "A strong foundation gives you the courage to choose your own stage."
              </blockquote>
              <p className="mt-4 text-sm font-bold text-[#0b4b2c]/70">A JG Nation perspective</p>
            </div>
            <a href="#testimonials" className="group mt-6 inline-flex items-center gap-3 rounded-lg border border-white/18 px-5 py-3 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:border-white hover:bg-white hover:text-[#123222]">
              View all testimonials
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="grid gap-5"
          >
            {alumniTestimonials.map((alumni, index) => (
              <motion.article
                key={alumni.name}
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                className={`group relative grid gap-5 overflow-hidden rounded-[22px] border border-white/14 bg-white/8 p-5 transition duration-300 hover:-translate-y-1 hover:border-[#f2b705]/45 hover:bg-white hover:text-[#123222] hover:shadow-[0_24px_70px_rgba(0,0,0,0.22)] sm:grid-cols-[112px_1fr] ${index === 1 ? "lg:ml-12" : ""}`}
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#f2b705] transition-transform duration-300 group-hover:scale-x-100" />
                <div className="relative h-28 overflow-hidden rounded-[14px] sm:h-full">
                  <Image src={alumni.image} alt={alumni.name} fill unoptimized sizes="112px" className="object-cover grayscale transition duration-500 group-hover:scale-[1.06] group-hover:grayscale-0" />
                </div>
                <div>
                  <p className="font-display text-5xl font-black leading-none text-[#f2b705] group-hover:text-[#0b4b2c]">"</p>
                  <p className="mt-1 text-lg font-semibold leading-8 text-white/78 group-hover:text-[#123222]/78">{alumni.quote}</p>
                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/12 pt-4 group-hover:border-[#0b4b2c]/20">
                    <div>
                      <h3 className="font-display text-xl font-bold">{alumni.name}</h3>
                      <p className="mt-1 text-sm font-bold text-white/50 group-hover:text-[#0b4b2c]/62">{alumni.role}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-[#f2b705] transition group-hover:translate-x-1 group-hover:text-[#0b4b2c]" />
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      

<section className="bg-[#0b4b2c] px-5 py-20 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.26em] text-[#f2b705]">Value & Outcomes</p>
            <h2 className="font-display mt-4 text-4xl font-black">A degree designed to go further.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {outcomes.map((outcome) => (
              <div key={outcome} className="group rounded-[22px] border border-white/12 border-l-4 border-l-[#f2b705] bg-white/8 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.12)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/14 hover:shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
                <p className="text-lg font-bold leading-8">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      <section id="apply" className="bg-[#2b2b2b] px-5 pb-0 pt-16 text-white lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[26px] bg-white/7 p-8 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.55fr_0.95fr] lg:items-center">
              <div>
                <h2 className="font-display text-3xl font-black leading-tight">Let's stay in touch!</h2>
                <p className="mt-3 max-w-sm text-sm font-bold leading-6 text-white/78">
                  Join our mailing list to learn more about JG University.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <a href="mailto:admissions@jguni.in" className="rounded-md bg-white px-6 py-5 text-center font-display text-base font-bold text-[#123222] transition hover:-translate-y-0.5 hover:bg-[#f2b705]">
                  Request information
                </a>
                <a href="#admission" className="rounded-md bg-white px-6 py-5 text-center font-display text-base font-bold text-[#123222] transition hover:-translate-y-0.5 hover:bg-[#f2b705]">
                  Connect with an admission counselor
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-5 text-white">
                <a href="#" aria-label="Facebook" className="font-display text-3xl font-black transition hover:text-[#75d8a4]">f</a>
                <a href="#" aria-label="X" className="font-display text-2xl font-black transition hover:text-[#75d8a4]">X</a>
                <a href="#" aria-label="Instagram" className="grid h-8 w-8 place-items-center rounded-lg border-2 border-white font-display text-sm font-black transition hover:border-[#75d8a4] hover:text-[#75d8a4]">IG</a>
                <a href="#" aria-label="YouTube" className="font-display text-xl font-black leading-none transition hover:text-[#75d8a4]">YT</a>
                <a href="#" aria-label="LinkedIn" className="font-display text-3xl font-black leading-none transition hover:text-[#75d8a4]">in</a>
                <a href="#" className="font-display text-sm font-bold underline underline-offset-4 transition hover:text-[#75d8a4]">All Social Media</a>
              </div>
            </div>
          </div>

        </div>
      </section>
      <footer id="footer" className="bg-[#2b2b2b] px-5 pb-16 pt-0 text-white lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 py-20 lg:grid-cols-[0.9fr_1.2fr_0.78fr_0.78fr] lg:items-start">
            <div>
              <Image
                src="/jg-university-logo-premium.png"
                alt="JG University"
                width={280}
                height={160}
                className="h-24 w-auto rounded-md bg-white object-contain"
              />
              <div className="mt-9 grid gap-2 font-display text-base font-bold leading-7 text-white">
                <p>JG Campus of Excellence</p>
                <p>Ahmedabad, Gujarat 380061</p>
                <a href="tel:+917900000000" className="underline underline-offset-4 hover:text-[#75d8a4]">+91 79000 00000</a>
                <a href="mailto:admissions@jguni.in" className="mt-6 underline underline-offset-4 hover:text-[#75d8a4]">Contact JG University</a>
              </div>
            </div>

            <div className="hidden min-h-[230px] items-center justify-center text-white/24 lg:flex">
              <svg viewBox="0 0 620 230" className="w-full max-w-[520px]" aria-hidden="true">
                <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 154H598M60 154V92H132V154M132 154V70L190 28L248 70V154M248 154V95H344V154M344 154V74L402 28L460 74V154M460 154V96H560V154" />
                  <path d="M92 92V64H116V92M176 154V104H204V154M282 154V114H310V154M390 154V104H420V154M500 154V112H534V154" />
                  <path d="M42 178H240M278 178H586M128 204H360M420 204H540" />
                  <path d="M154 70H226M366 74H438M470 96H550M68 92H124" />
                  <path d="M190 28L222 78M190 28L158 78M402 28L436 82M402 28L366 82" />
                </g>
              </svg>
            </div>

            <div className="grid gap-0 font-display text-base font-bold">
              {["Undergraduate Admission", "Graduate Admission", "Majors and Minors", "Calendars", "A-Z Index"].map((link) => (
                <a key={link} href="#" className="border-t border-white/16 py-4 transition hover:text-[#75d8a4]">{link}</a>
              ))}
            </div>

            <div className="grid gap-0 font-display text-base font-bold">
              {["JG News", "Maps and Directions", "Clinical Centers", "Emergency Information", "Work at JG"].map((link) => (
                <a key={link} href="#" className="border-t border-white/16 py-4 transition hover:text-[#75d8a4]">{link}</a>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-white/18 pt-10 font-display text-sm font-bold text-white md:flex-row md:items-center">
            <p>Copyright © 2026 JG University. All rights reserved.</p>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {["Privacy Policy", "Consumer Information", "Accessibility", "Manage Cookies"].map((link) => (
                <a key={link} href="#" className="underline underline-offset-4 hover:text-[#75d8a4]">{link}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}



