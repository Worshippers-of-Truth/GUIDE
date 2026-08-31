import Link from "next/link";
import { GuideShell } from "@/components/guide-shell";
import { HashPreview } from "@/components/hash-preview";
import { getGuideFingerprint, isGuideHoldEnabled } from "@/lib/hold/config";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Password & hold",
};

export default function SettingsPage() {
  const held = isGuideHoldEnabled();
  const hasPassword = Boolean(getGuideFingerprint());

  return (
    <GuideShell current="settings">
      <article className="max-w-xl">
        <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.24em] text-gold">
          This guide
        </p>
        <h1 className="mt-4 font-[var(--font-display)] text-4xl tracking-tight sm:text-5xl">
          Password & hold
        </h1>
        <p className="mt-5 font-serif text-lg leading-relaxed text-ash">
          This door is not the shop dashboard and not the public opening-soon
          page. It only holds{" "}
          <span className="text-foreground">guide.worshippersoftruth.com</span>.
        </p>

        <dl className="mt-10 grid gap-6 border border-gold/25 px-5 py-6">
          <div>
            <dt className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.2em] text-gold">
              Hold
            </dt>
            <dd className="mt-2 font-serif text-xl">
              {held
                ? "Held — a word opens the door"
                : "Open — anyone with the URL can read"}
            </dd>
          </div>
          <div>
            <dt className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.2em] text-gold">
              Password
            </dt>
            <dd className="mt-2 font-serif text-xl">
              {hasPassword
                ? "A word is set (write-only — it is not shown here)"
                : "No word is set yet"}
            </dd>
          </div>
        </dl>

        <h2 className="mt-12 font-[var(--font-display)] text-2xl">
          How the WOT TEAM sets the word
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 font-serif text-base leading-relaxed">
          <li>
            Open the <strong>GUIDE</strong> project on Vercel — not the
            storefront project
            <code className="mx-1 text-gold">truth-seekers</code>.
          </li>
          <li>
            Settings → Environment Variables. Set{" "}
            <code className="text-gold">GUIDE_PASSWORD</code> to the word
            (easiest), or paste a hash into{" "}
            <code className="text-gold">GUIDE_PASSWORD_HASH</code>.
          </li>
          <li>
            Set <code className="text-gold">GUIDE_SECRET</code> to a long random
            string. That signs the 30-day{" "}
            <code className="text-gold">wot-guide</code> cookie.
          </li>
          <li>
            Leave <code className="text-gold">GUIDE_HOLD_ENABLED=1</code> to
            keep the door. Set it to <code className="text-gold">0</code> to
            publish the guide without a password.
          </li>
          <li>Redeploy Production. Do not put the word in GitHub.</li>
        </ol>

        <p className="mt-6 font-serif text-base leading-relaxed text-ash">
          Shop tool passwords (dashboard, Pirate Ship, Printify) stay in the
          private storefront repo — see{" "}
          <Link
            className="text-gold underline underline-offset-4"
            href="/logins"
          >
            Logins
          </Link>
          . Do not paste those words here.
        </p>

        <HashPreview />
      </article>
    </GuideShell>
  );
}
