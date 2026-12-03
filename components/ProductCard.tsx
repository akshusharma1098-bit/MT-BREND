"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Star } from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/lib/store";
import { formatINR } from "@/lib/utils";
import { EditorialImage } from "@/components/EditorialImage";
import { HeartSvg } from "@/components/svg/HeartSvg";

interface ProductCardProps {
  product: Product;
  index?: number;
  compact?: boolean;
}

export function ProductCard({ product, index = 0, compact = false }: ProductCardProps) {
  const { toggleWishlist, isWishlisted, openQuickView } = useStore();
  const wishlisted = isWishlisted(product.id);
  const secondaryImage = product.images[1] ?? product.images[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className="group relative flex flex-col perspective-1200"
    >
      {/* Image Frame with subtle 3D depth */}
      <div
        className="relative aspect-[3/4] overflow-hidden bg-[#EFE4D0] border border-[#111111]/12 group-hover:border-[#B8893D]/60 shadow-sm group-hover:shadow-xl transition-all duration-500"
        data-cursor="VIEW"
      >
        <Link href={`/product/${product.id}`} className="block h-full w-full">
          <EditorialImage
            src={product.images[0]}
            alt={product.name}
            className="transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
          />
          <EditorialImage
            src={secondaryImage}
            alt={`${product.name} alternate view`}
            className="absolute inset-0 opacity-0 scale-100 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        {!compact && (
          <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
            {product.newArrival && (
              <span className="bg-[#111111] px-2.5 py-1 text-[9px] tracking-[0.22em] uppercase text-[#F8F2E7]">
                NEW
              </span>
            )}
            {product.oldPrice && (
              <span className="bg-[#B8893D] px-2.5 py-1 text-[9px] tracking-[0.22em] uppercase text-[#111111] font-medium">
                ARCHIVE OFFER
              </span>
            )}
          </div>
        )}

        {/* Wishlist Action */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#F8F2E7]/94 border border-[#111111]/15 transition-all duration-300 ${
            wishlisted
              ? "opacity-100 translate-y-0"
              : "opacity-100 sm:opacity-0 sm:-translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0"
          }`}
        >
          <HeartSvg className="h-4 w-4 text-[#111111]" filled={wishlisted} />
        </button>

        {/* Quick View Bar */}
        {!compact && (
          <button
            type="button"
            onClick={() => openQuickView(product)}
            data-cursor="QUICK"
            className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 bg-[#111111]/92 py-2.5 text-[10px] tracking-[0.24em] uppercase text-[#F8F2E7] backdrop-blur-sm transition-all duration-300 opacity-100 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 hover:bg-[#B8893D] hover:text-[#111111]"
          >
            <Eye className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>QUICK VIEW</span>
          </button>
        )}
      </div>

      {/* Product Info */}
      <div className="pt-4 transition-transform duration-300 group-hover:-translate-y-0.5">
        {!compact && (
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#8D642C]">
              {product.category} · {product.subcategory}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-[#25221E]">
              <Star className="h-3 w-3 fill-[#B8893D] text-[#B8893D]" />
              <span>{product.rating}</span>
            </span>
          </div>
        )}

        <Link
          href={`/product/${product.id}`}
          className="mt-1.5 block font-serif text-base sm:text-lg font-normal leading-snug text-[#111111] group-hover:text-[#B8893D] transition-colors"
        >
          {product.name}
        </Link>

        <div className="mt-1.5 flex items-center justify-between">
          <div className="flex items-baseline gap-2.5">
            <span className="text-sm font-medium text-[#111111]">
              {formatINR(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-xs text-[#25221E]/55 line-through">
                {formatINR(product.oldPrice)}
              </span>
            )}
          </div>

          {!compact && (
            <div className="flex items-center gap-1" aria-label="Available colors">
              {product.colors.slice(0, 3).map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="h-2.5 w-2.5 rounded-full border border-[#111111]/25"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
