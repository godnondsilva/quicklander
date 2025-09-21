/**
 * AI type constants and configurations
 */

export type AIType = "general" | "claude" | "chatgpt" | "gemini" | "gpt4";

export interface AITypeOption {
  value: AIType;
  label: string;
}

export const AI_TYPES: AITypeOption[] = [
  {
    value: "general",
    label: "General",
  },
  {
    value: "claude",
    label: "Claude",
  },
  {
    value: "chatgpt",
    label: "ChatGPT",
  },
  {
    value: "gemini",
    label: "Gemini",
  },
  {
    value: "gpt4",
    label: "GPT-4",
  },
] as const;

export const DEFAULT_AI_TYPE: AIType = "general";
