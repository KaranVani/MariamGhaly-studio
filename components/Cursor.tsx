"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, AnimatePresence } from "framer-motion";

/**
 * Custom cursor for mouse and trackpad users.
 *
 * - It sits exactly on the pointer (no easing), so it never trails behind.
 * - It is white with `mix-blend-mode: difference`, so it inverts whatever is
 *   under it: white over black, black over white, and the opposite colour
 *   over images and colour fields.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const last = useRef<{ hovering: boolean; label: string | null }>({ hovering: false, label: null });

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.body.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      // Only re-render when the hover state actually changes.
      const target = (e.target as Element | null)?.closest?.("a, button, [role='button'], label, [data-cursor]");
      const nextHover = !!target;
      const nextLabel = target?.getAttribute("data-cursor") ?? null;
      if (nextHover !== last.current.hovering || nextLabel !== last.current.label) {
        last.current = { hovering: nextHover, label: nextLabel };
        setHovering(nextHover);
        setLabel(nextLabel);
      }
    };
    // Hide when the pointer leaves the window or moves into an embedded frame
    // (the 3D walkthrough shows its own cursor).
    const out = (e: PointerEvent) => {
      if (!e.relatedTarget || (e.relatedTarget as Element).tagName === "IFRAME") setVisible(false);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", out);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", out);
      document.body.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = label ? 84 : hovering ? 44 : 12;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[250] flex items-center justify-center"
      style={{ x, y, translateX: "-50%", translateY: "-50%", mixBlendMode: "difference" }}
    >
      <motion.div
        className="flex items-center justify-center rounded-full bg-white text-black"
        initial={false}
        animate={{ width: size, height: size, opacity: visible ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
      >
        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="label text-[0.6rem] tracking-[0.15em]"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
