import type { ProjectLinksData, ProjectLink } from '../types';

const DATA_ELEMENT_ID = 'qa-project-links-data';

/**
 * Extracts project links from the embedded JSON data element
 */
export function getProjectLinks(): ProjectLinksData {
  const dataEl = document.getElementById(DATA_ELEMENT_ID);
  let links: ProjectLink[] = [];

  if (dataEl?.textContent) {
    try {
      links = JSON.parse(dataEl.textContent);
    } catch {
      links = [];
    }
  }

  return {
    links,
    count: links.length,
    isEmpty: links.length === 0,
  };
}
