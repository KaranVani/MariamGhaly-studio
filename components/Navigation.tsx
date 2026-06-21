"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const links = [
  { href: "/work", label: "Work" },
  { href: "/studio", label: "Studio" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[150] mix-blend-difference">
        <nav className="flex items-center justify-between px-6 py-5 text-bone md:px-10 md:py-7">
          <Link href="/" aria-label="Mariam Ghaly Studio" className="block">
            <Image
              src="/brand/logo.png"
              alt="Mariam Ghaly Studio"
              width={120}
              height={120}
              priority
              className="h-9 w-9 invert md:h-11 md:w-11"
            />
          </Link>

          <ul className="hidden items-center gap-10 md:flex">
            {links.map((l) => {
              const active =
                l.href === "/work"
                  ? pathname.startsWith("/work")
                  : pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="label group relative inline-block py-1"
                  >
                    {l.label}
                    <span
                      className="absolute -bottom-0.5 left-0 h-px bg-bone transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full"
                      style={{ width: active ? "100%" : 0 }}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <button
            onClick={() => setOpen((v) => !v)}
            className="label flex items-center gap-2 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[140] flex flex-col justify-between bg-ink px-6 pb-10 pt-24 text-bone md:hidden"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease }}
          >
            <ul className="flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.6, ease }}
                >
                  <Link
                    href={l.href}
                    className="display block border-b border-line/20 py-5 text-6xl"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="label flex justify-between text-bone/50">
              <span>Cairo</span>
              <span>©{new Date().getFullYear()}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
