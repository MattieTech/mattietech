export const profile = {
  name: "Matthew Aliu",
  brand: "MattieTech",
  title: "Software Engineer / Agentic Engineer / AI Builder",
  roleLine: "200L Software Engineering, CUSTECH",
  location: "Osara, Kogi State, Nigeria",
  status: "Open to software engineering internships, AI roles, and collaborative builds.",
  statusShort: "open to internships & AI roles",
  quote: "Engineering software with agentic AI workflows.",
  email: "matthewaliu001@gmail.com",
  github: "https://github.com/MattieTech",
  linkedin: "https://ng.linkedin.com/in/matthew-aliu-74a025425",
  instagram: "https://www.instagram.com/mattietechdev",
  tiktok: "https://www.tiktok.com/@mattietech",
  twitter: "https://x.com/mattie_tech",
  threads: "https://threads.net/@mattietechdev",
  facebook: "https://facebook.com/profile.php?id=61577319774801",
  youtube: "https://www.youtube.com/@Mattie_Tech",
  whatsapp: "https://wa.me/2348088686829",
  whatsappNumber: "+234 808 868 6829",
  resumeHref: "/resume/matthew-aliu-resume.pdf",
};

export const heroTelemetry = [
  { label: "CGPA", value: "4.85 / 5.00", sub: "200L First Class Track" },
  { label: "GITHUB", value: "14 Repos", sub: "github.com/MattieTech" },
  { label: "COMMITS", value: "409+", sub: "Last year activity" },
  { label: "SHIPPED", value: "10 Live Apps", sub: "Production web & AI" },
];

export const headlines = [
  "I engineer software systems.",
  "I build with agentic AI workflows.",
  "I solve real-world problems.",
  "I ship full-stack web products.",
];

export const about = {
  paragraphs: [
    "200-level Software Engineering student at CUSTECH (4.85/5.00 CGPA), combining full-stack development with agentic AI workflows to ship practical web systems.",
    "Backed by ~5 years of frontline telecom and payment experience with Airtel and SmartCash (SPB), plus student leadership as NACOS Publicity & Media Director and Assistant Course Rep.",
  ],
  focus: [
    { label: "Engineering", value: "Next.js, React, Django, FastAPI, PostgreSQL" },
    { label: "Agentic AI", value: "LLM apps, RAG/FAISS, AI coding workflows" },
    { label: "Leadership", value: "NACOS Publicity Director / Assistant Course Rep" },
  ],
};

export const currentEngagement = [
  {
    title: "Software Engineering (200L)",
    org: "CUSTECH, Osara",
    badge: "4.85 CGPA",
    description: "First Class track and Assistant Course Representative.",
  },
  {
    title: "Agentic AI Building",
    org: "MattieTech",
    badge: "Active",
    description: "Shipping full-stack apps with Gemini, Antigravity, Claude Code, and Copilot.",
  },
  {
    title: "Director of Publicity & Media",
    org: "NACOS CUSTECH",
    badge: "First Exco",
    description: "Leading communications, media, and digital presence for the chapter.",
  },
];

export const education = {
  school: "Confluence University of Science and Technology (CUSTECH)",
  campus: "Osara, Kogi State, Nigeria",
  program: "B.Sc. Software Engineering",
  level: "200 Level",
  cgpa: "4.85 / 5.00",
  standing: "First Class Track",
  role: "Assistant Course Representative",
  roleDetail: "Departmental coordination and student communication.",
};

export type SkillItem = {
  name: string;
  tier: "active" | "developing";
};

