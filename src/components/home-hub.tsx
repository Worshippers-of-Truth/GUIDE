import Link from "next/link";
import { SearchBox } from "@/components/search-box";
import { JOBS, NAV } from "@/lib/chapters";

export function HomeHub() {
  return (
    <header className="mb-12">
      <p className="font-[var(--font-display)] text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
        WOT TEAM
      </p>
      <h1 className="mt-3 font-[var(--font-display)] text-[2.35rem] font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl">
        The house book
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-ash text-pretty">
        How the WOT TEAM runs Worshippers of Truth from a browser. No code. The
        public name on the site is{" "}
        <strong className="text-foreground">YAHOVAH</strong>.
      </p>
      <p className="mt-5">
        <a
          href="https://www.worshippersoftruth.com/dashboard"
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center border border-gold bg-gold px-4 py-2 text-[0.95rem] font-semibold text-[#fbf8f0] hover:bg-gold-deep"
        >
          Open the shop dashboard
          <span aria-hidden className="ml-1.5 text-sm">
            {" "}
            ↗
          </span>
        </a>
      </p>

      <div className="mt-8 max-w-xl">
        <SearchBox size="hero" />
      </div>

      <section className="mt-12">
        <h2 className="font-[var(--font-display)] text-2xl tracking-tight">
          What do you need to do?
        </h2>
        <p className="mt-1 text-ash">
          Tap a job. You do not have to read in order.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {JOBS.map((job) => (
            <li key={job.href}>
              <Link
                href={job.href}
                className="block h-full border border-gold/30 bg-cream/30 px-5 py-5 hover:border-gold hover:bg-cream/55"
              >
                <p className="font-[var(--font-display)] text-xl leading-tight text-gold-deep">
                  {job.title}
                </p>
                <p className="mt-2 text-[1.02rem] leading-snug text-foreground/85">
                  {job.blurb}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="font-[var(--font-display)] text-2xl tracking-tight">
          All pages
        </h2>
        <div className="mt-6 grid gap-10 sm:grid-cols-2">
          {NAV.map((group) => (
            <div key={group.title}>
              <p className="font-[var(--font-display)] text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                {group.title}
              </p>
              <p className="mt-1 text-sm text-ash">{group.summary}</p>
              <ul className="mt-3 flex flex-col">
                {group.items.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={item.href}
                      className="block border-l-2 border-transparent py-2 pl-3 hover:border-gold hover:bg-cream/30"
                    >
                      <span className="font-semibold text-gold-deep">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-sm leading-snug text-ash">
                        {item.blurb}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </header>
  );
}
