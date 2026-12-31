/**
 * All site copy lives here. Copy is taken from the live site; only obvious
 * typos/awkward phrasing were touched (marked `// edit:`).
 *
 * Anything marked TODO is a placeholder for Dhiren to fill in.
 */

export const EMAIL = "contact@dhiren.my.id";

export const LINKS = {
  github: "https://github.com/brah4729",
  linkedin: "https://www.linkedin.com/in/dhiren-gilson-7aa644412/",
} as const;

export const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
] as const;

export const HERO = {
  // edit: original was "...Currently still learning and want to explore more"
  lead: "Building things, focused on performance: kernels, models, and web apps. Still learning, and keen to explore more.",
};

export const ABOUT = [
  "I'm a Software Engineering student (RPL) at SMK Plus Pelita Nusantara, currently doing freelancing. I build across the full spectrum — from web apps to machine learning pipelines to bare-metal kernels.",
  "I'm the ML Engineer and Project Manager on a team competing in the AI Open Innovation Challenge 2026, building a PPE compliance monitoring system using computer vision.",
  "When I'm not writing Python, I'm probably hacking on MonoOS (Dori) — a 32-bit i686 monolithic kernel I build from scratch in C and NASM. Yes, it has a desktop environment.",
];

export const STATUS = [
  { k: "status", v: "Freelancer" },
  { k: "competing", v: "AI Open Innovation Challenge 2026" },
  { k: "building", v: "MonoOS (Dori) — 32-bit custom kernel" },
  { k: "practicing", v: "Codeforces (helloxdlolidc)" },
  { k: "configuring", v: "NixOS + Hyprland (Tokyo Night → Ember)" },
];

/* ----------------------------------------------------------------- skills */

export type Skill = { name: string; /** project stack tags this skill maps to */ tags?: string[] };
export type SkillGroup = { title: string; skills: Skill[] };

export const SKILLS: SkillGroup[] = [
  {
    title: "AI / ML",
    skills: [
      { name: "Python", tags: ["Python"] },
      { name: "TensorFlow" },
      { name: "PyTorch" },
      { name: "scikit-learn" },
      { name: "AI Studio" },
    ],
  },
  {
    title: "Fullstack",
    skills: [
      { name: "Next.js", tags: ["Next.js"] },
      { name: "React" },
      { name: "TypeScript", tags: ["TypeScript"] },
      { name: "Express.js", tags: ["Express"] },
      { name: "PHP", tags: ["PHP"] },
      { name: "Laravel", tags: ["Laravel"] },
      { name: "FastAPI", tags: ["FastAPI"] },
      { name: "Flask", tags: ["Flask"] },
      { name: "Prisma", tags: ["Prisma"] },
      { name: "PostgreSQL", tags: ["PostgreSQL"] },
      { name: "SQLite", tags: ["SQLite"] },
      { name: "JWT" },
      { name: "MySQL", tags: ["MySQL"] },
    ],
  },
  {
    title: "Systems / Low Level",
    skills: [
      { name: "C", tags: ["C"] },
      { name: "Rust", tags: ["Rust"] },
      { name: "NASM", tags: ["NASM"] },
      { name: "x86 Assembly", tags: ["x86"] },
      { name: "Kernel" },
      { name: "NixOS" },
      { name: "Linux" },
    ],
  },
  {
    title: "Tools & Other",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "Bash" },
      { name: "PowerShell" },
      { name: "QEMU" },
      { name: "VirtualBox", tags: ["VirtualBox"] },
      { name: "Nix" },
      { name: "Claude Code" },
    ],
  },
];

/* --------------------------------------------------------------- projects */

export type Category = "ai-ml" | "fullstack" | "systems";
export type Status = "In Progress" | "Competition" | "Submitted" | "Complete";

export const CATEGORY_LABEL: Record<Category, string> = {
  "ai-ml": "AI / ML",
  fullstack: "Fullstack",
  systems: "Systems",
};

export type Project = {
  id: string;
  title: string;
  category: Category;
  status: Status;
  description: string;
  stack: string[];
  /** grid width on desktop, out of 12 */
  span: 5 | 7 | 12;
  featured?: boolean;
  // TODO per project: fill in what exists. Empty fields render nothing in
  // production and a dashed "add me" marker in `next dev`.
  repo?: string;
  demo?: string;
  /** path under /public, e.g. "/projects/monoos.png" */
  screenshot?: string;
  /** 16:9 video under /public, shown in the details sheet with its still image */
  video?: { src: string; poster: string };
  /** lets visitors run `demo` inside the details sheet; the text sits above the button */
  play?: string;
  /** whose work this builds on, linked from the details sheet */
  credit?: { label: string; href: string };
};

