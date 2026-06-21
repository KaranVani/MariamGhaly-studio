"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./Reveal";
import type { GalleryItem } from "@/lib/projects";

const ease = [0.16, 1, 0.3, 1] as const;

export default function ProjectGallery({
  items,
  title,
  nextSlug,
}: {
  items: GalleryItem[];
  title: string;
  nextSlug: string;
}) {
  const router = useRouter();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const isLast = openIndex === items.length - 1;

  const goPrev = useCallback(() => {
    setOpenIndex((i) => (i !== null && i > 0 ? i - 1 : i));
  }, []);

  const goNext = useCallback(() => {
    setOpenIndex((i) => {
      if (i === null) return i;
      if (i < items.length - 1) return i + 1;
      router.push(`/work/${nextSlug}`);
      return i;
    });
  }, [items.length, nextSlug, router]);

  useEffect(() => {
    if (openIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    const id = requestAnimationFrame(() => {
      document
        .getElementById(`gallery-item-${openIndex}`)
        ?.scrollIntoView({ block: "start" });
    });
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      cancelAnimationFrame(id);
    };
  }, [openIndex, close, goPrev, goNext]);

  if (!items.length) return null;

  return (
    <section className="border-t border-line/60 px-6 py-20 md:px-10 md:py-32">
      <h2 className="display mb-10 text-3xl md:mb-16 md:text-5xl">Project gallery</h2>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
        {items.map((item, i) => (
          <Reveal key={item.src} delay={(i % 5) * 0.05}>
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              data-cursor="View"
              className="group relative block aspect-square w-full overflow-hidden bg-bone-dark"
            >
              {item.type === "video" ? (
                <video
                  src={item.src}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              ) : (
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              )}
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[200] flex flex-col bg-ink/97 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            onClick={close}
          >
            <div className="flex items-center justify-between px-6 py-5 text-bone md:px-10 md:py-7">
              <span className="label">
                {title} · {openIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={close}
                data-cursor="Close"
                className="label"
                aria-label="Close gallery"
              >
                Close
              </button>
            </div>

            {openIndex > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                data-cursor="Prev"
                aria-label="Previous image"
                className="label fixed left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-bone/70 transition-colors hover:text-bone md:left-8"
              >
                <span aria-hidden className="text-2xl">←</span>
              </button>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              data-cursor={isLast ? "Next" : undefined}
              aria-label={isLast ? "Go to next project" : "Next image"}
              className="label fixed right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-bone/70 transition-colors hover:text-bone md:right-8"
            >
              <span aria-hidden className="text-2xl">→</span>
            </button>

            <div
              className="flex-1 overflow-y-auto px-6 pb-16 md:px-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto flex max-w-4xl flex-col gap-6 md:gap-10">
                {items.map((item, i) => (
                  <div
                    key={item.src}
                    id={`gallery-item-${i}`}
                    className="relative w-full overflow-hidden bg-ink-soft/10"
                    style={{ scrollMarginTop: "6rem" }}
                  >
                    {item.type === "video" ? (
                      <video
                        src={item.src}
                        controls
                        playsInline
                        className="h-auto w-full"
                      />
                    ) : (
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={1600}
                        height={1067}
                        sizes="(max-width: 768px) 100vw, 800px"
                        className="h-auto w-full object-contain"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
