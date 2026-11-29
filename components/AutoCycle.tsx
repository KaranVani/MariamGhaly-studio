"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const STEP_MS = 1800;

/**
 * Plays through tab groups on their own so visitors glimpse every option as
 * they scroll past: the stops on YouTube, the Spider-Man mural views, the GEM
 * tabs, the Yousra plan stages and so on.
 *
 * It looks for any `[role="group"]` holding two or more `aria-pressed` buttons,
 * advances only while the group is on screen, and stops for good on that group
 * the first time the visitor clicks, taps or uses the keyboard inside it.
 * Add `data-autocycle="off"` to a group to leave it alone.
 */
export default function AutoCycle() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cleanups: Array<() => void> = [];
    // Wait a beat so the page has rendered its groups.
    const start = window.setTimeout(() => {
      const groups = Array.from(document.querySelectorAll<HTMLElement>('[role="group"]')).filter(
        (g) => g.dataset.autocycle !== "off" && g.querySelectorAll("button[aria-pressed]").length > 1
      );

      groups.forEach((group) => {
        let visible = false;
        let stopped = false;
        let timer = 0;

        const stop = (e: Event) => {
          if (!e.isTrusted) return;
          stopped = true;
          window.clearInterval(timer);
        };
        const tick = () => {
          if (stopped || !visible || document.hidden) return;
          const buttons = Array.from(group.querySelectorAll<HTMLButtonElement>("button[aria-pressed]"));
          const current = buttons.findIndex((b) => b.getAttribute("aria-pressed") === "true");
          buttons[(current + 1) % buttons.length]?.click();
        };

        const io = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
          },
          { threshold: 0.6 }
        );
        io.observe(group);
        timer = window.setInterval(tick, STEP_MS);
        group.addEventListener("pointerdown", stop);
        group.addEventListener("keydown", stop);

        cleanups.push(() => {
          io.disconnect();
          window.clearInterval(timer);
          group.removeEventListener("pointerdown", stop);
          group.removeEventListener("keydown", stop);
        });
      });
    }, 600);

    return () => {
      window.clearTimeout(start);
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}
