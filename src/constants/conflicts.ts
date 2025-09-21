/**
 * Landing page configuration conflict detection constants and utilities
 */

import type { LandingPageConfig } from "@/types/landing-page";
import { UNIQUE_SECTION_TYPES, HEAVY_SECTIONS } from "./sections";

export interface Conflict {
  id: string;
  type: "warning" | "error";
  title: string;
  description: string;
  suggestion?: string;
}

/**
 * Style vs Industry conflict mappings
 * Maps styles to industries that may not align well
 */
export const STYLE_INDUSTRY_CONFLICTS: Record<string, string[]> = {
  "Playful/Fun": [
    "Finance/Banking",
    "Healthcare/Medical",
    "Legal",
    "Government",
  ],
  "Corporate/Professional": ["Entertainment", "Gaming", "Arts/Creative"],
  "Minimalist/Clean": ["Entertainment", "Gaming"],
};

/**
 * Performance thresholds and limits
 */
export const PERFORMANCE_LIMITS = {
  MAX_HEAVY_SECTIONS: 3,
  MAX_CTA_SECTIONS: 3,
} as const;

/**
 * Detect potential conflicts in landing page configuration
 * @param config - The landing page configuration to analyze
 * @returns Array of detected conflicts
 */
export function detectConflicts(config: LandingPageConfig): Conflict[] {
  const conflicts: Conflict[] = [];
  const { generalSettings, activeSections } = config;

  // Style vs Industry conflicts
  if (generalSettings.style && generalSettings.industry) {
    const conflictingIndustries =
      STYLE_INDUSTRY_CONFLICTS[generalSettings.style] || [];
    if (conflictingIndustries.includes(generalSettings.industry)) {
      conflicts.push({
        id: "style-industry-mismatch",
        type: "warning",
        title: "Style-Industry Mismatch",
        description: `${generalSettings.style} style may not align well with ${generalSettings.industry} industry expectations.`,
        suggestion:
          "Consider using a more appropriate style for your industry or adjusting your industry selection.",
      });
    }
  }

  // Duplicate sections that should be unique
  UNIQUE_SECTION_TYPES.forEach(({ type, name }) => {
    const sections = activeSections.filter((section) => section.type === type);
    if (sections.length > 1) {
      conflicts.push({
        id: `multiple-${type}-sections`,
        type: "error",
        title: `Multiple ${name} Sections`,
        description: `You have ${
          sections.length
        } ${name.toLowerCase()} sections. Landing pages should typically have only one ${name.toLowerCase()} section.`,
        suggestion: `Remove duplicate ${name.toLowerCase()} sections and keep only one.`,
      });
    }
  });

  // Performance vs Heavy Features conflict
  const heavySectionCount = activeSections.filter((section) =>
    HEAVY_SECTIONS.some((heavy) => section.type.includes(heavy)),
  ).length;

  if (heavySectionCount >= PERFORMANCE_LIMITS.MAX_HEAVY_SECTIONS) {
    conflicts.push({
      id: "performance-heavy-features",
      type: "warning",
      title: "Performance Impact",
      description: `You have ${heavySectionCount} content-heavy sections which may impact page load performance.`,
      suggestion:
        "Consider reducing the number of heavy sections or ensure performance optimization is enabled.",
    });
  }

  // Missing CTA conflict
  if (!generalSettings.primaryCTA || generalSettings.primaryCTA.trim() === "") {
    conflicts.push({
      id: "missing-primary-cta",
      type: "warning",
      title: "Missing Primary CTA",
      description:
        "No primary call-to-action is defined, which may reduce conversion effectiveness.",
      suggestion:
        "Add a clear, action-oriented primary CTA like 'Get Started', 'Sign Up', or 'Learn More'.",
    });
  }

  // Too many CTA sections
  const ctaSections = activeSections.filter(
    (section) => section.type.includes("cta") || section.type.includes("hero"),
  );
  if (ctaSections.length > PERFORMANCE_LIMITS.MAX_CTA_SECTIONS) {
    conflicts.push({
      id: "too-many-ctas",
      type: "warning",
      title: "CTA Overload",
      description: `${ctaSections.length} CTA sections may overwhelm users and reduce conversion rates.`,
      suggestion: "Focus on 1-2 primary CTAs and remove less important ones.",
    });
  }

  // Brand name missing conflict
  if (!generalSettings.brandName || generalSettings.brandName.trim() === "") {
    conflicts.push({
      id: "missing-brand-name",
      type: "warning",
      title: "Missing Brand Name",
      description:
        "No brand name specified, which will result in generic placeholder content.",
      suggestion:
        "Add your brand name to personalize the landing page content.",
    });
  }

  // Target audience missing conflict
  if (
    !generalSettings.targetAudience ||
    generalSettings.targetAudience.trim() === ""
  ) {
    conflicts.push({
      id: "missing-target-audience",
      type: "warning",
      title: "Missing Target Audience",
      description:
        "No target audience defined, which may result in generic, less effective messaging.",
      suggestion:
        "Define your target audience to create more focused and persuasive content.",
    });
  }

  // Navigation positioning conflicts
  const navigationPositionConflicts =
    detectNavigationPositionConflicts(activeSections);
  conflicts.push(...navigationPositionConflicts);

  return conflicts;
}

/**
 * Detect navigation element position conflicts
 * @param sections - Active sections to analyze
 * @returns Array of position conflicts
 */
function detectNavigationPositionConflicts(sections: any[]): Conflict[] {
  const conflicts: Conflict[] = [];

  // Find navigation sections
  const navigationSections = sections.filter(
    (section) => section.type === "navigation" && section.visible,
  );

  navigationSections.forEach((section) => {
    const config = section.config;
    if (!config) return;

    // Track which elements are enabled and their positions
    const positionMap: Record<string, string[]> = {};

    // Check logo position
    if (config.showLogo && config.logoPosition) {
      if (!positionMap[config.logoPosition])
        positionMap[config.logoPosition] = [];
      positionMap[config.logoPosition].push("Logo");
    }

    // Check navigation links position
    if (config.showNavigation && config.navigationPosition) {
      if (!positionMap[config.navigationPosition])
        positionMap[config.navigationPosition] = [];
      positionMap[config.navigationPosition].push("Navigation Links");
    }

    // Check CTA position
    if (config.showCTA && config.ctaPosition) {
      if (!positionMap[config.ctaPosition])
        positionMap[config.ctaPosition] = [];
      positionMap[config.ctaPosition].push("CTA Button");
    }

    // Find positions with multiple elements
    Object.entries(positionMap).forEach(([position, elements]) => {
      if (elements.length > 1) {
        conflicts.push({
          id: `navigation-position-conflict-${position}`,
          type: "error",
          title: "Navigation Position Conflict",
          description: `Multiple navigation elements (${elements.join(
            ", ",
          )}) are positioned on the ${position}. This will cause layout issues and poor user experience.`,
          suggestion: `Distribute the elements across different positions (left, center, right) for better layout balance.`,
        });
      }
    });
  });

  return conflicts;
}
