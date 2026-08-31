import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedPages } from "@/components/related-pages";
import { GuideToc } from "@/components/toc";
import { ToolLinks } from "@/components/tool-links";
import { findChapter, findGroup, neighbors } from "@/lib/chapters";
import type { Chapter } from "@/lib/content";
import { GuideMdx } from "@/lib/mdx";

export function ChapterView({ chapter }: { chapter: Chapter }) {
  const meta = findChapter(chapter.slug);
  const group = findGroup(chapter.slug);
  const { prev, next } = neighbors(chapter.slug);

  return (
    <article>
      <Breadcrumbs slug={chapter.slug} />
      <p className="mt-6 font-[var(--font-display)] text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
        {group?.title ?? "WOT TEAM"}
      </p>
      <h1 className="mt-2 font-[var(--font-display)] text-[2.15rem] font-semibold leading-[1.12] tracking-tight text-balance sm:text-5xl">
        {chapter.title}
      </h1>
      {meta?.blurb ? (
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-ash text-pretty">
          {meta.blurb}
        </p>
      ) : null}
      <ToolLinks tools={meta?.tools} />
      <GuideToc headings={chapter.headings} variant="page" />
      <div className="guide-prose prose prose-lg mt-8 prose-headings:text-foreground prose-p:text-foreground/90 prose-li:text-foreground/90">
        <GuideMdx source={chapter.body} />
      </div>
      <RelatedPages slugs={meta?.related} />
      <nav
        aria-label="Previous and next pages"
        className="mt-14 flex flex-col gap-4 border-t border-gold/20 pt-8 sm:flex-row sm:justify-between"
      >
        {prev ? (
          <Link
            href={prev.href}
            className="group max-w-xs border border-transparent p-1 hover:border-gold/30"
          >
            <p className="text-sm font-semibold text-ash">Previous</p>
            <p className="mt-1 font-[var(--font-display)] text-2xl leading-tight group-hover:text-gold-deep">
              {prev.title}
            </p>
            <p className="mt-1 text-sm leading-snug text-ash">{prev.blurb}</p>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={next.href}
            className="group max-w-xs border border-transparent p-1 hover:border-gold/30 sm:text-right"
          >
            <p className="text-sm font-semibold text-ash">Next</p>
            <p className="mt-1 font-[var(--font-display)] text-2xl leading-tight group-hover:text-gold-deep">
              {next.title}
            </p>
            <p className="mt-1 text-sm leading-snug text-ash">{next.blurb}</p>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
