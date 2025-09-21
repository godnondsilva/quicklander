/**
 * Style constants for landing page designs
 */

export const STYLES = [
  "Modern Minimalist",
  "Corporate Professional",
  "Creative/Artistic",
  "Tech/SaaS",
  "E-commerce",
  "Portfolio/Personal",
  "Agency/Service",
  "Startup/Innovative",
] as const;

export const INDUSTRIES = [
  "Technology/Software",
  "Healthcare/Medical",
  "Finance/Banking",
  "Education",
  "Real Estate",
  "Consulting",
  "E-commerce/Retail",
  "Food & Restaurant",
  "Fitness/Wellness",
  "Creative/Design",
  "Legal Services",
  "Other",
] as const;

export const TECH_STACKS = [
  "React + TypeScript",
  "Vue.js",
  "Angular",
  "Svelte",
  "Next.js",
  "Nuxt.js",
  "HTML + CSS + JavaScript",
] as const;

export type Style = (typeof STYLES)[number];
export type Industry = (typeof INDUSTRIES)[number];
export type TechStack = (typeof TECH_STACKS)[number];
