import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <p className="label text-stone">Error 404</p>
      <h1 className="display mt-6 text-[24vw] leading-none md:text-[14vw]">
        Lost
      </h1>
      <p className="mt-6 max-w-sm text-ink-soft">
        This page has drifted off the plan. Let&rsquo;s get you back to solid
        ground.
      </p>
      <Link
        href="/"
        className="label mt-10 border-b border-ink pb-1"
        data-cursor="Home"
      >
        Return home
      </Link>
    </main>
  );
}
