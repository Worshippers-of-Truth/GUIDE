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
    <nav aria-label="Guide pages" className="flex flex-col gap-8">
      {NAV.map((group) => (
        <div key={group.title}>
          <p className="font-[var(--font-display)] text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
            {group.title}
          </p>
          <p className="mt-1 text-sm leading-snug text-ash">{group.summary}</p>
          <ul className="mt-3 flex flex-col">
            {group.items.map((item) => {
              const active = item.slug === current;
              return (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className={`block border-l-2 py-2 pl-3 text-[1.02rem] leading-snug transition-colors ${
                      active
                        ? "border-gold font-semibold text-gold-deep"
                        : "border-transparent text-foreground/85 hover:border-gold/40 hover:text-gold-deep"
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
    </nav>
  );
}
