import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Check, Copy, AlertTriangle, SparklesIcon } from "lucide-react";
import type { LandingPageConfig } from "@/types/landing-page";
import { AI_TYPES, DEFAULT_AI_TYPE, type AIType } from "@/constants/ai";
import {
  PROMPT_OPTION_LABELS,
  DEFAULT_PROMPT_OPTIONS,
  PROMPT_ENHANCEMENTS,
  type PromptOptions,
} from "@/constants/prompts";
import { detectConflicts } from "@/constants/conflicts";
import { transformPromptByAI, getTechStackText } from "@/utils/ai-prompts";
import { toast } from "sonner";

interface PromptOutputProps {
  prompt: string;
  config?: LandingPageConfig;
}

function addPromptEnhancements(
  basePrompt: string,
  options: PromptOptions,
): string {
  if (!basePrompt.trim()) return basePrompt;

  let enhancedPrompt = basePrompt;
  const enhancements: string[] = [];

  if (options.a11y) {
    enhancements.push(PROMPT_ENHANCEMENTS.a11y);
  }

  if (options.performance) {
    enhancements.push(PROMPT_ENHANCEMENTS.performance);
  }

  if (options.mobileFirst) {
    enhancements.push(PROMPT_ENHANCEMENTS.mobileFirst);
  }

  if (options.seo) {
    enhancements.push(PROMPT_ENHANCEMENTS.seo);
  }

  if (enhancements.length > 0) {
    enhancedPrompt =
      enhancedPrompt.trimEnd() + "\n\n" + enhancements.join("\n\n");
  }

  return enhancedPrompt;
}

export function PromptOutput({ prompt, config }: PromptOutputProps) {
  const [copied, setCopied] = useState(false);
  const [selectedAI, setSelectedAI] = useState<AIType>(DEFAULT_AI_TYPE);
  const [promptOptions, setPromptOptions] = useState<PromptOptions>(
    DEFAULT_PROMPT_OPTIONS,
  );

  const conflicts = useMemo(() => {
    return config ? detectConflicts(config) : [];
  }, [config]);

  const styledPrompt = useMemo(() => {
    const enhancedPrompt = addPromptEnhancements(prompt, promptOptions);
    const techStack = config?.generalSettings.techStack;
    return transformPromptByAI(enhancedPrompt, selectedAI, techStack);
  }, [prompt, selectedAI, promptOptions, config?.generalSettings.techStack]);

  const currentAI = AI_TYPES.find((ai) => ai.value === selectedAI);

  const handleOptionChange = (
    option: keyof PromptOptions,
    checked: boolean,
  ) => {
    setPromptOptions((prev) => ({
      ...prev,
      [option]: checked,
    }));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(styledPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Copy failed", {
        description:
          "Unable to copy prompt to clipboard. Please try selecting and copying the text manually.",
      });
    }
  };

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Generated Prompt
          <div className="flex items-center gap-2">
            {/* Conflicts Warning Popover */}
            {conflicts.length > 0 && (
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`${
                      conflicts.some((c) => c.type === "error")
                        ? "border-red-300 text-red-700 hover:bg-red-50 dark:border-red-600 dark:text-red-400 dark:hover:bg-red-950/20"
                        : "border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-600 dark:text-amber-400 dark:hover:bg-amber-950/20"
                    }`}
                  >
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    {conflicts.length}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-96" align="end">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 font-medium">
                      <AlertTriangle className="h-4 w-4 text-amber-500" />
                      <span>Conflicts ({conflicts.length})</span>
                    </div>
                    <div className="space-y-2 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                      {conflicts.map((conflict) => (
                        <div
                          key={conflict.id}
                          className={`p-2 rounded-md border text-xs ${
                            conflict.type === "error"
                              ? "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/30"
                              : "border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30"
                          }`}
                        >
                          <div className="font-medium text-foreground flex items-center gap-1">
                            {conflict.type === "error" ? "🔴" : "🟡"}{" "}
                            {conflict.title}
                          </div>
                          <div className="text-muted-foreground mt-1 text-xs leading-relaxed">
                            {conflict.description}
                          </div>
                          {conflict.suggestion && (
                            <div className="text-muted-foreground mt-1 text-xs bg-background/50 p-1.5 rounded border leading-relaxed">
                              <strong>💡</strong> {conflict.suggestion}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            )}

            <Select
              value={selectedAI}
              onValueChange={(value: AIType) => setSelectedAI(value)}
            >
              <SelectTrigger className="h-9">
                <SparklesIcon />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {AI_TYPES.map((ai) => (
                  <SelectItem key={ai.value} value={ai.value}>
                    {ai.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button onClick={handleCopy} size="sm" disabled={!prompt.trim()}>
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </>
              )}
            </Button>
          </div>
        </CardTitle>

        {/* Prompt Options */}
        <div className="grid grid-cols-2 gap-3 pt-4">
          {Object.entries(PROMPT_OPTION_LABELS).map(([key, label]) => (
            <div key={key} className="flex items-center space-x-3">
              <Checkbox
                id={key}
                checked={promptOptions[key as keyof PromptOptions]}
                onCheckedChange={(checked) =>
                  handleOptionChange(
                    key as keyof PromptOptions,
                    checked as boolean,
                  )
                }
                className="mt-0.5"
              />
              <label
                htmlFor={key}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {label}
              </label>
            </div>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <Textarea
          value={styledPrompt}
          readOnly
          placeholder="Fill out the form to generate your landing page prompt..."
          className="min-h-[400px] font-mono text-sm resize-none custom-scrollbar"
        />
        {prompt.trim() && (
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>Tip:</strong> This prompt is optimized for{" "}
              {currentAI?.label} with your selected enhancements. Copy and paste
              it into the AI tool to generate a complete landing page with{" "}
              {getTechStackText(config?.generalSettings.techStack)}.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
