"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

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
    <div className="w-full max-w-md">
      <p className="text-[11px] tracking-[0.28em] uppercase text-[#B08D57] mb-3">
        PRIVATE INVITATION
      </p>
      <h3 className="font-serif text-2xl sm:text-3xl tracking-[0.06em] font-light text-[#F7F4EE]">
        JOIN THE MT BREND WORLD
      </h3>
      <p className="mt-2.5 text-sm text-[#B7AA98] leading-relaxed">
        Early access to limited seasonal drops, lookbook releases, and private atelier invitations.
      </p>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 flex items-center gap-3 border border-[#B08D57]/50 bg-[#2A2927]/50 px-4 py-3 text-xs tracking-[0.18em] uppercase text-[#F7F4EE]"
        >
          <Check className="h-4 w-4 text-[#B08D57]" />
          <span>Welcome to the MT BREND archive.</span>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ENTER YOUR EMAIL"
            className="flex-1 bg-transparent border-b border-[#F7F4EE]/30 py-3 text-xs tracking-[0.18em] text-[#F7F4EE] placeholder:text-[#B7AA98]/60 focus:border-[#B08D57] focus:outline-none transition-colors"
          />
          <button
            type="submit"
            data-cursor="JOIN"
            className="border border-[#B08D57] bg-[#B08D57] px-7 py-3 text-xs font-medium tracking-[0.25em] uppercase text-[#FFFFFF] hover:bg-transparent hover:text-[#F7F4EE] transition-colors"
          >
            JOIN
          </button>
        </form>
      )}
    </div>
  );
}
