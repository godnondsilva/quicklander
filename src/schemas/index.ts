/**
 * Zod schemas for runtime data validation
 */

import { z } from "zod";

// Config Field Types
export const ConfigFieldTypeSchema = z.enum([
  "select",
  "checkbox",
  "toggle",
  "multiselect",
  "text",
  "number",
]);

// Config Option Schema
export const ConfigOptionSchema = z
  .object({
    id: z.string().min(1),
    label: z.string().min(1),
    value: z.any(),
    description: z.string().optional(),
  })
  .strict();

// Config Field Schema
export const ConfigFieldSchema = z
  .object({
    id: z.string().min(1),
    label: z.string().min(1),
    type: ConfigFieldTypeSchema,
    description: z.string().optional(),
    options: z.array(ConfigOptionSchema).optional(),
    defaultValue: z.any().optional(),
    required: z.boolean().optional(),
    dependsOn: z
      .object({
        field: z.string(),
        value: z.any(),
      })
      .strict()
      .optional(),
  })
  .strict();

// Config Group Schema
export const ConfigGroupSchema = z
  .object({
    id: z.string().min(1),
    label: z.string().min(1),
    description: z.string().optional(),
    fields: z.array(ConfigFieldSchema),
  })
  .strict();

// Section Template Schema
export const SectionTemplateSchema = z
  .object({
    id: z.string().min(1),
    name: z.string().min(1),
    description: z.string().min(1),
    configGroups: z.array(ConfigGroupSchema),
  })
  .strict();

// Active Section Schema
export const ActiveSectionSchema = z
  .object({
    id: z.string().min(1),
    type: z.string().min(1),
    config: z.record(z.string(), z.any()),
    order: z.number().int().min(0),
    visible: z.boolean(),
  })
  .strict();

// General Settings Schema
export const GeneralSettingsSchema = z
  .object({
    brandName: z.string(),
    industry: z.string(),
    colorScheme: z.string(),
    style: z.string(),
    techStack: z.string(),
    primaryCTA: z.string(),
    secondaryCTA: z.string().optional(),
    targetAudience: z.string(),
  })
  .strict();

// Landing Page Config Schema
export const LandingPageConfigSchema = z
  .object({
    generalSettings: GeneralSettingsSchema,
    activeSections: z.array(ActiveSectionSchema),
  })
  .strict();

// Template Data Schema (main one to validate)
export const TemplateDataSchema = z
  .object({
    id: z.string().min(1),
    template: LandingPageConfigSchema,
  })
  .strict();

// Template Meta Schema
export const TemplateMetaSchema = z
  .object({
    id: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    author: z.string().min(1),
    tags: z.array(z.string()),
  })
  .strict();

// Array schemas for batch validation
export const TemplateMetasSchema = z.array(TemplateMetaSchema);

// Section Meta Schema (for sections meta.json)
export const SectionMetaSchema = z
  .object({
    id: z.string().min(1),
    name: z.string().min(1),
    description: z.string().min(1),
    category: z.string().min(1),
    order: z.number().int().min(0),
  })
  .strict();

export const SectionMetasSchema = z.array(SectionMetaSchema);

// Export types for inference
export type ValidatedTemplateData = z.infer<typeof TemplateDataSchema>;
export type ValidatedTemplateMeta = z.infer<typeof TemplateMetaSchema>;
export type ValidatedLandingPageConfig = z.infer<
  typeof LandingPageConfigSchema
>;
export type ValidatedSectionTemplate = z.infer<typeof SectionTemplateSchema>;
export type ValidatedSectionMeta = z.infer<typeof SectionMetaSchema>;
