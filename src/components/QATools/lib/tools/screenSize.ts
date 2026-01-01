import type { ScreenSizeData, BreakpointCategory, BreakpointInfo } from '../types';

interface BreakpointConfig {
  category: BreakpointCategory;
  label: string;
  minWidth: number;
}

const BREAKPOINTS: BreakpointConfig[] = [
  { category: 'desktop', label: 'Desktop', minWidth: 1024 },
  { category: 'tablet', label: 'Tablet', minWidth: 640 },
  { category: 'mobile', label: 'Mobile', minWidth: 0 },
];

function getBreakpoint(width: number): BreakpointInfo {
  const config =
    BREAKPOINTS.find((bp) => width >= bp.minWidth) ||
    BREAKPOINTS[BREAKPOINTS.length - 1];

  return {
    category: config.category,
    label: config.label,
    minWidth: config.minWidth,
  };
}

/**
 * Returns current screen dimensions and breakpoint info
 */
export function getScreenSize(): ScreenSizeData {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const breakpoint = getBreakpoint(width);

  return {
    width,
    height,
    breakpoint,
  };
}
