"use client";

import { motion } from "framer-motion";
import { HangerSvg } from "@/components/svg/HangerSvg";
import { DeliveryBoxSvg } from "@/components/svg/DeliveryBoxSvg";
import { ShieldPaymentSvg } from "@/components/svg/ShieldPaymentSvg";
import { ReturnPackageSvg } from "@/components/svg/ReturnPackageSvg";

const BENEFITS = [
  {
    title: "PREMIUM QUALITY",
    description: "Italian wool, organic Belgian flax, and full-grain calfskin crafted for enduring wear.",
    Icon: HangerSvg,
  },
  {
    title: "FAST DELIVERY",
    description: "Complimentary insured express dispatch across India on orders above ₹4,999.",
    Icon: DeliveryBoxSvg,
  },
  {
    title: "SECURE CHECKOUT",
    description: "Encrypted UPI, cards, and net-banking checkout engineered for effortless peace of mind.",
    Icon: ShieldPaymentSvg,
  },
  {
    title: "EASY RETURNS",
    description: "14-day complimentary doorstep pick-up and atelier size exchanges with zero friction.",
    Icon: ReturnPackageSvg,
  },
];

export function Benefits() {
  return (
    <section
      aria-label="MT BREND Brand Commitments"
      className="bg-[#F7F4EE] text-[#111111] py-20 sm:py-24 border-t border-b border-[#111111]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {BENEFITS.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group border border-[#111111]/12 bg-[#FFFFFF]/75 p-7 sm:p-8 hover:border-[#B08D57] transition-colors"
              >
                <div className="mb-6 inline-flex text-[#111111] group-hover:text-[#B08D57] transition-colors">
                  <Icon className="w-11 h-11" />
                </div>
                <h3 className="font-serif text-lg tracking-[0.12em] uppercase">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-[#5C5852] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
