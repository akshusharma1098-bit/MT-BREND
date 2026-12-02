import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/ShopCatalog";

export const metadata: Metadata = {
  title: "Women",
  description: "Modern silhouettes and effortless confidence. Explore MT BREND womenswear.",
};

export default function WomenPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F4EE]" />}>
      <ShopCatalog
        title="WOMEN"
        subtitle="Modern silhouettes. Effortless confidence. Fluid satin dresses, oversized virgin wool tailoring, and European flax linen."
        eyebrow="COLLECTION 01 / WOMENSWEAR"
        fixedCategory="Women"
        bannerBg="bg-[#EAE3D5] text-[#111111]"
      />
    </Suspense>
  );
}
