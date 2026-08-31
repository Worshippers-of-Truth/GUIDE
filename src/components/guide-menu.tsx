"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { GuideNav } from "@/components/nav";
import { searchChapters } from "@/lib/search";

export function GuideMenu({
  current,
  onNavigate,
}: {
  current?: string;
  onNavigate?: () => void;
}) {
  const id = useId();
  const [query, setQuery] = useState("");
  const hits = searchChapters(query);

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ash">
        Find a page
      </label>
      <input
        id={id}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="packing, youtube, password…"
        autoComplete="off"
        className="guide-search"
      />
      {hits ? (
        <ul className="mt-3 border border-gold/25 bg-background">
          {hits.length === 0 ? (
            <li className="px-3 py-3 text-sm text-ash">
              No page matches. Try packing, youtube, password, or stripe.
            </li>
          ) : (
            hits.map((hit) => (
              <li
                key={hit.slug}
                className="border-t border-gold/15 first:border-t-0"
              >
                <Link
                  href={hit.href}
                  onClick={onNavigate}
                  className="block px-3 py-3 hover:bg-cream/50"
                >
                  <span className="block text-xs font-semibold uppercase tracking-wide text-gold-deep">
                    {hit.group}
                  </span>
                  <span className="mt-0.5 block font-semibold text-foreground">
                    {hit.title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-ash">
                    {hit.blurb}
                  </span>
                </Link>
              </li>
            ))
          )}
        </ul>
      ) : (
        <div className="mt-8">
          <GuideNav current={current} onNavigate={onNavigate} />
        </div>
      )}
    </div>
  );
}
