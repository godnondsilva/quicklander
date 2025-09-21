/**
 * API functions for loading and managing section configurations
 */

import type { SectionTemplate } from "@/types/section-config";
import { SectionTemplateSchema, SectionMetasSchema } from "@/schemas";
import { toast } from "sonner";

// Section meta information type
export interface SectionMeta {
  id: string;
  name: string;
  description: string;
  category: string;
  order: number;
}

// Cache for section meta data
let sectionMetaCache: SectionMeta[] | null = null;
let sectionIdsCache: readonly string[] | null = null;

/**
 * Load section meta information from the meta file
 */
async function loadSectionsMeta(): Promise<SectionMeta[]> {
  if (sectionMetaCache) {
    return sectionMetaCache;
  }

  try {
    // Load from public assets (sections meta file)
    const response = await fetch("/assets/sections/meta.json");
    if (!response.ok) {
      throw new Error(`Failed to fetch sections meta: ${response.statusText}`);
    }

    const rawData = await response.json();

    // Validate the sections meta data structure
    const validationResult = SectionMetasSchema.safeParse(rawData);
    if (!validationResult.success) {
      toast.error("Configuration Error", {
        description: "Some features may not work correctly.",
        duration: 4000,
      });
      return [];
    }

    sectionMetaCache = validationResult.data;
    return sectionMetaCache;
  } catch {
    toast.error("Failed to load sections", {
      description: "Please refresh the page.",
    });
    return [];
  }
}

/**
 * Get all available section IDs
 */
export async function getAdvancedSectionIds(): Promise<readonly string[]> {
  if (sectionIdsCache) {
    return sectionIdsCache;
  }

  const sectionsMeta = await loadSectionsMeta();
  sectionIdsCache = sectionsMeta
    .map((meta) => meta.id)
    .sort((a, b) => {
      const aOrder = sectionsMeta.find((m) => m.id === a)?.order || 999;
      const bOrder = sectionsMeta.find((m) => m.id === b)?.order || 999;
      return aOrder - bOrder;
    });

  return sectionIdsCache;
}

/**
 * Get section meta information
 */
export async function getSectionMeta(): Promise<SectionMeta[]> {
  return loadSectionsMeta();
}

/**
 * Get specific section meta by ID
 */
export async function getSectionMetaById(
  sectionId: string,
): Promise<SectionMeta | null> {
  const sectionsMeta = await loadSectionsMeta();
  return sectionsMeta.find((meta) => meta.id === sectionId) || null;
}

// Cache for loaded templates
const templateCache = new Map<string, SectionTemplate>();

/**
 * Load section template configuration
 * @param sectionId - The section type ID
 * @returns Promise<SectionTemplate | null>
 */
export async function loadAdvancedSectionTemplate(
  sectionId: string,
): Promise<SectionTemplate | null> {
  // Check cache first
  if (templateCache.has(sectionId)) {
    return templateCache.get(sectionId)!;
  }

  try {
    // Fetch the JSON file from assets/sections/data
    const response = await fetch(`/assets/sections/data/${sectionId}.json`);
    if (!response.ok) {
      throw new Error(
        `Failed to fetch section template ${sectionId}: ${response.statusText}`,
      );
    }

    const rawData = await response.json();

    // Validate the section template structure
    const validationResult = SectionTemplateSchema.safeParse(rawData);
    if (!validationResult.success) {
      toast.error("Section Error", {
        description: "Section cannot be loaded.",
        duration: 4000,
      });
      return null;
    }

    const template = validationResult.data;

    // Cache the template
    templateCache.set(sectionId, template);

    return template;
  } catch {
    return null;
  }
}

/**
 * Load all available advanced section templates
 * @returns Promise<SectionTemplate[]>
 */
export async function loadAllAdvancedSectionTemplates(): Promise<
  SectionTemplate[]
> {
  const templates: SectionTemplate[] = [];
  const sectionIds = await getAdvancedSectionIds();

  for (const sectionId of sectionIds) {
    const template = await loadAdvancedSectionTemplate(sectionId);
    if (template) {
      templates.push(template);
    }
  }

  return templates;
}
