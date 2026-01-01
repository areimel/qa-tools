import type { FontCheckerData, FontEntry } from '../types';

const QA_WRAPPER_ID = 'qa-tools-wrapper';

/**
 * Extracts primary font name from font-family stack
 */
function extractPrimaryFont(fontFamily: string): string {
  return fontFamily.split(',')[0].trim().replace(/["']/g, '');
}

/**
 * Scans all page elements for font-family usage
 */
export function getFontData(): FontCheckerData {
  const fontMap = new Map<string, number>();
  const qaWrapper = document.getElementById(QA_WRAPPER_ID);

  document.querySelectorAll('*').forEach((el) => {
    // Skip elements inside the QA tools wrapper
    if (qaWrapper?.contains(el)) return;

    const computedStyle = window.getComputedStyle(el);
    const fontFamily = computedStyle.fontFamily;

    if (fontFamily) {
      fontMap.set(fontFamily, (fontMap.get(fontFamily) || 0) + 1);
    }
  });

  if (fontMap.size === 0) {
    return {
      fonts: [],
      summary: { uniqueFonts: 0, totalElements: 0 },
      isEmpty: true,
    };
  }

  // Sort by usage count (descending)
  const fonts: FontEntry[] = Array.from(fontMap.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([fontFamily, count]) => ({
      fontFamily,
      primaryFont: extractPrimaryFont(fontFamily),
      usageCount: count,
    }));

  const totalElements = fonts.reduce((sum, font) => sum + font.usageCount, 0);

  return {
    fonts,
    summary: {
      uniqueFonts: fonts.length,
      totalElements,
    },
    isEmpty: false,
  };
}
