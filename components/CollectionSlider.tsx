"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EditorialImage } from "@/components/EditorialImage";

const CATEGORY_RAIL = [
  {
    title: "WOMEN",
    tag: "01",
    href: "/women",
    image: "/images/collection-women.svg",
  },
  {
    title: "MEN",
    tag: "02",
    href: "/men",
    image: "/images/collection-men.svg",
  },
  {
    title: "SHOES",
    tag: "03",
    href: "/shoes",
    image: "/images/collection-shoes.svg",
  },
  {
    title: "ACCESSORIES",
    tag: "04",
    href: "/accessories",
    image: "/images/collection-accessories.svg",
  },
  {
    title: "NEW ARRIVALS",
    tag: "05",
    href: "/shop?filter=new",
    image: "/images/collection-new-arrivals.svg",
  },
  {
    title: "THE EDIT",
    tag: "06",
    href: "/shop?filter=featured",
    image: "/images/collection-weekend.svg",
  },
];

export function CollectionSlider() {
  return (
    <section
      id="category-rail"
      aria-label="Floating 3D Category Navigation"
      className="relative bg-[#F8F2E7] text-[#111111] py-14 sm:py-18 border-b border-[#111111]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 mb-7 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-[#B8893D]" aria-hidden="true" />
          <p className="text-[10px] tracking-[0.34em] uppercase text-[#8D642C] font-medium">
            NAVIGATE DIVISIONS
          </p>
        </div>
        <Link
          href="/shop"
          className="text-[11px] tracking-[0.24em] uppercase text-[#111111] hover:text-[#B8893D] transition-colors"
        >
          ALL COLLECTIONS →
        </Link>
      </div>

      {/* Horizontal Floating 3D Rail */}
      <div className="no-scrollbar flex gap-4 sm:gap-5 overflow-x-auto px-5 sm:px-8 lg:px-12 pb-4 snap-x snap-mandatory perspective-1200">
        {CATEGORY_RAIL.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            whileHover={{ y: -6, rotateY: 4, rotateX: 2 }}
            className="snap-start shrink-0 w-[68vw] sm:w-[230px] lg:w-[215px] xl:flex-1 preserve-3d"
          >
            <Link
              href={cat.href}
              data-cursor="EXPLORE"
              className="group flex items-center gap-3.5 bg-[#EFE4D0]/70 hover:bg-[#111111] hover:text-[#F8F2E7] border border-[#111111]/12 hover:border-[#B8893D] p-3 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="h-16 w-14 shrink-0 overflow-hidden bg-[#111111] border border-[#111111]/10">
                <EditorialImage
                  src={cat.image}
                  alt={cat.title}
                  className="transition-transform duration-500 group-hover:scale-110 group-hover:translate-x-0.5"
                />
              </div>

              <div className="min-w-0 flex-1">
                <span className="block text-[9px] tracking-[0.24em] text-[#B8893D]">
                  {cat.tag}
                </span>
                <h3 className="font-serif text-sm sm:text-base tracking-[0.12em] uppercase truncate">
                  {cat.title}
                </h3>
              </div>

              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#8D642C] group-hover:text-[#D8B56A] group-hover:translate-x-1 transition-all" />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
