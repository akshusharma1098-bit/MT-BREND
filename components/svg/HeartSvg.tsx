"use client";

import { motion } from "framer-motion";

interface HeartSvgProps {
  className?: string;
  filled?: boolean;
  pulse?: boolean;
}

export function HeartSvg({ className = "w-6 h-6", filled = false, pulse = false }: HeartSvgProps) {
  return (
    <motion.svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      animate={pulse ? { scale: [1, 1.12, 1] } : undefined}
      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <path
        d="M16 26.8C16 26.8 5.5 20.1 5.5 12.1C5.5 8.7 8.1 6 11.4 6C13.4 6 15.1 7 16 8.5C16.9 7 18.6 6 20.6 6C23.9 6 26.5 8.7 26.5 12.1C26.5 20.1 16 26.8 16 26.8Z"
        fill={filled ? "#B08D57" : "none"}
        stroke={filled ? "#B08D57" : "currentColor"}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}
