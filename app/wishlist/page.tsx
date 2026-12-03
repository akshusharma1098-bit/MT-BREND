"use client";

import { useMemo } from "react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/lib/store";
import { ProductGrid } from "@/components/ProductGrid";
import { AnimatedButton } from "@/components/AnimatedButton";
import { HeartSvg } from "@/components/svg/HeartSvg";
import { HangerSvg } from "@/components/svg/HangerSvg";

export default function WishlistPage() {
  const { wishlist } = useStore();

  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#F8F2E7] text-[#111111] min-h-[75vh]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="border-b border-[#111111]/12 pb-8 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#B8893D]">
              CURATED SAVES
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-light uppercase">
              WISHLIST
            </h1>
          </div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#25221E]">
            {savedProducts.length} {savedProducts.length === 1 ? "PIECE SAVED" : "PIECES SAVED"}
          </p>
        </div>

        {savedProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-[#111111]/12 bg-[#FFFFFF]/65 py-20 px-6 text-center">
            <div className="flex items-center gap-3 text-[#111111] mb-6">
              <HangerSvg className="w-12 h-12" />
              <HeartSvg className="w-8 h-8 text-[#B8893D]" filled pulse />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-[0.06em] uppercase">
              YOUR WISHLIST IS WAITING
            </h2>
            <p className="mt-3 max-w-md text-sm text-[#25221E] leading-relaxed">
              Save silhouettes that speak to your identity. Your curated pieces remain here whenever you are ready.
            </p>
            <div className="mt-8">
              <AnimatedButton href="/shop" cursorLabel="EXPLORE">
                EXPLORE COLLECTIONS
              </AnimatedButton>
            </div>
          </div>
        ) : (
          <ProductGrid products={savedProducts} columns={4} />
        )}
      </div>
    </div>
  );
}
