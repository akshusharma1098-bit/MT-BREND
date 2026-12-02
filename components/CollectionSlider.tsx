"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EditorialImage } from "@/components/EditorialImage";

const COLLECTIONS = [
  {
    title: "NEW ARRIVALS",
    category: "Season 04",
    href: "/shop?filter=new",
    image: "/images/collection-new-arrivals.svg",
  },
  {
    title: "WOMEN",
    category: "Silhouettes",
    href: "/women",
    image: "/images/collection-women.svg",
  },
  {
    title: "MEN",
    category: "Tailoring",
    href: "/men",
    image: "/images/collection-men.svg",
  },
  {
    title: "SHOES",
    category: "Footwear",
    href: "/shoes",
    image: "/images/collection-shoes.svg",
  },
  {
    title: "ACCESSORIES",
    category: "Objects",
    href: "/accessories",
    image: "/images/collection-accessories.svg",
  },
  {
    title: "THE WEEKEND EDIT",
    category: "Capsule",
    href: "/shop?filter=featured",
    image: "/images/collection-weekend.svg",
  },
];

export function CollectionSlider() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.75, 420);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="explore-collections"
      className="bg-[#F7F4EE] text-[#111111] py-20 sm:py-28 border-b border-[#111111]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#B08D57] mb-3">
              CURATED DIVISIONS
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-[0.06em] uppercase">
              EXPLORE MT BREND
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C5852]">
              Designed for movement. Created for expression.
            </p>
          </motion.div>

          {/* Arrow Navigation */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByAmount("left")}
              aria-label="Scroll collections left"
              className="flex h-11 w-11 items-center justify-center border border-[#111111]/20 hover:border-[#111111] hover:bg-[#111111] hover:text-[#F7F4EE] transition-colors"
            >
              <ArrowLeft className="h-4 w-4 stroke-[1.4]" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount("right")}
              aria-label="Scroll collections right"
              className="flex h-11 w-11 items-center justify-center border border-[#111111]/20 hover:border-[#111111] hover:bg-[#111111] hover:text-[#F7F4EE] transition-colors"
            >
              <ArrowRight className="h-4 w-4 stroke-[1.4]" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Drag/Swipe Track */}
      <div
        ref={scrollRef}
        className="no-scrollbar flex gap-5 sm:gap-7 overflow-x-auto px-5 sm:px-8 lg:px-12 snap-x snap-mandatory cursor-grab active:cursor-grabbing"
      >
        {COLLECTIONS.map((col, idx) => (
          <motion.div
            key={col.title}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: idx * 0.06 }}
            className="snap-start shrink-0 w-[76vw] sm:w-[44vw] md:w-[32vw] lg:w-[27vw] xl:w-[23vw]"
          >
            <Link
              href={col.href}
              data-cursor="EXPLORE"
              className="group block border border-[#111111]/12 bg-[#FFFFFF] overflow-hidden"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE3D5]">
                <EditorialImage
                  src={col.image}
                  alt={col.title}
                  className="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/45 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <span className="absolute left-4 top-4 bg-[#F7F4EE]/92 px-3 py-1 text-[9px] tracking-[0.24em] uppercase text-[#111111]">
                  {col.category}
                </span>
              </div>

              <div className="flex items-center justify-between px-5 py-4 border-t border-[#111111]/10">
                <h3 className="font-serif text-lg tracking-[0.1em] uppercase font-normal group-hover:text-[#B08D57] transition-colors">
                  {col.title}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.22em] uppercase text-[#2A2927] group-hover:text-[#B08D57]">
                  <span>EXPLORE</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
