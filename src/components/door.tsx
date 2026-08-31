"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { ScripturalCorners } from "@/components/corners";
import { unlockGuide } from "@/lib/hold/actions";

function OpenDoorButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="h-12 w-full border border-gold bg-gold text-sm font-semibold tracking-wide text-[#fbf8f0] transition-transform active:scale-[0.98] disabled:opacity-70"
    >
      {pending ? "Opening…" : "Open the guide"}
    </button>
  );
}

export function GuideDoor() {
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(formData: FormData) {
    setError(null);
    const result = await unlockGuide(formData);
    if (result?.error) setError(result.error);
  }

  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-x-clip px-4 py-12 sm:px-6 sm:py-24">
      <div
        className="gold-bloom pointer-events-none absolute inset-0"
        aria-hidden
      />
      <div className="grain pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto w-full min-w-0 max-w-lg">
        <div className="relative px-4 py-10 sm:px-10 sm:py-14">
          <ScripturalCorners />

          <div className="relative text-center">
            <p className="font-[var(--font-display)] text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">
              WOT TEAM
            </p>
            <h1 className="mt-4 font-[var(--font-display)] text-[2.15rem] font-semibold tracking-tight text-balance sm:text-5xl">
              The house book
            </h1>
            <p className="mx-auto mt-4 max-w-sm text-lg leading-relaxed text-ash text-pretty">
              This is the team handbook. It is not the shop. Enter the word you
              were given.
            </p>
          </div>

          <form
            action={onSubmit}
            className="relative mx-auto mt-8 flex w-full min-w-0 max-w-sm flex-col gap-4 sm:mt-10"
          >
            <label className="sr-only" htmlFor="guide-password">
              Guide password
            </label>
            <input
              id="guide-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="guide-search h-12"
              placeholder="The word"
            />
            {error ? (
              <p
                className="text-sm leading-relaxed text-[#9a3b2f] text-pretty"
                role="alert"
              >
                {error}
              </p>
            ) : null}
            <OpenDoorButton />
          </form>
          <p className="relative mx-auto mt-6 max-w-sm text-center text-sm leading-relaxed text-ash">
            Forgot the word? Ask SAVAGE in the WOT iMessage group.
          </p>
        </div>
      </div>
    </section>
  );
}
