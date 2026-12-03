"use client";

import { motion } from "framer-motion";
import { BrandLogo } from "@/components/BrandLogo";

export function BrandPhilosophy() {
  return (
    <section
      id="philosophy"
      aria-label="MT BREND Philosophy"
      className="bg-[#F8F2E7] text-[#111111] py-28 sm:py-40 lg:py-48 px-5 sm:px-8 border-b border-[#111111]/10"
    >
      <div className="mx-auto max-w-4xl text-center flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl sm:text-5xl lg:text-6xl font-light tracking-[0.04em] leading-[1.15] uppercase text-[#111111]"
        >
          FASHION ISN&apos;T WHAT YOU WEAR. IT&apos;S HOW YOU MOVE THROUGH THE WORLD.
        </motion.p>

        {/* Subtle Animated Gold Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 h-[1px] w-32 bg-[#B8893D] origin-center"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, delay: 0.35 }}
          className="mt-8"
        >
          <BrandLogo variant="dark" size="sm" />
        </motion.div>
      </div>
    </section>
  );
}
