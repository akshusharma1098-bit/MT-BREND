"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AnimatedButton } from "@/components/AnimatedButton";
import { EditorialImage } from "@/components/EditorialImage";
import { SneakerSvg } from "@/components/svg/SneakerSvg";
import { HandbagSvg } from "@/components/svg/HandbagSvg";

export function CategorySection() {
  return (
    <section
      aria-label="Featured Categories"
      className="bg-[#F7F4EE] text-[#111111] py-20 sm:py-28 space-y-20 sm:space-y-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-20 sm:space-y-28">
        {/* 1. WOMEN — Tall Asymmetric Editorial Composition */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-7 relative aspect-[4/5] sm:aspect-[16/13] overflow-hidden border border-[#111111]/12 bg-[#EAE3D5]">
            <Link href="/women" data-cursor="WOMEN" className="block h-full w-full group">
              <EditorialImage
                src="/images/cat-women.svg"
                alt="MT BREND Women Collection"
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </Link>
            <span className="absolute left-5 top-5 bg-[#F7F4EE]/92 px-3.5 py-1.5 text-[10px] tracking-[0.26em] uppercase">
              01 / WOMENSWEAR
            </span>
          </div>

          <div className="lg:col-span-5 lg:pl-6 space-y-5">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#B08D57]">
              COLLECTION I
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl xl:text-6xl font-light tracking-[0.04em] uppercase">
              WOMEN
            </h2>
            <p className="text-base sm:text-lg text-[#5C5852] leading-relaxed">
              Modern silhouettes. Effortless confidence. Tailored wool coats, bias-cut satin, and organic linen essentials designed for poised movement.
            </p>
            <div className="pt-2">
              <AnimatedButton href="/women" variant="primary" cursorLabel="WOMEN">
                EXPLORE WOMEN
              </AnimatedButton>
            </div>
          </div>
        </motion.div>

        {/* 2. MEN — Dark Obsidian Split Architectural Frame */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-12 bg-[#111111] text-[#F7F4EE] border border-[#111111]"
        >
          <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-12 lg:p-14 order-2 lg:order-1">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-[#B08D57]">
                02 / MENSWEAR
              </p>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl xl:text-6xl font-light tracking-[0.04em] uppercase">
                MEN
              </h2>
              <p className="mt-5 text-base text-[#B7AA98] leading-relaxed">
                Built for the modern wardrobe. Heavyweight cotton overshirts, double-faced wool outerwear, and relaxed pleated tailoring.
              </p>
            </div>
            <div className="pt-10">
              <AnimatedButton href="/men" variant="ivory" cursorLabel="MEN">
                SHOP MEN
              </AnimatedButton>
            </div>
          </div>

          <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px] overflow-hidden order-1 lg:order-2">
            <Link href="/men" data-cursor="MEN" className="block h-full w-full group">
              <EditorialImage
                src="/images/cat-men.svg"
                alt="MT BREND Men Collection"
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </Link>
          </div>
        </motion.div>

        {/* 3 & 4. SHOES & ACCESSORIES — Distinct Dual-Composition Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* SHOES — Panoramic Charcoal Plinth */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 bg-[#2A2927] text-[#F7F4EE] flex flex-col justify-between overflow-hidden border border-[#111111]/15"
          >
            <div className="p-8 sm:p-10 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-[#B08D57]">
                  03 / FOOTWEAR
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light uppercase">
                  SHOES
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#B7AA98]">
                  Step beyond ordinary. Italian calfskin sneakers, Goodyear-welted suede boots, and sculpted mules.
                </p>
              </div>
              <SneakerSvg className="w-12 h-12 text-[#B08D57] shrink-0 hidden sm:block" />
            </div>

            <Link href="/shoes" data-cursor="SHOES" className="group relative aspect-[16/10] overflow-hidden block">
              <EditorialImage
                src="/images/cat-shoes.svg"
                alt="MT BREND Shoes Collection"
                className="transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-6 left-8">
                <span className="inline-flex items-center gap-2 bg-[#F7F4EE] px-6 py-3 text-[11px] tracking-[0.24em] uppercase text-[#111111] group-hover:bg-[#B08D57] group-hover:text-[#FFFFFF] transition-colors">
                  DISCOVER FOOTWEAR →
                </span>
              </div>
            </Link>
          </motion.div>

          {/* ACCESSORIES — Gallery Framed Inset */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 bg-[#FFFFFF] border border-[#111111]/12 p-7 sm:p-10 flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-[#B08D57]">
                  04 / OBJECTS
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-light uppercase">
                  ACCESSORIES
                </h2>
                <p className="mt-2.5 text-sm text-[#5C5852]">
                  Details make the statement. Structured leather bags, sapphire timepieces, and acetate eyewear.
                </p>
              </div>
              <HandbagSvg className="w-11 h-11 text-[#111111] shrink-0" />
            </div>

            <Link
              href="/accessories"
              data-cursor="SHOP"
              className="group block aspect-[4/4] overflow-hidden bg-[#EAE3D5] border border-[#111111]/10"
            >
              <EditorialImage
                src="/images/cat-accessories.svg"
                alt="MT BREND Accessories Collection"
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </Link>

            <div className="mt-6">
              <AnimatedButton href="/accessories" variant="outline" fullWidth cursorLabel="EXPLORE">
                SHOP ACCESSORIES
              </AnimatedButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
