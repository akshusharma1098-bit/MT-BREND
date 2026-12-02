"use client";

import { useState } from "react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Hero } from "@/components/Hero";
import { CollectionSlider } from "@/components/CollectionSlider";
import { NewArrivalsSection } from "@/components/NewArrivalsSection";
import { EditorialBanner } from "@/components/EditorialBanner";
import { Lookbook } from "@/components/Lookbook";
import { TrendingProducts } from "@/components/TrendingProducts";
import { CategorySection } from "@/components/CategorySection";
import { CategoryIconShowcase } from "@/components/CategoryIconShowcase";
import { Benefits } from "@/components/Benefits";

export function HomeExperience() {
  const [heroReady, setHeroReady] = useState(false);

  return (
    <>
      <LoadingScreen onComplete={() => setHeroReady(true)} />
      <Hero ready={heroReady} />
      <CollectionSlider />
      <CategoryIconShowcase />
      <NewArrivalsSection />
      <EditorialBanner variant="asymmetric" />
      <Lookbook />
      <TrendingProducts />
      <CategorySection />
      <Benefits />
      <EditorialBanner variant="cinematic" />
    </>
  );
}
