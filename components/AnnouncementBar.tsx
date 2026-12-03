"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const MESSAGES = [
  "FREE INSURED SHIPPING ON ORDERS ABOVE ₹2,999",
  "MT BREND 2026 ATELIER COLLECTION — NOW LIVE",
  "COMPLIMENTARY 14-DAY DOORSTEP EXCHANGES",
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      role="region"
      aria-label="Promotions"
      className="relative z-50 h-8 w-full bg-[#111111] text-[#F8F2E7] border-b border-[#B8893D]/25 flex items-center justify-center overflow-hidden px-4"
    >
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex items-center gap-2.5 text-[9.5px] sm:text-[10px] tracking-[0.26em] uppercase font-light whitespace-nowrap"
        >
          <span className="h-1 w-1 rotate-45 bg-[#B8893D] shrink-0" aria-hidden="true" />
          <span>{MESSAGES[index]}</span>
          <span className="h-1 w-1 rotate-45 bg-[#B8893D] shrink-0" aria-hidden="true" />
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
