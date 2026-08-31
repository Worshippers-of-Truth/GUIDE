"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GuideMenu } from "@/components/guide-menu";
import { findChapter } from "@/lib/chapters";

export function MobileNav({ current }: { current?: string }) {
  const [open, setOpen] = useState(false);
  const title = findChapter(current ?? "")?.title ?? "The guide";

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/20 bg-sidebar/95 backdrop-blur-md lg:hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="min-w-0">
          <p className="font-[var(--font-display)] text-[0.68rem] uppercase tracking-[0.16em] text-gold-deep">
            WOT TEAM
          </p>
          <p className="truncate text-[0.95rem] font-semibold leading-tight">
            {title}
          </p>
        </Link>
        <button
          type="button"
          className="shrink-0 border border-gold/50 px-3 py-2 text-sm font-semibold text-gold-deep"
          aria-expanded={open}
          aria-controls="guide-drawer"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div
          id="guide-drawer"
          className="fixed inset-0 top-[3.6rem] z-40 overflow-y-auto bg-sidebar px-5 py-6"
        >
          <GuideMenu current={current} onNavigate={() => setOpen(false)} />
          <a
            href="https://www.worshippersoftruth.com/dashboard"
            target="_blank"
            rel="noreferrer"
            className="guide-link guide-link-external mt-8 block py-3 font-semibold"
            onClick={() => setOpen(false)}
          >
            Open the shop dashboard
          </a>
        </div>
      ) : null}
    </header>
  );
}
