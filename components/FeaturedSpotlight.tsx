"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { getProductById } from "@/data/products";
import { useStore } from "@/lib/store";
import { formatINR } from "@/lib/utils";
import { AnimatedButton } from "@/components/AnimatedButton";
import { EditorialImage } from "@/components/EditorialImage";

export function FeaturedSpotlight() {
  const iconProduct = getProductById("w-oversized-blazer");
  const { addToCart } = useStore();

  const [colorIdx, setColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");

  if (!iconProduct) return null;

  const activeColor = iconProduct.colors[colorIdx] ?? iconProduct.colors[0];
  const activeImage =
    iconProduct.images[colorIdx % iconProduct.images.length] ?? iconProduct.images[0];

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    addToCart(iconProduct, {
      color: activeColor.name,
      colorHex: activeColor.hex,
      size: selectedSize,
      image: activeImage,
      sourceRect: { x: rect.left + rect.width / 2, y: rect.top },
      openDrawer: true,
    });
  };

  return (
    <section
      aria-label="Featured Product Spotlight — The Icon"
      className="bg-[#F8F2E7] text-[#111111] py-24 sm:py-32 lg:py-36 border-b border-[#111111]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Eyebrow */}
        <div className="flex items-center justify-between mb-12 sm:mb-16">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rotate-45 bg-[#B8893D]" aria-hidden="true" />
            <h2 className="text-xs tracking-[0.38em] uppercase font-medium text-[#8D642C]">
              THE ICON
            </h2>
          </div>
          <span className="text-[10px] tracking-[0.28em] uppercase text-[#25221E]/65">
            SIGNATURE PIECE 01
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT: Dominating Product Visual with Subtle Zoom + 3D Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7 relative perspective-1200"
          >
            <Link
              href={`/product/${iconProduct.id}`}
              data-cursor="ZOOM"
              className="group relative block aspect-[4/5] sm:aspect-[5/5.5] overflow-hidden bg-[#EFE4D0] border border-[#111111]/12 shadow-xl"
            >
              <EditorialImage
                src={activeImage}
                alt="MT Signature Blazer"
                className="transition-transform duration-1000 ease-out group-hover:scale-108"
              />
              <span className="absolute left-6 top-6 bg-[#111111] px-3.5 py-1.5 text-[10px] tracking-[0.26em] uppercase text-[#F8F2E7]">
                ICON EDITION
              </span>
            </Link>
          </motion.div>

          {/* RIGHT: Generous Whitespace + Direct Interactive Controls */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-5 lg:pl-8 space-y-8"
          >
            <div>
              <p className="text-[11px] tracking-[0.32em] uppercase text-[#B8893D]">
                ATELIER SPOTLIGHT
              </p>
              <h3 className="mt-3 font-display text-3xl sm:text-5xl font-normal tracking-[0.03em] leading-[1.08] uppercase">
                MT SIGNATURE BLAZER
              </h3>
              <p className="mt-4 text-base sm:text-lg text-[#25221E]/75 font-light leading-relaxed">
                Tailored for modern confidence. Cut from Italian virgin wool with architectural shoulders and fluid drape.
              </p>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4 pt-2 border-t border-[#111111]/12">
              <span className="font-serif text-3xl tracking-[0.04em]">
                {formatINR(iconProduct.price)}
              </span>
              {iconProduct.oldPrice && (
                <span className="text-sm text-[#25221E]/55 line-through">
                  {formatINR(iconProduct.oldPrice)}
                </span>
              )}
            </div>

            {/* Color Swatches */}
            <div>
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#25221E] mb-3">
                BLACK / TAUPE / IVORY —{" "}
                <span className="font-semibold text-[#111111]">{activeColor.name}</span>
              </p>
              <div className="flex items-center gap-3">
                {iconProduct.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColorIdx(idx)}
                    aria-label={`Select color ${c.name}`}
                    className={`h-8 w-8 rounded-full border transition-all ${
                      idx === colorIdx
                        ? "ring-2 ring-[#B8893D] ring-offset-2 ring-offset-[#F8F2E7] border-[#111111]"
                        : "border-[#111111]/25 hover:scale-105"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#25221E] mb-3">
                SELECT SIZE
              </p>
              <div className="flex flex-wrap gap-2.5">
                {iconProduct.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[50px] px-4 py-2.5 text-xs tracking-[0.16em] uppercase border transition-colors ${
                      selectedSize === size
                        ? "border-[#111111] bg-[#111111] text-[#F8F2E7]"
                        : "border-[#111111]/20 bg-[#EFE4D0]/40 hover:border-[#B8893D]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <AnimatedButton onClick={handleAdd} size="lg" fullWidth cursorLabel="ADD">
                ADD TO BAG
              </AnimatedButton>
              <Link
                href={`/product/${iconProduct.id}`}
                className="flex items-center justify-center border border-[#111111]/30 px-7 py-4 text-xs tracking-[0.22em] uppercase whitespace-nowrap hover:border-[#B8893D] hover:text-[#B8893D] transition-colors"
              >
                VIEW PIECE
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