export type SkillCategory = {
  category: string;
  subtitle: string;
  items: SkillItem[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming & Development",
    subtitle: "Languages, frontend & backend APIs",
    items: [
      { name: "Python", tier: "active" },
      { name: "JavaScript", tier: "active" },
      { name: "TypeScript", tier: "active" },
      { name: "HTML5 & CSS3", tier: "active" },
      { name: "React.js", tier: "active" },
      { name: "Next.js", tier: "active" },
      { name: "Tailwind CSS", tier: "active" },
      { name: "Node.js / Express", tier: "active" },
      { name: "REST APIs", tier: "active" },
      { name: "Django", tier: "developing" },
      { name: "Django REST Framework", tier: "developing" },
    ],
  },
  {
    category: "Databases & Backend",
    subtitle: "Data modeling, auth & integrations",
    items: [
      { name: "PostgreSQL", tier: "active" },
      { name: "Supabase", tier: "active" },
      { name: "SQLite", tier: "active" },
      { name: "Database Design", tier: "active" },
      { name: "Auth & Authorisation", tier: "active" },
      { name: "API Integration", tier: "active" },
      { name: "RBAC Security", tier: "developing" },
    ],
  },
  {
    category: "AI & Agentic Engineering",
    subtitle: "LLM products & AI-assisted workflows",
    items: [
      { name: "Agentic Engineering", tier: "active" },
      { name: "AI-Assisted Development", tier: "active" },
      { name: "Prompt Engineering", tier: "active" },
      { name: "Gemini API Integration", tier: "active" },
      { name: "AI Debugging & Optimisation", tier: "active" },
      { name: "AI Coding Agents", tier: "active" },
      { name: "RAG & FAISS", tier: "developing" },
    ],
  },
  {
    category: "Tools & Platforms",
    subtitle: "Version control, deploy & media",
    items: [
      { name: "Git & GitHub", tier: "active" },
      { name: "Vercel", tier: "active" },
      { name: "Firebase", tier: "active" },
      { name: "Google Gemini", tier: "active" },
      { name: "Google Antigravity", tier: "active" },
      { name: "GitHub Copilot", tier: "active" },
      { name: "Claude Code", tier: "active" },
      { name: "Canva", tier: "active" },
      { name: "Capacitor (Android)", tier: "developing" },
    ],
  },
];

export const skills: Record<string, string[]> = Object.fromEntries(
  skillCategories.map((cat) => [cat.category, cat.items.map((i) => i.name)])
);

export type ProjectCategory = "AI & Agents" | "Full-Stack" | "Civic & Campus" | "Web & Tools";

export type Project = {
  id: string;
  name: string;
  acronym: string;
  category: ProjectCategory;
  status: "Live" | "Active Build" | "In Development" | "Shipped";
  year: string;
  description: string;
  caseStudy: string;
  features: string[];
  plannedFeatures?: string[];
  stack: string[];
  github?: string;
  demo?: string;
  preview?: string;
  repoNote?: string;
  accent: "cyan" | "indigo" | "violet" | "teal";
};

