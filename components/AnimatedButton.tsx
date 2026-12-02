"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnimatedButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: "primary" | "secondary" | "outline" | "ivory" | "ghost" | "underline";
  size?: "sm" | "md" | "lg";
  showArrow?: boolean;
  cursorLabel?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  fullWidth?: boolean;
  ariaLabel?: string;
}

export function AnimatedButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  showArrow = true,
  cursorLabel = "SHOP",
  className,
  type = "button",
  disabled = false,
  fullWidth = false,
  ariaLabel,
}: AnimatedButtonProps) {
  const sizeClasses = {
    sm: "px-5 py-2.5 text-[11px] tracking-[0.2em]",
    md: "px-7 py-3.5 text-xs tracking-[0.22em]",
    lg: "px-9 py-4 text-xs tracking-[0.25em]",
  }[size];

  const variantClasses = {
    primary:
      "bg-[#111111] text-[#F7F4EE] border border-[#111111] hover:bg-[#2A2927] hover:border-[#2A2927]",
    secondary:
      "bg-[#B08D57] text-[#FFFFFF] border border-[#B08D57] hover:bg-[#9C7A46] hover:border-[#9C7A46]",
    outline:
      "bg-transparent text-[#111111] border border-[#111111]/40 hover:border-[#111111] hover:bg-[#111111] hover:text-[#F7F4EE]",
    ivory:
      "bg-[#F7F4EE] text-[#111111] border border-[#F7F4EE] hover:bg-[#FFFFFF]",
    ghost:
      "bg-transparent text-[#F7F4EE] border border-[#F7F4EE]/50 hover:border-[#F7F4EE] hover:bg-[#F7F4EE] hover:text-[#111111]",
    underline:
      "bg-transparent text-[#111111] px-0 py-1.5 border-b border-[#111111]/25 hover:border-[#B08D57]",
  }[variant];

  const innerContent = (
    <span className="relative z-10 inline-flex items-center justify-center gap-3 uppercase font-medium">
      <span>{children}</span>
      {showArrow && (
        <motion.span
          className="inline-flex items-center transition-transform duration-300 group-hover:translate-x-1.5"
          aria-hidden="true"
        >
          <ArrowRight className="w-3.5 h-3.5 stroke-[1.6]" />
        </motion.span>
      )}
      {variant !== "underline" && (
        <span
          className="pointer-events-none absolute -bottom-1 left-0 h-[1px] w-0 bg-[#B08D57] transition-all duration-300 group-hover:w-full"
          aria-hidden="true"
        />
      )}
    </span>
  );

  const sharedClasses = cn(
    "group relative inline-flex items-center justify-center uppercase transition-colors duration-300 select-none overflow-hidden",
    variant !== "underline" && sizeClasses,
    variantClasses,
    fullWidth && "w-full",
    disabled && "opacity-50 pointer-events-none",
    className
  );

  if (href) {
    return (
      <Link
        href={href}
        data-cursor={cursorLabel}
        aria-label={ariaLabel}
        className={sharedClasses}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      data-cursor={cursorLabel}
      aria-label={ariaLabel}
      className={sharedClasses}
    >
      {innerContent}
    </button>
  );
}
