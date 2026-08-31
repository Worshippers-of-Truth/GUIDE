import { NAV, type NavItem } from "./chapters";

export type SearchHit = NavItem & { group: string };

export function searchChapters(query: string): SearchHit[] | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;

  const words = q.split(/\s+/).filter(Boolean);
  const hits: SearchHit[] = [];

  for (const group of NAV) {
    for (const item of group.items) {
      const hay = [
        item.title,
        item.blurb,
        group.title,
        group.summary,
        ...(item.also ?? []),
      ]
        .join(" ")
        .toLowerCase();
      if (words.every((word) => hay.includes(word))) {
        hits.push({ ...item, group: group.title });
      }
    }
  }

  return hits;
}
