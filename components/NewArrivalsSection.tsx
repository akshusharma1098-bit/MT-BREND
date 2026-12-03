"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { AnimatedButton } from "@/components/AnimatedButton";

export function NewArrivalsSection() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const newArrivals = PRODUCTS.filter((p) => p.newArrival).slice(0, 8);

  const scrollRunway = (dir: "left" | "right") => {
    const el = runwayRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.68, 520);
    el.scrollBy({
      left: dir === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      aria-label="New Arrivals Runway"
      className="bg-[#F8F2E7] text-[#111111] py-24 sm:py-32 border-b border-[#111111]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 mb-12 sm:mb-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[11px] tracking-[0.34em] uppercase text-[#B8893D] mb-3">
              SEASONAL RUNWAY
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[0.04em] uppercase">
              NEW ARRIVALS
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#25221E]/75">
              Fresh silhouettes. Designed for now.
            </p>
          </motion.div>

          <div className="flex items-center gap-4">
            <AnimatedButton href="/shop?filter=new" variant="underline" cursorLabel="ALL">
              VIEW ALL RUNWAY
            </AnimatedButton>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollRunway("left")}
                aria-label="Scroll new arrivals left"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#111111]/25 hover:border-[#B8893D] hover:bg-[#111111] hover:text-[#F8F2E7] transition-colors"
              >
                <ArrowLeft className="h-4 w-4 stroke-[1.4]" />
              </button>
              <button
                type="button"
                onClick={() => scrollRunway("right")}
                aria-label="Scroll new arrivals right"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#111111]/25 hover:border-[#B8893D] hover:bg-[#111111] hover:text-[#F8F2E7] transition-colors"
              >
                <ArrowRight className="h-4 w-4 stroke-[1.4]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Runway: 3 Large Cards + 4th Peeking on Desktop */}
      <div
        ref={runwayRef}
        className="no-scrollbar flex gap-6 sm:gap-8 overflow-x-auto pl-5 sm:pl-8 lg:pl-12 pr-8 snap-x snap-mandatory cursor-grab active:cursor-grabbing"
      >
        {newArrivals.map((product, index) => (
          <div
            key={product.id}
            className="snap-start shrink-0 w-[78vw] sm:w-[48vw] lg:w-[30vw] xl:w-[29vw]"
          >
            <ProductCard product={product} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}
