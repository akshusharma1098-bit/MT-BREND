"use client";

import { motion } from "framer-motion";

interface SvgProps {
  className?: string;
}

export function DeliveryBoxSvg({ className = "w-10 h-10" }: SvgProps) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      whileHover={{ x: 4, y: -2 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      aria-hidden="true"
    >
      <path
        d="M32 9L54 20V44L32 55L10 44V20L32 9Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M10 20L32 31L54 20" stroke="currentColor" strokeWidth="1.4" />
      <path d="M32 31V55" stroke="currentColor" strokeWidth="1.4" />
      <path d="M21 14.5L43 25.5" stroke="#B8893D" strokeWidth="1.5" strokeLinecap="round" />
    </motion.svg>
  );
}
