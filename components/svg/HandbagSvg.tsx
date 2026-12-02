"use client";

import { motion } from "framer-motion";

interface SvgProps {
  className?: string;
}

export function HandbagSvg({ className = "w-10 h-10" }: SvgProps) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25 }}
      aria-hidden="true"
    >
      <path
        d="M23 24C23 15.5 27 11 32 11C37 11 41 15.5 41 24"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M12 24H52L55 52H9L12 24Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M11 33H53" stroke="#B08D57" strokeWidth="1.3" />
      <rect x="28" y="30" width="8" height="6" stroke="#B08D57" strokeWidth="1.3" />
    </motion.svg>
  );
}
