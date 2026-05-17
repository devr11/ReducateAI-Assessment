import type { LucideIcon } from "lucide-react";
import {
  Atom,
  BadgeCheck,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  Building2,
  Cpu,
  FlaskConical,
  Globe2,
  GraduationCap,
  Handshake,
  Library,
  Lightbulb,
  Microscope,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
  Wifi,
} from "lucide-react";

export type ProgramCategory = "Undergraduate" | "Postgraduate" | "Doctoral" | "Certificate";

export type Program = {
  name: string;
  duration: string;
  school: string;
  description: string;
  category: ProgramCategory;
  popular?: boolean;
  hot?: boolean;
  color: string;
  icon: LucideIcon;
};

export const navLinks = ["Home", "Programs", "About", "Campus", "Testimonials", "Contact"];

export const programs: Program[] = [
  {
    name: "B.Tech in AI & Data Science",
    duration: "4 years",
    school: "School of Engineering",
    description: "A future-facing engineering degree focused on AI systems, data products and applied computing.",
    category: "Undergraduate",
    popular: true,
    hot: true,
    color: "#E94560",
    icon: Brain,
  },
  {
    name: "BCA",
    duration: "3 years",
    school: "School of Computing",
    description: "Programming, software engineering and product thinking for modern digital careers.",
    category: "Undergraduate",
    popular: true,
    color: "#0F3460",
    icon: Cpu,
  },
  {
    name: "B.Design in UI/UX",
    duration: "4 years",
    school: "School of Design",
    description: "Human-centered design, prototyping and research-led digital experience creation.",
    category: "Undergraduate",
    hot: true,
    color: "#F5A623",
    icon: Sparkles,
  },
  {
    name: "BBA / BBA (Hons)",
    duration: "3-4 years",
    school: "School of Management",
    description: "Business foundations, entrepreneurship and leadership with applied industry projects.",
    category: "Undergraduate",
    color: "#8B5CF6",
    icon: BriefcaseBusiness,
  },
  {
    name: "Forensic Science",
    duration: "3-5 years",
    school: "School of Science",
    description: "Forensic methods, lab work and digital investigation for emerging public safety careers.",
    category: "Undergraduate",
    popular: true,
    color: "#10B981",
    icon: FlaskConical,
  },
  {
    name: "LL.B.",
    duration: "3 years",
    school: "School of Law",
    description: "Legal reasoning, policy awareness and experiential legal education.",
    category: "Undergraduate",
    color: "#64748B",
    icon: BookOpen,
  },
  {
    name: "MBA",
    duration: "2 years",
    school: "School of Management",
    description: "Strategic management, digital business, live cases and leadership coaching.",
    category: "Postgraduate",
    popular: true,
    color: "#E94560",
    icon: Rocket,
  },
  {
    name: "MCA AI & Full Stack",
    duration: "2 years",
    school: "School of Computing",
    description: "Advanced software development with AI tooling, cloud stacks and product-grade engineering.",
    category: "Postgraduate",
    hot: true,
    color: "#0F3460",
    icon: Cpu,
  },
  {
    name: "M.Sc. Cyber Security",
    duration: "2 years",
    school: "School of Science & Technology",
    description: "Threat intelligence, digital forensics, secure systems and incident response.",
    category: "Postgraduate",
    color: "#F97316",
    icon: ShieldCheck,
  },
  {
    name: "M.Com (Hons)",
    duration: "2 years",
    school: "School of Commerce",
    description: "Financial analysis, accounting research and business intelligence for commerce careers.",
    category: "Postgraduate",
    color: "#14B8A6",
    icon: Building2,
  },
  {
    name: "International Trade & Finance",
    duration: "2 years",
    school: "School of Commerce",
    description: "Global markets, trade operations and finance strategy for international careers.",
    category: "Postgraduate",
    color: "#F5A623",
    icon: Globe2,
  },
  {
    name: "LL.M.",
    duration: "2 years",
    school: "School of Law",
    description: "Advanced legal scholarship, research methods and contemporary law practice.",
    category: "Postgraduate",
    color: "#7C3AED",
    icon: BookOpen,
  },
  {
    name: "Ph.D. Commerce",
    duration: "Research",
    school: "Doctoral Studies",
    description: "Research in commerce, finance, accounting and business ecosystems.",
    category: "Doctoral",
    color: "#E94560",
    icon: GraduationCap,
  },
  {
    name: "Ph.D. Computing",
    duration: "Research",
    school: "Doctoral Studies",
    description: "Computing research across applied AI, systems, data and interdisciplinary technology.",
    category: "Doctoral",
    color: "#0F3460",
    icon: Atom,
  },
  {
    name: "Ph.D. Management",
    duration: "Research",
    school: "Doctoral Studies",
    description: "Research tracks in leadership, organizations, innovation and strategy.",
    category: "Doctoral",
    color: "#F5A623",
    icon: BriefcaseBusiness,
  },
  {
    name: "Data Science AI-ML",
    duration: "Certificate",
    school: "Future Skills",
    description: "Practical analytics, machine learning workflows and AI product foundations.",
    category: "Certificate",
    hot: true,
    color: "#E94560",
    icon: Brain,
  },
  {
    name: "Blockchain",
    duration: "Certificate",
    school: "Future Skills",
    description: "Distributed systems, smart contracts and blockchain product fundamentals.",
    category: "Certificate",
    color: "#0F3460",
    icon: Network,
  },
  {
    name: "Azure DevOps",
    duration: "Certificate",
    school: "Future Skills",
    description: "Cloud delivery, CI/CD, automation and modern deployment pipelines.",
    category: "Certificate",
    color: "#F5A623",
    icon: Rocket,
  },
];

