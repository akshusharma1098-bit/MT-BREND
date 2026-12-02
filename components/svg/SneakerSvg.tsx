"use client";

import { motion } from "framer-motion";

interface SvgProps {
  className?: string;
}

export function SneakerSvg({ className = "w-10 h-10" }: SvgProps) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      whileHover={{ x: 2 }}
      transition={{ duration: 0.25 }}
      aria-hidden="true"
    >
      <path
        d="M8 42L10 27C15 27 20 22 24 19L33 27C41 31 49 32 56 37V44H8V42Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M8 44H56V48H8V44Z" stroke="#B08D57" strokeWidth="1.4" />
      <path d="M27 23L31 27M31 26L35 30M35 29L39 33" stroke="#B08D57" strokeWidth="1.3" strokeLinecap="round" />
    </motion.svg>
  );
}
