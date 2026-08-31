import Link from "next/link";
import type { ReactNode } from "react";
import { GuideMenu } from "@/components/guide-menu";
import { MobileNav } from "@/components/mobile-nav";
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
      <a href="#guide-main" className="skip-link">
        Skip to the page
      </a>
      <div
        className="gold-bloom pointer-events-none absolute inset-0"
        aria-hidden
      />
      <div className="grain pointer-events-none absolute inset-0" aria-hidden />
      <MobileNav current={current} />

      <div className="relative mx-auto flex w-full max-w-7xl">
        <aside className="sticky top-0 hidden h-dvh w-[17.5rem] shrink-0 overflow-y-auto border-r border-gold/20 bg-sidebar/80 px-5 py-8 lg:flex lg:flex-col">
          <Link href="/" className="mb-8 block">
            <p className="font-[var(--font-display)] text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
              WOT TEAM
            </p>
            <p className="mt-1 font-[var(--font-display)] text-[1.85rem] leading-none tracking-tight">
              The guide
            </p>
            <p className="mt-2 text-sm leading-snug text-ash">
              How to run the shop from a browser. No code.
            </p>
          </Link>
          <GuideMenu current={current} />
          <a
            href="https://www.worshippersoftruth.com/dashboard"
            target="_blank"
            rel="noreferrer"
            className="guide-link guide-link-external mt-10 block pb-6 text-[1.02rem] font-semibold"
          >
            Open the shop dashboard
          </a>
        </aside>

        <div className="min-w-0 flex-1 px-5 py-8 sm:px-10 sm:py-12 lg:px-14">
          <div className="mx-auto flex max-w-5xl gap-12">
            <div id="guide-main" className="min-w-0 flex-1">
              {children}
            </div>
            <div className="sticky top-10 hidden h-fit w-52 shrink-0 xl:block">
              <GuideToc headings={headings ?? []} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
