"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import type { Project } from "@/lib/projects";

const ease = [0.16, 1, 0.3, 1] as const;

export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 20, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 150, damping: 20, mass: 0.5 });
  const wrap = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const rect = wrap.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <div ref={wrap} onMouseMove={onMove} className="relative">
      <ul className="border-t border-line/60">
        {projects.map((p, i) => (
          <li key={p.slug} className="border-b border-line/60">
            <Link
              href={`/work/${p.slug}`}
              data-cursor="View"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className="group grid grid-cols-12 items-baseline gap-4 py-6 transition-colors md:py-8"
            >
              <span className="label col-span-2 text-stone md:col-span-1">
                {p.index}
              </span>
              <span className="col-span-7 md:col-span-6">
                <motion.span
                  className="display block text-4xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 md:text-6xl"
                  style={{ opacity: active === null || active === i ? 1 : 0.35 }}
                >
                  {p.title}
                </motion.span>
              </span>
              <span className="label col-span-3 hidden text-ink-soft md:col-span-3 md:block">
                {p.category}
              </span>
              <span className="label col-span-3 text-right text-stone md:col-span-2">
                {p.year}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Floating preview (desktop) */}
      <motion.div
        className="pointer-events-none absolute left-0 top-0 z-20 hidden h-[320px] w-[240px] overflow-hidden md:block"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.45, ease }}
              className="relative h-full w-full"
            >
              <Image
                src={projects[active].cover}
                alt={projects[active].title}
                fill
                sizes="240px"
                className="object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
