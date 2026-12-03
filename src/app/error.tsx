"use client";

import Link from "next/link";

/** Shown when a page fails to render. "Try again" re-renders the page without a full reload. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="wrap py-32 text-center">
      <h1 className="text-3xl font-semibold">Something went wrong on this page</h1>
      <p className="mt-3 text-ink-2">Try again, or head back home.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button className="rounded-full bg-ink px-6 py-3 text-paper" onClick={reset}>
          Try again
        </button>
        <Link className="rounded-full border border-line px-6 py-3" href="/">
          Back home
        </Link>
      </div>
    </section>
  );
}
