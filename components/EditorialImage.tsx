"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className,
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EAE3D5] via-[#DFD6C5] to-[#CFC3AD] p-6 text-center",
          className
        )}
        role="img"
        aria-label={alt}
      >
        <div className="border border-[#111111]/15 px-5 py-4">
          <p className="font-serif text-sm tracking-[0.28em] uppercase text-[#111111]">
            MT BREND
          </p>
          <p className="mt-1 text-[10px] tracking-[0.2em] uppercase text-[#5C5852]">
            {alt}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      onError={() => setFailed(true)}
      className={cn("h-full w-full object-cover select-none", className)}
    />
  );
}
