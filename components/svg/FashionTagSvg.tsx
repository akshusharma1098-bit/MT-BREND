"use client";

import { motion } from "framer-motion";

interface SvgProps {
  className?: string;
}

export function FashionTagSvg({ className = "w-10 h-10" }: SvgProps) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      whileHover={{ rotate: 5 }}
      transition={{ duration: 0.25 }}
      aria-hidden="true"
    >
      <path
        d="M22 10H42V48L32 56L22 48V10Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="18" r="2.5" stroke="#B08D57" strokeWidth="1.4" />
      <line x1="27" y1="28" x2="37" y2="28" stroke="#B08D57" strokeWidth="1.3" />
      <line x1="27" y1="34" x2="37" y2="34" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
      <line x1="27" y1="40" x2="34" y2="40" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
    </motion.svg>
  );
}
