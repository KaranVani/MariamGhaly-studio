"use client";

import { useEffect, useRef } from "react";

/**
 * Custom cursor for mouse and trackpad users.
 *
 * - White with `mix-blend-mode: difference`, so it inverts whatever is under
 *   it: white over dark areas, black over light ones.
 * - Moved straight from the pointer event with a compositor-only transform.
 *   React never re-renders while the mouse moves, so busy pages (filtering
 *   the work grid, loading images) can't make it trail behind.
 */
export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const inner = dot.current;
    const labelEl = text.current;
    if (!el || !inner || !labelEl) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    document.body.classList.add("has-cursor");
    let state = "";

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      el.style.opacity = "1";
      const target = (e.target as Element | null)?.closest?.("a, button, [role='button'], label, select, [data-cursor]");
      const label = target?.getAttribute("data-cursor") ?? "";
      const next = label ? "label" : target ? "hover" : "rest";
      if (next !== state) {
        state = next;
        inner.dataset.state = next;
        labelEl.textContent = label;
      }
    };
    // Hide when the pointer leaves the window or moves into an embedded frame
    // (the 3D walkthrough has its own cursor).
    const out = (e: PointerEvent) => {
      if (!e.relatedTarget || (e.relatedTarget as Element).tagName === "IFRAME") el.style.opacity = "0";
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", out);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", out);
      document.body.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={root} aria-hidden className="site-cursor">
      <div ref={dot} className="site-cursor__dot" data-state="rest">
        <span ref={text} className="label site-cursor__label" />
      </div>
    </div>
  );
}