export const projects: Project[] = [
  {
    id: "okene-healthconnect",
    name: "Okene HealthConnect",
    acronym: "OKENE",
    category: "Civic & Campus",
    status: "Active Build",
    year: "2026",
    description:
      "Primary Healthcare Service Delivery System for Okene LGA with 10-role RBAC, clinical workflows, and telehealth.",
    caseStudy:
      "Next.js 16 frontend paired with a 17-app Django 5.2 + DRF backend, OpenAPI docs, Argon2id auth, and SHA-256 hash-chained audit logs.",
    features: [
      "10-role facility-scoped RBAC across patients and clinicians",
      "Maternal, child health, and chronic care workspaces",
      "Telehealth workspace, voice notes, and PWA offline sync",
    ],
    plannedFeatures: ["English & Ebira localization and live audio/video calls"],
    stack: ["Next.js 16", "TypeScript", "Django 5.2", "DRF", "PostgreSQL", "PWA"],
    github: "https://github.com/MattieTech/okene-healthconnect",
    demo: "https://okenehealthconnect.vercel.app",
    preview: "/images/projects/okene-healthconnect.png",
    accent: "teal",
  },
  {
    id: "digital-transcript",
    name: "VeriTranscript",
    acronym: "TRNSCR",
    category: "Full-Stack",
    status: "Live",
    year: "2026",
    description:
      "Tamper-proof digital academic transcript and verification portal using cryptographic signatures, verification codes, QR codes, and PDF verification.",
    caseStudy:
      "Deployed university verification platform enabling instant transcript authenticity checks via verification code, QR scan, or PDF upload.",
    features: [
      "Instant transcript authenticity check via code, QR, or PDF",
      "Student transcript requests and registrar approval workflows",
      "Tamper-evident digital signatures and verifiable PDF generation",
    ],
    stack: ["React.js", "Django REST Framework", "PostgreSQL", "QR Verification", "Railway"],
    demo: "https://digitaltranscriptsystem.up.railway.app/",
    preview: "/images/projects/digital-transcript.png",
    accent: "cyan",
  },
  {
    id: "custech-attendance",
    name: "CUSTECH Attendance System",
    acronym: "ATTND",
    category: "Civic & Campus",
    status: "Live",
    year: "2026",
    description:
      "Digital attendance and academic presence management portal for CUSTECH with student and staff access, QR verification, and role-based workflows.",
    caseStudy:
      "Built for CUSTECH Osara lecture accreditation across students, lecturers, and departmental administrators with institutional security policies.",
    features: [
      "Dedicated Student Portal and Staff & Academic Portal authentication",
      "QR-based, manual code, and role-based attendance verification",
      "Attendance records, reporting, and institutional audit workflows",
    ],
    stack: ["Next.js", "TypeScript", "QR Verification", "RBAC", "Web App"],
    demo: "https://attendancecustech.vercel.app/",
    preview: "/images/projects/custech-attendance.png",
    accent: "indigo",
  },
  {
    id: "oryqen",
    name: "ORYQEN",
    acronym: "ORYQEN",
    category: "AI & Agents",
    status: "Live",
    year: "2026",
    description:
      "Online and offline dual-workspace AI assistant and tutor built with FastAPI, FAISS vector search, and Android Capacitor.",
    caseStudy:
      "Python FastAPI backend with PDF vector indexing, local offline fallback, SQLite/Supabase sync, and GitHub Actions APK builds.",
    features: [
      "General AI and Socratic AI Tutor workspaces",
      "PDF library indexing with FAISS vector retrieval",
      "Capacitor Android packaging and offline/online intelligence toggle",
    ],
    stack: ["Python", "FastAPI", "FAISS", "SQLite", "Supabase", "Capacitor"],
    github: "https://github.com/MattieTech/oryqen",
    demo: "https://oryqen.onrender.com/",
    preview: "/images/projects/oryqen.png",
    accent: "indigo",
  },
  {
    id: "custech-marketplace",
    name: "Osara Marketplace",
    acronym: "OSARA",
    category: "Full-Stack",
    status: "Live",
    year: "2026",
    description:
      "Verified campus marketplace, hostel housing finder, and service hub for the CUSTECH community.",
    caseStudy:
      "Built with Next.js 16 and Supabase featuring ScamCheck, roommate matching, direct chat, disputes, and admin moderation.",
    features: [
      "Product listings, services, deals, and free-items board",
      "Hostel accommodation and roommate finder",
      "ScamCheck tool, messaging, Resend alerts, and PWA",
    ],
    stack: ["Next.js 16", "TypeScript", "Supabase", "Framer Motion", "Resend"],
    github: "https://github.com/MattieTech/custech-marketplace",
    demo: "https://custechmarketplace.vercel.app",
    preview: "/images/projects/custech-marketplace.png",
    accent: "teal",
  },
  {
    id: "custechfci",
    name: "CUSTECH FCI Portal",
    acronym: "FCI-V2",
    category: "Civic & Campus",
    status: "Live",
    year: "2026",
    description:
      "Faculty of Computing & Informatics portal with AI Tutor, CBT practice, CGPA calculator, and course rep directory.",
    caseStudy:
      "Next.js 14 + Supabase rebuild of the original static guide with admin panels for course reps and faculty officers.",
    features: [
      "FCI AI Tutor, CBT simulator, and CGPA calculator",
      "Timetables, materials vault, and 100L to 400L rep directory",
      "Grievance portal, lost-and-found, and Web Push alerts",
    ],
    stack: ["Next.js 14", "TypeScript", "Supabase", "Tailwind CSS", "Web Push"],
    github: "https://github.com/MattieTech/custechfci",
    demo: "https://custechfci.vercel.app",
    preview: "/images/projects/custechfci.png",
    accent: "violet",
  },
  {
    id: "campustutor-ai",
    name: "CampusTutor AI",
    acronym: "CMPTTR",
    category: "AI & Agents",
    status: "Live",
    year: "2026",
    description:
      "AI study platform that turns uploaded PDF lecture notes into summaries, explanations, questions, and flashcards.",
    caseStudy:
      "Express backend with Supabase Auth/PostgreSQL and Google Gemini API, caching generated study materials per document.",
    features: [
      "Server-side PDF parsing and Gemini study generation",
      "Flashcards, concept breakdowns, and exam questions",
      "Supabase auth and cached document history",
    ],
    stack: ["Node.js", "Express", "Supabase", "Gemini API", "JavaScript"],
    github: "https://github.com/MattieTech/campustutor-ai",
    demo: "https://campustutor-ai.vercel.app",
    preview: "/images/projects/campustutor-ai.png",
    accent: "cyan",
  },
  {
    id: "codequest",
    name: "CodeQuest AI",
    acronym: "CDQST",
    category: "AI & Agents",
    status: "In Development",
    year: "2026",
    description:
      "Gamified coding platform with an in-browser Monaco editor, Gemini AI tutor sidebar, and XP progression.",
    caseStudy:
      "122-file Next.js 15 + Express monorepo with interactive lesson workspaces, Zustand gamification stores, and 3D hero visuals.",
    features: [
      "Split-pane Monaco editor and output console",
      "Gemini AI tutor sidebar and XP/streak system",
      "Express API with Supabase auth and Resend email",
    ],
    stack: ["Next.js 15", "TypeScript", "Express", "Supabase", "Monaco", "Gemini API"],
    github: "https://github.com/MattieTech/codequest",
    repoNote: "Source repository on GitHub; not yet publicly deployed.",
    accent: "indigo",
  },
  {
    id: "prograde",
    name: "ProGrade",
    acronym: "PRGRD",
    category: "Web & Tools",
    status: "Live",
    year: "2026",
    description:
      "Fast 5.00-scale GPA and CGPA calculator for university students with charts and dark mode.",
    caseStudy: "Early shipped utility focused on instant mobile calculation and clean visuals.",
    features: [
      "Real-time semester GPA and cumulative CGPA",
      "Interactive charts and dark/light themes",
    ],
    stack: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/MattieTech/ProGradeByMattieTech",
    demo: "https://prograde-mattietech.vercel.app",
    preview: "/images/projects/prograde.png",
    accent: "teal",
  },
  {
    id: "fci-student-guide-v1",
    name: "FCI Student Guide (v1)",
    acronym: "FCI-V1",
    category: "Civic & Campus",
    status: "Shipped",
    year: "2026",
    description:
      "Foundational static multi-page student portal for CUSTECH FCI departments and contacts.",
    caseStudy: "Lightweight HTML/CSS/JS portal that evolved into the full Next.js v2 platform.",
    features: [
      "Departmental pages and level contact directories",
      "Zero-dependency static deployment on Vercel",
    ],
    stack: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/MattieTech/FCI-Student-guild",
    demo: "https://fci-student-guild.vercel.app",
    preview: "/images/projects/fci-student-guide.png",
    accent: "violet",
  },
  {
    id: "mattie-web",
    name: "MattieTech Web Design",
    acronym: "MTWEB",
    category: "Web & Tools",
    status: "Shipped",
    year: "2026",
    description:
      "Responsive web design showcase presenting services, pricing, and clean front-end layouts.",
    caseStudy: "Early brand site built with semantic HTML, CSS, and interactive JavaScript.",
    features: [
      "Responsive multi-page layout and service showcase",
      "Clean quote request and navigation flows",
    ],
    stack: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/MattieTech/mattie-web",
    demo: "https://mattie-web.vercel.app",
    preview: "/images/projects/mattie-web.png",
    accent: "cyan",
  },
];

