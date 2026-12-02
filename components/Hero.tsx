"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { AnimatedButton } from "@/components/AnimatedButton";
import { EditorialImage } from "@/components/EditorialImage";

interface HeroProps {
  ready?: boolean;
}

export function Hero({ ready = true }: HeroProps) {
  const scrollToExplore = () => {
    const target = document.getElementById("explore-collections");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      aria-label="MT BREND Hero"
      className="relative min-h-[92vh] sm:min-h-screen w-full overflow-hidden bg-[#111111] text-[#F7F4EE] flex flex-col justify-between"
    >
      {/* Background Editorial Visual with clip-path reveal + slow scale */}
      <motion.div
        initial={{ clipPath: "inset(8% 4% 8% 4%)", opacity: 0.4 }}
        animate={
          ready
            ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
            : { clipPath: "inset(8% 4% 8% 4%)", opacity: 0.4 }
        }
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 12, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          className="h-full w-full"
        >
          <EditorialImage
            src="/images/hero-editorial.svg"
            alt="MT BREND Contemporary Fashion Editorial"
            priority
            className="h-full w-full object-cover opacity-85"
          />
        </motion.div>
        {/* Subtle Editorial Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#111111]/60 via-[#111111]/35 to-[#111111]/80"
          aria-hidden="true"
        />
      </motion.div>

      {/* Top Spacer for Fixed Transparent Navbar */}
      <div className="h-24 sm:h-28" />

      {/* Center Typography Composition */}
      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-5 text-center">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
          className="text-xs sm:text-sm tracking-[0.45em] uppercase text-[#B08D57] font-medium"
        >
          MT BREND
        </motion.p>

        <div className="overflow-hidden mt-5 sm:mt-6">
          <motion.h1
            initial={{ y: "100%", opacity: 0 }}
            animate={ready ? { y: "0%", opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-[0.06em] leading-[1.03] uppercase text-[#F7F4EE]"
          >
            WEAR YOUR IDENTITY.
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.65, ease: "easeOut" }}
          className="mt-6 max-w-lg text-sm sm:text-base tracking-[0.08em] text-[#F7F4EE]/80 font-light"
        >
          Contemporary fashion for modern expression.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.85, ease: "easeOut" }}
          className="mt-9 sm:mt-11 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
        >
          <AnimatedButton href="/women" variant="ivory" size="lg" cursorLabel="WOMEN">
            SHOP WOMEN
          </AnimatedButton>
          <AnimatedButton href="/men" variant="ghost" size="lg" cursorLabel="MEN">
            SHOP MEN
          </AnimatedButton>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 1.05 }}
        className="relative z-10 pb-8 sm:pb-10 flex justify-center"
      >
        <button
          type="button"
          onClick={scrollToExplore}
          data-cursor="SCROLL"
          className="group inline-flex flex-col items-center gap-2 text-[10px] tracking-[0.35em] uppercase text-[#B7AA98] hover:text-[#F7F4EE] transition-colors"
        >
          <span>SCROLL</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4 stroke-[1.3]" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}
