"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * The studio's M mark, fixed in the top-left corner of every page so visitors
 * can always get back to the homepage. White with `mix-blend-mode: difference`
 * (like the cursor), so it shows as white over dark areas and black over light.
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
