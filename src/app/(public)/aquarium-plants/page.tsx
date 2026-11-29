import React from "react";
import { getCategories, getPlants } from "@/lib/data-service";
import AquariumPlantsCatalogue from "@/components/AquariumPlantsCatalogue";
import FadeIn from "@/components/animations/FadeIn";
import { Leaf } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aquarium Plants Collection & Botanical Catalogue",
  description: "Browse the complete live aquarium plants collection by Ceylon Aquatic Plants (Pvt) Ltd. Bunched stems, potted flora, pond plants, terrarium species, and sterile tissue-culture cups.",
  alternates: {
    canonical: "/aquarium-plants",
  },
};

export const revalidate = 60;

export default async function AquariumPlantsPage({
  searchParams,
}: {
  searchParams?: { search?: string; category?: string };
}) {
  const [categories, allPlants] = await Promise.all([
    getCategories({ activeOnly: true }),
    getPlants({ publishedOnly: true }),
  ]);

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Header Banner - Fresh Light Blue & Green Theme */}
      <section className="bg-gradient-to-r from-[#EFF6FF] via-[#F0FDF4]/70 to-[#EFF6FF] py-10 sm:py-16 md:py-18 border-b border-[#34C759]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="max-w-3xl space-y-2.5 sm:space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#34C759]/30 text-[#0B7A0B] text-xs font-bold uppercase tracking-wider">
                <Leaf className="w-3.5 h-3.5" />
                <span>Cultivated Plant Showcase</span>
              </div>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-[#0A2D5B] font-display">
                Aquarium Plants Catalogue
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-[#6B7280] leading-relaxed">
                Explore our diverse collection of live aquatic plants, carefully categorized across bunched stems, established potted specimens, pond botanicals, terrarium varieties, and sterile tissue cultures.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Main Grid Section */}
      <section className="bg-[#F0FDF4]/50 border-t border-[#34C759]/15 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AquariumPlantsCatalogue
            plants={allPlants}
            categories={categories}
            initialCategory={searchParams?.category}
            initialSearch={searchParams?.search}
          />
        </div>
      </section>
    </div>
  );
}