export const PROJECTS: Project[] = [
  {
    id: "monoos",
    title: "MonoOS (Dori)",
    category: "systems",
    status: "In Progress",
    span: 12,
    featured: true,
    description:
      "A 32-bit i686 monolithic kernel built from scratch in C and NASM, with a custom desktop environment (Oki DE), interactive terminal, PS/2 mouse & keyboard, and a waybar-style taskbar.",
    stack: ["C", "NASM", "x86", "VirtualBox"],
    repo: "https://github.com/brah4729/mono-OS",
  },
  {
    id: "ppe",
    title: "PPE Compliance Monitor",
    category: "ai-ml",
    status: "Competition",
    span: 7,
    description:
      "AI-powered PPE detection system for AI Open Innovation Challenge 2026. YOLOv8 for real-time detection, FastAPI and Flask backend, SQLite + JWT auth.",
    stack: ["YOLOv8", "Python", "FastAPI", "Flask", "SQLite"],
  },
  {
    id: "dapur",
    title: "Dapur Pintar",
    category: "fullstack",
    status: "Submitted",
    span: 5,
    description:
      "Smart kitchen assistant using Gemini Vision + Next.js. Identifies ingredients from photos and suggests recipes. Built for the #JuaraVibeCoding Google competition.",
    stack: ["Next.js", "Gemini Vision", "TypeScript"],
    repo: "https://github.com/brah4729/dapur-pintar",
    demo: "https://dapur-pintar-eight.vercel.app",
    screenshot: "/projects/dapur.png",
  },
  {
    id: "biscuit",
    title: "Biscuit Quality Classifier",
    category: "ai-ml",
    status: "Complete",
    span: 5,
    description:
      "MobileNetV2 transfer learning model achieving 88% validation accuracy. Flask + frontend.",
    stack: ["MobileNetV2", "Flask", "Python"],
    repo: "https://github.com/brah4729/biscuit-classification-web",
  },
  {
    id: "toko",
    title: "Toko Keren (E-commerce)",
    category: "fullstack",
    status: "Complete",
    span: 7,
    description:
      "Full e-commerce platform in Laravel with RBAC, admin routes, Eloquent relationships, Blade layouts, and authentication. Includes security audit findings.",
    stack: ["Laravel", "PHP", "MySQL", "Blade"],
    repo: "https://github.com/brah4729/tokokeren",
  },
  {
    id: "monorepo",
    title: "Fullstack TS Monorepo",
    category: "fullstack",
    status: "Complete",
    span: 12,
    description:
      "Next.js + Express + Prisma 7 + Neon PostgreSQL monorepo with REST APIs, JWT auth via httpOnly cookies, and full CRUD with type safety end-to-end.",
    stack: ["Next.js", "Express", "Prisma", "PostgreSQL", "TypeScript"],
    repo: "https://github.com/brah4729/fullstack-app",
  },
  {
    id: "engine",
    title: "VTuber Engine",
    category: "systems",
    status: "In Progress",
    span: 7,
    description:
      "Desktop motion capture for 3D avatars. A C++ tracker reads the body, hands and face, a Rust solver turns that into bone movement, and a Vue and three.js viewer shows the avatar.",
    stack: ["Rust", "C++", "Tauri", "Vue", "three.js", "MediaPipe"],
    repo: "https://github.com/brah4729/Engine",
  },
  {
    id: "kaboo",
    title: "Kaboo",
    category: "fullstack",
    status: "Complete",
    span: 5,
    description:
      "Online multiplayer card game for 2 to 8 players. I rewrote Evan52436's original with a Rust game engine on Cloudflare Workers and a Vue front end.",
    stack: ["Rust", "Vue", "TypeScript", "Cloudflare Workers"],
    repo: "https://github.com/brah4729/card-kaboo-kobul-rust-vue-rewrite",
    demo: "https://kaboo.acknowledgeteams.workers.dev/",
    play: "Needs 2 to 8 players. Create a room, then share the code so friends can join from their own phone or computer.",
    video: { src: "/brag.mp4", poster: "/projects/kaboo-poster.jpg" },
    credit: { label: "Original game by Evan52436", href: "https://github.com/Evan52436/card-kaboo-kobul" },
  },
];

