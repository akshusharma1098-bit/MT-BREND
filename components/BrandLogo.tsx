"use client";

import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  className,
}: BrandLogoProps) {
  const heightClass = {
    sm: "h-10 sm:h-11",
    md: "h-11 sm:h-12",
    lg: "h-20 sm:h-24",
    xl: "h-28 sm:h-36",
  }[size];

  const paddingClass =
    variant === "light"
      ? size === "sm" || size === "md"
        ? "bg-[#F8F2E7] px-2.5 py-1 border border-[#B8893D]/55 shadow-md"
        : "bg-[#F8F2E7] px-5 py-3 border border-[#B8893D]/60 shadow-2xl"
      : "";

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center select-none",
        paddingClass,
        className
      )}
    >
      <img
        src="/images/mt-brend-logo.jpg"
        alt="MT BREND — Wear Your Identity"
        className={cn(
          "w-auto object-contain",
          heightClass,
          variant === "dark" && "mix-blend-multiply"
        )}
      />
    </span>
  );
}
