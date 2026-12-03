"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/BrandLogo";

const NAV_LINKS = [
  { label: "WOMEN", href: "/women" },
  { label: "MEN", href: "/men" },
  { label: "SHOES", href: "/shoes" },
  { label: "ACCESSORIES", href: "/accessories" },
  { label: "NEW ARRIVALS", href: "/shop?filter=new" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  const {
    cartCount,
    wishlist,
    openCart,
    openSearch,
    openMobileMenu,
    flyingItems,
  } = useStore();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = isHome && !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 z-50 transition-all duration-500",
          scrolled ? "top-0 px-0" : "top-8 px-3 sm:px-6 lg:px-10 pt-3"
        )}
      >
        <div
          className={cn(
            "mx-auto flex items-center justify-between transition-all duration-500",
            scrolled
              ? "max-w-full bg-[#F8F2E7]/94 backdrop-blur-md text-[#111111] border-b border-[#111111]/12 px-5 sm:px-8 lg:px-12 py-3.5 shadow-sm"
              : isTransparent
              ? "max-w-[1440px] bg-[#111111]/25 backdrop-blur-sm text-[#F8F2E7] border border-[#F8F2E7]/15 px-5 sm:px-8 py-3.5"
              : "max-w-[1440px] bg-[#F8F2E7]/92 backdrop-blur-md text-[#111111] border border-[#111111]/12 px-5 sm:px-8 py-3.5"
          )}
        >
          {/* Left: Prominent Brand Logo */}
          <Link href="/" data-cursor="HOME" className="transition-opacity hover:opacity-85">
            <BrandLogo variant={isTransparent ? "light" : "dark"} size="md" />
          </Link>

          {/* Center: Floating Editorial Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 xl:gap-10"
          >
            {NAV_LINKS.map((item) => {
              const active = item.href === pathname;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "group relative text-[11px] tracking-[0.24em] uppercase font-medium py-1 transition-colors",
                    isTransparent
                      ? "text-[#F8F2E7]/90 hover:text-[#D8B56A]"
                      : "text-[#111111]/85 hover:text-[#B8893D]"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute left-0 -bottom-0.5 h-[1px] bg-[#B8893D] transition-all duration-300",
                      active ? "w-full" : "w-0 group-hover:w-full"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Utility Icons */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Open search"
              data-cursor="SEARCH"
              className="p-1.5 transition-colors hover:text-[#B8893D]"
            >
              <Search className="h-[18px] w-[18px] stroke-[1.5]" />
            </button>

            <Link
              href="/wishlist"
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="hidden sm:inline-flex relative p-1.5 transition-colors hover:text-[#B8893D]"
            >
              <Heart className="h-[18px] w-[18px] stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B8893D] px-1 text-[9px] font-medium text-[#FFFFFF]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              aria-label="Account"
              className="hidden sm:inline-flex p-1.5 transition-colors hover:text-[#B8893D]"
            >
              <User className="h-[18px] w-[18px] stroke-[1.5]" />
            </Link>

            <button
              type="button"
              id="navbar-cart-button"
              onClick={openCart}
              aria-label={`Shopping bag (${cartCount} items)`}
              data-cursor="BAG"
              className="relative p-1.5 transition-colors hover:text-[#B8893D]"
            >
              <ShoppingBag className="h-[18px] w-[18px] stroke-[1.5]" />
              <AnimatePresence mode="popLayout">
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 450, damping: 20 }}
                    className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B8893D] px-1 text-[9px] font-semibold text-[#FFFFFF]"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={openMobileMenu}
              aria-label="Open menu"
              className="lg:hidden p-1.5 transition-colors hover:text-[#B8893D]"
            >
              <Menu className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </header>

      {/* Flying-to-cart visual portal */}
      <AnimatePresence>
        {flyingItems.map((item) => (
          <motion.img
            key={item.id}
            src={item.image}
            alt=""
            aria-hidden="true"
            initial={{
              position: "fixed",
              left: item.startX - 24,
              top: item.startY - 30,
              width: 56,
              height: 72,
              opacity: 0.95,
              scale: 1,
              zIndex: 9998,
              pointerEvents: "none",
            }}
            animate={{
              left: typeof window !== "undefined" ? window.innerWidth - 52 : 1200,
              top: 22,
              width: 22,
              height: 28,
              opacity: 0.2,
              scale: 0.4,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="object-cover border border-[#B8893D] shadow-lg"
          />
        ))}
      </AnimatePresence>
    </>
  );
}
