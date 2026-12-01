"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type RGB = [number, number, number];

const parseColor = (value: string): { rgb: RGB; alpha: number } | null => {
  const m = value.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?/);
  if (!m) return null;
  return { rgb: [Number(m[1]), Number(m[2]), Number(m[3])], alpha: m[4] === undefined ? 1 : Number(m[4]) };
};

const luminance = ([r, g, b]: RGB) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

/** True for overlays that sit above the page (loading screen, cursor, lightboxes). */
const inFixedLayer = (el: Element) => {
  for (let node: Element | null = el; node && node !== document.body; node = node.parentElement) {
    if (getComputedStyle(node).position === "fixed") return true;
  }
  return false;
};

/** First solid background colour at or above `el`. */
const backgroundOf = (el: Element | null): RGB | null => {
  for (let node = el; node && node !== document.documentElement; node = node.parentElement) {
    const c = parseColor(getComputedStyle(node).backgroundColor);
    if (c && c.alpha > 0.5) return c.rgb;
  }
  return null;
};

/**
 * Drives the sticky page header (`header.site-header`, styled in globals.css):
 * - takes on the colour of whatever section is under it, at 85% opacity, with
 *   light text over dark sections (hero, quote, closing call to action) and
 *   dark text over light ones;
 * - shows a hairline once the page has scrolled 24px;
 * - slides away while scrolling down and comes back on scrolling up.
 */
export default function HeaderController() {
  const pathname = usePathname();

  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header.site-header");
    if (!header) return;
    const root = header.parentElement;
    const rootBg = backgroundOf(root) ?? [236, 233, 226];
    const rootFg = parseColor(root ? getComputedStyle(root).color : "")?.rgb ?? [22, 21, 15];
    const rootIsDark = luminance(rootBg) < 0.45;
    // Text colours: the page's own ink where it fits, otherwise the studio's ink and bone.
    const darkInk = rootIsDark ? "#16150f" : `rgb(${rootFg.join(",")})`;
    const lightInk = rootIsDark ? `rgb(${rootFg.join(",")})` : "#f3ede6";

    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const h = header.offsetHeight;

      // Colour: sample the content beneath the middle of the header.
      const under = document
        .elementsFromPoint(window.innerWidth / 2, Math.min(h / 2, window.innerHeight - 1))
        .find((el) => !header.contains(el) && el !== header && !inFixedLayer(el));
      const bg = backgroundOf(under ?? root) ?? rootBg;
      const dark = luminance(bg) < 0.45;
      header.style.setProperty("--hdr-base", `rgb(${bg.join(",")})`);
      header.style.setProperty("--hdr-fg", dark ? lightInk : darkInk);
      header.dataset.tone = dark ? "dark" : "light";

      header.toggleAttribute("data-scrolled", y > 24);

      // Hide on the way down, show on the way up (always shown near the top).
      if (y <= h) header.removeAttribute("data-hidden");
      else if (y > lastY + 2 && !header.contains(document.activeElement)) header.setAttribute("data-hidden", "");
      else if (y < lastY - 2) header.removeAttribute("data-hidden");
      lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onFocus = () => header.removeAttribute("data-hidden");

    update();
    // Sample again once images and the loading screen have settled.
    const settle = window.setTimeout(onScroll, 1200);
    window.addEventListener("load", onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    header.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.removeEventListener("load", onScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      header.removeEventListener("focusin", onFocus);
    };
  }, [pathname]);

  return null;
}
