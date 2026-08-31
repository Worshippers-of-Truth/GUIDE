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
      className="h-12 w-full border border-gold bg-gold font-[var(--font-display)] text-xs uppercase tracking-[0.18em] text-[#faf9f6] transition-transform active:scale-[0.98] disabled:opacity-70 sm:tracking-[0.24em]"
    >
      {pending ? "Opening…" : "Open the door"}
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
            <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.22em] text-gold sm:tracking-[0.32em]">
              WOT TEAM
            </p>
            <p className="mt-5 font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-ash sm:tracking-[0.28em]">
              This guide is held
            </p>
            <h1 className="mt-4 font-[var(--font-display)] text-[2.15rem] font-semibold tracking-tight text-balance sm:text-5xl">
              The house book
            </h1>
            <p className="mx-auto mt-5 max-w-sm font-serif text-base italic leading-relaxed text-ash text-pretty sm:text-lg">
              Enter the word you were given. The pages open for you — not for
              the street.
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
              className="h-12 w-full min-w-0 border border-gold/40 bg-background/70 px-4 font-serif text-base text-foreground outline-none placeholder:text-ash/70 focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/30"
              placeholder="The word"
            />
            {error ? (
              <p
                className="font-serif text-sm text-[#9a3b2f] text-pretty"
                role="alert"
              >
                {error}
              </p>
            ) : null}
            <OpenDoorButton />
          </form>
        </div>
      </div>
    </section>
  );
}
