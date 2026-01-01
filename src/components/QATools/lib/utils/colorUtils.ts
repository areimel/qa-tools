import type { ColorEntry } from '../types';

// CSS Named Colors lookup table for color name detection
export const CSS_COLORS: Record<string, string> = {
  '#000000': 'Black',
  '#FFFFFF': 'White',
  '#FF0000': 'Red',
  '#00FF00': 'Lime',
  '#0000FF': 'Blue',
  '#FFFF00': 'Yellow',
  '#00FFFF': 'Cyan',
  '#FF00FF': 'Magenta',
  '#C0C0C0': 'Silver',
  '#808080': 'Gray',
  '#800000': 'Maroon',
  '#808000': 'Olive',
  '#008000': 'Green',
  '#800080': 'Purple',
  '#008080': 'Teal',
  '#000080': 'Navy',
  '#FFA500': 'Orange',
  '#FF6600': 'Orange Red',
  '#FFC0CB': 'Pink',
  '#FFB6C1': 'Light Pink',
  '#FF69B4': 'Hot Pink',
  '#FF1493': 'Deep Pink',
  '#DC143C': 'Crimson',
  '#B22222': 'Firebrick',
  '#8B0000': 'Dark Red',
  '#FF4500': 'Orange Red',
  '#FF8C00': 'Dark Orange',
  '#FFD700': 'Gold',
  '#FFFFE0': 'Light Yellow',
  '#FFFACD': 'Lemon Chiffon',
  '#F0E68C': 'Khaki',
  '#BDB76B': 'Dark Khaki',
  '#E6E6FA': 'Lavender',
  '#D8BFD8': 'Thistle',
  '#DDA0DD': 'Plum',
  '#EE82EE': 'Violet',
  '#DA70D6': 'Orchid',
  '#BA55D3': 'Medium Orchid',
  '#9932CC': 'Dark Orchid',
  '#9400D3': 'Dark Violet',
  '#8A2BE2': 'Blue Violet',
  '#4B0082': 'Indigo',
  '#6A5ACD': 'Slate Blue',
  '#483D8B': 'Dark Slate Blue',
  '#7B68EE': 'Medium Slate Blue',
  '#ADFF2F': 'Green Yellow',
  '#7FFF00': 'Chartreuse',
  '#7CFC00': 'Lawn Green',
  '#00FA9A': 'Medium Spring Green',
  '#00FF7F': 'Spring Green',
  '#90EE90': 'Light Green',
  '#98FB98': 'Pale Green',
  '#8FBC8F': 'Dark Sea Green',
  '#3CB371': 'Medium Sea Green',
  '#2E8B57': 'Sea Green',
  '#228B22': 'Forest Green',
  '#006400': 'Dark Green',
  '#9ACD32': 'Yellow Green',
  '#6B8E23': 'Olive Drab',
  '#556B2F': 'Dark Olive Green',
  '#66CDAA': 'Medium Aquamarine',
  '#20B2AA': 'Light Sea Green',
  '#008B8B': 'Dark Cyan',
  '#E0FFFF': 'Light Cyan',
  '#AFEEEE': 'Pale Turquoise',
  '#7FFFD4': 'Aquamarine',
  '#40E0D0': 'Turquoise',
  '#48D1CC': 'Medium Turquoise',
  '#00CED1': 'Dark Turquoise',
  '#5F9EA0': 'Cadet Blue',
  '#4682B4': 'Steel Blue',
  '#B0C4DE': 'Light Steel Blue',
  '#B0E0E6': 'Powder Blue',
  '#ADD8E6': 'Light Blue',
  '#87CEEB': 'Sky Blue',
  '#87CEFA': 'Light Sky Blue',
  '#00BFFF': 'Deep Sky Blue',
  '#1E90FF': 'Dodger Blue',
  '#6495ED': 'Cornflower Blue',
  '#4169E1': 'Royal Blue',
  '#0000CD': 'Medium Blue',
  '#00008B': 'Dark Blue',
  '#191970': 'Midnight Blue',
  '#FFF8DC': 'Cornsilk',
  '#FFEBCD': 'Blanched Almond',
  '#FFE4C4': 'Bisque',
  '#FFDEAD': 'Navajo White',
  '#F5DEB3': 'Wheat',
  '#DEB887': 'Burly Wood',
  '#D2B48C': 'Tan',
  '#BC8F8F': 'Rosy Brown',
  '#F4A460': 'Sandy Brown',
  '#DAA520': 'Goldenrod',
  '#CD853F': 'Peru',
  '#D2691E': 'Chocolate',
  '#8B4513': 'Saddle Brown',
  '#A0522D': 'Sienna',
  '#A52A2A': 'Brown',
  '#F5F5F5': 'White Smoke',
  '#DCDCDC': 'Gainsboro',
  '#D3D3D3': 'Light Gray',
  '#A9A9A9': 'Dark Gray',
  '#696969': 'Dim Gray',
  '#778899': 'Light Slate Gray',
  '#708090': 'Slate Gray',
  '#2F4F4F': 'Dark Slate Gray',
  '#F0F8FF': 'Alice Blue',
  '#F8F8FF': 'Ghost White',
  '#F5F5DC': 'Beige',
  '#FDF5E6': 'Old Lace',
  '#FFFAF0': 'Floral White',
  '#FFFFF0': 'Ivory',
  '#FAEBD7': 'Antique White',
  '#FAF0E6': 'Linen',
  '#FFF0F5': 'Lavender Blush',
  '#FFE4E1': 'Misty Rose',
  '#663399': 'Rebecca Purple',
  '#FF7F50': 'Coral',
  '#FF6347': 'Tomato',
  '#FA8072': 'Salmon',
  '#E9967A': 'Dark Salmon',
  '#FFA07A': 'Light Salmon',
};

