import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/ShopCatalog";

export const metadata: Metadata = {
  title: "Men",
  description: "Built for the modern wardrobe. Explore MT BREND menswear.",
};

export default function MenPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8F2E7]" />}>
      <ShopCatalog
        title="MEN"
        subtitle="Built for the modern wardrobe. Brushed twill overshirts, double-faced wool outerwear, and pleated relaxed tailoring."
        eyebrow="COLLECTION 02 / MENSWEAR"
        fixedCategory="Men"
      />
    </Suspense>
  );
}
