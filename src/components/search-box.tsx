"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { searchChapters } from "@/lib/search";

export function SearchBox({
  onNavigate,
  size = "nav",
}: {
  onNavigate?: () => void;
  size?: "nav" | "hero";
}) {
  const id = useId();
  const [query, setQuery] = useState("");
  const hits = searchChapters(query);

  return (
    <div className={size === "hero" ? "w-full" : "mb-8"}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ash">
        Find a page
      </label>
      <input
        id={id}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="packing, youtube, password, stripe…"
        autoComplete="off"
        className={`guide-search ${size === "hero" ? "h-14 text-lg" : ""}`}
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
                  onClick={() => {
                    setQuery("");
                    onNavigate?.();
                  }}
                  className="block px-3 py-3 hover:bg-cream/50"
                >
                  <span className="block font-semibold text-foreground">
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
      ) : null}
    </div>
  );
}
