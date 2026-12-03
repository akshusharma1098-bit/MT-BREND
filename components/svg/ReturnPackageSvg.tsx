"use client";

import { motion } from "framer-motion";

interface SvgProps {
  className?: string;
}

export function ReturnPackageSvg({ className = "w-10 h-10" }: SvgProps) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      whileHover={{ rotate: -6 }}
      transition={{ duration: 0.3 }}
      aria-hidden="true"
    >
      <rect x="14" y="21" width="36" height="30" stroke="currentColor" strokeWidth="1.4" />
      <path d="M14 21L21 12H43L50 21" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path
        d="M23 36C23 31.5817 26.5817 28 31 28H39"
        stroke="#B8893D"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M35 24L39.5 28L35 32"
        stroke="#B8893D"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M41 36C41 40.4183 37.4183 44 33 44H25" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
    </motion.svg>
  );
}
