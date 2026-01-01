// =============================================================================
// QA Tools Type Definitions
// =============================================================================

// =============================================================================
// SHARED TYPES
// =============================================================================

export interface ToolResult<T> {
  toolId: string;
  timestamp: number;
  success: boolean;
  data: T;
  error?: string;
}

export type ToolId =
  | 'screen-size'
  | 'project-links'
  | 'seo-checker'
  | 'font-checker'
  | 'color-checker';

// =============================================================================
// SCREEN SIZE CHECKER
// =============================================================================

export type BreakpointCategory = 'mobile' | 'tablet' | 'desktop';

export interface BreakpointInfo {
  category: BreakpointCategory;
  label: string;
  minWidth: number;
}

export interface ScreenSizeData {
  width: number;
  height: number;
  breakpoint: BreakpointInfo;
}

// =============================================================================
// PROJECT LINKS
// =============================================================================

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectLinksData {
  links: ProjectLink[];
  count: number;
  isEmpty: boolean;
}

// =============================================================================
// SEO CHECKER
// =============================================================================

export interface SEOTag {
  name: string;
  value: string | null;
  required: boolean;
  maxLength?: number;
  characterCount?: number;
  isOverLimit?: boolean;
  isNearLimit?: boolean;
}

export interface SEOCategory {
  name: string;
  tags: SEOTag[];
}

export interface SEOSummary {
  total: number;
  found: number;
  missing: number;
  requiredMissing: number;
}

export interface SEOCheckerData {
  categories: SEOCategory[];
  summary: SEOSummary;
}

// =============================================================================
// FONT CHECKER
// =============================================================================

export interface FontEntry {
  fontFamily: string;
  primaryFont: string;
  usageCount: number;
}

export interface FontSummary {
  uniqueFonts: number;
  totalElements: number;
}

export interface FontCheckerData {
  fonts: FontEntry[];
  summary: FontSummary;
  isEmpty: boolean;
}

// =============================================================================
// COLOR CHECKER
// =============================================================================

export interface ColorEntry {
  originalValue: string;
  hex: string;
  opacity: number;
  displayValue: string;
  nearestColorName: string;
}

export interface ColorSummary {
  uniqueColors: number;
}

export interface ColorCheckerData {
  colors: ColorEntry[];
  summary: ColorSummary;
  isEmpty: boolean;
}

// =============================================================================
// ORCHESTRATOR OUTPUT (Combined)
// =============================================================================

export interface QAToolsOutput {
  screenSize?: ToolResult<ScreenSizeData>;
  projectLinks?: ToolResult<ProjectLinksData>;
  seoChecker?: ToolResult<SEOCheckerData>;
  fontChecker?: ToolResult<FontCheckerData>;
  colorChecker?: ToolResult<ColorCheckerData>;
}
