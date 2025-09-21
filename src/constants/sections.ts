export const UNIQUE_SECTION_TYPES = [
  { type: "hero", name: "Hero" },
  { type: "footer", name: "Footer" },
  { type: "navigation", name: "Navigation" },
  { type: "contact", name: "Contact" },
  { type: "about", name: "About" },
] as const;

export const HEAVY_SECTIONS = [
  "gallery",
  "video",
  "testimonials-carousel",
  "interactive-demo",
] as const;
