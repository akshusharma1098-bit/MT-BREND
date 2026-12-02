"use client";

import { motion } from "framer-motion";

interface SvgProps {
  className?: string;
}

export function ShieldPaymentSvg({ className = "w-10 h-10" }: SvgProps) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      whileHover={{ scale: 1.06 }}
      transition={{ duration: 0.25 }}
      aria-hidden="true"
    >
      <path
        d="M32 8L51 15V31C51 43.2 42.9 51.6 32 56C21.1 51.6 13 43.2 13 31V15L32 8Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M24 32L29.5 37.5L41 25"
        stroke="#B08D57"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}
