"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatINR } from "@/lib/utils";
import { BagSvg } from "@/components/svg/BagSvg";
import { AnimatedButton } from "@/components/AnimatedButton";
import { EditorialImage } from "@/components/EditorialImage";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    amountToFreeShipping,
    freeShippingProgress,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useStore();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 z-[70] bg-[#111111]/55 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.aside
            key="cart-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 bottom-0 z-[75] flex w-full max-w-md flex-col bg-[#F7F4EE] text-[#111111] shadow-2xl border-l border-[#111111]/10"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#111111]/10 px-6 py-5">
              <div>
                <h2 className="font-serif text-xl tracking-[0.14em] uppercase font-light">
                  YOUR BAG
                </h2>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#5C5852]">
                  {cartCount} {cartCount === 1 ? "PIECE" : "PIECES"}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close bag"
                className="p-2 text-[#111111] hover:text-[#B08D57] transition-colors"
              >
                <X className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="border-b border-[#111111]/10 bg-[#FFFFFF]/60 px-6 py-3.5">
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#2A2927]">
                {amountToFreeShipping > 0 ? (
                  <>
                    <span className="font-semibold text-[#111111]">
                      {formatINR(amountToFreeShipping)}
                    </span>{" "}
                    away from <span className="text-[#B08D57] font-medium">FREE SHIPPING</span>
                  </>
                ) : (
                  <span className="text-[#B08D57] font-medium">
                    COMPLIMENTARY EXPRESS SHIPPING UNLOCKED
                  </span>
                )}
              </p>
              <div className="mt-2 h-[2px] w-full bg-[#111111]/10 overflow-hidden">
                <motion.div
                  className="h-full bg-[#B08D57]"
                  initial={{ width: 0 }}
                  animate={{ width: `${freeShippingProgress}%` }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <BagSvg className="w-16 h-16 text-[#111111]/70 mb-5" />
                  <p className="font-serif text-2xl tracking-[0.1em] font-light uppercase">
                    Your bag is empty
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#5C5852]">
                    Explore our current editorial silhouettes and curated wardrobe pieces.
                  </p>
                  <div className="mt-8">
                    <AnimatedButton href="/shop" onClick={closeCart} cursorLabel="EXPLORE">
                      EXPLORE COLLECTIONS
                    </AnimatedButton>
                  </div>
                </div>
              ) : (
                <ul className="space-y-6">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.li
                        key={`${item.productId}-${item.color}-${item.size}`}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        transition={{ duration: 0.25 }}
                        className="flex gap-4 border-b border-[#111111]/10 pb-6"
                      >
                        <Link
                          href={`/product/${item.productId}`}
                          onClick={closeCart}
                          className="h-28 w-22 shrink-0 overflow-hidden bg-[#EAE3D5] border border-[#111111]/10"
                        >
                          <EditorialImage src={item.image} alt={item.name} />
                        </Link>

                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/product/${item.productId}`}
                                onClick={closeCart}
                                className="font-serif text-base leading-snug hover:text-[#B08D57] transition-colors"
                              >
                                {item.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() =>
                                  removeFromCart(item.productId, item.color, item.size)
                                }
                                aria-label={`Remove ${item.name}`}
                                className="p-1 text-[#5C5852] hover:text-[#111111] transition-colors"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="mt-1 text-[11px] tracking-[0.14em] uppercase text-[#5C5852]">
                              {item.color} · Size {item.size}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#111111]/20">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.productId, item.color, item.size, -1)
                                }
                                aria-label="Decrease quantity"
                                className="px-2.5 py-1 text-[#111111] hover:bg-[#111111]/5"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-3 text-xs font-medium">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.productId, item.color, item.size, 1)
                                }
                                aria-label="Increase quantity"
                                className="px-2.5 py-1 text-[#111111] hover:bg-[#111111]/5"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-sm font-medium">
                              {formatINR(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-[#111111]/12 bg-[#FFFFFF]/70 px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[0.22em] uppercase text-[#5C5852]">
                    Subtotal
                  </span>
                  <span className="font-serif text-xl tracking-[0.06em]">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
                <p className="text-[11px] text-[#5C5852]">
                  Taxes included. Complimentary gift packaging available at checkout.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="flex items-center justify-center border border-[#111111] py-3.5 text-[11px] tracking-[0.2em] uppercase hover:bg-[#111111] hover:text-[#F7F4EE] transition-colors"
                  >
                    VIEW BAG
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    data-cursor="CHECKOUT"
                    className="flex items-center justify-center bg-[#111111] py-3.5 text-[11px] tracking-[0.2em] uppercase text-[#F7F4EE] hover:bg-[#B08D57] transition-colors"
                  >
                    CHECKOUT
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
