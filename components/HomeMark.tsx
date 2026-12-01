"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * The studio's M mark, linking home, at the left of every page header (the
 * header itself is sticky; see HeaderController). White with
 * `mix-blend-mode: difference`, so it reads against light and dark headers.
 */
export default function HomeMark() {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      className="home-mark"
      aria-label="Mariam Ghaly Studio, home"
      onClick={(e) => {
        // Already home: glide back to the top instead of doing nothing.
        if (pathname === "/") {
          e.preventDefault();
          window.history.replaceState(null, "", "/");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
    >
      <img src="/brand/m-mark.png" alt="" width={480} height={365} />
    </Link>
  );
}
