"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/BrandLogo";

interface LoadingScreenProps {
  onComplete?: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("mtbrend_intro_seen");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (alreadyShown || reduced) {
      const t = setTimeout(() => {
        setProgress(100);
        setVisible(false);
        onCompleteRef.current?.();
      }, 0);
      return () => clearTimeout(t);
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 20 + 12;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        sessionStorage.setItem("mtbrend_intro_seen", "1");
        setTimeout(() => {
          setVisible(false);
          onCompleteRef.current?.();
        }, 260);
      } else {
        setProgress(Math.round(current));
      }
    }, 90);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mt-loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-4%" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#111111] text-[#F8F2E7] px-6"
          aria-label="Loading MT BREND"
          role="status"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col items-center text-center"
          >
            <BrandLogo variant="light" size="xl" />
            <span className="mt-4 text-[10px] tracking-[0.42em] uppercase text-[#D8B56A]">
              Wear Your Identity
            </span>
          </motion.div>

          <div className="mt-10 w-56 sm:w-72">
            <div className="h-[1px] w-full bg-[#F8F2E7]/15 overflow-hidden">
              <motion.div
                className="h-full bg-[#B8893D]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.15, ease: "easeOut" }}
              />
            </div>
            <div className="mt-3 flex justify-between text-[10px] tracking-[0.25em] text-[#EFE4D0]/70 uppercase">
              <span>2026 Showroom</span>
              <span>{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