export type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  type: "Previous Experience" | "Leadership" | "Hackathon";
  summary: string;
  highlights: string[];
};

export const experiences: ExperienceItem[] = [
  {
    role: "Sales Representative / Merchant",
    organization: "Airtel Telecommunications Network",
    period: "Previous (~5 Years, exact dates unconfirmed)",
    type: "Previous Experience",
    summary: "Frontline telecom sales, customer onboarding, and service issue resolution.",
    highlights: [
      "Sold and promoted Airtel products while managing customer acquisition and retention.",
      "Resolved network and service enquiries, building sales and negotiation skills.",
    ],
  },
  {
    role: "Financial Services Exposure",
    organization: "SmartCash Payment Service Bank (SPB)",
    period: "Previous (Airtel Subsidiary)",
    type: "Previous Experience",
    summary: "Customer support for mobile financial services under Airtel's payment bank.",
    highlights: [
      "Guided customers through SmartCash onboarding and everyday payment enquiries.",
      "Built accuracy, trust, and clear communication in financial operations.",
    ],
  },
];

export const leadershipRoles: ExperienceItem[] = [
  {
    role: "Director of Publicity and Media",
    organization: "NACOS CUSTECH Chapter (First Exco Set)",
    period: "Current",
    type: "Leadership",
    summary: "Leading publicity, media management, and digital presence for the inaugural exco.",
    highlights: [
      "Coordinating official announcements, event publicity, and student engagement.",
      "Building the chapter's public image across campus and digital channels.",
    ],
  },
  {
    role: "Assistant Course Representative",
    organization: "Software Engineering, CUSTECH",
    period: "Current",
    type: "Leadership",
    summary: "Supporting student coordination and lecturer-to-class communication.",
    highlights: [
      "Managing academic updates, scheduling, and peer collaboration.",
    ],
  },
  {
    role: "Participant",
    organization: "Kogi Innovation Hackathon",
    period: "Hackathon",
    type: "Hackathon",
    summary: "Collaborated on tech-driven problem solving in a regional hackathon.",
    highlights: [
      "Applied rapid prototyping, teamwork, and pitching under time constraints.",
    ],
  },
];

