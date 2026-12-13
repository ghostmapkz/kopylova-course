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
    formatLabel: "Self-paced demo",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 45000,
    cardTone: "mint",
    image: "/card-design.svg",
    shortDescription: "Layouts, readable contrast, typography scales and page blocks.",
    fullDescription:
      "Sample curriculum covering visual hierarchy, grid alignment, spacing scales and light or dark interface screens for a student portfolio.",
    skills: ["Layouts", "Contrast", "Typography", "Spacing"],
    badge: "Sample track",
  },
  {
    id: 2,
    title: "Next.js & TypeScript",
    category: "Frontend",
    level: "Intermediate",
    duration: "8 weeks",
    lessonsCount: 32,
    modulesCount: 8,
    formatLabel: "Self-paced demo",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 68000,
    cardTone: "sand",
    image: "/card-code.svg",
    shortDescription: "App Router, typed components, React state and Vercel deploys.",
    fullDescription:
      "Sample track focused on component structure, TypeScript interfaces, interactive state, filtering logic and deploying builds to Vercel.",
    skills: ["Next.js", "TypeScript", "React State", "Vercel"],
    badge: "Core demo",
  },
  {
    id: 3,
    title: "Figma UI & Layouts",
    category: "UI/UX",
    level: "Beginner",
    duration: "5 weeks",
    lessonsCount: 20,
    modulesCount: 5,
    formatLabel: "Self-paced demo",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 42000,
    cardTone: "sky",
    image: "/card-ux.svg",
    shortDescription: "Auto Layout, component variants, tokens and clickable prototypes.",
    fullDescription:
      "Sample UI track on building reusable frames, variants, spacing tokens and interactive flows in Figma.",
    skills: ["Figma", "Auto Layout", "Variants", "Prototypes"],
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
    formatLabel: "Self-paced demo",
    hasPractice: true,
    hasCertificate: false,
    priceKzt: 35000,
    cardTone: "mint",
    image: "/card-code.svg",
    shortDescription: "Flexbox, CSS Grid, breakpoints and focus outlines across screens.",
    fullDescription:
      "Sample track on box model behavior, Flexbox, CSS Grid and responsive breakpoints from 360 px mobile views to desktop.",
    skills: ["Tailwind CSS", "Flexbox", "CSS Grid", "360px–1280px"],
    badge: "Fast track",
  },
  {
    id: 5,
    title: "AI Coding & Fast MVP",
    category: "AI & No-Code",
    level: "Intermediate",
    duration: "6 weeks",
    lessonsCount: 22,
    modulesCount: 6,
    formatLabel: "Self-paced demo",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 59000,
    cardTone: "sand",
    image: "/card-ai.svg",
    shortDescription: "AI prompts, starter templates, clean edits and Git workflows.",
    fullDescription:
      "Sample track showing how students pair AI assistance with manual code review, layout checks and clean Git commits.",
    skills: ["AI Prompts", "MVP", "Git", "Code Review"],
    badge: "Sample track",
  },
  {
    id: 6,
    title: "Accessibility & UX Checks",
    category: "UI/UX",
    level: "Intermediate",
    duration: "5 weeks",
    lessonsCount: 18,
    modulesCount: 5,
    formatLabel: "Self-paced demo",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 49000,
    cardTone: "sky",
    image: "/card-ux.svg",
    shortDescription: "Form labels, keyboard tabbing, visible focus and contrast checks.",
    fullDescription:
      "Sample track on keyboard navigation, semantic controls, ARIA attributes, focus rings and readable contrast ratios.",
    skills: ["Accessibility", "Focus Rings", "Forms", "UX Audit"],
    badge: "Sample track",
  },
  {
    id: 7,
    title: "Editorial & Brand Style",
    category: "Web Design",
    level: "Advanced",
    duration: "7 weeks",
    lessonsCount: 26,
    modulesCount: 7,
    formatLabel: "Self-paced demo",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 64000,
    cardTone: "sand",
    image: "/card-design.svg",
    shortDescription: "Editorial grids, headline scale, color tokens and visual identity.",
    fullDescription:
      "Sample track on structured visual systems, balanced card grids, color tokens and consistent surface styling.",
    skills: ["Editorial Style", "Color Tokens", "Cards", "Hierarchy"],
    badge: "Sample track",
  },
  {
    id: 8,
    title: "Catalogue & Filter UI",
    category: "Web Design",
    level: "Intermediate",
    duration: "6 weeks",
    lessonsCount: 24,
    modulesCount: 6,
    formatLabel: "Self-paced demo",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 55000,
    cardTone: "mint",
    image: "/card-design.svg",
    shortDescription: "Search bar, category pills, level filter, saved list and modals.",
    fullDescription:
      "Sample track demonstrating multi-criteria filtering, empty states, saved lists and modal dialogs in a course catalogue.",
    skills: ["Search & Filter", "Saved List", "Modal UI", "Cards"],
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
    formatLabel: "Self-paced demo",
    hasPractice: true,
    hasCertificate: true,
    priceKzt: 75000,
    cardTone: "sky",
    image: "/card-code.svg",
    shortDescription: "Component split, typed props, predictable state and clean markup.",
    fullDescription:
      "Sample track focused on keeping React components modular, avoiding duplicated logic and maintaining readable TypeScript types.",
    skills: ["React", "Typed Props", "State Logic", "Clean Code"],
    badge: "Sample track",
  },
  {
    id: 10,
    title: "No-Code & Quick Launch",
    category: "AI & No-Code",
    level: "Beginner",
    duration: "4 weeks",
    lessonsCount: 15,
    modulesCount: 4,
    formatLabel: "Self-paced demo",
    hasPractice: false,
    hasCertificate: false,
    priceKzt: 32000,
    cardTone: "mint",
    image: "/card-ai.svg",
    shortDescription: "Landing sections, visual builders and fast demo publishing.",
    fullDescription:
      "Sample starter track for organizing landing page blocks, clear calls to action and basic page metadata.",
    skills: ["No-Code", "Landing Pages", "Publishing", "Basics"],
    badge: "Starter",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: "Is this a live learning platform or a course catalogue demo?",
    answer:
      "This is a demonstration course catalogue created as a student web design project. Course durations, prices in KZT, module counts and sample flags represent illustrative catalogue data.",
  },
  {
    id: 2,
    question: "How do I save courses and keep them after reloading?",
    answer:
      "Click the heart button on any course card or inside the details modal. Saved course IDs are stored in browser localStorage.",
  },
  {
    id: 3,
    question: "Can I combine search, category and difficulty filters?",
    answer:
      "Yes. Search by keyword or skill works together with category pills and the level selector, and you can clear everything with Reset.",
  },
  {
    id: 4,
    question: "Does the request form inside a course modal send real emails?",
    answer:
      "No. Submitting the form runs a local client-side demo state and shows a confirmation status message without sending data to an external server.",
  },
];
