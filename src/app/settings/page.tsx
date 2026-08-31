import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GuideShell } from "@/components/guide-shell";
import { HashPreview } from "@/components/hash-preview";
import { RelatedPages } from "@/components/related-pages";
import { neighbors } from "@/lib/chapters";
import { getGuideFingerprint, isGuideHoldEnabled } from "@/lib/hold/config";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "This guide’s password",
};

export default function SettingsPage() {
  const held = isGuideHoldEnabled();
  const hasPassword = Boolean(getGuideFingerprint());
  const { prev } = neighbors("settings");

  return (
    <GuideShell current="settings">
      <article className="max-w-xl">
        <Breadcrumbs slug="settings" />
        <p className="mt-6 font-[var(--font-display)] text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
          Help
        </p>
        <h1 className="mt-3 font-[var(--font-display)] text-[2.15rem] font-semibold tracking-tight sm:text-5xl">
          This guide’s password
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ash">
          This page is only about the word that opens{" "}
          <strong className="text-foreground">this handbook</strong>. It is not
          the shop dashboard, and it is not Printify or Pirate Ship.
        </p>
        <p className="mt-3 text-lg leading-relaxed text-ash">
          Shop passwords live on{" "}
          <Link className="guide-link" href="/logins">
            Logins
          </Link>
          . If nobody asked you to change the handbook word, you can leave this
          page.
        </p>

        <dl className="mt-10 grid gap-6 border border-gold/25 bg-cream/30 px-5 py-6">
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-gold-deep">
              Right now
            </dt>
            <dd className="mt-2 text-xl leading-snug">
              {held
                ? "A word is required to open this guide."
                : "Anyone with the link can read this guide."}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-gold-deep">
              The word
            </dt>
            <dd className="mt-2 text-xl leading-snug">
              {hasPassword
                ? "A word is set. This page will not show it."
                : "No word is set yet."}
            </dd>
          </div>
        </dl>

        <div className="guide-prose prose mt-4">
          <h2>If you were asked to change the word</h2>
          <ol>
            <li>
              Open the <strong>GUIDE</strong> project on Vercel — not the
              storefront project named truth-seekers.
            </li>
            <li>
              Settings → Environment Variables. Set <code>GUIDE_PASSWORD</code>{" "}
              to the new word.
            </li>
            <li>
              Leave <code>GUIDE_HOLD_ENABLED</code> as <code>1</code> to keep
              the door. Set <code>0</code> only if the guide should be public.
            </li>
            <li>
              Redeploy Production. Do not put the word in GitHub or iMessage.
            </li>
          </ol>
          <p>
            After a change, old browsers may need the new word. Ask SAVAGE if
            any of those names are unfamiliar.
          </p>
        </div>

        <HashPreview />
        <RelatedPages slugs={["logins"]} />
        {prev ? (
          <nav
            aria-label="Previous page"
            className="mt-14 border-t border-gold/20 pt-8"
          >
            <Link href={prev.href} className="group block max-w-xs">
              <p className="text-sm font-semibold text-ash">Previous</p>
              <p className="mt-1 font-[var(--font-display)] text-2xl leading-tight group-hover:text-gold-deep">
                {prev.title}
              </p>
              <p className="mt-1 text-sm leading-snug text-ash">{prev.blurb}</p>
            </Link>
          </nav>
        ) : null}
      </article>
    </GuideShell>
  );
}
