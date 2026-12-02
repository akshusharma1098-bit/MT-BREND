"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EditorialImage } from "@/components/EditorialImage";
import { HangerSvg } from "@/components/svg/HangerSvg";
import { SneakerSvg } from "@/components/svg/SneakerSvg";
import { JewellerySvg } from "@/components/svg/JewellerySvg";

interface ShowcaseCard {
  title: string;
  tag: string;
  image: string;
  href: string;
}

interface ShowcaseGroup {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  Icon: React.ComponentType<{ className?: string }>;
  items: ShowcaseCard[];
}

const SHOWCASE_GROUPS: ShowcaseGroup[] = [
  {
    id: "clothes-showcase",
    eyebrow: "01 / APPAREL REFERENCE",
    title: "CLOTHES",
    description:
      "Architectural coats, bias-cut satin, organic European flax co-ords, and heavyweight overshirts.",
    ctaLabel: "EXPLORE CLOTHES",
    ctaHref: "/shop",
    Icon: HangerSvg,
    items: [
      {
        title: "Atelier Wool Coat",
        tag: "Outerwear",
        image: "/images/showcase/clothes-1.svg",
        href: "/product/w-oversized-blazer",
      },
      {
        title: "Nocturne Satin Dress",
        tag: "Evening",
        image: "/images/showcase/clothes-2.svg",
        href: "/product/w-satin-evening-dress",
      },
      {
        title: "Solstice Linen Co-Ord",
        tag: "Tailoring",
        image: "/images/showcase/clothes-3.svg",
        href: "/product/w-linen-coord",
      },
      {
        title: "Signature Overshirt",
        tag: "Menswear",
        image: "/images/showcase/clothes-4.svg",
        href: "/product/m-oversized-shirt",
      },
    ],
  },
  {
    id: "shoes-showcase",
    eyebrow: "02 / FOOTWEAR REFERENCE",
    title: "SHOES",
    description:
      "Full-grain calfskin sneakers, Goodyear-welted suede Chelsea boots, hand-sewn loafers, and sculpted heels.",
    ctaLabel: "EXPLORE SHOES",
    ctaHref: "/shoes",
    Icon: SneakerSvg,
    items: [
      {
        title: "Kinetix Leather Sneaker",
        tag: "Sneakers",
        image: "/images/showcase/shoes-1.svg",
        href: "/product/s-minimal-sneakers",
      },
      {
        title: "Sovereign Chelsea Boot",
        tag: "Boots",
        image: "/images/showcase/shoes-2.svg",
        href: "/product/s-chelsea-boots",
      },
      {
        title: "Atelier Penny Loafer",
        tag: "Loafers",
        image: "/images/showcase/shoes-3.svg",
        href: "/product/s-classic-loafers",
      },
      {
        title: "Aurelia Sculpted Heel",
        tag: "Heels",
        image: "/images/showcase/shoes-4.svg",
        href: "/product/s-leather-heels",
      },
    ],
  },
  {
    id: "jewellery-showcase",
    eyebrow: "03 / FINE OBJECTS REFERENCE",
    title: "JEWELLERY",
    description:
      "Minimalist signet rings, cocoa-enamel pendants, matte brass open cuffs, and architectural pearl drops.",
    ctaLabel: "EXPLORE JEWELLERY",
    ctaHref: "/accessories",
    Icon: JewellerySvg,
    items: [
      {
        title: "Solitaire Signet Ring",
        tag: "Rings",
        image: "/images/showcase/jewellery-1.svg",
        href: "/accessories",
      },
      {
        title: "Atelier Pendant Necklace",
        tag: "Necklaces",
        image: "/images/showcase/jewellery-2.svg",
        href: "/accessories",
      },
      {
        title: "Sculpted Open Cuff",
        tag: "Bracelets",
        image: "/images/showcase/jewellery-3.svg",
        href: "/accessories",
      },
      {
        title: "Architectural Drop Earrings",
        tag: "Earrings",
        image: "/images/showcase/jewellery-4.svg",
        href: "/accessories",
      },
    ],
  },
];

export function CategoryIconShowcase() {
  return (
    <section
      aria-label="Clothes, Shoes, and Jewellery Showcases"
      className="bg-[#F7F4EE] text-[#111111] py-20 sm:py-28 border-b border-[#111111]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-20 sm:space-y-24">
        {SHOWCASE_GROUPS.map((group, groupIdx) => {
          const Icon = group.Icon;
          return (
            <div
              key={group.id}
              id={group.id}
              className="border-t border-[#111111]/12 pt-12 sm:pt-14"
            >
              {/* Icon + Title Header */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55 }}
                className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
              >
                <div className="flex items-start gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-[#111111]/15 bg-[#FFFFFF]/80 text-[#111111] rounded-2xl">
                    <Icon className="w-9 h-9" />
                  </div>
                  <div>
                    <p className="text-[11px] tracking-[0.3em] uppercase text-[#B08D57]">
                      {group.eyebrow}
                    </p>
                    <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-light tracking-[0.06em] uppercase">
                      {group.title}
                    </h2>
                    <p className="mt-2 max-w-xl text-sm text-[#5C5852]">
                      {group.description}
                    </p>
                  </div>
                </div>

                <Link
                  href={group.ctaHref}
                  data-cursor="EXPLORE"
                  className="group inline-flex items-center gap-2.5 self-start md:self-auto border border-[#111111]/25 px-6 py-3 text-[11px] tracking-[0.22em] uppercase hover:border-[#B08D57] transition-colors"
                >
                  <span>{group.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>

              {/* 4-Card Reference Visual Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {group.items.map((item, itemIdx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: (groupIdx * 0.04) + itemIdx * 0.06,
                    }}
                  >
                    <Link
                      href={item.href}
                      data-cursor="VIEW"
                      className="group block border border-[#111111]/12 bg-[#FFFFFF] overflow-hidden"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE3D5]">
                        <EditorialImage
                          src={item.image}
                          alt={`${group.title} — ${item.title}`}
                          className="transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <span className="absolute left-3 top-3 bg-[#F7F4EE]/92 px-2.5 py-1 text-[9px] tracking-[0.22em] uppercase text-[#111111]">
                          {item.tag}
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-4 py-3.5 border-t border-[#111111]/10">
                        <span className="font-serif text-sm sm:text-base truncate group-hover:text-[#B08D57] transition-colors">
                          {item.title}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#5C5852] group-hover:text-[#B08D57] group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
