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
      "bg-[#111111] text-[#F8F2E7] border border-[#111111] hover:bg-[#B8893D] hover:border-[#B8893D] hover:text-[#111111]",
    secondary:
      "bg-[#B8893D] text-[#111111] border border-[#B8893D] hover:bg-[#D8B56A] hover:border-[#D8B56A]",
    outline:
      "bg-transparent text-[#111111] border border-[#111111]/40 hover:border-[#B8893D] hover:bg-[#111111] hover:text-[#F8F2E7]",
    ivory:
      "bg-[#F8F2E7] text-[#111111] border border-[#F8F2E7] hover:bg-[#D8B56A] hover:border-[#D8B56A]",
    ghost:
      "bg-transparent text-[#F8F2E7] border border-[#F8F2E7]/45 hover:border-[#D8B56A] hover:bg-[#B8893D] hover:text-[#111111]",
    underline:
      "bg-transparent text-[#111111] px-0 py-1.5 border-b border-[#111111]/30 hover:border-[#B8893D] hover:text-[#8D642C]",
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
          className="pointer-events-none absolute -bottom-1 left-0 h-[1px] w-0 bg-[#D8B56A] transition-all duration-300 group-hover:w-full"
          aria-hidden="true"
        />
      )}
    </span>
  );

  const sharedClasses = cn(
    "group relative inline-flex items-center justify-center uppercase transition-all duration-300 select-none overflow-hidden hover:-translate-y-0.5",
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
