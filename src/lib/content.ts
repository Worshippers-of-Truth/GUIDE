import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { CHAPTER_SLUGS, findChapter } from "./chapters";

const CONTENT_DIR = path.join(process.cwd(), "content/guide");

export type Chapter = {
  slug: string;
  href: string;
  title: string;
  description?: string;
  body: string;
  headings: { id: string; text: string; depth: 2 | 3 }[];
};

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function extractHeadings(source: string): Chapter["headings"] {
  const headings: Chapter["headings"] = [];
  for (const line of source.split("\n")) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (!match) continue;
    const text = match[2].replace(/[#*`]/g, "").trim();
    if (!text) continue;
    headings.push({
      id: slugifyHeading(text),
      text,
      depth: match[1].length === 2 ? 2 : 3,
    });
  }
  return headings;
}

export async function loadChapter(slug: string): Promise<Chapter | null> {
  if (!CHAPTER_SLUGS.includes(slug)) return null;
  const file = path.join(CONTENT_DIR, `${slug}.mdx`);
  let raw: string;
  try {
    raw = await readFile(file, "utf8");
  } catch {
    return null;
  }

  const { data, content } = matter(raw);
  const nav = findChapter(slug);
  const title =
    typeof data.title === "string" ? data.title : nav?.title || slug;
  const description =
    typeof data.description === "string" ? data.description : undefined;

  return {
    slug,
    href: nav?.href ?? (slug === "index" ? "/" : `/${slug}`),
    title,
    description,
    body: content,
    headings: extractHeadings(content),
  };
}

export async function listChapterParams() {
  return CHAPTER_SLUGS.filter((slug) => slug !== "index").map((slug) => ({
    slug,
  }));
}
