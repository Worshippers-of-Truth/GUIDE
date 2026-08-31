export function GuideToc({
  headings,
}: {
  headings: { id: string; text: string; depth: 2 | 3 }[];
}) {
  if (headings.length < 2) return null;

  return (
    <nav aria-label="On this page" className="hidden xl:block">
      <p className="mb-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.22em] text-gold">
        On this page
      </p>
      <ul className="flex flex-col gap-2 border-l border-gold/25 pl-4">
        {headings.map((heading) => (
          <li
            key={heading.id}
            className={heading.depth === 3 ? "pl-3" : undefined}
          >
            <a
              href={`#${heading.id}`}
              className="font-serif text-sm leading-snug text-foreground/70 hover:text-gold"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
