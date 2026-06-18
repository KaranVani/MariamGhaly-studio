"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Preloader() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("mg-preloaded")) {
      setDone(true);
      return;
    }
    document.body.style.overflow = "hidden";

    let raf = 0;
    const start = performance.now();
    const duration = 1900;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          sessionStorage.setItem("mg-preloaded", "1");
          document.body.style.overflow = "";
          setDone(true);
        }, 350);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col justify-between bg-ink px-6 py-8 text-bone md:px-10 md:py-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease }}
        >
          <motion.span
            className="label text-bone/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Mariam Ghaly — Architecture
          </motion.span>

          <div className="flex items-end justify-between">
            <motion.span
              className="display text-[16vw] leading-none md:text-[10vw]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8, ease }}
            >
              {count.toString().padStart(3, "0")}
            </motion.span>
            <span className="label mb-2 text-bone/50">Loading</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
