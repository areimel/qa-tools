import type { ColorCheckerData, ColorEntry } from '../types';
import { rgbToColorEntry, isTransparentColor } from '../utils/colorUtils';

const QA_WRAPPER_ID = 'qa-tools-wrapper';

/**
 * Scans all page elements for color and background-color values
 */
export function getColorData(): ColorCheckerData {
  const colorSet = new Map<string, ColorEntry>();
  const qaWrapper = document.getElementById(QA_WRAPPER_ID);

  document.querySelectorAll('*').forEach((el) => {
    if (qaWrapper?.contains(el)) return;

    const computedStyle = window.getComputedStyle(el);
    const color = computedStyle.color;
    const bgColor = computedStyle.backgroundColor;

    [color, bgColor].forEach((rawColor) => {
      if (!rawColor || isTransparentColor(rawColor)) return;

      const entry = rgbToColorEntry(rawColor);
      if (entry && !colorSet.has(entry.hex)) {
        colorSet.set(entry.hex, entry);
      }
    });
  });

  const colors = Array.from(colorSet.values());

  return {
    colors,
    summary: {
      uniqueColors: colors.length,
    },
    isEmpty: colors.length === 0,
  };
}
