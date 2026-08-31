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
      className="h-11 border border-gold bg-gold px-5 font-[var(--font-display)] text-xs uppercase tracking-[0.18em] text-[#faf9f6] disabled:opacity-70"
    >
      {pending ? "Hashing…" : "Make a hash"}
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
    <section className="mt-12 border border-gold/25 px-5 py-6">
      <h2 className="font-[var(--font-display)] text-2xl">
        Optional: make a hash
      </h2>
      <p className="mt-3 font-serif text-base leading-relaxed text-ash">
        Type a word. This page shows the scrypt hash once so you can paste{" "}
        <code className="text-gold">GUIDE_PASSWORD_HASH</code> on Vercel. It
        does not save the word on this site.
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
          className="h-11 flex-1 border border-gold/40 bg-background/70 px-3 font-serif outline-none focus-visible:border-gold"
          placeholder="A new word"
        />
        <HashButton />
      </form>
      {error ? (
        <p className="mt-3 font-serif text-sm text-[#9a3b2f]" role="alert">
          {error}
        </p>
      ) : null}
      {hash ? (
        <p className="mt-4 break-all font-mono text-xs leading-relaxed text-foreground">
          {hash}
        </p>
      ) : null}
    </section>
  );
}
