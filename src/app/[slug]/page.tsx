import { notFound } from "next/navigation";
import { ChapterView } from "@/components/chapter-view";
import { GuideShell } from "@/components/guide-shell";
import { listChapterParams, loadChapter } from "@/lib/content";

export async function generateStaticParams() {
  return listChapterParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = await loadChapter(slug);
  if (!chapter) return {};
  return {
    title: chapter.title,
    description: chapter.description,
  };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = await loadChapter(slug);
  if (!chapter) notFound();

  return (
    <GuideShell current={chapter.slug} headings={chapter.headings}>
      <ChapterView chapter={chapter} />
    </GuideShell>
  );
}
