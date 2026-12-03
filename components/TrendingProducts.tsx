"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export function TrendingProducts() {
  const stripRef = useRef<HTMLDivElement>(null);
  const trending = PRODUCTS.filter((p) => p.bestseller || p.featured).slice(0, 8);

  const scroll = (dir: "left" | "right") => {
    const el = stripRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.65, 380);
    el.scrollBy({
      left: dir === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      aria-label="Trending Now Strip"
      className="bg-[#EFE4D0]/55 text-[#111111] py-20 sm:py-24 border-b border-[#111111]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-[10px] tracking-[0.34em] uppercase text-[#8D642C] mb-2">
            IN ROTATION
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-[0.06em] uppercase">
            TRENDING NOW
          </h2>
        </motion.div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Previous trending items"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/20 hover:border-[#B8893D] hover:bg-[#111111] hover:text-[#F8F2E7] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 stroke-[1.4]" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Next trending items"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/20 hover:border-[#B8893D] hover:bg-[#111111] hover:text-[#F8F2E7] transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5 stroke-[1.4]" />
          </button>
        </div>
      </div>

      {/* Compact Horizontal Strip */}
      <div
        ref={stripRef}
        className="no-scrollbar flex gap-4 sm:gap-6 overflow-x-auto px-5 sm:px-8 lg:px-12 snap-x snap-mandatory cursor-grab active:cursor-grabbing"
      >
        {trending.map((product, index) => (
          <div
            key={product.id}
            className="snap-start shrink-0 w-[56vw] sm:w-[32vw] md:w-[23vw] lg:w-[18vw]"
          >
            <ProductCard product={product} index={index} compact />
          </div>
        ))}
      </div>
    </section>
  );
}
