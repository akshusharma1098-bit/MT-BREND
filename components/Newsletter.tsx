"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section
      aria-label="MT BREND Newsletter"
      className="bg-[#F8F2E7] text-[#111111] py-24 sm:py-32 border-b border-[#111111]/10"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <p className="text-[11px] tracking-[0.34em] uppercase text-[#B8893D] mb-4">
              PRIVATE DISPATCH
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-light tracking-[0.04em] leading-[1.04] uppercase">
              JOIN THE MT BREND WORLD
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#25221E]/75 font-light">
              New drops. Private edits. Exclusive access.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5"
          >
            {submitted ? (
              <div className="flex items-center gap-3 border border-[#B8893D] bg-[#EFE4D0] px-5 py-4 text-xs tracking-[0.2em] uppercase text-[#111111]">
                <Check className="h-4 w-4 text-[#B8893D]" />
                <span>You are on the MT BREND private list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 sm:items-end">
                <div className="flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="YOUR EMAIL ADDRESS"
                    className="w-full bg-transparent border-b border-[#111111]/35 py-3.5 text-sm tracking-[0.16em] text-[#111111] placeholder:text-[#25221E]/45 focus:border-[#B8893D] focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  data-cursor="JOIN"
                  className="group inline-flex items-center justify-center gap-2.5 bg-[#111111] px-8 py-4 text-xs tracking-[0.26em] uppercase text-[#F8F2E7] hover:bg-[#B8893D] hover:text-[#111111] transition-colors shrink-0"
                >
                  <span>JOIN</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
