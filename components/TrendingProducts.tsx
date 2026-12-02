"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export function TrendingProducts() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const trending = PRODUCTS.filter((p) => p.bestseller || p.featured).slice(0, 8);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.72, 420);
    el.scrollBy({
      left: dir === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      aria-label="Trending Products"
      className="bg-[#F7F4EE] text-[#111111] py-20 sm:py-28 border-b border-[#111111]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#B08D57] mb-3">
              MOST REQUESTED
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-[0.06em] uppercase">
              TRENDING NOW
            </h2>
          </motion.div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Previous trending products"
              className="flex h-11 w-11 items-center justify-center border border-[#111111]/20 hover:border-[#111111] hover:bg-[#111111] hover:text-[#F7F4EE] transition-colors"
            >
              <ArrowLeft className="h-4 w-4 stroke-[1.4]" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Next trending products"
              className="flex h-11 w-11 items-center justify-center border border-[#111111]/20 hover:border-[#111111] hover:bg-[#111111] hover:text-[#F7F4EE] transition-colors"
            >
              <ArrowRight className="h-4 w-4 stroke-[1.4]" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="no-scrollbar flex gap-5 sm:gap-7 overflow-x-auto px-5 sm:px-8 lg:px-12 snap-x snap-mandatory cursor-grab active:cursor-grabbing"
      >
        {trending.map((product, index) => (
          <div
            key={product.id}
            className="snap-start shrink-0 w-[68vw] sm:w-[42vw] md:w-[30vw] lg:w-[23vw]"
          >
            <ProductCard product={product} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}
