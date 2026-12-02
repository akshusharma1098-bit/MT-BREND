"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatINR } from "@/lib/utils";
import { AnimatedButton } from "@/components/AnimatedButton";
import { EditorialImage } from "@/components/EditorialImage";
import { BagSvg } from "@/components/svg/BagSvg";

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    amountToFreeShipping,
    freeShippingProgress,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const shippingFee = amountToFreeShipping > 0 && cart.length > 0 ? 299 : 0;
  const total = cartSubtotal + shippingFee;

  return (
    <div className="pt-24 sm:pt-28 pb-24 bg-[#F7F4EE] text-[#111111] min-h-[75vh]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="border-b border-[#111111]/12 pb-8 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#B08D57]">
              ATELIER SELECTION
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-light uppercase">
              SHOPPING BAG
            </h1>
          </div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#5C5852]">
            {cartCount} {cartCount === 1 ? "ITEM" : "ITEMS"}
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-[#111111]/12 bg-[#FFFFFF]/65 py-20 px-6 text-center">
            <BagSvg className="w-16 h-16 text-[#111111] mb-6" />
            <h2 className="font-serif text-3xl font-light uppercase">
              YOUR BAG IS CURRENTLY EMPTY
            </h2>
            <p className="mt-3 max-w-md text-sm text-[#5C5852]">
              Explore our seasonal releases across womenswear, menswear, footwear, and objects.
            </p>
            <div className="mt-8">
              <AnimatedButton href="/shop" cursorLabel="SHOP">
                EXPLORE COLLECTIONS
              </AnimatedButton>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Items Table */}
            <div className="lg:col-span-8 space-y-6">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.color}-${item.size}`}
                  className="flex flex-col sm:flex-row gap-6 border border-[#111111]/12 bg-[#FFFFFF]/70 p-5"
                >
                  <Link
                    href={`/product/${item.productId}`}
                    className="h-36 w-28 shrink-0 overflow-hidden bg-[#EAE3D5] border border-[#111111]/10"
                  >
                    <EditorialImage src={item.image} alt={item.name} />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[10px] tracking-[0.22em] uppercase text-[#B08D57]">
                          {item.category}
                        </p>
                        <Link
                          href={`/product/${item.productId}`}
                          className="mt-1 block font-serif text-xl hover:text-[#B08D57] transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1.5 text-xs tracking-[0.14em] uppercase text-[#5C5852]">
                          Color: {item.color} · Size: {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.productId, item.color, item.size)
                        }
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 text-[#5C5852] hover:text-[#111111]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-5 flex items-center justify-between pt-4 border-t border-[#111111]/10">
                      <div className="inline-flex items-center border border-[#111111]/20">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.color, item.size, -1)
                          }
                          aria-label="Decrease quantity"
                          className="px-3 py-1.5 hover:bg-[#111111]/5"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-4 text-xs font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.color, item.size, 1)
                          }
                          aria-label="Increase quantity"
                          className="px-3 py-1.5 hover:bg-[#111111]/5"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="font-medium text-base">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Sidebar */}
            <aside className="lg:col-span-4">
              <div className="border border-[#111111]/15 bg-[#FFFFFF] p-7 sm:p-8 space-y-6 lg:sticky lg:top-28">
                <h2 className="font-serif text-2xl font-light uppercase border-b border-[#111111]/10 pb-4">
                  ORDER SUMMARY
                </h2>

                <div>
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#2A2927]">
                    {amountToFreeShipping > 0 ? (
                      <>
                        {formatINR(amountToFreeShipping)} away from{" "}
                        <span className="text-[#B08D57] font-medium">FREE SHIPPING</span>
                      </>
                    ) : (
                      <span className="text-[#B08D57] font-medium">
                        COMPLIMENTARY SHIPPING UNLOCKED
                      </span>
                    )}
                  </p>
                  <div className="mt-2 h-[2px] w-full bg-[#111111]/10">
                    <motion.div
                      className="h-full bg-[#B08D57]"
                      animate={{ width: `${freeShippingProgress}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                </div>

                <div className="space-y-3 text-sm border-t border-[#111111]/10 pt-4">
                  <div className="flex justify-between">
                    <span className="text-[#5C5852]">Subtotal</span>
                    <span>{formatINR(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C5852]">Express Courier</span>
                    <span>{shippingFee === 0 ? "Complimentary" : formatINR(shippingFee)}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#111111]/12 pt-4 text-base font-medium">
                    <span>Total (Incl. GST)</span>
                    <span className="font-serif text-xl">{formatINR(total)}</span>
                  </div>
                </div>

                <AnimatedButton href="/checkout" fullWidth size="lg" cursorLabel="PAY">
                  PROCEED TO CHECKOUT
                </AnimatedButton>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
