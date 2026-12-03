"use client";

import { motion } from "framer-motion";
import { HangerSvg } from "@/components/svg/HangerSvg";
import { DeliveryBoxSvg } from "@/components/svg/DeliveryBoxSvg";
import { ShieldPaymentSvg } from "@/components/svg/ShieldPaymentSvg";
import { ReturnPackageSvg } from "@/components/svg/ReturnPackageSvg";

const BENEFITS = [
  { label: "PREMIUM QUALITY", Icon: HangerSvg },
  { label: "FAST DELIVERY", Icon: DeliveryBoxSvg },
  { label: "SECURE CHECKOUT", Icon: ShieldPaymentSvg },
  { label: "EASY RETURNS", Icon: ReturnPackageSvg },
];

export function Benefits() {
  return (
    <section
      aria-label="MT BREND Commitments Strip"
      className="bg-[#EFE4D0]/65 text-[#111111] py-10 sm:py-12 border-b border-[#111111]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#111111]/15">
          {BENEFITS.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group flex items-center justify-center gap-3.5 py-5 px-4 cursor-default"
              >
                <span className="text-[#111111] group-hover:text-[#B8893D] transition-colors">
                  <Icon className="w-7 h-7" />
                </span>
                <span className="text-[11px] sm:text-xs tracking-[0.24em] uppercase font-medium text-[#111111] group-hover:text-[#B8893D] transition-colors">
                  {item.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
