/**
 * API functions for loading and managing template data
 */

import type { TemplateMeta, TemplateData } from "@/types/landing-page";
import {
  TemplateDataSchema,
  TemplateMetaSchema,
  TemplateMetasSchema,
} from "@/schemas";
import { toast } from "sonner";

// API endpoints for fetching templates
const TEMPLATE_META_URL = "/assets/templates/meta.json";
const TEMPLATE_DATA_BASE = "/assets/templates/data";

// Fetch all template metadata (single API call)
export async function getAllTemplateMetas(): Promise<TemplateMeta[]> {
  try {
    const response = await fetch(TEMPLATE_META_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch template metadata`);
    }

    const rawData = await response.json();

    // Validate the data structure
    const validationResult = TemplateMetasSchema.safeParse(rawData);
    if (!validationResult.success) {
      toast.error("Failed to load templates", {
        description: "Template metadata is corrupted. Please contact support.",
      });
      return [];
    }

    return validationResult.data;
  } catch {
    toast.error("Failed to load templates", {
      description:
        "Unable to fetch template metadata. Please try refreshing the page.",
    });
    return [];
  }
}

// Fetch specific template data (heavy)
export async function getTemplateDataById(
  id: string,
): Promise<TemplateData | null> {
  try {
    const response = await fetch(`${TEMPLATE_DATA_BASE}/${id}.json`);
    if (!response.ok) {
      throw new Error(`Failed to fetch template data: ${id}`);
    }

    const rawData = await response.json();

    // Validate the template data structure
    const validationResult = TemplateDataSchema.safeParse(rawData);
    if (!validationResult.success) {
      toast.error("Invalid Template", {
        description: "Template is corrupted and cannot be loaded.",
        duration: 4000,
      });

      // Reset URL parameters to clear invalid template
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        url.searchParams.delete("template");
        window.history.replaceState({}, "", url.toString());
      }

      return null;
    }

    return validationResult.data;
  } catch {
    return null;
  }
}

// Fetch template metadata by ID (from cached metadata)
export async function getTemplateMetaById(
  id: string,
): Promise<TemplateMeta | null> {
  try {
    const allMetas = await getAllTemplateMetas();
    const meta = allMetas.find((meta) => meta.id === id) || null;

    if (meta) {
      // Additional validation for individual meta item
      const validationResult = TemplateMetaSchema.safeParse(meta);
      if (!validationResult.success) {
        // Don't throw, just return null to avoid cascading errors
        return null;
      }
      return validationResult.data;
    }

    return null;
  } catch {
    return null;
  }
}

// Get templates by author (fetches metadata only)
export async function getTemplateMetasByAuthor(
  author: string,
): Promise<TemplateMeta[]> {
  const allMetas = await getAllTemplateMetas();
  return allMetas.filter((meta) => meta.author === author);
}
