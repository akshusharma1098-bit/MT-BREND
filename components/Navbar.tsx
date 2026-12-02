"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "WOMEN", href: "/women" },
  { label: "MEN", href: "/men" },
  { label: "SHOES", href: "/shoes" },
  { label: "ACCESSORIES", href: "/accessories" },
  { label: "NEW ARRIVALS", href: "/shop?filter=new" },
  { label: "COLLECTIONS", href: "/shop" },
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
      setScrolled(window.scrollY > 40);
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
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isTransparent
            ? "bg-transparent text-[#F7F4EE] py-6 border-b border-transparent"
            : "bg-[#F7F4EE]/92 backdrop-blur-md text-[#111111] py-3.5 border-b border-[#111111]/10"
        )}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Brand Wordmark */}
          <Link
            href="/"
            data-cursor="HOME"
            className="font-serif text-xl sm:text-2xl tracking-[0.28em] font-light uppercase whitespace-nowrap transition-opacity hover:opacity-80"
          >
            MT BREND
          </Link>

          {/* Center: Desktop Editorial Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === pathname ||
                (item.href === "/shop" && pathname === "/shop");
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "group relative text-[11px] tracking-[0.22em] uppercase font-medium py-1 transition-colors",
                    isTransparent
                      ? "text-[#F7F4EE]/90 hover:text-[#FFFFFF]"
                      : "text-[#111111]/85 hover:text-[#111111]"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute left-0 -bottom-0.5 h-[1px] bg-[#B08D57] transition-all duration-300",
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
              className="p-1.5 transition-opacity hover:opacity-70"
            >
              <Search className="h-[18px] w-[18px] stroke-[1.5]" />
            </button>

            <Link
              href="/wishlist"
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="hidden sm:inline-flex relative p-1.5 transition-opacity hover:opacity-70"
            >
              <Heart className="h-[18px] w-[18px] stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B08D57] px-1 text-[9px] font-medium text-[#FFFFFF]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              aria-label="Account"
              className="hidden sm:inline-flex p-1.5 transition-opacity hover:opacity-70"
            >
              <User className="h-[18px] w-[18px] stroke-[1.5]" />
            </Link>

            <button
              type="button"
              id="navbar-cart-button"
              onClick={openCart}
              aria-label={`Shopping bag (${cartCount} items)`}
              data-cursor="BAG"
              className="relative p-1.5 transition-opacity hover:opacity-70"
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
                    className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B08D57] px-1 text-[9px] font-semibold text-[#FFFFFF]"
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
              className="lg:hidden p-1.5 transition-opacity hover:opacity-70"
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
            className="object-cover border border-[#B08D57] shadow-lg"
          />
        ))}
      </AnimatePresence>
    </>
  );
}
