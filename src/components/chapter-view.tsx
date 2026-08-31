import Link from "next/link";
import { neighbors } from "@/lib/chapters";
import type { Chapter } from "@/lib/content";
import { GuideMdx } from "@/lib/mdx";

export function ChapterView({ chapter }: { chapter: Chapter }) {
  const { prev, next } = neighbors(chapter.slug);

  return (
    <article>
      <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.24em] text-gold">
        WOT TEAM
      </p>
      <div className="guide-prose prose prose-lg mt-4 prose-headings:text-foreground prose-p:text-foreground/90 prose-li:text-foreground/90">
        <GuideMdx source={chapter.body} />
      </div>
      <nav
        aria-label="Chapters"
        className="mt-16 flex flex-col gap-4 border-t border-gold/20 pt-8 sm:flex-row sm:justify-between"
      >
        {prev ? (
          <Link href={prev.href} className="group max-w-[16rem]">
            <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.2em] text-ash">
              Previous
            </p>
            <p className="mt-1 font-[var(--font-display)] text-xl group-hover:text-gold">
              {prev.title}
            </p>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={next.href} className="group max-w-[16rem] sm:text-right">
            <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.2em] text-ash">
              Next
            </p>
            <p className="mt-1 font-[var(--font-display)] text-xl group-hover:text-gold">
              {next.title}
            </p>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
