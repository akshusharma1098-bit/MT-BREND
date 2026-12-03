"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CreditCard, Heart, LogOut, MapPin, Package, Settings, User } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/lib/store";
import { formatINR } from "@/lib/utils";
import { AnimatedButton } from "@/components/AnimatedButton";
import { EditorialImage } from "@/components/EditorialImage";
import { BrandLogo } from "@/components/BrandLogo";

type TabId =
  | "profile"
  | "orders"
  | "wishlist"
  | "addresses"
  | "payments"
  | "settings";

const TABS: Array<{ id: TabId; label: string; Icon: typeof User }> = [
  { id: "profile", label: "Profile", Icon: User },
  { id: "orders", label: "Orders", Icon: Package },
  { id: "wishlist", label: "Wishlist", Icon: Heart },
  { id: "addresses", label: "Saved Addresses", Icon: MapPin },
  { id: "payments", label: "Payment Methods", Icon: CreditCard },
  { id: "settings", label: "Settings", Icon: Settings },
];

export default function AccountPage() {
  const { orders, wishlist, addresses, removeAddress, addAddress } = useStore();
  const [activeTab, setActiveTab] = useState<TabId>("profile");
  const [signedOut, setSignedOut] = useState(false);

  const [newLabel, setNewLabel] = useState("");
  const [newLine1, setNewLine1] = useState("");
  const [newCity, setNewCity] = useState("");

  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  if (signedOut) {
    return (
      <div className="pt-32 pb-24 bg-[#F8F2E7] text-[#111111] min-h-[75vh] px-5 flex flex-col items-center justify-center text-center">
        <p className="text-[11px] tracking-[0.32em] uppercase text-[#B8893D]">
          ATELIER SESSION CLOSED
        </p>
        <h1 className="mt-3 font-display text-4xl font-light uppercase">
          YOU HAVE SIGNED OUT
        </h1>
        <p className="mt-3 max-w-md text-sm text-[#25221E]">
          Return anytime to review your archive orders, saved silhouettes, and private atelier invitations.
        </p>
        <div className="mt-8 flex gap-4">
          <AnimatedButton onClick={() => setSignedOut(false)} cursorLabel="SIGN IN">
            SIGN BACK IN
          </AnimatedButton>
          <AnimatedButton href="/shop" variant="outline" cursorLabel="SHOP">
            BROWSE ARCHIVE
          </AnimatedButton>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#F8F2E7] text-[#111111] min-h-[80vh]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Atelier Header */}
        <div className="border-b border-[#111111]/12 pb-8 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="mb-4">
              <BrandLogo variant="dark" size="sm" />
            </div>
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#B8893D]">
              PRIVATE CLIENT PORTAL
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-light uppercase">
              AARAV MEHTA
            </h1>
            <p className="mt-2 text-xs tracking-[0.2em] uppercase text-[#25221E]">
              ATELIER MEMBER SINCE 2024 · MUMBAI STUDIO
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSignedOut(true)}
            className="inline-flex items-center gap-2 border border-[#111111]/25 px-5 py-2.5 text-[11px] tracking-[0.22em] uppercase hover:bg-[#111111] hover:text-[#F8F2E7] transition-colors self-start sm:self-auto"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>LOGOUT</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3">
            <nav aria-label="Account sections" className="flex lg:flex-col gap-2 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
              {TABS.map((tab) => {
                const Icon = tab.Icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 whitespace-nowrap px-4 py-3.5 text-left text-xs tracking-[0.2em] uppercase border transition-colors ${
                      active
                        ? "border-[#111111] bg-[#111111] text-[#F8F2E7]"
                        : "border-[#111111]/10 bg-[#FFFFFF]/70 text-[#25221E] hover:border-[#B8893D]"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${active ? "text-[#B8893D]" : ""}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Content Panel */}
          <div className="lg:col-span-9">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="border border-[#111111]/12 bg-[#FFFFFF] p-6 sm:p-10"
            >
              {activeTab === "profile" && (
                <div className="space-y-8">
                  <div className="border-b border-[#111111]/10 pb-5">
                    <h2 className="font-serif text-2xl sm:text-3xl font-light uppercase">
                      CLIENT PROFILE
                    </h2>
                    <p className="mt-1 text-sm text-[#25221E]">
                      Personal identity details and atelier preferences.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="border border-[#111111]/10 bg-[#F8F2E7]/55 p-5">
                      <p className="text-[10px] tracking-[0.24em] uppercase text-[#B8893D]">
                        FULL NAME
                      </p>
                      <p className="mt-2 font-serif text-xl">Aarav Mehta</p>
                    </div>
                    <div className="border border-[#111111]/10 bg-[#F8F2E7]/55 p-5">
                      <p className="text-[10px] tracking-[0.24em] uppercase text-[#B8893D]">
                        EMAIL
                      </p>
                      <p className="mt-2 font-serif text-xl">aarav.mehta@atelier.in</p>
                    </div>
                    <div className="border border-[#111111]/10 bg-[#F8F2E7]/55 p-5">
                      <p className="text-[10px] tracking-[0.24em] uppercase text-[#B8893D]">
                        TELEPHONE
                      </p>
                      <p className="mt-2 font-serif text-xl">+91 98204 51190</p>
                    </div>
                    <div className="border border-[#111111]/10 bg-[#F8F2E7]/55 p-5">
                      <p className="text-[10px] tracking-[0.24em] uppercase text-[#B8893D]">
                        PREFERRED TAILORING
                      </p>
                      <p className="mt-2 font-serif text-xl">Size M / UK 9</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "orders" && (
                <div className="space-y-6">
                  <div className="border-b border-[#111111]/10 pb-5">
                    <h2 className="font-serif text-2xl sm:text-3xl font-light uppercase">
                      ORDER ARCHIVE ({orders.length})
                    </h2>
                  </div>

                  <div className="space-y-5">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="border border-[#111111]/12 bg-[#F8F2E7]/45 p-5 sm:p-6 space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111111]/10 pb-4">
                          <div>
                            <p className="text-[10px] tracking-[0.24em] uppercase text-[#B8893D]">
                              ORDER {order.id}
                            </p>
                            <p className="text-xs text-[#25221E] mt-1">
                              Placed on {order.date} · {order.paymentMethod}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="inline-block bg-[#111111] px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-[#F8F2E7]">
                              {order.status}
                            </span>
                            <p className="mt-1.5 font-medium text-sm">
                              {formatINR(order.total)}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {order.items.map((item, idx) => (
                            <div key={`${item.productId}-${idx}`} className="flex items-center gap-3">
                              <div className="h-16 w-12 bg-[#EFE4D0] overflow-hidden border border-[#111111]/10 shrink-0">
                                <EditorialImage src={item.image} alt={item.name} />
                              </div>
                              <div className="min-w-0">
                                <p className="font-serif text-sm truncate">{item.name}</p>
                                <p className="text-xs text-[#25221E]">
                                  {item.color} · {item.size} × {item.quantity}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "wishlist" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-[#111111]/10 pb-5">
                    <h2 className="font-serif text-2xl sm:text-3xl font-light uppercase">
                      SAVED PIECES ({savedProducts.length})
                    </h2>
                    <Link
                      href="/wishlist"
                      className="text-xs tracking-[0.2em] uppercase text-[#B8893D] hover:underline"
                    >
                      OPEN FULL WISHLIST
                    </Link>
                  </div>

                  {savedProducts.length === 0 ? (
                    <p className="text-sm text-[#25221E]">No saved pieces yet.</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {savedProducts.map((p) => (
                        <Link
                          key={p.id}
                          href={`/product/${p.id}`}
                          className="flex items-center gap-4 border border-[#111111]/10 p-3 hover:border-[#B8893D] transition-colors"
                        >
                          <div className="h-20 w-16 bg-[#EFE4D0] overflow-hidden shrink-0">
                            <EditorialImage src={p.images[0]} alt={p.name} />
                          </div>
                          <div>
                            <p className="text-[10px] tracking-[0.2em] uppercase text-[#B8893D]">
                              {p.category}
                            </p>
                            <p className="font-serif text-base">{p.name}</p>
                            <p className="text-xs font-medium mt-1">{formatINR(p.price)}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === "addresses" && (
                <div className="space-y-6">
                  <div className="border-b border-[#111111]/10 pb-5">
                    <h2 className="font-serif text-2xl sm:text-3xl font-light uppercase">
                      SAVED ADDRESSES
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {addresses.map((addr) => (
                      <div
                        key={addr.id}
                        className="border border-[#111111]/12 bg-[#F8F2E7]/45 p-5 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] tracking-[0.24em] uppercase text-[#B8893D]">
                              {addr.label}
                            </span>
                            {addr.isDefault && (
                              <span className="text-[9px] tracking-[0.2em] uppercase bg-[#111111] text-[#F8F2E7] px-2 py-0.5">
                                DEFAULT
                              </span>
                            )}
                          </div>
                          <p className="mt-2 font-serif text-lg">{addr.fullName}</p>
                          <p className="mt-1 text-sm text-[#25221E]">{addr.line1}</p>
                          <p className="text-sm text-[#25221E]">
                            {addr.city}, {addr.state} {addr.postalCode}
                          </p>
                          <p className="mt-2 text-xs text-[#25221E]">{addr.phone}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeAddress(addr.id)}
                          className="mt-4 self-start text-[11px] tracking-[0.2em] uppercase text-[#25221E] hover:text-[#111111]"
                        >
                          REMOVE
                        </button>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newLabel || !newLine1 || !newCity) return;
                      addAddress({
                        id: `addr-${Date.now()}`,
                        label: newLabel,
                        fullName: "Aarav Mehta",
                        phone: "+91 98204 51190",
                        line1: newLine1,
                        city: newCity,
                        state: "Maharashtra",
                        postalCode: "400001",
                      });
                      setNewLabel("");
                      setNewLine1("");
                      setNewCity("");
                    }}
                    className="border-t border-[#111111]/12 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3"
                  >
                    <input
                      type="text"
                      placeholder="Label (e.g. Weekend Home)"
                      value={newLabel}
                      onChange={(e) => setNewLabel(e.target.value)}
                      className="border border-[#111111]/20 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Street Address"
                      value={newLine1}
                      onChange={(e) => setNewLine1(e.target.value)}
                      className="border border-[#111111]/20 px-3.5 py-2.5 text-sm"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="City"
                        value={newCity}
                        onChange={(e) => setNewCity(e.target.value)}
                        className="flex-1 border border-[#111111]/20 px-3.5 py-2.5 text-sm"
                      />
                      <button
                        type="submit"
                        className="bg-[#111111] px-4 py-2.5 text-[11px] tracking-[0.2em] uppercase text-[#F8F2E7]"
                      >
                        ADD
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {activeTab === "payments" && (
                <div className="space-y-6">
                  <div className="border-b border-[#111111]/10 pb-5">
                    <h2 className="font-serif text-2xl sm:text-3xl font-light uppercase">
                      PAYMENT METHODS
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="border border-[#111111]/12 p-5 bg-[#F8F2E7]/45">
                      <p className="text-[10px] tracking-[0.24em] uppercase text-[#B8893D]">
                        PRIMARY UPI
                      </p>
                      <p className="mt-2 font-serif text-xl">aarav@okicici</p>
                      <p className="mt-1 text-xs text-[#25221E]">Verified instant settlement</p>
                    </div>
                    <div className="border border-[#111111]/12 p-5 bg-[#F8F2E7]/45">
                      <p className="text-[10px] tracking-[0.24em] uppercase text-[#B8893D]">
                        SAVED CARD
                      </p>
                      <p className="mt-2 font-serif text-xl">Visa Infinite •••• 4242</p>
                      <p className="mt-1 text-xs text-[#25221E]">Expires 09/29</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "settings" && (
                <div className="space-y-6">
                  <div className="border-b border-[#111111]/10 pb-5">
                    <h2 className="font-serif text-2xl sm:text-3xl font-light uppercase">
                      ATELIER PREFERENCES
                    </h2>
                  </div>
                  <div className="space-y-4">
                    {[
                      "Private seasonal lookbook previews via email",
                      "SMS notifications for courier dispatch and delivery",
                      "Complimentary garment bag & plastic-free packaging",
                    ].map((pref) => (
                      <label key={pref} className="flex items-center justify-between border border-[#111111]/10 p-4 cursor-pointer">
                        <span className="text-sm">{pref}</span>
                        <input type="checkbox" defaultChecked className="h-4 w-4 accent-[#111111]" />
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