/** Boot lines for the MonoOS card. Every entry is a feature already named in the copy above/below. */
export const BOOT = ["heap", "vmm", "ps/2 keyboard", "ps/2 mouse", "oki de", "taskbar", "terminal"];

/* ------------------------------------------------------------- experience */

export type Experience = {
  role: string;
  period: string;
  org: string;
  tag: string;
  body: string;
  projectId?: string;
};

export const EXPERIENCE: Experience[] = [
  {
    role: "ML Engineer & Project Manager",
    period: "2025 – Present",
    org: "AI Open Innovation Challenge 2026",
    tag: "Competition — TUV Nord / President University",
    body: "Leading the ML and engineering effort for Case 2: PPE Compliance Monitoring via computer vision. Managing team of developers as a Project Manager.",
    projectId: "ppe",
  },
  {
    role: "Fullstack Developer",
    period: "2026",
    org: "#JuaraVibeCoding",
    tag: "Competition — Google",
    body: "Built and submitted Dapur Pintar (Smart Kitchen), an AI-powered cooking assistant using Gemini Vision and Next.js that identifies ingredients from photos and suggests recipes.",
    projectId: "dapur",
  },
  {
    role: "Kernel Developer",
    period: "Feb 2026 – Present",
    org: "MonoOS (Dori) — Personal Project",
    tag: "Open Source",
    body: "Designing and implementing a 32-bit i686 monolithic kernel from scratch in C and NASM. Implemented memory management (heap/VMM), PS/2 drivers, custom desktop environment (Oki DE), and interactive terminal.",
    projectId: "monoos",
  },
  {
    role: "Competitive Programmer",
    period: "2025 – Present",
    org: "Codeforces (helloxdlolidc)",
    tag: "CITE UP 2026",
    // edit: fixed the stray " .Participating" punctuation
    body: "Practicing algorithmic problem solving in Python, starting from Codeforces. Participating in CITE UP 2026 competition.",
  },
];

/* ----------------------------------------------------------- certificates */

export type Certificate = {
  src: string;
  title?: string;
  issuer?: string;
  year?: string;
};

/** Titles, issuers and years are transcribed from the certificate images. */
export const CERTIFICATES: Certificate[] = [
  { src: "/certificates/cert1.png", title: "Data to Decisions: Navigating and Thriving in the Massive AI Shift", issuer: "GDGoC Binus University Online", year: "2026" },
  { src: "/certificates/cert2.png", title: "Micro-Frontend 101: Build, Deploy, and Communicate Between Apps", issuer: "GDGoC Binus University Online", year: "2026" },
  { src: "/certificates/cert3.png", title: "AI Skill Fest: Bangun Chatbot Buatanmu Sendiri dengan Microsoft Azure!", issuer: "Trainocate", year: "2025" },
  { src: "/certificates/cert4.png", title: "Coding AI untuk Masa Depan Edukasi Digital", issuer: "PT Talenta Prestasi Indonesia", year: "2026" },
  { src: "/certificates/cert5.png", title: "#JuaraVibeCoding Participant", issuer: "Google Developer Groups", year: "2026" },
  { src: "/certificates/cert6.png", title: "Flutter in the Age of AI: From Developer to Product Thinker", issuer: "GDGoC Binus University Online", year: "2026" },
  { src: "/certificates/cert7.png", title: "AI & Ethics in Game Development", issuer: "CodeLamp Indonesia", year: "2025" },
  { src: "/certificates/cert8.png", title: "From Vision to Version 1.0: Roadmapping Your Game Effectively", issuer: "CodeLamp Indonesia", year: "2025" },
  { src: "/certificates/cert9.png", title: "Game Design: From Hobby to Hook - Hooked in Minutes, Engaged for Days", issuer: "CodeLamp Indonesia", year: "2025" },
  { src: "/certificates/cert10.png", title: "Pemanfaatan Cloud Computing di Sektor Pendidikan", issuer: "LPPM STT Terpadu Nurul Fikri", year: "2025" },
  { src: "/certificates/cert11.png", title: "Belajar Dasar AI", issuer: "Dicoding Indonesia", year: "2026" },
  { src: "/certificates/cert12.png", title: "Tech Talk #1: Build Daily Solutions with Gemini Canvas", issuer: "GDGoC Binus University Online", year: "2026" },
  { src: "/certificates/cert13.png", title: "Hackathon Berantas Web Ilegal di Indonesia", issuer: "IMPHNEN and Netra Runtime", year: "2026" },
];
