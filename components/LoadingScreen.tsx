"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface LoadingScreenProps {
  onComplete?: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("mtbrend_intro_seen");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (alreadyShown || reduced) {
      setProgress(100);
      setVisible(false);
      onComplete?.();
      return;
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 18 + 10;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        sessionStorage.setItem("mtbrend_intro_seen", "1");
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 280);
      } else {
        setProgress(Math.round(current));
      }
    }, 95);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mt-loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-4%" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#111111] text-[#F7F4EE] px-6"
          aria-label="Loading MT BREND"
          role="status"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center"
          >
            <span className="font-serif text-3xl sm:text-5xl tracking-[0.35em] font-light uppercase">
              MT BREND
            </span>
            <span className="mt-3 text-[10px] tracking-[0.4em] uppercase text-[#B7AA98]">
              Wear Your Identity
            </span>
          </motion.div>

          <div className="mt-10 w-56 sm:w-72">
            <div className="h-[1px] w-full bg-[#F7F4EE]/15 overflow-hidden">
              <motion.div
                className="h-full bg-[#B08D57]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.15, ease: "easeOut" }}
              />
            </div>
            <div className="mt-3 flex justify-between text-[10px] tracking-[0.25em] text-[#B7AA98] uppercase">
              <span>Atelier</span>
              <span>{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