export const collaborationPillars = [
  {
    title: "Git & GitHub Hygiene",
    detail: "Clean commit histories and transparent documentation across 14 public repos.",
  },
  {
    title: "Cross-Functional Sync",
    detail: "Bridging technical and non-technical work via NACOS media and customer roles.",
  },
  {
    title: "Agentic Team Velocity",
    detail: "Accelerating planning, debugging, and reviews with AI coding agents.",
  },
  {
    title: "User-Driven Iteration",
    detail: "Turning direct student and customer feedback into shipped improvements.",
  },
];

export const achievements = [
  {
    metric: "4.85 / 5.00",
    title: "First Class Standing",
    subtitle: "200L Software Engineering, CUSTECH",
    detail: "Top academic performance while shipping real software and leading students.",
  },
  {
    metric: "FIRST EXCO",
    title: "NACOS Publicity Director",
    subtitle: "CUSTECH Chapter",
    detail: "Pioneering executive set leading media, publicity, and digital presence.",
  },
  {
    metric: "COURSE REP",
    title: "Assistant Course Rep",
    subtitle: "Software Engineering Dept",
    detail: "Coordinating communication and academic support across peers.",
  },
  {
    metric: "HACKATHON",
    title: "Kogi Innovation Hackathon",
    subtitle: "Regional Participant",
    detail: "Collaborative problem solving and rapid product execution.",
  },
  {
    metric: "10 LIVE APPS",
    title: "Shipped Production Builds",
    subtitle: "14 Public Repos / 409+ Commits",
    detail: "Deployed tools across education, campus commerce, verification, and healthcare.",
  },
  {
    metric: "3 VERIFIED",
    title: "Technical Certifications",
    subtitle: "freeCodeCamp & HackerRank",
    detail: "Verified JavaScript and CSS engineering credentials.",
  },
];

export type Certificate = {
  name: string;
  provider: string;
  badge: string;
  id: string;
  status: string;
  url: string;
  skills: string[];
};

export const certificates: Certificate[] = [
  {
    name: "JavaScript Developer Certification",
    provider: "freeCodeCamp",
    badge: "FCC",
    id: "javascript-v9",
    status: "Verified",
    url: "https://www.freecodecamp.org/certification/mattie_tech/javascript-v9",
    skills: ["Algorithms", "OOP", "Functional JS"],
  },
  {
    name: "JavaScript Basics Certification",
    provider: "HackerRank",
    badge: "HR",
    id: "5ac96aba4539",
    status: "Verified",
    url: "https://www.hackerrank.com/certificates/5ac96aba4539",
    skills: ["ES6+", "Functions", "Async JS"],
  },
  {
    name: "CSS Basics Certification",
    provider: "HackerRank",
    badge: "HR",
    id: "fbb421ee03ec",
    status: "Verified",
    url: "https://www.hackerrank.com/certificates/fbb421ee03ec",
    skills: ["Grid & Flexbox", "Responsive UI"],
  },
];

export type Milestone = {
  period: string;
  category: "Experience" | "Education" | "Engineering" | "Leadership";
  title: string;
  description: string;
};

