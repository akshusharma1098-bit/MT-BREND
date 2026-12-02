"use client";

import Link from "next/link";
import { Newsletter } from "@/components/Newsletter";

const FOOTER_GROUPS = [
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
    title: "COMPANY",
    links: [
      { label: "About", href: "/#editorial" },
      { label: "Contact", href: "/account" },
      { label: "Careers", href: "/shop" },
    ],
  },
  {
    title: "SUPPORT",
    links: [
      { label: "Shipping", href: "/checkout" },
      { label: "Returns", href: "/account" },
      { label: "FAQ", href: "/shop" },
    ],
  },
  {
    title: "LEGAL",
    links: [
      { label: "Privacy", href: "/account" },
      { label: "Terms", href: "/account" },
    ],
  },
];

const SOCIALS = ["Instagram", "Pinterest", "Facebook", "TikTok"];

export function Footer() {
  return (
    <footer
      id="footer"
      className="bg-[#111111] text-[#F7F4EE] border-t border-[#F7F4EE]/10 pt-16 sm:pt-24 pb-10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Row: Oversized Brand Mark + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#F7F4EE]/12">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <Link
                href="/"
                className="font-serif text-4xl sm:text-6xl xl:text-7xl tracking-[0.22em] font-light uppercase block"
              >
                MT BREND
              </Link>
              <p className="mt-4 text-xs tracking-[0.35em] uppercase text-[#B7AA98]">
                WEAR YOUR IDENTITY.
              </p>
            </div>
            <p className="mt-8 max-w-sm text-xs leading-relaxed text-[#B7AA98]/80">
              Contemporary luxury silhouettes crafted for movement, proportion, and quiet permanence. Flagship Studio: Mumbai / New Delhi / London.
            </p>
          </div>

          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <Newsletter />
          </div>
        </div>

        {/* Middle Row: Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-8 py-14 border-b border-[#F7F4EE]/12">
          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h4 className="text-[11px] tracking-[0.26em] uppercase text-[#B08D57] mb-5">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group relative inline-block text-sm text-[#F7F4EE]/80 hover:text-[#FFFFFF] transition-colors"
                    >
                      <span>{link.label}</span>
                      <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#B08D57] transition-all duration-300 group-hover:w-full" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <h4 className="text-[11px] tracking-[0.26em] uppercase text-[#B08D57] mb-5">
              SOCIAL
            </h4>
            <ul className="flex flex-wrap lg:flex-col gap-4 lg:gap-3">
              {SOCIALS.map((social) => (
                <li key={social}>
                  <a
                    href={`#${social.toLowerCase()}`}
                    onClick={(e) => e.preventDefault()}
                    className="group relative inline-block text-sm text-[#F7F4EE]/80 hover:text-[#FFFFFF] transition-colors"
                  >
                    <span>{social}</span>
                    <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#B08D57] transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] tracking-[0.2em] uppercase text-[#B7AA98]/70">
          <p>© {new Date().getFullYear()} MT BREND. ALL RIGHTS RESERVED.</p>
          <p>PRICES IN INR — COMPLIMENTARY SHIPPING ABOVE ₹4,999</p>
        </div>
      </div>
    </footer>
  );
}
