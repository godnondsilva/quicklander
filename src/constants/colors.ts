/**
 * Color scheme constants for landing page designs
 */

export const COLOR_SCHEMES = [
  "Blue & White (Professional)",
  "Black & Gold (Luxury)",
  "Green & White (Natural/Eco)",
  "Purple & White (Creative)",
  "Orange & Dark (Energetic)",
  "Minimal Grayscale",
  "Custom Brand Colors",
] as const;

export type ColorScheme = (typeof COLOR_SCHEMES)[number];