export const timeline: Milestone[] = [
  {
    period: "Previous (~5 Yrs)",
    category: "Experience",
    title: "Airtel Sales Rep / Merchant & SmartCash (SPB)",
    description:
      "Frontline telecom sales, customer service, and payment support across Airtel and SmartCash.",
  },
  {
    period: "Academic",
    category: "Education",
    title: "Software Engineering @ CUSTECH (4.85 CGPA)",
    description:
      "Advancing to 200 Level on a First Class Honours track in Software Engineering.",
  },
  {
    period: "Apr to Aug 2026",
    category: "Engineering",
    title: "First Shipped Web & Student Utilities",
    description:
      "Launched ProGrade, MattieTech Web Design, and the original FCI Student Guide.",
  },
  {
    period: "Jun to Dec 2026",
    category: "Engineering",
    title: "AI, Full-Stack & Civic Platforms",
    description:
      "Built CampusTutor AI, CUSTECH FCI v2, Osara Marketplace, ORYQEN, CodeQuest AI, and Okene HealthConnect.",
  },
  {
    period: "Leadership",
    category: "Leadership",
    title: "NACOS Exco, Course Rep & Kogi Hackathon",
    description:
      "Serving as NACOS Publicity & Media Director, Assistant Course Rep, and hackathon participant.",
  },
  {
    period: "Next",
    category: "Engineering",
    title: "Internships & Production Scale",
    description:
      "Targeting engineering internships while building the Attendance and Digital Transcript systems.",
  },
];

export const githubSnapshot = {
  username: "MattieTech",
  url: "https://github.com/MattieTech",
  publicRepos: 14,
  contributionsLastYear: 409,
  topLanguages: [
    { name: "TypeScript", count: 4 },
    { name: "HTML / CSS / JS", count: 7 },
    { name: "Python", count: 2 },
  ],
  featuredRepos: [
    {
      name: "okene-healthconnect",
      description: "Primary Healthcare Service Delivery System (Next.js 16 + Django 5.2)",
      language: "TypeScript / Python",
      url: "https://github.com/MattieTech/okene-healthconnect",
    },
    {
      name: "campustutor-ai",
      description: "AI study assistant for PDF summaries and flashcards",
      language: "JavaScript",
      url: "https://github.com/MattieTech/campustutor-ai",
    },
    {
      name: "custech-marketplace",
      description: "Verified CUSTECH campus marketplace and housing hub",
      language: "TypeScript",
      url: "https://github.com/MattieTech/custech-marketplace",
    },
    {
      name: "oryqen",
      description: "Online/offline AI platform and tutor (FastAPI + FAISS + Android)",
      language: "Python",
      url: "https://github.com/MattieTech/oryqen",
    },
  ],
};

export const services = [
  {
    title: "Full-Stack Web Engineering",
    description: "Next.js, React, TypeScript, Django/Express, and PostgreSQL/Supabase apps.",
  },
  {
    title: "AI & Agentic Building",
    description: "Gemini integrations, RAG/FAISS retrieval, and structured AI workflows.",
  },
  {
    title: "Campus & Civic Portals",
    description: "Practical institutional tools built around real operational needs.",
  },
];

export const faqs = [
  {
    question: "Are you open to internships?",
    answer: "Yes. Open to software engineering and AI engineering internships alongside 200L studies.",
  },
  {
    question: "Where are you based?",
    answer: "Osara, Kogi State, Nigeria (UTC+1), comfortable working remotely across time zones.",
  },
];

export const followPlatforms = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "X", href: profile.twitter },
  { label: "YouTube", href: profile.youtube },
  { label: "Instagram", href: profile.instagram },
  { label: "TikTok", href: profile.tiktok },
];

export const terminalCommands = {
  whoami: `Matthew Aliu (MattieTech)
200L Software Engineering @ CUSTECH (4.85/5.00 CGPA)
Software Engineer / Agentic Engineer / AI Builder
Director of Publicity & Media, NACOS CUSTECH`,
  skills: skillCategories
    .map((c) => `${c.category}:\n  ${c.items.map((i) => i.name).join(", ")}`)
    .join("\n\n"),
  education: `${education.program}
${education.school}
Level: ${education.level} | CGPA: ${education.cgpa} (${education.standing})`,
  experience: `PREVIOUS:
- Airtel Telecommunications Network: Sales Rep / Merchant (~5 yrs)
- SmartCash Payment Service Bank (SPB): Financial Services

LEADERSHIP:
- Director of Publicity & Media, NACOS CUSTECH (First Exco)
- Assistant Course Representative, Software Engineering
- Kogi Innovation Hackathon Participant`,
  projects: projects
    .map((p) => `- ${p.name} [${p.status}]: ${p.stack.slice(0, 3).join(", ")}`)
    .join("\n"),
  contact: `email     ${profile.email}
github    ${profile.github.replace("https://", "")}
linkedin  ${profile.linkedin.replace("https://", "")}
whatsapp  ${profile.whatsappNumber}`,
  help: `Commands: whoami, skills, education, experience, projects, contact, clear`,
};
