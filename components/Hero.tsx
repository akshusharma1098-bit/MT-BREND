"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { AnimatedButton } from "@/components/AnimatedButton";
import { EditorialImage } from "@/components/EditorialImage";
import { HandbagSvg } from "@/components/svg/HandbagSvg";
import { SneakerSvg } from "@/components/svg/SneakerSvg";
import { FashionTagSvg } from "@/components/svg/FashionTagSvg";

interface HeroProps {
  ready?: boolean;
}

const subscribeNoop = () => () => {};

function get3DSnapshot(): boolean {
  const isTouch =
    window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return !isTouch && !reduced;
}

export function Hero({ ready = true }: HeroProps) {
  const enable3D = useSyncExternalStore(subscribeNoop, get3DSnapshot, () => false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.6 });

  const bgX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const bgY = useTransform(smoothY, [-1, 1], [-10, 10]);

  const modelRotateY = useTransform(smoothX, [-1, 1], [-4, 4]);
  const modelRotateX = useTransform(smoothY, [-1, 1], [3, -3]);
  const modelX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const modelY = useTransform(smoothY, [-1, 1], [-8, 8]);

  const obj1X = useTransform(smoothX, [-1, 1], [22, -22]);
  const obj1Y = useTransform(smoothY, [-1, 1], [16, -16]);

  const obj2X = useTransform(smoothX, [-1, 1], [-28, 28]);
  const obj2Y = useTransform(smoothY, [-1, 1], [-18, 18]);

  const obj3X = useTransform(smoothX, [-1, 1], [18, -18]);
  const obj3Y = useTransform(smoothY, [-1, 1], [-22, 22]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enable3D) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToExplore = () => {
    const target = document.getElementById("category-rail");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="MT BREND 2026 Collection Hero"
      className="relative min-h-[94vh] lg:min-h-screen w-full overflow-hidden bg-[#111111] text-[#F8F2E7] pt-28 sm:pt-32 pb-16 flex flex-col justify-between perspective-1200"
    >
      {/* Subtle 3D Shifting Studio Backdrop */}
      <motion.div
        style={enable3D ? { x: bgX, y: bgY } : undefined}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="absolute -top-28 right-[-8%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(184,137,61,0.22)_0%,rgba(37,34,30,0.28)_45%,transparent_72%)]" />
        <div className="absolute bottom-[-15%] left-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(248,242,231,0.06)_0%,transparent_65%)]" />
        <div className="absolute inset-y-0 left-[8%] w-px bg-[#F8F2E7]/[0.06] hidden lg:block" />
        <div className="absolute inset-y-0 right-[8%] w-px bg-[#B8893D]/[0.14] hidden lg:block" />
      </motion.div>

      {/* Main Asymmetric Composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT: Asymmetric Typography & CTA */}
          <div className="lg:col-span-6 space-y-7 lg:pr-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="inline-flex items-center gap-3 border border-[#B8893D]/40 bg-[#25221E]/70 px-4 py-1.5"
            >
              <span className="h-1.5 w-1.5 rotate-45 bg-[#D8B56A]" />
              <span className="text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-[#D8B56A] font-medium">
                MT BREND / 2026 COLLECTION
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 42, opacity: 0 }}
                animate={ready ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-5xl sm:text-7xl xl:text-[5.8rem] font-normal tracking-[0.04em] leading-[0.95] uppercase text-[#F8F2E7]"
              >
                <span className="block">WEAR</span>
                <span className="block text-[#D8B56A] italic font-light">YOUR</span>
                <span className="block">IDENTITY.</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.5 }}
              className="max-w-md text-sm sm:text-base leading-relaxed text-[#EFE4D0]/80 font-light"
            >
              Architectural tailoring, sculpted outerwear, and tactile luxury crafted for contemporary movement.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.68 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <AnimatedButton href="/shop" variant="ivory" size="lg" cursorLabel="SHOP">
                SHOP COLLECTION
              </AnimatedButton>
              <AnimatedButton href="/women" variant="ghost" size="lg" cursorLabel="WOMEN">
                WOMEN &amp; MEN
              </AnimatedButton>
            </motion.div>
          </div>

          {/* RIGHT: Bleeding Model Showcase + Floating 3D Objects */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ clipPath: "inset(10% 6% 10% 6%)", opacity: 0.3 }}
              animate={ready ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 } : {}}
              transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={
                enable3D
                  ? {
                      rotateY: modelRotateY,
                      rotateX: modelRotateX,
                      x: modelX,
                      y: modelY,
                      transformStyle: "preserve-3d",
                    }
                  : undefined
              }
              className="relative w-full max-w-[480px] lg:max-w-[540px] lg:-mr-6 overflow-visible"
            >
              {/* Gold Architectural Offset Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 sm:-inset-5 border border-[#B8893D]/40 translate-x-3 translate-y-3"
              />

              {/* Main Campaign Model Image */}
              <div className="relative aspect-[4/5] bg-[#25221E] border border-[#F8F2E7]/15 shadow-2xl overflow-hidden">
                <EditorialImage
                  src="/images/hero-editorial.svg"
                  alt="MT BREND 2026 Editorial Campaign Silhouette"
                  priority
                  className="scale-105 transition-transform duration-700"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <p className="text-[9px] tracking-[0.28em] uppercase text-[#D8B56A]">
                      LOOK 01 · RUNWAY ARCHIVE
                    </p>
                    <p className="font-serif text-lg text-[#F8F2E7] mt-0.5">
                      Atelier Tailored Coat
                    </p>
                  </div>
                  <Link
                    href="/product/w-oversized-blazer"
                    className="border border-[#B8893D]/60 bg-[#111111]/80 px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase text-[#F8F2E7] hover:bg-[#B8893D] hover:text-[#111111] transition-colors"
                  >
                    INSPECT
                  </Link>
                </div>
              </div>

              {/* Floating 3D Object 1: Handbag (Top Left Overlap) */}
              <motion.div
                style={enable3D ? { x: obj1X, y: obj1Y } : undefined}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute -left-10 top-10 z-20 items-center gap-3 bg-[#111111]/92 border border-[#B8893D]/55 px-4 py-3 shadow-2xl backdrop-blur-md"
              >
                <Link href="/product/a-shoulder-bag" className="flex items-center gap-3 group">
                  <HandbagSvg className="h-8 w-8 text-[#D8B56A]" />
                  <div>
                    <p className="text-[9px] tracking-[0.24em] uppercase text-[#B8893D]">BAG</p>
                    <p className="text-xs font-serif text-[#F8F2E7] group-hover:text-[#D8B56A]">
                      Avenue Calfskin
                    </p>
                  </div>
                </Link>
              </motion.div>

              {/* Floating 3D Object 2: Sunglasses (Top Right Overlap) */}
              <motion.div
                style={enable3D ? { x: obj2X, y: obj2Y } : undefined}
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute -right-8 top-24 z-20 items-center gap-3 bg-[#F8F2E7] text-[#111111] border border-[#B8893D] px-4 py-2.5 shadow-2xl"
              >
                <Link href="/product/a-statement-sunglasses" className="flex items-center gap-2.5 group">
                  <svg viewBox="0 0 48 20" fill="none" className="w-8 h-4 text-[#111111]" aria-hidden="true">
                    <rect x="2" y="3" width="18" height="13" rx="3" stroke="currentColor" strokeWidth="1.6" />
                    <rect x="28" y="3" width="18" height="13" rx="3" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M20 7C22 5 26 5 28 7" stroke="#B8893D" strokeWidth="1.6" />
                  </svg>
                  <div>
                    <p className="text-[8px] tracking-[0.24em] uppercase text-[#8D642C]">EYEWEAR</p>
                    <p className="text-[11px] font-medium">Solstice Acetate</p>
                  </div>
                </Link>
              </motion.div>

              {/* Floating 3D Object 3: Sneaker (Bottom Left Overlap) */}
              <motion.div
                style={enable3D ? { x: obj3X, y: obj3Y } : undefined}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute -left-8 -bottom-6 z-20 items-center gap-3 bg-[#25221E]/95 border border-[#F8F2E7]/20 px-4 py-3 shadow-2xl backdrop-blur-md"
              >
                <Link href="/product/s-minimal-sneakers" className="flex items-center gap-3 group">
                  <SneakerSvg className="h-8 w-8 text-[#F8F2E7]" />
                  <div>
                    <p className="text-[9px] tracking-[0.24em] uppercase text-[#D8B56A]">SHOE</p>
                    <p className="text-xs font-serif text-[#F8F2E7]">Kinetix Leather</p>
                  </div>
                </Link>
              </motion.div>

              {/* Floating 3D Object 4: Fashion Tag (Bottom Right Overlap) */}
              <motion.div
                style={enable3D ? { x: obj1X, y: obj2Y } : undefined}
                className="hidden md:flex absolute -right-6 -bottom-4 z-20 items-center gap-2 bg-[#111111] border border-[#B8893D]/60 px-3.5 py-2.5 shadow-xl"
              >
                <FashionTagSvg className="h-6 w-6 text-[#D8B56A]" />
                <span className="text-[9px] tracking-[0.24em] uppercase text-[#EFE4D0]">
                  EDITION 04
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Anchor */}
      <div className="relative z-10 mt-10 flex justify-center">
        <button
          type="button"
          onClick={scrollToExplore}
          data-cursor="SCROLL"
          className="inline-flex items-center gap-2.5 text-[10px] tracking-[0.34em] uppercase text-[#EFE4D0]/70 hover:text-[#D8B56A] transition-colors"
        >
          <span>EXPLORE SHOWROOM</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-3.5 w-3.5 stroke-[1.4]" />
          </motion.span>
        </button>
      </div>
    </section>
  );
}
