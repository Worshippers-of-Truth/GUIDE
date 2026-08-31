import Link from "next/link";
import { findChapter } from "@/lib/chapters";

export function RelatedPages({ slugs }: { slugs?: string[] }) {
  if (!slugs?.length) return null;
  const pages = slugs
    .map((slug) => findChapter(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  if (pages.length === 0) return null;

  return (
    <section className="mt-14 border-t border-gold/20 pt-8">
      <h2 className="font-[var(--font-display)] text-2xl tracking-tight">
        Related pages
      </h2>
      <p className="mt-1 text-sm text-ash">
        Same job, more detail. Stays in this guide.
      </p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {pages.map((page) => (
          <li key={page.slug}>
            <Link
              href={page.href}
              className="block h-full border border-gold/25 bg-cream/25 px-4 py-4 hover:border-gold"
            >
              <p className="font-semibold text-gold-deep">{page.title}</p>
              <p className="mt-1 text-[0.95rem] leading-snug text-ash">
                {page.blurb}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
