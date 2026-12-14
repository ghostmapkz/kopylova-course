export type CourseCategory = "Web Design" | "Frontend" | "UI/UX" | "AI & No-Code";
export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";
export type AudienceMode = "Students" | "Teams";

export interface Course {
  id: number;
  title: string;
  category: CourseCategory;
  level: CourseLevel;
  duration: string;
  lessonsCount: number;
  modulesCount: number;
  formatLabel: string;
  hasPractice: boolean;
  hasCertificate: boolean;
  priceKzt: number;
  cardTone: "mint" | "sand" | "sky";
  image: string;
  shortDescription: string;
  fullDescription: string;
  skills: string[];
  badge: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface BenefitSlide {
  id: number;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  tone: "mint" | "sand" | "sky" | "peach";
}

export const CATEGORIES: ("All" | CourseCategory)[] = [
  "All",
  "Web Design",
  "Frontend",
  "UI/UX",
  "AI & No-Code",
];

export const LEVELS: ("All" | CourseLevel)[] = [
  "All",
  "Beginner",
  "Intermediate",
  "Advanced",
];

export const COURSES: Course[] = [
  {
    id: 1,
    title: "Web Design & Grids",
    category: "Web Design",
    level: "Beginner",
    duration: "6 weeks",
    lessonsCount: 24,
    modulesCount: 6,
    formatLabel: "Online & self-paced",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 45000,
    cardTone: "mint",
    image: "/1.png",
    shortDescription: "12-column grids, spacing rules, type scales and landing page blocks.",
    fullDescription:
      "Build clean layouts from scratch: set up baseline spacing, pair headings with body fonts, balance visual weight and design real landing sections.",
    skills: ["12-Col Grids", "Type Scale", "Visual Balance", "Landing Blocks"],
    badge: "Foundations",
  },
  {
    id: 2,
    title: "Next.js & TypeScript",
    category: "Frontend",
    level: "Intermediate",
    duration: "8 weeks",
    lessonsCount: 32,
    modulesCount: 8,
    formatLabel: "Online & self-paced",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 68000,
    cardTone: "sand",
    image: "/2.png",
    shortDescription: "App Router pages, typed components, live filtering and Vercel deploys.",
    fullDescription:
      "Structure multi-section Next.js apps with TypeScript types, manage state cleanly across components, wire up search and filters, and ship builds to Vercel.",
    skills: ["Next.js", "TypeScript", "React State", "Vercel Deploy"],
    badge: "Hands-on",
  },
  {
    id: 3,
    title: "Figma UI & Layouts",
    category: "UI/UX",
    level: "Beginner",
    duration: "5 weeks",
    lessonsCount: 20,
    modulesCount: 5,
    formatLabel: "Online & self-paced",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 42000,
    cardTone: "sky",
    image: "/3.png",
    shortDescription: "Auto Layout frames, component variants, spacing tokens and flows.",
    fullDescription:
      "Create tidy Figma files using Auto Layout, nested components, variants and interactive prototypes that translate directly into frontend markup.",
    skills: ["Figma", "Auto Layout", "Variants", "Prototyping"],
    badge: "Beginner",
  },
  {
    id: 4,
    title: "Tailwind & Responsive UI",
    category: "Frontend",
    level: "Beginner",
    duration: "4 weeks",
    lessonsCount: 16,
    modulesCount: 4,
    formatLabel: "Online & self-paced",
    hasPractice: true,
    hasCertificate: false,
    priceKzt: 35000,
    cardTone: "mint",
    image: "/2.png",
    shortDescription: "Flexbox rows, CSS Grid cards, mobile breakpoints and focus states.",
    fullDescription:
      "Master responsive layout mechanics across 360 px phones, 768 px tablets and wide desktops using Flexbox, CSS Grid and Tailwind utilities.",
    skills: ["Tailwind CSS", "Flexbox", "CSS Grid", "Responsive"],
    badge: "Quick start",
  },
  {
    id: 5,
    title: "AI Coding & Fast MVP",
    category: "AI & No-Code",
    level: "Intermediate",
    duration: "6 weeks",
    lessonsCount: 22,
    modulesCount: 6,
    formatLabel: "Online & self-paced",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 59000,
    cardTone: "sand",
    image: "/4.png",
    shortDescription: "Prompting for UI blocks, fixing bugs fast and keeping clean Git history.",
    fullDescription:
      "Use AI tools as a fast pair programmer without losing control of your codebase: write clear prompts, review generated code and push clean commits.",
    skills: ["Prompting", "Fast MVP", "Git Workflow", "Debugging"],
    badge: "Practical",
  },
  {
    id: 6,
    title: "Accessibility & UX Checks",
    category: "UI/UX",
    level: "Intermediate",
    duration: "5 weeks",
    lessonsCount: 18,
    modulesCount: 5,
    formatLabel: "Online & self-paced",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 49000,
    cardTone: "sky",
    image: "/3.png",
    shortDescription: "Keyboard navigation, semantic tags, focus rings and readable contrast.",
    fullDescription:
      "Make interfaces comfortable for everyone: connect form labels, keep focus rings visible on Tab, add ARIA states and verify text contrast.",
    skills: ["Keyboard UX", "Semantic HTML", "Focus Rings", "Contrast"],
    badge: "Essential",
  },
  {
    id: 7,
    title: "Editorial & Brand Style",
    category: "Web Design",
    level: "Advanced",
    duration: "7 weeks",
    lessonsCount: 26,
    modulesCount: 7,
    formatLabel: "Online & self-paced",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 64000,
    cardTone: "sand",
    image: "/1.png",
    shortDescription: "Magazine rhythm, expressive headlines, color palettes and visual voice.",
    fullDescription:
      "Develop a recognizable visual identity with editorial pacing, distinct color roles, card proportions and consistent surface treatments.",
    skills: ["Visual Voice", "Editorial Grid", "Color System", "Cards"],
    badge: "Creative",
  },
  {
    id: 8,
    title: "Catalogue & Filter UI",
    category: "Web Design",
    level: "Intermediate",
    duration: "6 weeks",
    lessonsCount: 24,
    modulesCount: 6,
    formatLabel: "Online & self-paced",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 55000,
    cardTone: "mint",
    image: "/1.png",
    shortDescription: "Search inputs, multi-filters, saved lists, empty states and modals.",
    fullDescription:
      "Design and build a full catalogue experience with instant search, combined filters, helpful empty states, saved items and modal dialogs.",
    skills: ["Search UI", "Multi-Filter", "Saved List", "Modals"],
    badge: "Catalogue",
  },
  {
    id: 9,
    title: "React State & Clean Code",
    category: "Frontend",
    level: "Advanced",
    duration: "8 weeks",
    lessonsCount: 30,
    modulesCount: 8,
    formatLabel: "Online & self-paced",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 75000,
    cardTone: "sky",
    image: "/2.png",
    shortDescription: "Component boundaries, clean state updates, localStorage and refactoring.",
    fullDescription:
      "Keep growing interfaces tidy: split large views into focused components, persist user choices in localStorage and refactor without breaking behavior.",
    skills: ["State Design", "localStorage", "Refactoring", "Clean Code"],
    badge: "In-depth",
  },
  {
    id: 10,
    title: "No-Code & Quick Launch",
    category: "AI & No-Code",
    level: "Beginner",
    duration: "4 weeks",
    lessonsCount: 15,
    modulesCount: 4,
    formatLabel: "Online & self-paced",
    hasPractice: false,
    hasCertificate: false,
    priceKzt: 32000,
    cardTone: "mint",
    image: "/4.png",
    shortDescription: "One-page sites, visual builders, clear CTAs and fast publishing.",
    fullDescription:
      "Launch clean pages for personal projects, portfolios or small ideas using visual builders, structured sections and straightforward publishing steps.",
    skills: ["No-Code", "Landing Pages", "CTA Structure", "Publishing"],
    badge: "Starter",
  },
];

export const BENEFIT_SLIDES: BenefitSlide[] = [
  {
    id: 1,
    tag: "01 · Practice",
    title: "Practical learning",
    description:
      "Every track centers on real screen layouts, interactive states and hands-on building rather than dry theory.",
    image: "/2.png",
    alt: "Illustration for practical learning",
    tone: "mint",
  },
  {
    id: 2,
    tag: "02 · Pace",
    title: "Flexible learning paths",
    description:
      "Pick any starting point by category or level, mix design and frontend topics, and move at your own speed.",
    image: "/3.png",
    alt: "Illustration for flexible learning paths",
    tone: "sand",
  },
  {
    id: 3,
    tag: "03 · Portfolio",
    title: "Portfolio-oriented projects",
    description:
      "Finish with concrete pieces you can show — responsive grids, interactive catalogues, UI kits and clean code.",
    image: "/1.png",
    alt: "Illustration for portfolio projects",
    tone: "sky",
  },
  {
    id: 4,
    tag: "04 · First steps",
    title: "Beginner-friendly programs",
    description:
      "Clear explanations of basics without assuming you already know every shortcut or framework detail.",
    image: "/4.png",
    alt: "Illustration for beginner-friendly programs",
    tone: "peach",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: "Can I start with zero background in web design or frontend?",
    answer:
      "Yes. Beginner courses walk through core layout blocks, spacing, color contrast and simple components step by step.",
  },
  {
    id: 2,
    question: "How do saved courses work when I close or reload the page?",
    answer:
      "Click the heart button on any course card or inside the course window - your saved list stays in the browser via localStorage.",
  },
  {
    id: 3,
    question: "Can I use search, category and level filters at the same time?",
    answer:
      "Yes, all filters work together live. You can clear just the search box or hit Reset to see all 10 courses again.",
  },
  {
    id: 4,
    question: "What happens when I submit the syllabus request form?",
    answer:
      "It records your name, email and chosen course right on the page so you can test the flow and submit another request anytime.",
  },
];
