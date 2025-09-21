import { useState, useEffect, useCallback } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import type {
  LandingPageConfig,
  GeneralSettings,
  ActiveSection,
  SectionTemplate,
} from "@/types/landing-page";
import {
  loadAllAdvancedSectionTemplates,
  loadAdvancedSectionTemplate,
} from "@/api/sections";
import { INITIAL_CONFIG } from "@/constants/defaults";
import type { TemplateData } from "@/types/landing-page";

export function useLandingPageConfig() {
  const [config, setConfig] = useState<LandingPageConfig>(INITIAL_CONFIG);
  const [availableTemplates, setAvailableTemplates] = useState<
    SectionTemplate[]
  >([]);

  const updateGeneralSettings = (key: keyof GeneralSettings, value: string) => {
    setConfig((prev) => ({
      ...prev,
      generalSettings: {
        ...prev.generalSettings,
        [key]: value,
      },
    }));
  };

  const addSection = async (type: string) => {
    const template = await loadAdvancedSectionTemplate(type);
    if (!template) return;

    // Extract default values from template config
    const defaultConfig: Record<string, any> = {};
    template.configGroups.forEach((group) => {
      group.fields.forEach((field) => {
        if (field.defaultValue !== undefined) {
          defaultConfig[field.id] = field.defaultValue;
        }
      });
    });

    const newSection: ActiveSection = {
      id: `${type}-${Date.now()}`,
      type,
      config: defaultConfig,
      order: config.activeSections.length,
      visible: true,
    };

    setConfig((prev) => ({
      ...prev,
      activeSections: [...prev.activeSections, newSection],
    }));
  };

  const removeSection = (sectionId: string) => {
    setConfig((prev) => ({
      ...prev,
      activeSections: prev.activeSections
        .filter((s) => s.id !== sectionId)
        .map((section, index) => ({ ...section, order: index })),
    }));
  };

  const reorderSections = (activeId: string, overId: string) => {
    setConfig((prev) => {
      const sections = [...prev.activeSections].sort(
        (a, b) => a.order - b.order,
      );
      const oldIndex = sections.findIndex((s) => s.id === activeId);
      const newIndex = sections.findIndex((s) => s.id === overId);

      if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) {
        return prev;
      }

      const reorderedSections = arrayMove(sections, oldIndex, newIndex);

      // Update order values to match new positions
      const updatedSections = reorderedSections.map((section, i) => ({
        ...section,
        order: i,
      }));

      return { ...prev, activeSections: updatedSections };
    });
  };

  const updateSectionConfig = (
    sectionId: string,
    fieldId: string,
    value: any,
  ) => {
    setConfig((prev) => ({
      ...prev,
      activeSections: prev.activeSections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              config: {
                ...section.config,
                [fieldId]: value,
              },
            }
          : section,
      ),
    }));
  };

  const toggleSectionVisibility = (sectionId: string) => {
    setConfig((prev) => ({
      ...prev,
      activeSections: prev.activeSections.map((section) =>
        section.id === sectionId
          ? { ...section, visible: !section.visible }
          : section,
      ),
    }));
  };

  const getAvailableTemplates = (): SectionTemplate[] => {
    return availableTemplates;
  };

  const getSectionTemplate = (type: string): SectionTemplate | undefined => {
    return availableTemplates.find((t) => t.id === type);
  };

  // Load available templates on mount
  useEffect(() => {
    const loadTemplates = async () => {
      const templates = await loadAllAdvancedSectionTemplates();
      setAvailableTemplates(templates);
    };
    loadTemplates();
  }, []);

  const loadTemplate = useCallback((templateData: TemplateData) => {
    setConfig(templateData.template);
    return true;
  }, []);

  const resetConfig = () => {
    setConfig(INITIAL_CONFIG);
  };

  const resetSections = () => {
    setConfig((prev) => ({
      ...prev,
      activeSections: INITIAL_CONFIG.activeSections,
    }));
  };

  const generatePrompt = (): string => {
    const { generalSettings, activeSections } = config;

    // Sort sections by order and filter out hidden sections
    const sortedSections = [...activeSections]
      .filter((section) => section.visible)
      .sort((a, b) => a.order - b.order);

    let prompt = `Create a professional landing page for ${
      generalSettings.brandName || "[Your Brand Name]"
    }`;

    if (generalSettings.industry) {
      prompt += ` in the ${generalSettings.industry} industry`;
    }

    if (generalSettings.targetAudience) {
      prompt += ` targeting ${generalSettings.targetAudience}`;
    }

    prompt += `.\n\n`;

    // General styling and tech stack
    if (
      generalSettings.style ||
      generalSettings.colorScheme ||
      generalSettings.techStack
    ) {
      prompt += `DESIGN STYLE:\n`;
      if (generalSettings.style) {
        prompt += `- Style: ${generalSettings.style}\n`;
      }
      if (generalSettings.colorScheme) {
        prompt += `- Color Scheme: ${generalSettings.colorScheme}\n`;
      }
      if (generalSettings.techStack) {
        prompt += `- Tech Stack: ${generalSettings.techStack}\n`;
      }
      prompt += `\n`;
    }

    // CTAs
    if (generalSettings.primaryCTA || generalSettings.secondaryCTA) {
      if (generalSettings.primaryCTA) {
        prompt += `PRIMARY CALL-TO-ACTION: "${generalSettings.primaryCTA}"\n`;
      }
      if (generalSettings.secondaryCTA) {
        prompt += `SECONDARY CALL-TO-ACTION: "${generalSettings.secondaryCTA}"\n`;
      }
      prompt += `\n`;
    }

    // Sections
    prompt += `REQUIRED SECTIONS (in this order):\n\n`;

    // Generate prompt based on section configurations
    sortedSections.forEach((activeSection, index) => {
      const template = availableTemplates.find(
        (t) => t.id === activeSection.type,
      );
      if (!template) return;

      prompt += `${index + 1}. ${template.name.toUpperCase()}\n`;
      prompt += `${template.description}\n`;

      // Include configuration details (smart filtering)
      const enabledFeatures = getEnabledFeatures(
        activeSection.config,
        template,
      );
      if (enabledFeatures.length > 0) {
        prompt += `Configuration:\n`;
        enabledFeatures.forEach((feature) => {
          prompt += `- ${feature}\n`;
        });
      }
      prompt += `\n`;
    });

    return prompt;
  };

  // Helper function to get only enabled and relevant features
  const getEnabledFeatures = (
    config: Record<string, any>,
    template: SectionTemplate | undefined,
  ) => {
    if (!template) return [];

    const features: string[] = [];

    // First pass: collect all enabled parent toggles
    const enabledToggles = new Set<string>();
    template.configGroups.forEach((group) => {
      group.fields.forEach((field) => {
        if (field.type === "toggle" && config[field.id] === true) {
          enabledToggles.add(field.id);
        }
      });
    });

    // Second pass: process fields based on enabled parents
    template.configGroups.forEach((group) => {
      group.fields.forEach((field) => {
        const value = config[field.id];

        // Skip if field has a dependency on a disabled parent
        if (field.dependsOn && !enabledToggles.has(field.dependsOn.field)) {
          return; // Parent is disabled, skip this field entirely
        }

        // Skip if field is disabled or has default empty value
        if (
          value === false ||
          value === null ||
          value === undefined ||
          value === ""
        ) {
          return;
        }

        // For enabled toggle fields
        if (field.type === "toggle" && value === true) {
          // Collect all dependent field values for this toggle
          const dependentValues: string[] = [];
          template.configGroups.forEach((g) =>
            g.fields.forEach((f) => {
              if (f.dependsOn?.field === field.id) {
                const depValue = config[f.id];
                // Include all meaningful values for enabled features (including defaults)
                if (
                  depValue !== undefined &&
                  depValue !== null &&
                  depValue !== false &&
                  depValue !== ""
                ) {
                  // Clean up field labels by removing redundant parent name
                  const cleanLabel = f.label
                    .toLowerCase()
                    .replace(field.label.toLowerCase().split(" ")[1] || "", "") // Remove parent word (e.g., "logo" from "Logo Position")
                    .replace(/^(logo|navigation|cta|headline|subtitle)\s*/, "") // Remove common prefixes
                    .trim();

                  if (Array.isArray(depValue)) {
                    dependentValues.push(
                      `${cleanLabel}: ${depValue.join(", ")}`,
                    );
                  } else {
                    dependentValues.push(`${cleanLabel}: ${depValue}`);
                  }
                }
              }
            }),
          );

          // Add the feature with its customizations
          if (dependentValues.length > 0) {
            features.push(`${field.label} (${dependentValues.join(", ")})`);
          } else {
            features.push(field.label);
          }
        }
        // For non-toggle fields that don't depend on disabled parents
        else if (
          field.type !== "toggle" &&
          !field.dependsOn &&
          value !== field.defaultValue
        ) {
          if (Array.isArray(value)) {
            features.push(`${field.label}: ${value.join(", ")}`);
          } else {
            features.push(`${field.label}: ${value}`);
          }
        }
      });
    });

    return features;
  };

  return {
    config,
    updateGeneralSettings,
    addSection,
    removeSection,
    reorderSections,
    updateSectionConfig,
    toggleSectionVisibility,
    resetSections,
    getAvailableTemplates,
    getSectionTemplate,
    loadTemplate,
    resetConfig,
    generatePrompt,
  };
}
