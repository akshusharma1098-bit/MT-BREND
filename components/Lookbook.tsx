"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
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
    label: "Look 01 — Atelier Blazer",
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
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSpotId, setActiveSpotId] = useState<string>("spot-blazer");
  const { openQuickView } = useStore();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const detailParallax = useTransform(scrollYProgress, [0, 1], [28, -32]);

  const activeSpot = HOTSPOTS.find((s) => s.id === activeSpotId) ?? HOTSPOTS[0];
  const activeProduct = getProductById(activeSpot.productId);
  const bagProduct = getProductById("a-shoulder-bag");

  return (
    <section
      id="lookbook"
      ref={sectionRef}
      aria-label="MT BREND Magazine Lookbook"
      className="relative bg-[#F8F2E7] text-[#111111] py-24 sm:py-36 overflow-hidden border-b border-[#111111]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Magazine Title Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="text-[11px] tracking-[0.34em] uppercase text-[#B8893D] mb-3">
              DIGITAL FASHION MAGAZINE · ISSUE 04
            </p>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-8xl font-light tracking-[0.04em] leading-[0.96] uppercase">
              CITY / AFTER DARK
            </h2>
          </div>
          <p className="text-xs tracking-[0.28em] uppercase text-[#25221E]/70">
            MUMBAI · LONDON · ARCHIVE 2026
          </p>
        </div>

        {/* Vertical Editorial Magazine Composition */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Vertical Typography Rail */}
          <div className="hidden lg:flex lg:col-span-1 justify-center pt-10">
            <span className="writing-vertical text-[10px] tracking-[0.44em] uppercase text-[#8D642C] select-none">
              SILHOUETTE STUDY · WEAR YOUR IDENTITY · MT BREND
            </span>
          </div>

          {/* Center Large Model Image + Hotspots */}
          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ clipPath: "inset(8% 0 0 0)", opacity: 0.4 }}
              whileInView={{ clipPath: "inset(0% 0 0 0)", opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[3/4] overflow-hidden bg-[#111111] border border-[#111111]/15 shadow-2xl"
            >
              <EditorialImage
                src="/images/lookbook-main.svg"
                alt="City After Dark Lookbook Feature"
              />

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
                        ? "bg-[#B8893D] border-[#F8F2E7] text-[#111111] scale-110 shadow-lg"
                        : "bg-[#111111]/85 border-[#F8F2E7]/70 text-[#F8F2E7] hover:bg-[#B8893D] hover:text-[#111111]"
                    }`}
                  >
                    <span className="absolute inset-0 rounded-full animate-ping bg-[#B8893D]/40 pointer-events-none" />
                    {isSelected ? (
                      <X className="h-3.5 w-3.5 relative z-10" />
                    ) : (
                      <Plus className="h-3.5 w-3.5 relative z-10" />
                    )}
                  </button>
                );
              })}

              {/* Floating Product Label Card */}
              <AnimatePresence mode="wait">
                {activeProduct && (
                  <motion.div
                    key={activeProduct.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.28 }}
                    className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80 bg-[#F8F2E7]/96 backdrop-blur-md p-4 border border-[#B8893D]/40 shadow-xl"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="h-16 w-14 shrink-0 overflow-hidden bg-[#EFE4D0] border border-[#111111]/10">
                        <EditorialImage
                          src={activeProduct.images[0]}
                          alt={activeProduct.name}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[9px] tracking-[0.22em] uppercase text-[#B8893D]">
                          FEATURED IN LOOK
                        </p>
                        <h4 className="font-serif text-sm truncate text-[#111111]">
                          {activeProduct.name}
                        </h4>
                        <p className="text-xs font-medium text-[#25221E] mt-0.5">
                          {formatINR(activeProduct.price)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2 pt-2.5 border-t border-[#111111]/10">
                      <button
                        type="button"
                        onClick={() => openQuickView(activeProduct)}
                        className="flex-1 bg-[#111111] py-2 text-[10px] tracking-[0.2em] uppercase text-[#F8F2E7] hover:bg-[#B8893D] hover:text-[#111111] transition-colors"
                      >
                        QUICK VIEW
                      </button>
                      <Link
                        href={`/product/${activeProduct.id}`}
                        className="flex-1 border border-[#111111]/30 py-2 text-center text-[10px] tracking-[0.2em] uppercase hover:border-[#B8893D] transition-colors"
                      >
                        DETAILS
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right Column: Overlapping DETAILS Small Image + Oversized Watermark */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-12 lg:-ml-10 lg:mt-20 relative z-20">
            <div className="bg-[#EFE4D0]/95 backdrop-blur-sm border border-[#111111]/12 p-6 sm:p-8 shadow-lg">
              <p className="text-[11px] tracking-[0.32em] uppercase text-[#8D642C]">
                DETAILS
              </p>
              <p className="mt-3 text-sm sm:text-base text-[#25221E]/85 leading-relaxed font-light">
                Structured virgin wool shoulders balanced against brushed-bronze clasps and box-calf leather.
              </p>
              <div className="mt-6">
                <AnimatedButton href="/shop" variant="primary" cursorLabel="DISCOVER">
                  DISCOVER THE LOOK
                </AnimatedButton>
              </div>
            </div>

            {bagProduct && (
              <motion.div
                style={{ y: detailParallax }}
                className="max-w-xs self-end border border-[#111111]/15 bg-[#FFFFFF] p-3 shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => openQuickView(bagProduct)}
                  data-cursor="VIEW"
                  className="group block w-full text-left"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-[#EFE4D0]">
                    <EditorialImage
                      src="/images/lookbook-detail.svg"
                      alt={bagProduct.name}
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-3 flex items-center justify-between">
                    <div>
                      <p className="text-[9px] tracking-[0.22em] uppercase text-[#B8893D]">
                        OBJECT 01
                      </p>
                      <p className="font-serif text-sm mt-0.5">{bagProduct.name}</p>
                    </div>
                    <span className="text-xs font-medium">{formatINR(bagProduct.price)}</span>
                  </div>
                </button>
              </motion.div>
            )}

            <p className="font-display text-4xl sm:text-5xl tracking-[0.18em] uppercase text-[#111111]/10 select-none text-right">
              MT BREND
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
