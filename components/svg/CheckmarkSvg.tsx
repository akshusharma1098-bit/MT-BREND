"use client";

import { motion } from "framer-motion";

export function CheckmarkSvg({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      <motion.circle
        cx="36"
        cy="36"
        r="32"
        stroke="#B08D57"
        strokeWidth="1.5"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      />
      <motion.path
        d="M22 36.5L31.5 46L50 26.5"
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
      />
    </svg>
  );
}
