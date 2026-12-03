"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

const FOOTER_COLUMNS = [
  {
    title: "SHOP",
    links: [
      { label: "Women", href: "/women" },
      { label: "Men", href: "/men" },
      { label: "Shoes", href: "/shoes" },
      { label: "Accessories", href: "/accessories" },
    ],
  },
  {
    title: "EXPLORE",
    links: [
      { label: "New Arrivals", href: "/shop?filter=new" },
      { label: "Collections", href: "/shop" },
      { label: "Lookbook", href: "/#lookbook" },
    ],
  },
  {
    title: "SUPPORT",
    links: [
      { label: "Shipping", href: "/checkout" },
      { label: "Returns", href: "/account" },
      { label: "FAQ", href: "/shop" },
      { label: "Contact", href: "/account" },
    ],
  },
  {
    title: "SOCIAL",
    links: [
      { label: "Instagram", href: "#instagram", external: true },
      { label: "Pinterest", href: "#pinterest", external: true },
      { label: "TikTok", href: "#tiktok", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer
      id="footer"
      className="bg-[#111111] text-[#F8F2E7] pt-18 sm:pt-24 pb-10 border-t border-[#B8893D]/25"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Large Logo */}
        <div className="pb-14 border-b border-[#F8F2E7]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <Link href="/" className="inline-block">
              <BrandLogo variant="light" size="xl" />
            </Link>
            <p className="mt-4 text-xs tracking-[0.36em] uppercase text-[#D8B56A]">
              WEAR YOUR IDENTITY.
            </p>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[#EFE4D0]/65">
            Luxury Editorial Fashion &amp; Digital Showroom. Mumbai · New Delhi · London.
          </p>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-14 border-b border-[#F8F2E7]/12">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] tracking-[0.28em] uppercase text-[#B8893D] mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((item) => (
                  <li key={item.label}>
                    {"external" in item && item.external ? (
                      <a
                        href={item.href}
                        onClick={(e) => e.preventDefault()}
                        className="group relative inline-block text-sm text-[#EFE4D0]/80 hover:text-[#D8B56A] transition-colors"
                      >
                        <span>{item.label}</span>
                        <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#B8893D] transition-all duration-300 group-hover:w-full" />
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="group relative inline-block text-sm text-[#EFE4D0]/80 hover:text-[#D8B56A] transition-colors"
                      >
                        <span>{item.label}</span>
                        <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#B8893D] transition-all duration-300 group-hover:w-full" />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] tracking-[0.22em] uppercase text-[#EFE4D0]/60">
          <p>© 2026 MT BREND</p>
          <div className="flex items-center gap-6">
            <Link href="/account" className="hover:text-[#D8B56A] transition-colors">
              Privacy
            </Link>
            <Link href="/account" className="hover:text-[#D8B56A] transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
