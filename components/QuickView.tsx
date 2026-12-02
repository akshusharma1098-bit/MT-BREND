"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Star, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatINR } from "@/lib/utils";
import { AnimatedButton } from "@/components/AnimatedButton";
import { EditorialImage } from "@/components/EditorialImage";

export function QuickView() {
  const { quickViewProduct, closeQuickView, addToCart } = useStore();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedColorIdx(0);
      setSelectedSize(quickViewProduct.sizes[0] || "One Size");
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const activeColor = quickViewProduct.colors[selectedColorIdx] ?? quickViewProduct.colors[0];
  const activeImage =
    quickViewProduct.images[selectedColorIdx % quickViewProduct.images.length] ??
    quickViewProduct.images[0];

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    addToCart(quickViewProduct, {
      color: activeColor.name,
      colorHex: activeColor.hex,
      size: selectedSize,
      image: activeImage,
      sourceRect: { x: rect.left + rect.width / 2, y: rect.top },
      openDrawer: true,
    });
    closeQuickView();
  };

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${quickViewProduct.name}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuickView}
            className="fixed inset-0 bg-[#111111]/65 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid w-full max-w-4xl grid-cols-1 md:grid-cols-2 bg-[#F7F4EE] text-[#111111] shadow-2xl border border-[#111111]/15 overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center bg-[#F7F4EE]/90 border border-[#111111]/15 text-[#111111] hover:bg-[#111111] hover:text-[#F7F4EE] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Visual */}
            <div className="aspect-[3/4] md:aspect-auto bg-[#EAE3D5] overflow-hidden">
              <EditorialImage
                src={activeImage}
                alt={quickViewProduct.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Right Info */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#B08D57]">
                  MT BREND · {quickViewProduct.category}
                </p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-light leading-tight">
                  {quickViewProduct.name}
                </h2>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-baseline gap-3">
                    <span className="text-lg font-medium">
                      {formatINR(quickViewProduct.price)}
                    </span>
                    {quickViewProduct.oldPrice && (
                      <span className="text-sm text-[#5C5852] line-through">
                        {formatINR(quickViewProduct.oldPrice)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-[#2A2927]">
                    <Star className="h-3.5 w-3.5 fill-[#B08D57] text-[#B08D57]" />
                    <span className="font-medium">{quickViewProduct.rating}</span>
                    <span className="text-[#5C5852]">({quickViewProduct.reviews})</span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#5C5852]">
                  {quickViewProduct.description}
                </p>

                {/* Color Selection */}
                <div className="mt-6">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#2A2927] mb-2.5">
                    Color: <span className="font-medium">{activeColor.name}</span>
                  </p>
                  <div className="flex items-center gap-2.5">
                    {quickViewProduct.colors.map((color, idx) => (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColorIdx(idx)}
                        aria-label={`Select color ${color.name}`}
                        className={`h-7 w-7 rounded-full border transition-all ${
                          idx === selectedColorIdx
                            ? "ring-2 ring-[#B08D57] ring-offset-2 ring-offset-[#F7F4EE] border-[#111111]"
                            : "border-[#111111]/25 hover:scale-105"
                        }`}
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </div>
                </div>

                {/* Size Selection */}
                <div className="mt-6">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#2A2927] mb-2.5">
                    Size: <span className="font-medium">{selectedSize}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[44px] px-3 py-2 text-xs tracking-[0.14em] uppercase border transition-colors ${
                          selectedSize === size
                            ? "border-[#111111] bg-[#111111] text-[#F7F4EE]"
                            : "border-[#111111]/20 hover:border-[#111111]"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-3 pt-6 border-t border-[#111111]/10">
                <AnimatedButton
                  onClick={handleAdd}
                  fullWidth
                  cursorLabel="ADD"
                >
                  ADD TO BAG
                </AnimatedButton>
                <Link
                  href={`/product/${quickViewProduct.id}`}
                  onClick={closeQuickView}
                  className="block w-full border border-[#111111]/30 py-3 text-center text-[11px] tracking-[0.22em] uppercase hover:border-[#111111] transition-colors"
                >
                  VIEW PRODUCT
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
