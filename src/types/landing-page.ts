// Import new section configuration types
import type {
  ConfigFieldType,
  ConfigOption,
  ConfigField,
  ConfigGroup,
  SectionTemplate,
  ActiveSection,
} from "./section-config";

export type {
  ConfigFieldType,
  ConfigOption,
  ConfigField,
  ConfigGroup,
  SectionTemplate,
  ActiveSection,
};

export interface GeneralSettings {
  brandName: string;
  industry: string;
  colorScheme: string;
  style: string;
  techStack: string;
  primaryCTA: string;
  secondaryCTA?: string;
  targetAudience: string;
}

export interface LandingPageConfig {
  generalSettings: GeneralSettings;
  activeSections: ActiveSection[];
}

// Template metadata (lightweight)
export interface TemplateMeta {
  id: string;
  title: string;
  description: string;
  author: string;
  tags: string[];
}

// Template data (heavy - contains actual configuration)
export interface TemplateData {
  id: string;
  template: LandingPageConfig;
}

// Removed Template interface - now split into TemplateMeta and TemplateData for better performance

// Constants are now imported from separate constant files
// This keeps the types file clean and focused on type definitions only
