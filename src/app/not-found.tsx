import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-32 text-center">
      <h1 className="text-3xl font-semibold">We could not find that page</h1>
      <p className="mt-3 text-ink-2">The link may be old, or it has a typo.</p>
      <Link className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 text-paper" href="/">
        Back home
      </Link>
    </section>
  );
}
