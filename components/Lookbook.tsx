"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import { getProductById } from "@/data/products";
import { useStore } from "@/lib/store";
import { formatINR } from "@/lib/utils";
import { AnimatedButton } from "@/components/AnimatedButton";
import { EditorialImage } from "@/components/EditorialImage";

const HOTSPOTS = [
  {
    id: "spot-blazer",
    productId: "w-oversized-blazer",
    x: "46%",
    y: "42%",
    label: "Look 01 — Wool Blazer",
  },
  {
    id: "spot-boots",
    productId: "s-chelsea-boots",
    x: "54%",
    y: "79%",
    label: "Look 01 — Chelsea Boots",
  },
];

export function Lookbook() {
  const [activeSpotId, setActiveSpotId] = useState<string>("spot-blazer");
  const { openQuickView } = useStore();

  const activeSpot = HOTSPOTS.find((s) => s.id === activeSpotId) ?? HOTSPOTS[0];
  const activeProduct = getProductById(activeSpot.productId);
  const bagProduct = getProductById("a-shoulder-bag");

  return (
    <section
      aria-label="MT BREND Lookbook"
      className="relative bg-[#F7F4EE] text-[#111111] py-24 sm:py-32 overflow-hidden border-b border-[#111111]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header with Oversized Editorial Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] tracking-[0.34em] uppercase text-[#B08D57] mb-3">
              AUTUMN / WINTER CAMPAIGN
            </p>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-light tracking-[0.04em] uppercase">
              MT BREND LOOKBOOK
            </h2>
          </div>
          <p className="text-xs tracking-[0.26em] uppercase text-[#5C5852]">
            ISSUE NO. 04 — MUMBAI &amp; LONDON
          </p>
        </div>

        {/* Magazine Editorial Composition */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Vertical Typography Rail (Desktop) */}
          <div className="hidden lg:flex lg:col-span-1 justify-center pt-4">
            <span className="writing-vertical text-[11px] tracking-[0.42em] uppercase text-[#B7AA98] select-none">
              SILHOUETTE STUDY · CHAPTER FOUR · WEAR YOUR IDENTITY
            </span>
          </div>

          {/* Large Main Lookbook Image + Interactive Hotspots */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[3/4] overflow-hidden bg-[#181715] border border-[#111111]/15"
            >
              <EditorialImage
                src="/images/lookbook-main.svg"
                alt="City After Dark Lookbook Feature"
              />

              {/* Interactive Product Hotspots */}
              {HOTSPOTS.map((spot) => {
                const isSelected = spot.id === activeSpotId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveSpotId(spot.id)}
                    aria-label={`Inspect ${spot.label}`}
                    style={{ left: spot.x, top: spot.y }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                      isSelected
                        ? "bg-[#B08D57] border-[#FFFFFF] text-[#FFFFFF] scale-110 shadow-lg"
                        : "bg-[#111111]/85 border-[#F7F4EE]/70 text-[#F7F4EE] hover:bg-[#B08D57]"
                    }`}
                  >
                    <span className="absolute inset-0 rounded-full animate-ping bg-[#B08D57]/40 pointer-events-none" />
                    {isSelected ? (
                      <X className="h-3.5 w-3.5 relative z-10" />
                    ) : (
                      <Plus className="h-3.5 w-3.5 relative z-10" />
                    )}
                  </button>
                );
              })}

              {/* Floating Hotspot Product Card */}
              <AnimatePresence mode="wait">
                {activeProduct && (
                  <motion.div
                    key={activeProduct.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.28 }}
                    className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80 bg-[#F7F4EE]/95 backdrop-blur-md p-4 border border-[#111111]/15 shadow-xl"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="h-16 w-14 shrink-0 overflow-hidden bg-[#EAE3D5] border border-[#111111]/10">
                        <EditorialImage
                          src={activeProduct.images[0]}
                          alt={activeProduct.name}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[9px] tracking-[0.22em] uppercase text-[#B08D57]">
                          IN THIS LOOK
                        </p>
                        <h4 className="font-serif text-sm truncate text-[#111111]">
                          {activeProduct.name}
                        </h4>
                        <p className="text-xs font-medium text-[#2A2927] mt-0.5">
                          {formatINR(activeProduct.price)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2 pt-2.5 border-t border-[#111111]/10">
                      <button
                        type="button"
                        onClick={() => openQuickView(activeProduct)}
                        className="flex-1 bg-[#111111] py-2 text-[10px] tracking-[0.2em] uppercase text-[#F7F4EE] hover:bg-[#B08D57] transition-colors"
                      >
                        QUICK VIEW
                      </button>
                      <Link
                        href={`/product/${activeProduct.id}`}
                        className="flex-1 border border-[#111111]/30 py-2 text-center text-[10px] tracking-[0.2em] uppercase hover:border-[#111111] transition-colors"
                      >
                        DETAILS
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right Column: Oversized Editorial Title + Floating Detail Image */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10 lg:pt-8">
            <div>
              <span className="text-[11px] tracking-[0.28em] uppercase text-[#B08D57]">
                LOOK 01 · EVENING TAILORING
              </span>
              <h3 className="mt-3 font-display text-4xl sm:text-5xl xl:text-6xl font-light leading-[1.04] tracking-[0.03em] uppercase">
                CITY /<br />AFTER DARK
              </h3>
              <p className="mt-5 text-base text-[#5C5852] leading-relaxed max-w-md">
                A study in modern silhouettes. Structured wool shoulders meet fluid drape and burnished bronze hardware.
              </p>
              <div className="mt-7">
                <AnimatedButton href="/shop" variant="primary" cursorLabel="DISCOVER">
                  DISCOVER THE LOOK
                </AnimatedButton>
              </div>
            </div>

            {/* Small Floating Detail Image */}
            {bagProduct && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: 0.15 }}
                className="lg:ml-10 max-w-xs border border-[#111111]/12 bg-[#FFFFFF] p-3 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => openQuickView(bagProduct)}
                  data-cursor="VIEW"
                  className="group block w-full text-left"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-[#EAE3D5]">
                    <EditorialImage
                      src="/images/lookbook-detail.svg"
                      alt={bagProduct.name}
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-3 flex items-center justify-between">
                    <div>
                      <p className="text-[9px] tracking-[0.22em] uppercase text-[#B08D57]">
                        PAIRED OBJECT
                      </p>
                      <p className="font-serif text-sm mt-0.5">{bagProduct.name}</p>
                    </div>
                    <span className="text-xs font-medium">{formatINR(bagProduct.price)}</span>
                  </div>
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
