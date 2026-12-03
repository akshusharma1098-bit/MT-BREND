"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/lib/store";
import { formatINR } from "@/lib/utils";
import { EditorialImage } from "@/components/EditorialImage";
import { BrandLogo } from "@/components/BrandLogo";

const SUGGESTED_SEARCHES = [
  "Oversized Shirts",
  "Sneakers",
  "Dresses",
  "Bags",
  "New Arrivals",
];

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(t);
    }
  }, [isSearchOpen]);

  const handleClose = () => {
    setQuery("");
    closeSearch();
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return PRODUCTS.filter((p) => p.featured).slice(0, 4);
    }
    if (q === "new arrivals") {
      return PRODUCTS.filter((p) => p.newArrival).slice(0, 8);
    }
    if (q === "oversized shirts") {
      return PRODUCTS.filter(
        (p) => p.name.toLowerCase().includes("oversized") || p.subcategory === "Shirts"
      ).slice(0, 8);
    }
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          key="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-0 z-[85] bg-[#F8F2E7]/98 backdrop-blur-md text-[#111111] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Search MT BREND"
        >
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <BrandLogo variant="dark" size="md" />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close search"
                className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase hover:text-[#B8893D] transition-colors"
              >
                <span>CLOSE</span>
                <X className="h-5 w-5 stroke-[1.4]" />
              </button>
            </div>

            {/* Heading + Search Input */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="mt-10 sm:mt-14"
            >
              <p className="text-[11px] tracking-[0.3em] uppercase text-[#B8893D] mb-3">
                ARCHIVE SEARCH
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-[0.04em]">
                WHAT ARE YOU LOOKING FOR?
              </h2>

              <div className="mt-8 relative flex items-center border-b border-[#111111]/30 focus-within:border-[#B8893D] transition-colors">
                <Search className="h-5 w-5 text-[#25221E] mr-4 shrink-0" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search blazers, sneakers, bags, linen..."
                  aria-label="Search products"
                  className="w-full bg-transparent py-4 text-lg sm:text-2xl font-light placeholder:text-[#D8B56A] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-xs tracking-[0.2em] uppercase text-[#25221E] hover:text-[#111111]"
                  >
                    CLEAR
                  </button>
                )}
              </div>

              {/* Suggested Searches */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <span className="text-[11px] tracking-[0.22em] uppercase text-[#25221E] mr-2">
                  Suggested:
                </span>
                {SUGGESTED_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="border border-[#111111]/15 bg-[#FFFFFF]/60 px-3.5 py-1.5 text-[11px] tracking-[0.16em] uppercase hover:border-[#B8893D] hover:text-[#B8893D] transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Results */}
            <div className="mt-12">
              <div className="flex items-center justify-between border-b border-[#111111]/10 pb-3 mb-6">
                <span className="text-[11px] tracking-[0.24em] uppercase text-[#25221E]">
                  {query.trim()
                    ? `${results.length} Result${results.length === 1 ? "" : "s"} for "${query}"`
                    : "Curated Highlights"}
                </span>
                <Link
                  href="/shop"
                  onClick={handleClose}
                  className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase hover:text-[#B8893D] transition-colors"
                >
                  <span>VIEW ALL PIECES</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {results.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="font-serif text-2xl font-light">
                    No silhouettes matched your search.
                  </p>
                  <p className="mt-2 text-xs tracking-[0.18em] uppercase text-[#25221E]">
                    Try searching for Blazers, Linen, Sneakers, or Accessories.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-7">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.id}`}
                      onClick={handleClose}
                      data-cursor="VIEW"
                      className="group block"
                    >
                      <div className="aspect-[3/4] overflow-hidden bg-[#EFE4D0] border border-[#111111]/10">
                        <EditorialImage
                          src={product.images[0]}
                          alt={product.name}
                          className="transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-3 text-[10px] tracking-[0.22em] uppercase text-[#B8893D]">
                        {product.category}
                      </p>
                      <h3 className="mt-1 font-serif text-base leading-snug group-hover:text-[#B8893D] transition-colors">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#25221E]">
                        {formatINR(product.price)}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
