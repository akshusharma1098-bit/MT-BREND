"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, Landmark, Smartphone, Wallet, ShieldCheck, Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatINR } from "@/lib/utils";
import { AnimatedButton } from "@/components/AnimatedButton";
import { EditorialImage } from "@/components/EditorialImage";
import { CheckmarkSvg } from "@/components/svg/CheckmarkSvg";
import { BrandLogo } from "@/components/BrandLogo";

type Step = 1 | 2 | 3 | 4;
type PaymentType = "UPI" | "Card" | "Net Banking" | "Wallet";

const PAYMENT_OPTIONS: Array<{
  id: PaymentType;
  label: string;
  subtitle: string;
  Icon: typeof Smartphone;
}> = [
  { id: "UPI", label: "UPI", subtitle: "Google Pay, PhonePe, BHIM, Paytm UPI", Icon: Smartphone },
  { id: "Card", label: "Card", subtitle: "Visa, Mastercard, RuPay, Amex", Icon: CreditCard },
  { id: "Net Banking", label: "Net Banking", subtitle: "HDFC, ICICI, SBI, Axis & major banks", Icon: Landmark },
  { id: "Wallet", label: "Wallet", subtitle: "Amazon Pay, Mobikwik, Freecharge", Icon: Wallet },
];

// Clean integration interface for wiring a real payment gateway later
interface CheckoutSubmissionPayload {
  contact: { email: string; phone: string; fullName: string };
  delivery: { line1: string; city: string; state: string; postalCode: string; method: string };
  paymentMethod: PaymentType;
  amount: number;
}

