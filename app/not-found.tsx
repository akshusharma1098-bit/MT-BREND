"use client";

import { motion } from "framer-motion";
import { AnimatedButton } from "@/components/AnimatedButton";
import { ClothingSilhouetteSvg } from "@/components/svg/ClothingSilhouetteSvg";

export default function NotFound() {
  return (
    <div className="pt-28 pb-24 min-h-[82vh] bg-[#F8F2E7] text-[#111111] flex flex-col items-center justify-center px-5 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center max-w-lg"
      >
        <ClothingSilhouetteSvg className="w-28 h-32 text-[#111111] mb-4" />
        <p className="text-[11px] tracking-[0.35em] uppercase text-[#B8893D]">
          ARCHIVE ERROR
        </p>
        <h1 className="mt-2 font-display text-7xl sm:text-9xl font-light tracking-[0.06em] text-[#111111]">
          404
        </h1>
        <p className="mt-4 font-serif text-2xl sm:text-3xl font-light text-[#25221E]">
          Looks like this look went out of style.
        </p>
        <p className="mt-3 text-sm text-[#25221E]">
          The piece or editorial page you requested may have moved to another archive.
        </p>

        <div className="mt-9">
          <AnimatedButton href="/shop" size="lg" cursorLabel="SHOP">
            BACK TO SHOP
          </AnimatedButton>
        </div>
      </motion.div>
    </div>
  );
}
