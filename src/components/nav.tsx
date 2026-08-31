"use client";

import Link from "next/link";
import { NAV } from "@/lib/chapters";

export function GuideNav({
  current,
  onNavigate,
}: {
  current?: string;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Guide" className="flex flex-col gap-8">
      {NAV.map((group) => (
        <div key={group.title}>
          <p className="mb-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.22em] text-gold">
            {group.title}
          </p>
          <ul className="flex flex-col gap-1.5">
            {group.items.map((item) => {
              const active = item.slug === current;
              return (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className={`block py-0.5 font-serif text-[0.98rem] leading-snug transition-colors ${
                      active
                        ? "text-gold"
                        : "text-foreground/80 hover:text-gold"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <div>
        <p className="mb-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.22em] text-gold">
          This guide
        </p>
        <Link
          href="/settings"
          onClick={onNavigate}
          className={`block py-0.5 font-serif text-[0.98rem] ${
            current === "settings"
              ? "text-gold"
              : "text-foreground/80 hover:text-gold"
          }`}
        >
          Password & hold
        </Link>
      </div>
    </nav>
  );
}
