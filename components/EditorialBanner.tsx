"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { AnimatedButton } from "@/components/AnimatedButton";
import { EditorialImage } from "@/components/EditorialImage";

interface EditorialBannerProps {
  variant?: "asymmetric" | "cinematic";
}

export function EditorialBanner({ variant = "asymmetric" }: EditorialBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  if (variant === "cinematic") {
    return (
      <section
        ref={containerRef}
        aria-label="Promotional Statement"
        className="relative overflow-hidden bg-[#111111] text-[#F7F4EE] py-28 sm:py-36 lg:py-44"
      >
        <motion.div
          style={{ y: parallaxY }}
          className="absolute inset-0 -top-12 -bottom-12 z-0 opacity-65"
        >
          <EditorialImage
            src="/images/editorial-statement.svg"
            alt="MT BREND Signature Statement Editorial"
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div
          className="absolute inset-0 z-0 bg-gradient-to-r from-[#111111]/90 via-[#111111]/65 to-[#111111]/75"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="text-[11px] tracking-[0.32em] uppercase text-[#B08D57] mb-4"
            >
              ATELIER MANIFESTO
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-light tracking-[0.04em] leading-[1.06] uppercase"
            >
              YOUR STYLE. YOUR STATEMENT.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg text-[#B7AA98] font-light leading-relaxed max-w-lg"
            >
              Discover pieces designed to become part of your signature.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-9"
            >
              <AnimatedButton href="/shop" variant="ivory" size="lg" cursorLabel="SHOP">
                SHOP THE EDIT
              </AnimatedButton>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  // Asymmetric 65% Image / 35% Text Layout
  return (
    <section
      id="editorial"
      ref={containerRef}
      aria-label="Editorial Feature"
      className="bg-[#111111] text-[#F7F4EE] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Image ~65% (8 of 12 columns) */}
          <motion.div
            initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.6 }}
            whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden border border-[#F7F4EE]/12"
          >
            <motion.div style={{ y: parallaxY }} className="h-[112%] w-full -mt-[6%]">
              <EditorialImage
                src="/images/editorial-everyday.svg"
                alt="The New Standard of Everyday Style"
              />
            </motion.div>
            <div className="absolute bottom-5 left-5 bg-[#111111]/85 px-4 py-2 border border-[#B08D57]/40">
              <span className="text-[10px] tracking-[0.26em] uppercase text-[#B08D57]">
                AUTUMN / WINTER STUDIO
              </span>
            </div>
          </motion.div>

          {/* Text ~35% (4 of 12 columns) */}
          <div className="lg:col-span-4 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="text-[11px] tracking-[0.3em] uppercase text-[#B08D57]"
            >
              EDITORIAL 01
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl xl:text-5xl font-light tracking-[0.04em] leading-[1.12] uppercase"
            >
              THE NEW STANDARD OF EVERYDAY STYLE
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-sm sm:text-base text-[#B7AA98] leading-relaxed font-light"
            >
              Quiet confidence. Distinct silhouettes. Designed for the way you move.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="pt-2"
            >
              <AnimatedButton href="/shop?filter=featured" variant="ghost" cursorLabel="EXPLORE">
                EXPLORE THE EDIT
              </AnimatedButton>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
