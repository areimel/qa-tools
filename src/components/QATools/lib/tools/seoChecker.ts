import type { SEOCheckerData, SEOTag, SEOCategory } from '../types';

interface TagConfig {
  name: string;
  selector: string;
  attribute: 'content' | 'href' | 'textContent';
  required: boolean;
  maxLength?: number;
}

const BASIC_TAGS: TagConfig[] = [
  {
    name: 'Title',
    selector: 'title',
    attribute: 'textContent',
    required: true,
    maxLength: 60,
  },
  {
    name: 'Description',
    selector: 'meta[name="description"]',
    attribute: 'content',
    required: true,
    maxLength: 160,
  },
  {
    name: 'Canonical URL',
    selector: 'link[rel="canonical"]',
    attribute: 'href',
    required: true,
  },
  {
    name: 'Robots',
    selector: 'meta[name="robots"]',
    attribute: 'content',
    required: false,
  },
  {
    name: 'Viewport',
    selector: 'meta[name="viewport"]',
    attribute: 'content',
    required: true,
  },
];

const OG_TAGS: TagConfig[] = [
  {
    name: 'og:title',
    selector: 'meta[property="og:title"]',
    attribute: 'content',
    required: true,
  },
  {
    name: 'og:type',
    selector: 'meta[property="og:type"]',
    attribute: 'content',
    required: true,
  },
  {
    name: 'og:image',
    selector: 'meta[property="og:image"]',
    attribute: 'content',
    required: true,
  },
  {
    name: 'og:url',
    selector: 'meta[property="og:url"]',
    attribute: 'content',
    required: true,
  },
  {
    name: 'og:description',
    selector: 'meta[property="og:description"]',
    attribute: 'content',
    required: false,
  },
  {
    name: 'og:site_name',
    selector: 'meta[property="og:site_name"]',
    attribute: 'content',
    required: false,
  },
];

const TWITTER_TAGS: TagConfig[] = [
  {
    name: 'twitter:card',
    selector: 'meta[name="twitter:card"]',
    attribute: 'content',
    required: true,
  },
  {
    name: 'twitter:title',
    selector: 'meta[name="twitter:title"]',
    attribute: 'content',
    required: false,
  },
  {
    name: 'twitter:description',
    selector: 'meta[name="twitter:description"]',
    attribute: 'content',
    required: false,
  },
  {
    name: 'twitter:image',
    selector: 'meta[name="twitter:image"]',
    attribute: 'content',
    required: false,
  },
  {
    name: 'twitter:site',
    selector: 'meta[name="twitter:site"]',
    attribute: 'content',
    required: false,
  },
];

function getTagValue(config: TagConfig): string | null {
  const el = document.querySelector(config.selector);
  if (!el) return null;

  if (config.attribute === 'textContent') {
    return el.textContent || null;
  }
  return el.getAttribute(config.attribute) || null;
}

function processTag(config: TagConfig): SEOTag {
  const value = getTagValue(config);
  const characterCount = value?.length || 0;
  const hasValue = value !== null && value.trim() !== '';

  return {
    name: config.name,
    value,
    required: config.required,
    maxLength: config.maxLength,
    characterCount: hasValue ? characterCount : undefined,
    isOverLimit: config.maxLength ? characterCount > config.maxLength : undefined,
    isNearLimit: config.maxLength
      ? characterCount > config.maxLength * 0.9
      : undefined,
  };
}

function processCategory(name: string, configs: TagConfig[]): SEOCategory {
  return {
    name,
    tags: configs.map(processTag),
  };
}

/**
 * Scans page for SEO meta tags and returns structured data
 */
export function getSEOData(): SEOCheckerData {
  const categories: SEOCategory[] = [
    processCategory('Basic SEO', BASIC_TAGS),
    processCategory('Open Graph', OG_TAGS),
    processCategory('Twitter Cards', TWITTER_TAGS),
  ];

  const allTags = categories.flatMap((cat) => cat.tags);
  const found = allTags.filter(
    (t) => t.value !== null && t.value.trim() !== ''
  ).length;
  const requiredMissing = allTags.filter(
    (t) => t.required && (!t.value || t.value.trim() === '')
  ).length;

  return {
    categories,
    summary: {
      total: allTags.length,
      found,
      missing: allTags.length - found,
      requiredMissing,
    },
  };
}
