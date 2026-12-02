"use client";

import { motion } from "framer-motion";

interface SvgProps {
  className?: string;
}

export function JewellerySvg({ className = "w-10 h-10" }: SvgProps) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      whileHover={{ scale: 1.07, rotate: 4 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      aria-hidden="true"
    >
      {/* Faceted gemstone crown */}
      <path
        d="M24 12H40L47 20L32 30L17 20L24 12Z"
        stroke="#7B466A"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M17 20H47" stroke="#7B466A" strokeWidth="1.2" opacity="0.7" />
      <path d="M24 12L28 20L32 30L36 20L40 12" stroke="#7B466A" strokeWidth="1.1" opacity="0.65" />
      {/* Sculpted ring band */}
      <circle cx="32" cy="41" r="14" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="32" cy="41" r="10.5" stroke="currentColor" strokeWidth="1" opacity="0.45" />
    </motion.svg>
  );
}
