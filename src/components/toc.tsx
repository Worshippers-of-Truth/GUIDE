"use client";

import { useEffect, useState } from "react";

export function GuideToc({
  headings,
  variant = "rail",
}: {
  headings: { id: string; text: string; depth: 2 | 3 }[];
  variant?: "rail" | "page";
}) {
  const [active, setActive] = useState(headings[0]?.id);

  useEffect(() => {
    if (headings.length < 2) return;
    const nodes = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0.1 },
    );

    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  const list = (
    <ul className="flex flex-col gap-2 border-l border-gold/25 pl-4">
      {headings.map((heading) => (
        <li
          key={heading.id}
          className={heading.depth === 3 ? "pl-3" : undefined}
        >
          <a
            href={`#${heading.id}`}
            className={`block text-[0.95rem] leading-snug ${
              active === heading.id
                ? "font-semibold text-gold-deep"
                : "text-ash hover:text-gold-deep"
            }`}
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ul>
  );

  if (variant === "page") {
    return (
      <details className="mb-10 border border-gold/25 bg-cream/30 px-4 py-3 xl:hidden">
        <summary className="cursor-pointer font-semibold text-gold-deep">
          On this page
        </summary>
        <div className="mt-3">{list}</div>
      </details>
    );
  }

  return (
    <nav aria-label="On this page">
      <p className="mb-3 font-[var(--font-display)] text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
        On this page
      </p>
      {list}
    </nav>
  );
}
