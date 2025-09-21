/**
 * Prompt-related constants and configurations
 */

export interface PromptOptions {
  a11y: boolean;
  performance: boolean;
  mobileFirst: boolean;
  seo: boolean;
}

export const PROMPT_OPTION_LABELS = {
  a11y: "Accessibility Compliance",
  performance: "Performance Optimization",
  mobileFirst: "Mobile-First Design",
  seo: "SEO Optimization",
} as const;

export const DEFAULT_PROMPT_OPTIONS: PromptOptions = {
  a11y: true,
  performance: true,
  mobileFirst: true,
  seo: true,
};

export const PROMPT_ENHANCEMENTS = {
  a11y: `ACCESSIBILITY REQUIREMENTS:
- Implement WCAG 2.1 AA compliance
- Add proper ARIA labels and roles
- Ensure keyboard navigation support
- Use semantic HTML elements
- Maintain color contrast ratios (4.5:1 minimum)
- Include focus indicators and skip links
- Add alt attributes for all images
- Ensure screen reader compatibility`,

  performance: `PERFORMANCE OPTIMIZATION:
- Optimize Core Web Vitals (LCP, FID, CLS)
- Minimize HTTP requests and bundle size
- Use efficient CSS selectors and avoid layout thrashing
- Implement lazy loading for images and content
- Add preload hints for critical resources
- Use modern image formats (WebP, AVIF)
- Minimize and compress CSS/JavaScript
- Implement proper caching strategies`,

  mobileFirst: `MOBILE-FIRST RESPONSIVE DESIGN:
- Design for mobile devices first, then scale up
- Use CSS Grid and Flexbox for flexible layouts
- Implement touch-friendly interface elements (44px minimum)
- Optimize for various screen sizes (320px to 1920px+)
- Use relative units (rem, em, %) instead of fixed pixels
- Implement responsive typography with fluid scaling
- Test on multiple devices and orientations
- Ensure fast loading on slower mobile connections`,

  seo: `SEO OPTIMIZATION:
- Include proper meta tags (title, description, keywords)
- Implement Open Graph and Twitter Card metadata
- Add structured data markup (JSON-LD schema)
- Use semantic HTML with proper heading hierarchy
- Include canonical URLs and meta robots tags
- Optimize images with descriptive filenames and alt text
- Add internal linking and breadcrumb navigation
- Ensure fast page load times and mobile optimization`,
} as const;
