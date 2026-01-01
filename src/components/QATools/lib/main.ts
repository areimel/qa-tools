import type {
  ToolId,
  ToolResult,
  QAToolsOutput,
  ScreenSizeData,
  ProjectLinksData,
  SEOCheckerData,
  FontCheckerData,
  ColorCheckerData,
} from './types';

import { getScreenSize } from './tools/screenSize';
import { getProjectLinks } from './tools/projectLinks';
import { getSEOData } from './tools/seoChecker';
import { getFontData } from './tools/fontChecker';
import { getColorData } from './tools/colorChecker';

/**
 * Wraps tool output in a standardized result envelope
 */
function wrapResult<T>(toolId: string, fn: () => T): ToolResult<T> {
  try {
    const data = fn();
    return {
      toolId,
      timestamp: Date.now(),
      success: true,
      data,
    };
  } catch (error) {
    return {
      toolId,
      timestamp: Date.now(),
      success: false,
      data: null as unknown as T,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Execute a single tool by ID and return its JSON result
 */
export function runTool<T = unknown>(toolId: ToolId): ToolResult<T> {
  switch (toolId) {
    case 'screen-size':
      return wrapResult('screen-size', getScreenSize) as ToolResult<T>;
    case 'project-links':
      return wrapResult('project-links', getProjectLinks) as ToolResult<T>;
    case 'seo-checker':
      return wrapResult('seo-checker', getSEOData) as ToolResult<T>;
    case 'font-checker':
      return wrapResult('font-checker', getFontData) as ToolResult<T>;
    case 'color-checker':
      return wrapResult('color-checker', getColorData) as ToolResult<T>;
    default:
      return {
        toolId,
        timestamp: Date.now(),
        success: false,
        data: null as unknown as T,
        error: `Unknown tool: ${toolId}`,
      };
  }
}

/**
 * Execute multiple tools and return combined output
 */
export function runTools(toolIds: ToolId[]): QAToolsOutput {
  const output: QAToolsOutput = {};

  for (const toolId of toolIds) {
    switch (toolId) {
      case 'screen-size':
        output.screenSize = wrapResult('screen-size', getScreenSize);
        break;
      case 'project-links':
        output.projectLinks = wrapResult('project-links', getProjectLinks);
        break;
      case 'seo-checker':
        output.seoChecker = wrapResult('seo-checker', getSEOData);
        break;
      case 'font-checker':
        output.fontChecker = wrapResult('font-checker', getFontData);
        break;
      case 'color-checker':
        output.colorChecker = wrapResult('color-checker', getColorData);
        break;
    }
  }

  return output;
}

/**
 * Execute all tools and return complete output
 */
export function runAllTools(): QAToolsOutput {
  return runTools([
    'screen-size',
    'project-links',
    'seo-checker',
    'font-checker',
    'color-checker',
  ]);
}

// Re-export types for convenience
export type {
  ToolId,
  ToolResult,
  QAToolsOutput,
  ScreenSizeData,
  ProjectLinksData,
  SEOCheckerData,
  FontCheckerData,
  ColorCheckerData,
} from './types';

// Re-export utilities that components might need
export { escapeHtml, copyToClipboard } from './utils';