export const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1400&auto=format&fit=crop",
    alt: "Modern university campus building",
  },
  {
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1400&auto=format&fit=crop",
    alt: "Students collaborating in a technology classroom",
  },
  {
    src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1400&auto=format&fit=crop",
    alt: "Students in an innovation workshop",
  },
];

export const campusImages = [
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1400&auto=format&fit=crop",
];

export const strengths = [
  {
    title: "Interdisciplinary Approach",
    description: "Students connect ideas across commerce, computing, science, law and design.",
    icon: Network,
  },
  {
    title: "Immersive Learning",
    description: "Real-world projects, field exposure and studio-like academic practice.",
    icon: Lightbulb,
  },
  {
    title: "Whole Brain Pedagogy",
    description: "A balance of technical confidence, creativity, logic and communication.",
    icon: Brain,
  },
  {
    title: "Industry Faculty",
    description: "Mentorship from academicians and professionals with practical experience.",
    icon: Users,
  },
];

export const stats = [
  { value: 17, suffix: "+", label: "Colleges in Network" },
  { value: 3000, suffix: "+", label: "Alumni Strong" },
  { value: 50, suffix: "+", label: "Academic Programs" },
  { value: 60, suffix: "+", label: "Years of Legacy" },
];

export const partners = ["IBM", "ISRO", "SAC", "Yudiz", "Coding Pro", "Dev", "Aventure", "Samy", "Virtual Height"];

export const keywords = [
  "UGC Approved",
  "NEP 2020",
  "Industry Mentors",
  "Real-world Projects",
  "100% Placement Support",
  "Global Collaborations",
  "Capstone Projects",
  "On-the-job Training",
];

export const testimonials = [
  {
    name: "Jigardan Gadhvi",
    degree: "Alumnus",
    role: "Celebrity Singer",
    image: "https://images.unsplash.com/photo-1521119989659-a83eee488004?q=80&w=400&auto=format&fit=crop",
    quote: "JG gave me a nurturing environment where I could explore my passions freely and build discipline that still guides my career.",
  },
  {
    name: "Parth Raval",
    degree: "Media Studies",
    role: "Creative Producer, Colors Gujarati",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    quote: "The emphasis on practical learning, internships and industry collaboration gave me confidence beyond the classroom.",
  },
  {
    name: "Disha Thaker",
    degree: "BCA",
    role: "Project Associate, Cognizant",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
    quote: "My foundation in computer science and project-based learning helped me use my skills in professional scenarios from day one.",
  },
  {
    name: "Krishna Soni",
    degree: "BBA",
    role: "Assistant Manager, ICICI Bank",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    quote: "The university helped me uncover strengths I did not know I had and shaped my professional confidence.",
  },
];

export const leaders = [
  {
    name: "M.P Chandran",
    title: "President, JG University",
    bio: "A senior education leader with board-level experience and a strong commitment to knowledge beyond books.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=500&auto=format&fit=crop",
  },
  {
    name: "Dr. CA Achyut Dani",
    title: "Director-General and Provost",
    bio: "An academic and industry mentor with deep expertise in management, commerce and research leadership.",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=500&auto=format&fit=crop",
  },
];

export const faculty = [
  ["Dr. Namika Patel", "School of Management"],
  ["Dr. Hitesh Harwani", "School of Management"],
  ["CA Harshil Trivedi", "School of Commerce"],
  ["Dr. S Pushpalatha", "School of Computing"],
  ["Prof. Afsar Mohammad", "School of Engineering"],
  ["Prof. Jaini Shah", "School of Management"],
  ["Prof. Niku Brahmbhatt", "School of Computing"],
];

export const features = [
  ["NEP 2020 Compliance", "Future-ready academic structure aligned with modern education policy.", BadgeCheck],
  ["Industry Experienced Faculty", "Learn from mentors who combine scholarship with practical expertise.", Users],
  ["Foreign Collaborations", "Curriculum, delivery and exchange pathways with global exposure.", Globe2],
  ["Hands-on Tech Projects", "Build applied solutions using emerging technologies and real use-cases.", Cpu],
  ["On-the-Job Training", "Structured professional exposure designed into the learning journey.", BriefcaseBusiness],
  ["Cross-Cultural Internships", "Internships that build adaptability across sectors and contexts.", Handshake],
  ["Capstone Projects", "Course-embedded projects that demonstrate applied competence.", Microscope],
  ["24/7 Campus Access", "Accessible facilities for students and faculty to keep momentum alive.", Wifi],
];

export const facilities = [
  ["IIoT Lab", Cpu],
  ["R&D + Incubation", Lightbulb],
  ["Tech-Enabled Library", Library],
  ["Wi-Fi Campus", Wifi],
];