/**
 * Calculate Euclidean distance between two hex colors
 */
export function colorDistance(hex1: string, hex2: string): number {
  const r1 = parseInt(hex1.slice(1, 3), 16);
  const g1 = parseInt(hex1.slice(3, 5), 16);
  const b1 = parseInt(hex1.slice(5, 7), 16);
  const r2 = parseInt(hex2.slice(1, 3), 16);
  const g2 = parseInt(hex2.slice(3, 5), 16);
  const b2 = parseInt(hex2.slice(5, 7), 16);
  return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
}

/**
 * Find nearest CSS named color for a given hex
 */
export function getNearestColorName(hex: string): string {
  const pureHex = hex.split(' ')[0].toUpperCase();
  if (CSS_COLORS[pureHex]) return CSS_COLORS[pureHex];

  let nearest = 'Custom';
  let minDistance = Infinity;

  for (const [colorHex, name] of Object.entries(CSS_COLORS)) {
    const d = colorDistance(pureHex, colorHex);
    if (d < minDistance) {
      minDistance = d;
      nearest = name;
    }
  }
  return nearest;
}

/**
 * Check if a color value is fully transparent
 */
export function isTransparentColor(rgb: string): boolean {
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!match) return false;
  const a = match[4] !== undefined ? parseFloat(match[4]) : 1;
  return a === 0;
}

/**
 * Convert RGB/RGBA string to hex format
 */
export function rgbToHex(rgb: string): string {
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!match) return rgb;

  const r = parseInt(match[1], 10);
  const g = parseInt(match[2], 10);
  const b = parseInt(match[3], 10);
  const a = match[4] !== undefined ? parseFloat(match[4]) : 1;

  const hex =
    '#' +
    [r, g, b]
      .map((x) => x.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase();

  if (a < 1) {
    return `${hex} (${Math.round(a * 100)}%)`;
  }
  return hex;
}

/**
 * Convert RGB/RGBA string to ColorEntry object
 */
export function rgbToColorEntry(rgb: string): ColorEntry | null {
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!match) return null;

  const r = parseInt(match[1], 10);
  const g = parseInt(match[2], 10);
  const b = parseInt(match[3], 10);
  const opacity = match[4] !== undefined ? parseFloat(match[4]) : 1;

  // Skip fully transparent
  if (opacity === 0) return null;

  const hex =
    '#' +
    [r, g, b]
      .map((x) => x.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase();
  const displayValue =
    opacity < 1 ? `${hex} (${Math.round(opacity * 100)}%)` : hex;

  return {
    originalValue: rgb,
    hex,
    opacity,
    displayValue,
    nearestColorName: getNearestColorName(hex),
  };
}
