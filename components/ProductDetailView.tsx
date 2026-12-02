"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Minus, Plus, Ruler, Star, X, ZoomIn } from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/lib/store";
import { formatINR } from "@/lib/utils";
import { AnimatedButton } from "@/components/AnimatedButton";
import { EditorialImage } from "@/components/EditorialImage";
import { ProductGrid } from "@/components/ProductGrid";
import { HeartSvg } from "@/components/svg/HeartSvg";

interface ProductDetailViewProps {
  product: Product;
  related: Product[];
}

export function ProductDetailView({ product, related }: ProductDetailViewProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "One Size");
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>("details");

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const activeImage = product.images[activeImageIdx] ?? product.images[0];
  const wishlisted = isWishlisted(product.id);

  const handleColorSelect = (idx: number) => {
    setSelectedColorIdx(idx);
    setActiveImageIdx(idx % product.images.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const handleAddToBag = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    addToCart(product, {
      color: activeColor.name,
      colorHex: activeColor.hex,
      size: selectedSize,
      quantity,
      image: activeImage,
      sourceRect: { x: rect.left + rect.width / 2, y: rect.top },
      openDrawer: true,
    });
  };

  const handleBuyNow = () => {
    addToCart(product, {
      color: activeColor.name,
      colorHex: activeColor.hex,
      size: selectedSize,
      quantity,
      image: activeImage,
      openDrawer: false,
    });
    router.push("/checkout");
  };

  const accordions = [
    {
      id: "details",
      title: "DETAILS",
      content: (
        <ul className="space-y-2 text-sm text-[#5C5852]">
          {product.details.map((d) => (
            <li key={d} className="flex items-start gap-2.5">
              <span className="mt-2 h-1 w-1 rounded-full bg-[#B08D57] shrink-0" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "material",
      title: "MATERIAL",
      content: <p className="text-sm text-[#5C5852] leading-relaxed">{product.material}</p>,
    },
    {
      id: "fit",
      title: "SIZE & FIT",
      content: <p className="text-sm text-[#5C5852] leading-relaxed">{product.fit}</p>,
    },
    {
      id: "shipping",
      title: "SHIPPING",
      content: (
        <p className="text-sm text-[#5C5852] leading-relaxed">
          Complimentary express courier dispatch across India on orders above ₹4,999. Standard orders dispatch within 24 hours in signature MT BREND garment packaging.
        </p>
      ),
    },
    {
      id: "returns",
      title: "RETURNS",
      content: (
        <p className="text-sm text-[#5C5852] leading-relaxed">
          14-day complimentary return and size exchange from delivery date. Pieces must retain original atelier tags and unworn condition.
        </p>
      ),
    },
  ];

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#F7F4EE] text-[#111111]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#5C5852]">
          <Link href="/" className="hover:text-[#111111]">Home</Link>
          <span>/</span>
          <Link href={`/${product.category.toLowerCase()}`} className="hover:text-[#111111]">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#111111] truncate">{product.name}</span>
        </nav>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div
              onClick={() => setZoomed((z) => !z)}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setZoomed(false)}
              data-cursor={zoomed ? "RESET" : "ZOOM"}
              className="relative aspect-[3/4] overflow-hidden bg-[#EAE3D5] border border-[#111111]/12 cursor-zoom-in"
            >
              <EditorialImage
                src={activeImage}
                alt={`${product.name} — ${activeColor.name}`}
                priority
                className="transition-transform duration-300 ease-out"
              />
              {zoomed && (
                <div
                  className="pointer-events-none absolute inset-0 bg-no-repeat"
                  style={{
                    backgroundImage: `url(${activeImage})`,
                    backgroundSize: "185%",
                    backgroundPosition: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  }}
                />
              )}
              <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-[#F7F4EE]/90 px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase border border-[#111111]/12">
                <ZoomIn className="h-3.5 w-3.5" />
                <span>{zoomed ? "CLICK TO EXIT ZOOM" : "CLICK TO ZOOM"}</span>
              </span>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`aspect-[3/4] overflow-hidden border transition-all ${
                    idx === activeImageIdx
                      ? "border-[#B08D57] ring-1 ring-[#B08D57]"
                      : "border-[#111111]/12 opacity-75 hover:opacity-100"
                  }`}
                >
                  <EditorialImage src={img} alt={`${product.name} thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Purchase Controls & Accordions */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-7">
              <div>
                <p className="text-[11px] tracking-[0.32em] uppercase text-[#B08D57]">
                  MT BREND · {product.subcategory}
                </p>
                <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-light tracking-[0.03em] leading-tight">
                  {product.name}
                </h1>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl font-medium">
                      {formatINR(product.price)}
                    </span>
                    {product.oldPrice && (
                      <span className="text-sm text-[#5C5852] line-through">
                        {formatINR(product.oldPrice)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 text-xs">
                    <Star className="h-3.5 w-3.5 fill-[#B08D57] text-[#B08D57]" />
                    <span className="font-medium">{product.rating}</span>
                    <span className="text-[#5C5852]">({product.reviews} reviews)</span>
                  </div>
                </div>

                <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#5C5852]">
                  {product.description}
                </p>
              </div>

              {/* Colors */}
              <div className="pt-2 border-t border-[#111111]/10">
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#2A2927] mb-3">
                  COLOR: <span className="font-medium text-[#111111]">{activeColor.name}</span>
                </p>
                <div className="flex items-center gap-3">
                  {product.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => handleColorSelect(idx)}
                      aria-label={`Color ${color.name}`}
                      className={`h-8 w-8 rounded-full border transition-all ${
                        idx === selectedColorIdx
                          ? "ring-2 ring-[#B08D57] ring-offset-2 ring-offset-[#F7F4EE] border-[#111111]"
                          : "border-[#111111]/25 hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Sizes + Size Guide */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[11px] tracking-[0.22em] uppercase text-[#2A2927]">
                    SIZE: <span className="font-medium text-[#111111]">{selectedSize}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-[#B08D57] hover:underline"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    <span>Size Guide</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[52px] px-4 py-2.5 text-xs tracking-[0.15em] uppercase border transition-colors ${
                        selectedSize === size
                          ? "border-[#111111] bg-[#111111] text-[#F7F4EE]"
                          : "border-[#111111]/20 bg-[#FFFFFF]/60 hover:border-[#111111]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-6">
                <span className="text-[11px] tracking-[0.22em] uppercase text-[#2A2927]">
                  QUANTITY
                </span>
                <div className="inline-flex items-center border border-[#111111]/25 bg-[#FFFFFF]/60">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3.5 py-2.5 hover:bg-[#111111]/5"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="px-4 text-sm font-medium">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="px-3.5 py-2.5 hover:bg-[#111111]/5"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="space-y-3 pt-2">
                <AnimatedButton onClick={handleAddToBag} fullWidth size="lg" cursorLabel="ADD">
                  ADD TO BAG
                </AnimatedButton>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <AnimatedButton
                    onClick={handleBuyNow}
                    variant="secondary"
                    fullWidth
                    cursorLabel="BUY"
                  >
                    BUY NOW
                  </AnimatedButton>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    className={`flex items-center justify-center gap-2.5 border py-3.5 text-xs tracking-[0.22em] uppercase transition-colors ${
                      wishlisted
                        ? "border-[#B08D57] bg-[#FFFFFF] text-[#B08D57]"
                        : "border-[#111111]/30 hover:border-[#111111]"
                    }`}
                  >
                    <HeartSvg className="h-4 w-4" filled={wishlisted} />
                    <span>{wishlisted ? "WISHLISTED" : "WISHLIST"}</span>
                  </button>
                </div>
              </div>

              {/* Accordions */}
              <div className="pt-4 border-t border-[#111111]/12 divide-y divide-[#111111]/12">
                {accordions.map((item) => {
                  const isOpen = openAccordion === item.id;
                  return (
                    <div key={item.id} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(isOpen ? "" : item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between text-left text-xs tracking-[0.24em] uppercase font-medium"
                      >
                        <span>{item.title}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-[#B08D57]" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-3">{item.content}</div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Related Pieces */}
        {related.length > 0 && (
          <section className="mt-24 pt-16 border-t border-[#111111]/12">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-[#B08D57] mb-2">
                  COMPLETE THE SILHOUETTE
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-light uppercase">
                  YOU MAY ALSO ADMIRE
                </h2>
              </div>
              <Link
                href="/shop"
                className="text-xs tracking-[0.22em] uppercase border-b border-[#111111]/30 pb-1 hover:border-[#B08D57]"
              >
                SHOP ALL
              </Link>
            </div>
            <ProductGrid products={related} columns={4} />
          </section>
        )}
      </div>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSizeGuideOpen(false)}
              className="fixed inset-0 bg-[#111111]/60"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              className="relative z-10 w-full max-w-lg bg-[#F7F4EE] p-7 sm:p-9 border border-[#111111]/15 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Size Guide"
            >
              <div className="flex items-center justify-between border-b border-[#111111]/12 pb-4">
                <h3 className="font-serif text-2xl font-light uppercase">
                  ATELIER SIZE GUIDE
                </h3>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(false)}
                  aria-label="Close size guide"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-4 text-xs text-[#5C5852] leading-relaxed">
                Measurements in inches. Our tailoring favors an intentional contemporary drape.
              </p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[#111111]/20 text-[10px] tracking-[0.2em] uppercase text-[#B08D57]">
                      <th className="py-2.5 pr-4">Size</th>
                      <th className="py-2.5 pr-4">Chest</th>
                      <th className="py-2.5 pr-4">Waist</th>
                      <th className="py-2.5">Hip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#111111]/10">
                    {[
                      ["XS", "33–35", "25–27", "35–37"],
                      ["S", "36–38", "28–30", "38–40"],
                      ["M", "39–41", "31–33", "41–43"],
                      ["L", "42–44", "34–36", "44–46"],
                      ["XL", "45–47", "37–39", "47–49"],
                    ].map((row) => (
                      <tr key={row[0]}>
                        <td className="py-2.5 pr-4 font-medium">{row[0]}</td>
                        <td className="py-2.5 pr-4 text-[#5C5852]">{row[1]}</td>
                        <td className="py-2.5 pr-4 text-[#5C5852]">{row[2]}</td>
                        <td className="py-2.5 text-[#5C5852]">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
