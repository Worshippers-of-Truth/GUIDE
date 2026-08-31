"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { previewGuidePasswordHash } from "@/lib/hold/actions";

function HashButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="h-11 border border-gold bg-gold px-5 text-sm font-semibold text-[#fbf8f0] disabled:opacity-70"
    >
      {pending ? "Working…" : "Make a hash"}
    </button>
  );
}

export function HashPreview() {
  const [hash, setHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(formData: FormData) {
    setError(null);
    setHash(null);
    const result = await previewGuidePasswordHash(formData);
    if (result.error) setError(result.error);
    if (result.hash) setHash(result.hash);
  }

  return (
    <details className="mt-12 border border-gold/25 bg-cream/20 px-5 py-5">
      <summary className="cursor-pointer font-[var(--font-display)] text-xl">
        Advanced: make a hash (usually SAVAGE)
      </summary>
      <p className="mt-3 text-base leading-relaxed text-ash">
        You do not need this for day-to-day work. Type a word only if you were
        asked to paste a hash into Vercel instead of the plain word. This page
        does not save the word.
      </p>
      <form action={onSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="hash-preview">
          New guide password
        </label>
        <input
          id="hash-preview"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          className="guide-search h-11 flex-1"
          placeholder="A new word"
        />
        <HashButton />
      </form>
      {error ? (
        <p className="mt-3 text-sm text-[#9a3b2f]" role="alert">
          {error}
        </p>
      ) : null}
      {hash ? (
        <p className="mt-4 break-all font-mono text-xs leading-relaxed text-foreground">
          {hash}
        </p>
      ) : null}
    </details>
  );
}
