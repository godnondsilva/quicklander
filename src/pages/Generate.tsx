import { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useLandingPageConfig } from "@/hooks/useLandingPageConfig";
import { GeneralSettings } from "@/components/GeneralSettings";
import { DynamicSectionManager } from "@/components/DynamicSectionManager";
import { PromptOutput } from "@/components/PromptOutput";
import { Badge } from "@/components/ui/badge";
import { Layers, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getTemplateDataById, getTemplateMetaById } from "@/api/templates";
import type { LandingPageConfig, TemplateMeta } from "@/types/landing-page";

export function Generate() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loadedTemplate, setLoadedTemplate] = useState<string | null>(null);
  const [originalTemplateConfig, setOriginalTemplateConfig] =
    useState<LandingPageConfig | null>(null);
  const [currentTemplateMeta, setCurrentTemplateMeta] =
    useState<TemplateMeta | null>(null);

  const {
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
  } = useLandingPageConfig();

  const prompt = generatePrompt();

  // Load template from URL parameter
  useEffect(() => {
    const templateId = searchParams.get("template");
    if (templateId && templateId !== loadedTemplate) {
      const loadTemplateAsync = async () => {
        try {
          const [templateData, templateMeta] = await Promise.all([
            getTemplateDataById(templateId),
            getTemplateMetaById(templateId),
          ]);

          if (templateData && templateMeta) {
            const success = loadTemplate(templateData);
            if (success) {
              setLoadedTemplate(templateId);
              setOriginalTemplateConfig(templateData.template);
              setCurrentTemplateMeta(templateMeta);
            }
          } else {
            throw new Error(`Template "${templateId}" not found`);
          }
        } catch {
          searchParams.delete("template");
          setSearchParams(searchParams);
        }
      };

      loadTemplateAsync();
    }
  }, [searchParams, loadTemplate, loadedTemplate, setSearchParams]);

  // Check if config has been modified from original template
  const isConfigModified = useMemo(() => {
    if (!originalTemplateConfig || !loadedTemplate) return false;

    return JSON.stringify(config) !== JSON.stringify(originalTemplateConfig);
  }, [config, originalTemplateConfig, loadedTemplate]);

  // Auto-clear template indicator when form is modified
  useEffect(() => {
    if (isConfigModified && loadedTemplate) {
      setLoadedTemplate(null);
      setOriginalTemplateConfig(null);
      searchParams.delete("template");
      setSearchParams(searchParams, { replace: true });
    }
  }, [isConfigModified, loadedTemplate, searchParams, setSearchParams]);

  const clearTemplate = () => {
    setLoadedTemplate(null);
    setOriginalTemplateConfig(null);
    setCurrentTemplateMeta(null);
    searchParams.delete("template");
    setSearchParams(searchParams);
    // Reset entire form to initial state
    resetConfig();
  };

  // We'll use templateMeta for display but templateData for config

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Generate Landing Page
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Get expertly engineered prompts that deliver professional landing
              pages with any AI tool
            </p>
          </div>

          {/* Template Indicator */}
          {currentTemplateMeta && (
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className="flex items-center gap-2 px-3 py-2"
              >
                <Layers className="h-4 w-4" />
                <span>Using: {currentTemplateMeta.title}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 ml-1 hover:bg-transparent"
                  onClick={clearTemplate}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Form */}
        <div className="space-y-8">
          <GeneralSettings
            settings={config.generalSettings}
            onUpdate={updateGeneralSettings}
          />

          <DynamicSectionManager
            activeSections={config.activeSections}
            availableTemplates={getAvailableTemplates()}
            onAddSection={addSection}
            onRemoveSection={removeSection}
            onReorderSections={reorderSections}
            onUpdateSectionConfig={updateSectionConfig}
            onToggleSectionVisibility={toggleSectionVisibility}
            onResetSections={resetSections}
            getSectionTemplate={getSectionTemplate}
          />
        </div>

        {/* Right Column - Output */}
        <div>
          <PromptOutput prompt={prompt} config={config} />
        </div>
      </div>
    </div>
  );
}
