/**
 * AI prompt transformation utilities
 * Contains static templates for different AI models
 */

import type { AIType } from "@/constants/ai";

/**
 * Transform a base prompt into AI-specific format
 * @param prompt - The base prompt to transform
 * @param aiType - The target AI type
 * @param techStack - Optional tech stack to use instead of default HTML/CSS/JS
 * @returns Formatted prompt optimized for the specified AI
 */
// Shared utility for consistent tech stack text formatting
export function getTechStackText(techStack?: string): string {
  if (!techStack || techStack === "HTML + CSS + JavaScript") {
    return "HTML, CSS, and JavaScript";
  }
  return techStack;
}

export function transformPromptByAI(
  prompt: string,
  aiType: AIType,
  techStack?: string,
): string {
  if (!prompt.trim()) return prompt;

  switch (aiType) {
    case "claude":
      return `I need you to create a professional landing page. Here are my requirements:

<requirements>
${prompt}
</requirements>

Please follow these guidelines:
- Think step by step about the design and structure
- Use semantic HTML and modern CSS practices
- Make it fully responsive and accessible
- Provide clean, well-commented code

Generate the complete ${getTechStackText(
        techStack,
      )} code for this landing page.`;

    case "chatgpt":
      return `**Task**: Create a professional landing page

**Requirements**:
${prompt}

**Instructions**:
1. Generate complete ${getTechStackText(techStack)} code
2. Make it responsive and modern
3. Use best practices for performance and accessibility
4. Include clear comments in the code
5. Ensure the design is conversion-focused

Please provide the full code with proper structure and styling.`;

    case "gemini":
      return `## Landing Page Creation Request

**Objective**: Build a complete landing page

**Specifications**:
${prompt}

**Deliverables Required**:
- Complete ${getTechStackText(techStack)} implementation
- Modern, professional appearance
- Optimized for conversions

**Quality Standards**:
- Follow web accessibility guidelines
- Use modern, semantic code structure
- Implement mobile-first responsive design
- Include performance optimizations

Please generate the complete code with explanatory comments.`;

    case "gpt4":
      return `# Landing Page Development Task

## Overview
Create a professional, conversion-optimized landing page based on the following specifications.

## Requirements
${prompt}

## Technical Specifications
- Use modern, semantic code structure
- Implement responsive design (mobile-first approach)
- Follow accessibility best practices (WCAG guidelines)
- Optimize for performance and SEO
- Include smooth animations and interactions where appropriate

## Output Format
Please provide:
1. Complete ${getTechStackText(techStack)} implementation
2. Brief explanation of key design decisions

## Quality Assurance
Ensure the code is:
- Cross-browser compatible
- Performance optimized
- Accessible to users with disabilities
- Mobile-responsive across all screen sizes

Generate the complete implementation now.`;

    case "general":
    default:
      return prompt;
  }
}
