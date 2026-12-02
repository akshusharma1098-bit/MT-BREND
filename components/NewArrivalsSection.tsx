"use client";

import { motion } from "framer-motion";
import { PRODUCTS } from "@/data/products";
import { ProductGrid } from "@/components/ProductGrid";
import { AnimatedButton } from "@/components/AnimatedButton";

export function NewArrivalsSection() {
  const newArrivals = PRODUCTS.filter((p) => p.newArrival).slice(0, 8);

  return (
    <section
      aria-label="New Arrivals"
      className="bg-[#F7F4EE] text-[#111111] py-20 sm:py-28 border-b border-[#111111]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#B08D57] mb-3">
              SEASONAL RELEASE
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-[0.06em] uppercase">
              NEW ARRIVALS
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C5852]">
              Fresh silhouettes for the season.
            </p>
          </motion.div>

          <AnimatedButton href="/shop?filter=new" variant="underline" cursorLabel="ALL">
            VIEW ALL NEW ARRIVALS
          </AnimatedButton>
        </div>

        <ProductGrid products={newArrivals} columns={4} />
      </div>
    </section>
  );
}
