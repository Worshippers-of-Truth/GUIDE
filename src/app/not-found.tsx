import Link from "next/link";
import { GuideShell } from "@/components/guide-shell";

export default function NotFound() {
  return (
    <GuideShell>
      <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.24em] text-gold">
        WOT TEAM
      </p>
      <h1 className="mt-4 font-[var(--font-display)] text-4xl tracking-tight sm:text-5xl">
        That page is not in this book
      </h1>
      <p className="mt-5 max-w-md font-serif text-lg text-ash">
        The chapter may have moved. Start from the front door.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block text-gold underline underline-offset-4"
      >
        Back to the guide
      </Link>
    </GuideShell>
  );
}
