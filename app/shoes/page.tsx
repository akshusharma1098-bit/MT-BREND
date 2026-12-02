import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/ShopCatalog";

export const metadata: Metadata = {
  title: "Shoes",
  description: "Step beyond ordinary. Explore MT BREND Italian leather sneakers, Chelsea boots, loafers, and heels.",
};

export default function ShoesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F4EE]" />}>
      <ShopCatalog
        title="SHOES"
        subtitle="Step beyond ordinary. Hand-lasted Italian calfskin sneakers, Goodyear-welted Chelsea boots, and sculpted leather heels."
        eyebrow="COLLECTION 03 / FOOTWEAR"
        fixedCategory="Shoes"
        bannerBg="bg-[#2A2927] text-[#F7F4EE]"
      />
    </Suspense>
  );
}
