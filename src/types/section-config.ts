/**
 * Advanced section configuration types for dynamic section customization
 */

export type ConfigFieldType =
  | "select"
  | "checkbox"
  | "toggle"
  | "multiselect"
  | "text"
  | "number";

export interface ConfigOption {
  id: string;
  label: string;
  value: any;
  description?: string;
}

export interface ConfigField {
  id: string;
  label: string;
  type: ConfigFieldType;
  description?: string;
  options?: ConfigOption[];
  defaultValue?: any;
  required?: boolean;
  dependsOn?: {
    field: string;
    value: any;
  };
}

export interface ConfigGroup {
  id: string;
  label: string;
  description?: string;
  fields: ConfigField[];
}

export interface SectionTemplate {
  id: string;
  name: string;
  description: string;
  configGroups: ConfigGroup[];
}

export interface ActiveSection {
  id: string;
  type: string; // Type of section: "hero", "navigation", "footer", etc.
  config: Record<string, any>; // Dynamic configuration object
  order: number;
  visible: boolean;
}
