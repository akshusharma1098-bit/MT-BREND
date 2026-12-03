"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EditorialImage } from "@/components/EditorialImage";
import { AnimatedButton } from "@/components/AnimatedButton";

const ACCESSORIES_3D = [
  {
    label: "BAG",
    title: "Avenue Structured Bag",
    image: "/images/products/a-shoulder-bag-1.svg",
    href: "/product/a-shoulder-bag",
    depthClass: "lg:mt-0",
    floatDelay: 0,
  },
  {
    label: "WATCH",
    title: "Chrono 01 Dress Watch",
    image: "/images/products/a-minimal-watch-1.svg",
    href: "/product/a-minimal-watch",
    depthClass: "lg:mt-14",
    floatDelay: 0.6,
  },
  {
    label: "EYEWEAR",
    title: "Solstice Acetate Frames",
    image: "/images/products/a-statement-sunglasses-1.svg",
    href: "/product/a-statement-sunglasses",
    depthClass: "lg:mt-4",
    floatDelay: 1.1,
  },
  {
    label: "LEATHER",
    title: "Atelier Bronze Belt",
    image: "/images/products/a-leather-belt-1.svg",
    href: "/product/a-leather-belt",
    depthClass: "lg:mt-18",
    floatDelay: 0.4,
  },
  {
    label: "JEWELLERY",
    title: "Solitaire Signet & Objects",
    image: "/images/showcase/jewellery-1.svg",
    href: "/accessories",
    depthClass: "lg:mt-8",
    floatDelay: 0.9,
  },
];

export function Accessories3DShowcase() {
  return (
    <section
      aria-label="3D Accessories Showcase"
      className="relative overflow-hidden bg-[#111111] text-[#F8F2E7] py-24 sm:py-32 lg:py-36 border-y border-[#B8893D]/20 perspective-1200"
    >
      {/* Subtle Ambient Gold Spotlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(184,137,61,0.16)_0%,transparent_58%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-[11px] tracking-[0.34em] uppercase text-[#D8B56A] mb-3">
              OBJECTS &amp; HARDWARE
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-light tracking-[0.04em] uppercase">
              THE DETAILS DEFINE YOU.
            </h2>
          </motion.div>

          <AnimatedButton href="/accessories" variant="ghost" cursorLabel="OBJECTS">
            EXPLORE ACCESSORIES
          </AnimatedButton>
        </div>

        {/* Staggered Floating 3D Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-7 items-start preserve-3d">
          {ACCESSORIES_3D.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={item.depthClass}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4.6 + idx * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: item.floatDelay,
                }}
                whileHover={{ y: -12, rotateY: 6, rotateX: 4, scale: 1.03 }}
                className="preserve-3d"
              >
                <Link
                  href={item.href}
                  data-cursor="OPEN"
                  className="group block bg-[#25221E] border border-[#F8F2E7]/12 hover:border-[#B8893D] p-3 shadow-[0_28px_60px_rgba(0,0,0,0.65)] transition-colors duration-300"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#181614]">
                    <EditorialImage
                      src={item.image}
                      alt={item.title}
                      className="transition-transform duration-700 group-hover:scale-108"
                    />
                    <span className="absolute left-3 top-3 bg-[#111111]/90 border border-[#B8893D]/45 px-2.5 py-1 text-[9px] tracking-[0.26em] uppercase text-[#D8B56A]">
                      {item.label}
                    </span>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-2 px-1 pb-1">
                    <span className="font-serif text-sm sm:text-base text-[#F8F2E7] group-hover:text-[#D8B56A] truncate transition-colors">
                      {item.title}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B8893D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
