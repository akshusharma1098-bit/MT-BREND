"use client";

import { useState } from "react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Hero } from "@/components/Hero";
import { CollectionSlider } from "@/components/CollectionSlider";
import { FeaturedSpotlight } from "@/components/FeaturedSpotlight";
import { EditorialBanner } from "@/components/EditorialBanner";
import { NewArrivalsSection } from "@/components/NewArrivalsSection";
import { CategorySection } from "@/components/CategorySection";
import { Accessories3DShowcase } from "@/components/Accessories3DShowcase";
import { Lookbook } from "@/components/Lookbook";
import { TrendingProducts } from "@/components/TrendingProducts";
import { BrandPhilosophy } from "@/components/BrandPhilosophy";
import { Benefits } from "@/components/Benefits";
import { Newsletter } from "@/components/Newsletter";

export function HomeExperience() {
  const [heroReady, setHeroReady] = useState(false);

  return (
    <>
      <LoadingScreen onComplete={() => setHeroReady(true)} />
      {/* 3. Cinematic Asymmetric 3D Hero */}
      <Hero ready={heroReady} />
      {/* 4. Floating 3D Category Navigation */}
      <CollectionSlider />
      {/* 5. Featured Product Spotlight (THE ICON) */}
      <FeaturedSpotlight />
      {/* 6. Split 50/50 Editorial Fashion Section */}
      <EditorialBanner />
      {/* 7. New Arrivals Horizontal Runway */}
      <NewArrivalsSection />
      {/* 8. Women / Men Interactive Campaign Panels */}
      <CategorySection />
      {/* 9. 3D Accessories Showcase */}
      <Accessories3DShowcase />
      {/* 10. Magazine Style Fashion Lookbook */}
      <Lookbook />
      {/* 11. Trending Products Strip */}
      <TrendingProducts />
      {/* 12. MT BREND Philosophy */}
      <BrandPhilosophy />
      {/* 13. Premium Benefits Strip */}
      <Benefits />
      {/* 14. Editorial Newsletter */}
      <Newsletter />
    </>
  );
}
