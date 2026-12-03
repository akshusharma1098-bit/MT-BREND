import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/ShopCatalog";

export const metadata: Metadata = {
  title: "Accessories",
  description: "Details make the statement. Explore MT BREND structured bags, watches, eyewear, and leather goods.",
};

export default function AccessoriesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8F2E7]" />}>
      <ShopCatalog
        title="ACCESSORIES"
        subtitle="Details make the statement. Structured box-calf bags, minimalist Swiss-movement timepieces, and hand-carved acetate eyewear."
        eyebrow="COLLECTION 04 / OBJECTS"
        fixedCategory="Accessories"
        bannerBg="bg-[#EFE4D0] text-[#111111]"
      />
    </Suspense>
  );
}
