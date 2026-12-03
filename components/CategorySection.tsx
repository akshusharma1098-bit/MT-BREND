"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EditorialImage } from "@/components/EditorialImage";

const PANELS = [
  {
    title: "WOMEN",
    eyebrow: "CAMPAIGN 01 · POISED SILHOUETTES",
    subtitle: "Tailored outerwear, liquid satin, and linen uniforms.",
    href: "/women",
    image: "/images/cat-women.svg",
    cursor: "WOMEN",
  },
  {
    title: "MEN",
    eyebrow: "CAMPAIGN 02 · MODERN WARDROBE",
    subtitle: "Heavyweight overshirts, double-faced wool, and pleated drape.",
    href: "/men",
    image: "/images/cat-men.svg",
    cursor: "MEN",
  },
];

export function CategorySection() {
  return (
    <section
      aria-label="Women and Men Interactive Campaign Panels"
      className="bg-[#111111] text-[#F8F2E7]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        {PANELS.map((panel, idx) => (
          <Link
            key={panel.title}
            href={panel.href}
            data-cursor={panel.cursor}
            className="group relative block h-[72vh] sm:h-[82vh] lg:h-[88vh] overflow-hidden border-b md:border-b-0 md:odd:border-r border-[#F8F2E7]/12"
          >
            {/* Campaign Poster Visual */}
            <EditorialImage
              src={panel.image}
              alt={`MT BREND ${panel.title} Campaign`}
              className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-108"
            />

            {/* Dynamic Darkening Overlay on Hover */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/25 to-[#111111]/20 transition-colors duration-500 group-hover:from-[#111111]/95 group-hover:via-[#111111]/45"
            />

            {/* Top Index */}
            <div className="absolute left-6 sm:left-10 top-6 sm:top-10 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rotate-45 bg-[#B8893D]" />
              <span className="text-[10px] tracking-[0.32em] uppercase text-[#D8B56A]">
                {panel.eyebrow}
              </span>
            </div>

            {/* Bottom Poster Typography gliding upward on hover */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: idx * 0.1 }}
              className="absolute inset-x-6 sm:inset-x-10 bottom-8 sm:bottom-12 transition-transform duration-500 ease-out group-hover:-translate-y-3"
            >
              <p className="max-w-sm text-xs sm:text-sm text-[#EFE4D0]/80 mb-4 opacity-85 group-hover:opacity-100 transition-opacity">
                {panel.subtitle}
              </p>

              <div className="flex items-center justify-between border-t border-[#F8F2E7]/20 pt-5">
                <h2 className="font-display text-4xl sm:text-6xl xl:text-7xl font-light tracking-[0.06em] uppercase text-[#F8F2E7] group-hover:text-[#D8B56A] transition-colors">
                  {panel.title}
                </h2>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F8F2E7]/30 text-[#F8F2E7] group-hover:border-[#B8893D] group-hover:bg-[#B8893D] group-hover:text-[#111111] transition-all duration-300">
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}
