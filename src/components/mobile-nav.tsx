"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GuideNav } from "@/components/nav";

export function MobileNav({ current }: { current?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/20 bg-background/90 backdrop-blur-md lg:hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          className="font-[var(--font-display)] text-sm tracking-[0.14em] uppercase text-gold"
        >
          WOT TEAM
        </Link>
        <button
          type="button"
          className="border border-gold/40 px-3 py-1.5 font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-gold"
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
          className="fixed inset-0 top-[3.25rem] z-40 overflow-y-auto bg-background px-6 py-8"
        >
          <GuideNav current={current} onNavigate={() => setOpen(false)} />
        </div>
      ) : null}
    </header>
  );
}
