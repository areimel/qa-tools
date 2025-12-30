# Feature Research

Reference documentation for QA-Tools feature development.

---

## SEO & Meta Tags Checker

Research compiled for the SEO/Meta Checker tool implementation.

### Basic SEO Tags

| Tag | Purpose | Best Practice |
|-----|---------|---------------|
| `<title>` | Page title shown in browser tab and SERPs | 50-60 characters, primary keyword near start |
| `<meta name="description">` | Page description for SERPs | 140-160 characters, clear and compelling |
| `<link rel="canonical">` | Canonical URL to prevent duplicate content | Full absolute URL |
| `<meta name="robots">` | Crawler instructions (index, noindex, follow, nofollow) | Omit or use `index, follow` for indexable pages |
| `<meta name="viewport">` | Mobile responsiveness | `width=device-width, initial-scale=1` |
| `<meta charset>` | Character encoding | `UTF-8` recommended |

### Open Graph Tags (og:)

Protocol developed by Facebook for structured social sharing. When a page is shared on Facebook, LinkedIn, or other platforms, these tags control the preview.

**Required Tags:**

| Tag | Description |
|-----|-------------|
| `og:title` | Title as it appears in the social graph |
| `og:type` | Object type (e.g., `website`, `article`, `video.movie`) |
| `og:image` | Image URL representing the content (min 1200x630px recommended) |
| `og:url` | Canonical URL of the object |

**Optional Tags:**

| Tag | Description |
|-----|-------------|
| `og:description` | 1-2 sentence description |
| `og:site_name` | Name of the overall website |
| `og:locale` | Language/territory (e.g., `en_US`) |
| `og:audio` | URL to audio file |
| `og:video` | URL to video file |

**Image Structured Properties:**

| Tag | Description |
|-----|-------------|
| `og:image:url` | Same as og:image |
| `og:image:secure_url` | HTTPS URL for the image |
| `og:image:type` | MIME type (e.g., `image/jpeg`) |
| `og:image:width` | Width in pixels |
| `og:image:height` | Height in pixels |
| `og:image:alt` | Alt text for accessibility |

**Source:** [Open Graph Protocol](https://ogp.me)

### Twitter Card Tags

Control how content appears when shared on X/Twitter. Twitter cards fall back to Open Graph tags if Twitter-specific tags are missing.

**Card Types:**

| Type | Description |
|------|-------------|
| `summary` | Small square image with title and description |
| `summary_large_image` | Large rectangular image above title/description |
| `app` | Mobile app promotion card |
| `player` | Video/audio player embed |

**Core Tags:**

| Tag | Description | Fallback |
|-----|-------------|----------|
| `twitter:card` | Card type (required) | None |
| `twitter:site` | @username of website | None |
| `twitter:title` | Content title (max 70 chars) | `og:title` |
| `twitter:description` | Content description (max 200 chars) | `og:description` |
| `twitter:image` | Image URL (max 5MB, JPG/PNG/WEBP/GIF) | `og:image` |
| `twitter:image:alt` | Image alt text (max 420 chars) | `og:image:alt` |

**Additional Tags:**

| Tag | Description |
|-----|-------------|
| `twitter:creator` | @username of content creator |
| `twitter:creator:id` | Twitter user ID of creator |
| `twitter:site:id` | Twitter user ID of website |

**Source:** [X Developer Documentation](https://developer.x.com/en/docs/twitter-for-websites/cards/overview/markup)

### Implementation Notes

**Query Selectors for Detection:**

```javascript
// Basic SEO
document.querySelector('title')?.textContent
document.querySelector('meta[name="description"]')?.content
document.querySelector('link[rel="canonical"]')?.href
document.querySelector('meta[name="robots"]')?.content
document.querySelector('meta[name="viewport"]')?.content

// Open Graph
document.querySelector('meta[property="og:title"]')?.content
document.querySelector('meta[property="og:type"]')?.content
document.querySelector('meta[property="og:image"]')?.content
document.querySelector('meta[property="og:url"]')?.content
document.querySelector('meta[property="og:description"]')?.content
document.querySelector('meta[property="og:site_name"]')?.content

// Twitter Cards
document.querySelector('meta[name="twitter:card"]')?.content
document.querySelector('meta[name="twitter:site"]')?.content
document.querySelector('meta[name="twitter:title"]')?.content
document.querySelector('meta[name="twitter:description"]')?.content
document.querySelector('meta[name="twitter:image"]')?.content
```

**Status Indicators:**
- Required tags missing = Error (red)
- Optional tags missing = Warning (orange) or Info (gray)
- Tags present = Success (green)

**Display Considerations:**
- Truncate long values with ellipsis
- Show full value on hover/tooltip
- Group by category (Basic, Open Graph, Twitter)
- Show character counts for length-sensitive tags

### Additional Resources

- [Meta Tags for SEO - Shopify Guide](https://www.shopify.com/blog/meta-tags-seo)
- [Search Engine Journal - Important Tags](https://www.searchenginejournal.com/important-tags-seo/156440/)
- [Yoast - Meta Descriptions Guide](https://yoast.com/meta-descriptions/)
