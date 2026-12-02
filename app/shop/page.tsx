import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/ShopCatalog";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore the complete MT BREND archive across womenswear, menswear, footwear, and objects.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F4EE]" />}>
      <ShopCatalog
        title="ALL COLLECTIONS"
        subtitle="Architectural silhouettes, natural textiles, and contemporary accessories crafted to endure."
        eyebrow="MT BREND ARCHIVE"
      />
    </Suspense>
  );
}
