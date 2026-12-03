"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { BrandLogo } from "@/components/BrandLogo";

const MOBILE_LINKS = [
  { label: "WOMEN", href: "/women" },
  { label: "MEN", href: "/men" },
  { label: "SHOES", href: "/shoes" },
  { label: "ACCESSORIES", href: "/accessories" },
  { label: "NEW ARRIVALS", href: "/shop?filter=new" },
  { label: "COLLECTIONS", href: "/shop" },
  { label: "LOOKBOOK", href: "/#lookbook" },
  { label: "PHILOSOPHY", href: "/#philosophy" },
];

export function MobileMenu() {
  const { isMobileMenuOpen, closeMobileMenu, wishlist } = useStore();

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          key="mobile-menu"
          initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#111111] text-[#F8F2E7] px-6 py-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className="flex items-center justify-between border-b border-[#F8F2E7]/12 pb-5">
            <BrandLogo variant="light" size="sm" />
            <button
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close menu"
              className="p-2 text-[#F8F2E7] hover:text-[#B8893D] transition-colors"
            >
              <X className="h-6 w-6 stroke-[1.4]" />
            </button>
          </div>

          <nav className="my-8 flex flex-col gap-3" aria-label="Mobile links">
            {MOBILE_LINKS.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ delay: 0.08 + idx * 0.045, duration: 0.4, ease: "easeOut" }}
              >
                <Link
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="group flex items-center justify-between py-2 border-b border-[#F8F2E7]/10"
                >
                  <span className="font-serif text-2xl sm:text-3xl tracking-[0.12em] font-light group-hover:text-[#D8B56A] transition-colors">
                    {item.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#B8893D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="flex flex-col gap-4 border-t border-[#F8F2E7]/12 pt-5 text-xs tracking-[0.2em] uppercase text-[#EFE4D0]/75">
            <div className="flex items-center justify-between">
              <Link href="/wishlist" onClick={closeMobileMenu} className="hover:text-[#D8B56A]">
                Wishlist ({wishlist.length})
              </Link>
              <Link href="/account" onClick={closeMobileMenu} className="hover:text-[#D8B56A]">
                Account
              </Link>
              <Link href="/cart" onClick={closeMobileMenu} className="hover:text-[#D8B56A]">
                Bag
              </Link>
            </div>
            <p className="text-[10px] tracking-[0.25em] text-[#B8893D]">
              WEAR YOUR IDENTITY.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
