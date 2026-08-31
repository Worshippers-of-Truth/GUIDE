import Link from "next/link";
import type { ReactNode } from "react";
import { MobileNav } from "@/components/mobile-nav";
import { GuideNav } from "@/components/nav";
import { GuideToc } from "@/components/toc";

export function GuideShell({
  current,
  headings,
  children,
}: {
  current?: string;
  headings?: { id: string; text: string; depth: 2 | 3 }[];
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-dvh">
      <div
        className="gold-bloom pointer-events-none absolute inset-0"
        aria-hidden
      />
      <div className="grain pointer-events-none absolute inset-0" aria-hidden />
      <MobileNav current={current} />

      <div className="relative mx-auto flex w-full max-w-7xl">
        <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 overflow-y-auto border-r border-gold/20 px-6 py-10 lg:block">
          <Link href="/" className="mb-10 block">
            <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.28em] text-gold">
              WOT TEAM
            </p>
            <p className="mt-2 font-[var(--font-display)] text-2xl leading-none tracking-tight">
              The guide
            </p>
          </Link>
          <GuideNav current={current} />
        </aside>

        <div className="min-w-0 flex-1 px-5 py-10 sm:px-10 sm:py-16 lg:px-14">
          <div className="mx-auto flex max-w-5xl gap-14">
            <div className="min-w-0 flex-1">{children}</div>
            <div className="sticky top-16 hidden h-fit w-52 shrink-0 xl:block">
              <GuideToc headings={headings ?? []} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
