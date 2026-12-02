"use client";

import { motion } from "framer-motion";

interface SvgProps {
  className?: string;
  animate?: boolean;
}

export function BagSvg({ className = "w-10 h-10", animate = true }: SvgProps) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      animate={animate ? { y: [0, -3, 0] } : undefined}
      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <path
        d="M22 22V17C22 11.4772 26.4772 7 32 7C37.5228 7 42 11.4772 42 17V22"
        stroke="#B08D57"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M14 22H50L53 55H11L14 22Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <line x1="20" y1="30" x2="44" y2="30" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <circle cx="32" cy="40" r="3" stroke="#B08D57" strokeWidth="1.3" />
    </motion.svg>
  );
}
