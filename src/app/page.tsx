import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideShell } from "@/components/guide-shell";
import { HomeHub } from "@/components/home-hub";
import { GuideToc } from "@/components/toc";
import { neighbors } from "@/lib/chapters";
import { loadChapter } from "@/lib/content";
import { GuideMdx } from "@/lib/mdx";

export default async function HomePage() {
  const chapter = await loadChapter("index");
  if (!chapter) notFound();
  const { next } = neighbors("index");

  return (
    <GuideShell current="index" headings={chapter.headings}>
      <HomeHub />
      <GuideToc headings={chapter.headings} variant="page" />
      <div className="guide-prose prose prose-lg prose-headings:text-foreground prose-p:text-foreground/90 prose-li:text-foreground/90">
        <GuideMdx source={chapter.body} />
      </div>
      {next ? (
        <nav
          aria-label="Next page"
          className="mt-14 border-t border-gold/20 pt-8"
        >
          <Link href={next.href} className="group block max-w-xs">
            <p className="text-sm font-semibold text-ash">Start reading</p>
            <p className="mt-1 font-[var(--font-display)] text-2xl leading-tight group-hover:text-gold-deep">
              {next.title}
            </p>
            <p className="mt-1 text-sm leading-snug text-ash">{next.blurb}</p>
          </Link>
        </nav>
      ) : null}
    </GuideShell>
  );
}