export default function CheckoutPage() {
  const { cart, cartSubtotal, amountToFreeShipping, clearCart, addOrder } = useStore();

  const [step, setStep] = useState<Step>(1);
  const [orderId, setOrderId] = useState<string>("");

  // Step 1: Contact
  const [fullName, setFullName] = useState("Aarav Mehta");
  const [email, setEmail] = useState("aarav.mehta@atelier.in");
  const [phone, setPhone] = useState("+91 98204 51190");

  // Step 2: Delivery
  const [line1, setLine1] = useState("42 Pali Hill, Bandra West");
  const [city, setCity] = useState("Mumbai");
  const [state, setState] = useState("Maharashtra");
  const [postalCode, setPostalCode] = useState("400050");
  const [deliveryMethod, setDeliveryMethod] = useState<"express" | "atelier">("express");

  // Step 3: Payment
  const [paymentMethod, setPaymentMethod] = useState<PaymentType>("UPI");
  const [upiId, setUpiId] = useState("aarav@okicici");
  const [cardLast4, setCardLast4] = useState("4242");

  const shippingFee = amountToFreeShipping > 0 && cart.length > 0 ? 299 : 0;
  const total = cartSubtotal + shippingFee;

  const submitCheckout = (payload: CheckoutSubmissionPayload) => {
    const generatedId = `MTB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    addOrder({
      id: generatedId,
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Confirmed",
      items: cart,
      total: payload.amount,
      shippingAddress: `${payload.delivery.line1}, ${payload.delivery.city} ${payload.delivery.postalCode}`,
      paymentMethod: payload.paymentMethod,
    });
    setOrderId(generatedId);
    clearCart();
    setStep(4);
  };

  if (cart.length === 0 && step !== 4) {
    return (
      <div className="pt-32 pb-24 bg-[#F8F2E7] text-[#111111] min-h-[75vh] px-5 text-center flex flex-col items-center justify-center">
        <p className="text-[11px] tracking-[0.32em] uppercase text-[#B8893D]">CHECKOUT</p>
        <h1 className="mt-3 font-display text-4xl font-light uppercase">
          NO PIECES IN YOUR BAG
        </h1>
        <p className="mt-3 max-w-md text-sm text-[#25221E]">
          Select garments or objects from our collections before proceeding to checkout.
        </p>
        <div className="mt-8">
          <AnimatedButton href="/shop" cursorLabel="SHOP">
            EXPLORE COLLECTIONS
          </AnimatedButton>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#F8F2E7] text-[#111111] min-h-[80vh]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Stepper Header */}
        <div className="border-b border-[#111111]/12 pb-8 mb-12">
          <div className="mb-4">
            <BrandLogo variant="dark" size="sm" />
          </div>
          <p className="text-[11px] tracking-[0.32em] uppercase text-[#B8893D]">
            MT BREND ATELIER CHECKOUT
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-light uppercase">
            {step === 4 ? "ORDER CONFIRMED" : "COMPLETE YOUR ORDER"}
          </h1>

          <div className="mt-8 grid grid-cols-4 gap-3 sm:gap-6 max-w-2xl">
            {[
              { num: 1, label: "Contact" },
              { num: 2, label: "Delivery" },
              { num: 3, label: "Payment" },
              { num: 4, label: "Confirmation" },
            ].map((s) => {
              const active = step === s.num;
              const completed = step > s.num;
              return (
                <div key={s.num} className="space-y-2">
                  <div
                    className={`h-[2px] w-full transition-colors ${
                      active || completed ? "bg-[#B8893D]" : "bg-[#111111]/15"
                    }`}
                  />
                  <p
                    className={`text-[10px] sm:text-[11px] tracking-[0.2em] uppercase ${
                      active
                        ? "text-[#111111] font-semibold"
                        : completed
                        ? "text-[#B8893D]"
                        : "text-[#25221E]"
                    }`}
                  >
                    {s.num}. {s.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 4: Order Confirmed View */}
        {step === 4 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto max-w-2xl border border-[#111111]/15 bg-[#FFFFFF] p-8 sm:p-14 text-center overflow-hidden"
          >
            {/* Subtle celebratory dots */}
            {[...Array(8)].map((_, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0, y: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.5, 1.2, 0.8],
                  y: [-10, -45 - (i % 3) * 18],
                  x: (i - 3.5) * 28,
                }}
                transition={{ duration: 1.8, delay: 0.2 + i * 0.06, ease: "easeOut" }}
                className="pointer-events-none absolute left-1/2 top-24 h-1.5 w-1.5 rounded-full bg-[#B8893D]"
              />
            ))}

            <div className="flex justify-center mb-6">
              <CheckmarkSvg className="w-20 h-20" />
            </div>

            <p className="text-[11px] tracking-[0.34em] uppercase text-[#B8893D]">
              ORDER CONFIRMED
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-light uppercase">
              ORDER CONFIRMED
            </h2>
            <p className="mt-4 text-base text-[#25221E]">
              Your style is officially on its way.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-[#111111]/12 py-6 text-left">
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#25221E]">
                  ORDER ID
                </p>
                <p className="mt-1 font-serif text-xl">{orderId}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#25221E]">
                  ESTIMATED DELIVERY
                </p>
                <p className="mt-1 font-serif text-xl">3–5 Business Days</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <AnimatedButton href="/account" variant="primary" cursorLabel="TRACK">
                TRACK ORDER
              </AnimatedButton>
              <AnimatedButton href="/shop" variant="outline" cursorLabel="SHOP">
                CONTINUE SHOPPING
              </AnimatedButton>
            </div>
          </motion.div>
        ) : (
          /* Steps 1 - 3 Form + Order Summary */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-7 border border-[#111111]/12 bg-[#FFFFFF] p-6 sm:p-10">
              {step === 1 && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setStep(2);
                  }}
                  className="space-y-6"
                >
                  <h2 className="font-serif text-2xl font-light uppercase">
                    1. CONTACT INFORMATION
                  </h2>

                  <div>
                    <label className="block text-[11px] tracking-[0.2em] uppercase text-[#25221E] mb-2">
                      FULL NAME
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full border border-[#111111]/20 px-4 py-3 text-sm focus:border-[#B8893D] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] tracking-[0.2em] uppercase text-[#25221E] mb-2">
                        EMAIL ADDRESS
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border border-[#111111]/20 px-4 py-3 text-sm focus:border-[#B8893D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] tracking-[0.2em] uppercase text-[#25221E] mb-2">
                        PHONE NUMBER
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full border border-[#111111]/20 px-4 py-3 text-sm focus:border-[#B8893D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <AnimatedButton type="submit" fullWidth size="lg" cursorLabel="NEXT">
                      CONTINUE TO DELIVERY
                    </AnimatedButton>
                  </div>
                </form>
              )}

              {step === 2 && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setStep(3);
                  }}
                  className="space-y-6"
                >
                  <h2 className="font-serif text-2xl font-light uppercase">
                    2. DELIVERY ADDRESS &amp; METHOD
                  </h2>

                  <div>
                    <label className="block text-[11px] tracking-[0.2em] uppercase text-[#25221E] mb-2">
                      STREET ADDRESS
                    </label>
                    <input
                      type="text"
                      required
                      value={line1}
                      onChange={(e) => setLine1(e.target.value)}
                      className="w-full border border-[#111111]/20 px-4 py-3 text-sm focus:border-[#B8893D] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] tracking-[0.2em] uppercase text-[#25221E] mb-2">
                        CITY
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full border border-[#111111]/20 px-4 py-3 text-sm focus:border-[#B8893D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] tracking-[0.2em] uppercase text-[#25221E] mb-2">
                        STATE
                      </label>
                      <input
                        type="text"
                        required
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full border border-[#111111]/20 px-4 py-3 text-sm focus:border-[#B8893D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] tracking-[0.2em] uppercase text-[#25221E] mb-2">
                        PIN CODE
                      </label>
                      <input
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        className="w-full border border-[#111111]/20 px-4 py-3 text-sm focus:border-[#B8893D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#25221E]">
                      COURIER SERVICE
                    </p>
                    <label className="flex items-center justify-between border border-[#111111]/20 p-4 cursor-pointer">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="delivery"
                          checked={deliveryMethod === "express"}
                          onChange={() => setDeliveryMethod("express")}
                          className="accent-[#111111]"
                        />
                        <div>
                          <p className="text-sm font-medium">Atelier Insured Express</p>
                          <p className="text-xs text-[#25221E]">3–5 business days across India</p>
                        </div>
                      </div>
                      <span className="text-sm font-medium">
                        {shippingFee === 0 ? "Complimentary" : formatINR(shippingFee)}
                      </span>
                    </label>
                    <label className="flex items-center justify-between border border-[#111111]/20 p-4 cursor-pointer">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="delivery"
                          checked={deliveryMethod === "atelier"}
                          onChange={() => setDeliveryMethod("atelier")}
                          className="accent-[#111111]"
                        />
                        <div>
                          <p className="text-sm font-medium">Bandra Flagship Studio Pick-up</p>
                          <p className="text-xs text-[#25221E]">Ready within 24 hours</p>
                        </div>
                      </div>
                      <span className="text-sm font-medium">Complimentary</span>
                    </label>
                  </div>

                  <div className="flex gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="border border-[#111111]/30 px-6 py-3.5 text-xs tracking-[0.2em] uppercase"
                    >
                      BACK
                    </button>
                    <AnimatedButton type="submit" fullWidth size="lg" cursorLabel="NEXT">
                      CONTINUE TO PAYMENT
                    </AnimatedButton>
                  </div>
                </form>
              )}

              {step === 3 && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitCheckout({
                      contact: { email, phone, fullName },
                      delivery: { line1, city, state, postalCode, method: deliveryMethod },
                      paymentMethod,
                      amount: total,
                    });
                  }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-light uppercase">
                      3. PAYMENT SELECTION
                    </h2>
                    <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-[#B8893D]">
                      <ShieldCheck className="h-4 w-4" />
                      <span>FRONTEND PREVIEW</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {PAYMENT_OPTIONS.map((opt) => {
                      const Icon = opt.Icon;
                      const selected = paymentMethod === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPaymentMethod(opt.id)}
                          className={`flex items-start gap-3.5 border p-4 text-left transition-colors ${
                            selected
                              ? "border-[#111111] bg-[#F8F2E7]"
                              : "border-[#111111]/15 hover:border-[#111111]/45"
                          }`}
                        >
                          <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${selected ? "text-[#B8893D]" : "text-[#25221E]"}`} />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">{opt.label}</span>
                              {selected && <Check className="h-4 w-4 text-[#B8893D]" />}
                            </div>
                            <p className="mt-1 text-xs text-[#25221E]">{opt.subtitle}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Method-Specific UI */}
                  {paymentMethod === "UPI" && (
                    <div className="border border-[#111111]/12 bg-[#F8F2E7]/70 p-4">
                      <label className="block text-[11px] tracking-[0.2em] uppercase text-[#25221E] mb-2">
                        UPI ID / VPA
                      </label>
                      <input
                        type="text"
                        required
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okaxis"
                        className="w-full border border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 text-sm focus:border-[#B8893D] focus:outline-none"
                      />
                    </div>
                  )}

                  {paymentMethod === "Card" && (
                    <div className="border border-[#111111]/12 bg-[#F8F2E7]/70 p-4 space-y-4">
                      <div>
                        <label className="block text-[11px] tracking-[0.2em] uppercase text-[#25221E] mb-2">
                          CARD NUMBER (UI PLACEHOLDER)
                        </label>
                        <input
                          type="text"
                          required
                          defaultValue={`•••• •••• •••• ${cardLast4}`}
                          onChange={(e) => setCardLast4(e.target.value.slice(-4) || "4242")}
                          className="w-full border border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 text-sm focus:border-[#B8893D] focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          required
                          defaultValue="09/29"
                          aria-label="Expiry"
                          className="w-full border border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 text-sm focus:border-[#B8893D] focus:outline-none"
                        />
                        <input
                          type="password"
                          required
                          defaultValue="123"
                          aria-label="Security code"
                          className="w-full border border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 text-sm focus:border-[#B8893D] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {(paymentMethod === "Net Banking" || paymentMethod === "Wallet") && (
                    <div className="border border-[#111111]/12 bg-[#F8F2E7]/70 p-4 text-xs text-[#25221E] leading-relaxed">
                      {paymentMethod} gateway integration adapter ready. Confirming places a frontend order record in your MT BREND account history.
                    </div>
                  )}

                  <div className="flex gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="border border-[#111111]/30 px-6 py-3.5 text-xs tracking-[0.2em] uppercase"
                    >
                      BACK
                    </button>
                    <AnimatedButton type="submit" fullWidth size="lg" cursorLabel="CONFIRM">
                      PLACE ORDER · {formatINR(total)}
                    </AnimatedButton>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Order Summary */}
            <aside className="lg:col-span-5">
              <div className="border border-[#111111]/12 bg-[#FFFFFF] p-6 sm:p-8 space-y-6 lg:sticky lg:top-28">
                <h2 className="font-serif text-xl font-light uppercase border-b border-[#111111]/10 pb-4">
                  IN YOUR BAG ({cart.length})
                </h2>

                <ul className="space-y-4 max-h-72 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <li
                      key={`${item.productId}-${item.color}-${item.size}`}
                      className="flex items-center gap-4"
                    >
                      <div className="h-18 w-14 shrink-0 overflow-hidden bg-[#EFE4D0] border border-[#111111]/10">
                        <EditorialImage src={item.image} alt={item.name} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-serif text-sm truncate">{item.name}</p>
                        <p className="text-[11px] text-[#25221E]">
                          {item.color} · {item.size} × {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm font-medium">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2.5 border-t border-[#111111]/12 pt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#25221E]">Subtotal</span>
                    <span>{formatINR(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#25221E]">Courier</span>
                    <span>{shippingFee === 0 ? "Complimentary" : formatINR(shippingFee)}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#111111]/12 pt-3 text-base font-medium">
                    <span>Total</span>
                    <span className="font-serif text-2xl">{formatINR(total)}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
