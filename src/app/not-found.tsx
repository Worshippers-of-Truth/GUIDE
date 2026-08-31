import Link from "next/link";
import { GuideShell } from "@/components/guide-shell";
import { JOBS } from "@/lib/chapters";

export default function NotFound() {
  return (
    <GuideShell>
      <p className="font-[var(--font-display)] text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
        WOT TEAM
      </p>
      <h1 className="mt-3 font-[var(--font-display)] text-[2.15rem] font-semibold tracking-tight sm:text-5xl">
        That page is not in this book
      </h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-ash">
        The chapter may have moved. Start from home, or pick a job below.
      </p>
      <Link
        href="/"
        className="guide-link mt-6 inline-block text-lg font-semibold"
      >
        Back to home
      </Link>
      <ul className="mt-10 grid max-w-xl gap-3">
        {JOBS.map((job) => (
          <li key={job.href}>
            <Link
              href={job.href}
              className="block border border-gold/25 px-4 py-4 hover:border-gold"
            >
              <p className="font-semibold text-gold-deep">{job.title}</p>
              <p className="mt-1 text-[0.95rem] text-ash">{job.blurb}</p>
            </Link>
          </li>
        ))}
      </ul>
    </GuideShell>
  );
}
