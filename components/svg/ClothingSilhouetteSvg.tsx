"use client";

import { motion } from "framer-motion";

interface SvgProps {
  className?: string;
  animate?: boolean;
}

export function ClothingSilhouetteSvg({ className = "w-24 h-24", animate = true }: SvgProps) {
  return (
    <motion.svg
      viewBox="0 0 120 140"
      fill="none"
      className={className}
      initial={animate ? { opacity: 0.7, y: 0 } : undefined}
      animate={animate ? { y: [0, -5, 0] } : undefined}
      transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <path
        d="M60 14C60 10.6863 62.6863 8 66 8C69.3137 8 72 10.6863 72 14C72 16.5 70.3 18.4 67.5 19.3C63.5 20.5 60 22.8 60 27V31"
        stroke="#B08D57"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M42 33L60 44L78 33L99 44L109 79L94 84L86 58L88 124H32L34 58L26 84L11 79L21 44L42 33Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M42 33L52 62L60 44L68 62L78 33" stroke="#B08D57" strokeWidth="1.4" />
      <line x1="60" y1="44" x2="60" y2="124" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <circle cx="56" cy="76" r="1.8" fill="#B08D57" />
      <circle cx="56" cy="92" r="1.8" fill="#B08D57" />
    </motion.svg>
  );
}
