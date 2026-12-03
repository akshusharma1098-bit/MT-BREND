"use client";

import { motion } from "framer-motion";

interface SvgProps {
  className?: string;
  animate?: boolean;
}

export function HangerSvg({ className = "w-10 h-10", animate = true }: SvgProps) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      animate={
        animate
          ? { rotate: [-2.5, 2.5, -2.5] }
          : undefined
      }
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "32px 10px" }}
      aria-hidden="true"
    >
      <path
        d="M32 10C32 6.68629 34.6863 4 38 4C41.3137 4 44 6.68629 44 10C44 12.6 42.3 14.8 39.8 15.6C35.8 16.9 32 19.2 32 23V25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M32 25L56.5 40.2C58.2 41.2 57.5 44 55.4 44H8.6C6.5 44 5.8 41.2 7.5 40.2L32 25Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <line x1="16" y1="49" x2="48" y2="49" stroke="#B8893D" strokeWidth="1.3" strokeLinecap="round" />
    </motion.svg>
  );
}
