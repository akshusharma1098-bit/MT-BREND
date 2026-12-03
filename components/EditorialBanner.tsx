"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { AnimatedButton } from "@/components/AnimatedButton";
import { EditorialImage } from "@/components/EditorialImage";

export function EditorialBanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      id="editorial"
      ref={containerRef}
      aria-label="Split Editorial Fashion Section"
      className="relative bg-[#EFE4D0] text-[#111111] py-16 sm:py-24 lg:py-20 my-6 sm:my-10 overflow-visible border-y border-[#111111]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT 50%: Overlapping Fashion Image */}
          <motion.div
            initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.6 }}
            whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:-my-14 z-10"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#111111] border border-[#111111]/15 shadow-2xl">
              <motion.div style={{ y: parallaxY }} className="h-[110%] w-full -mt-[5%]">
                <EditorialImage
                  src="/images/editorial-everyday.svg"
                  alt="The New Standard of Everyday Style"
                />
              </motion.div>
              <div className="absolute bottom-6 left-6 bg-[#111111]/90 border border-[#B8893D]/50 px-4 py-2">
                <span className="text-[10px] tracking-[0.28em] uppercase text-[#D8B56A]">
                  EDITORIAL ISSUE 04
                </span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT 50%: Asymmetric Oversized Typography */}
          <div className="lg:pl-8 xl:pl-14 space-y-7 py-4">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="text-[11px] tracking-[0.34em] uppercase text-[#8D642C] font-medium"
            >
              ATELIER TAILORING
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl xl:text-6xl font-normal tracking-[0.03em] leading-[1.02] uppercase"
            >
              THE NEW
              <br />
              STANDARD
              <br />
              <span className="italic font-light text-[#8D642C]">OF EVERYDAY</span>
              <br />
              STYLE.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="max-w-md text-sm sm:text-base text-[#25221E]/80 leading-relaxed font-light"
            >
              Quiet confidence meets architectural proportion. Every silhouette is engineered for effortless transition from studio daylight to evening skyline.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="pt-2"
            >
              <AnimatedButton href="/shop?filter=featured" variant="primary" size="lg" cursorLabel="EXPLORE">
                EXPLORE THE EDIT
              </AnimatedButton>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
