import { notFound } from "next/navigation";
import { ChapterView } from "@/components/chapter-view";
import { GuideShell } from "@/components/guide-shell";
import { loadChapter } from "@/lib/content";

export default async function HomePage() {
  const chapter = await loadChapter("index");
  if (!chapter) notFound();

  return (
    <GuideShell current="index" headings={chapter.headings}>
      <ChapterView chapter={chapter} />
    </GuideShell>
  );
}
