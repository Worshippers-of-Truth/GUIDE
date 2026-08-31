import Link from "next/link";
import { findChapter, findGroup } from "@/lib/chapters";

export function Breadcrumbs({ slug }: { slug: string }) {
  const group = findGroup(slug);
  const item = findChapter(slug);

  return (
    <nav aria-label="You are here" className="text-sm text-ash">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link href="/" className="guide-link">
            Home
          </Link>
        </li>
        {slug !== "index" && group ? (
          <li className="before:mr-2 before:text-gold/70 before:content-['/']">
            {group.title}
          </li>
        ) : null}
        {slug !== "index" && item ? (
          <li
            className="font-semibold text-foreground before:mr-2 before:text-gold/70 before:content-['/']"
            aria-current="page"
          >
            {item.title}
          </li>
        ) : null}
      </ol>
    </nav>
  );
}
