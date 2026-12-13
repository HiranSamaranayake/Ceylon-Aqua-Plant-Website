"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Plant, PlantCategory } from "@/types";
import PlantCard from "@/components/PlantCard";
import { Search, X, Filter, Leaf, Sparkles } from "lucide-react";

interface AquariumPlantsCatalogueProps {
  plants: Plant[];
  categories: PlantCategory[];
  initialCategory?: string;
  initialSearch?: string;
}

export default function AquariumPlantsCatalogue({
  plants,
  categories,
  initialCategory,
  initialSearch = "",
}: AquariumPlantsCatalogueProps) {
  // Normalize initial category (check if matches slug or id)
  const defaultCategory = initialCategory || "all";
  const [selectedCategory, setSelectedCategory] = useState<string>(defaultCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);

  // Sync state if initial props change
  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  // Compute count of plants per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: plants.length,
    };
    categories.forEach((cat) => {
      counts[cat.slug] = plants.filter(
        (p) => p.category?.slug === cat.slug || p.category_id === cat.id
      ).length;
    });
    return counts;
  }, [plants, categories]);

  // Handle category selection without page reload
  const handleSelectCategory = (slug: string) => {
    setSelectedCategory(slug);

    // Update browser URL query parameter smoothly without triggering page reload
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (slug === "all") {
        url.searchParams.delete("category");
      } else {
        url.searchParams.set("category", slug);
      }
      window.history.replaceState({}, "", url.toString());
    }
  };

  // Filter and sort plants based on selected category and search query
  const filteredPlants = useMemo(() => {
    const categoryOrderMap = new Map<string, number>();
    categories.forEach((c) => {
      categoryOrderMap.set(c.id, c.display_order ?? 99);
      categoryOrderMap.set(c.slug, c.display_order ?? 99);
    });

    return plants
      .filter((plant) => {
        // Category match
        const matchesCategory =
          selectedCategory === "all" ||
          plant.category?.slug === selectedCategory ||
          plant.category_id === selectedCategory;

        // Search match
        const query = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !query ||
          plant.name.toLowerCase().includes(query) ||
          (plant.scientific_name &&
            plant.scientific_name.toLowerCase().includes(query)) ||
          (plant.short_description &&
            plant.short_description.toLowerCase().includes(query));

        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (selectedCategory === "all") {
          const orderA =
            a.category?.display_order ??
            categoryOrderMap.get(a.category_id) ??
            99;
          const orderB =
            b.category?.display_order ??
            categoryOrderMap.get(b.category_id) ??
            99;
          if (orderA !== orderB) return orderA - orderB;
        }
        const slugA = a.category?.slug;
        const slugB = b.category?.slug;
        const keyA =
          slugA === "garden-pond-plants" || slugA === "plant-production"
            ? a.scientific_name || a.name
            : a.name;
        const keyB =
          slugB === "garden-pond-plants" || slugB === "plant-production"
            ? b.scientific_name || b.name
            : b.name;
        return keyA.localeCompare(keyB, "en", { sensitivity: "base" });
      });
  }, [plants, categories, selectedCategory, searchQuery]);

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);
  const activeCategoryName =
    selectedCategory === "all"
      ? "All Plants"
      : activeCategoryObj?.name || "Selected Category";

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Search & Filter Control Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#34C759]/30 shadow-xs space-y-4">
        {/* Top: Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#0B7A0B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search plants by common name (e.g. Rotala, Amazon Sword) or scientific name..."
            className="w-full pl-10 pr-10 py-2.5 sm:py-3 rounded-xl border border-[#E5E7EB] focus:border-[#0B7A0B] focus:ring-2 focus:ring-[#0B7A0B]/20 text-xs sm:text-sm text-[#0A2D5B] placeholder:text-[#6B7280] transition-all bg-[#F8FAFC] focus:bg-white outline-hidden"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#6B7280] hover:text-[#0A2D5B] rounded-full hover:bg-[#E5E7EB]/50 transition-colors"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Pills Bar */}
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0A2D5B] uppercase tracking-wider mb-2.5">
            <Filter className="w-3.5 h-3.5 text-[#0B7A0B]" />
            <span>Filter by Category</span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none -mx-2 px-2 sm:mx-0 sm:px-0">
            {/* "All Plants" Tab */}
            <button
              type="button"
              onClick={() => handleSelectCategory("all")}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs whitespace-nowrap transition-all duration-200 shrink-0 min-h-[38px] flex items-center gap-2 cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[#0B7A0B] text-white shadow-md font-bold ring-2 ring-[#0B7A0B]/20"
                  : "bg-white text-[#0A2D5B] hover:bg-[#F0FDF4] hover:text-[#0B7A0B] border border-[#34C759]/30 shadow-2xs font-semibold"
              }`}
            >
              <span>All Plants</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                  selectedCategory === "all"
                    ? "bg-white/25 text-white"
                    : "bg-[#F0FDF4] text-[#0B7A0B]"
                }`}
              >
                {categoryCounts.all || 0}
              </span>
            </button>

            {/* Category Specific Tabs */}
            {categories.map((cat) => {
              const count = categoryCounts[cat.slug] || 0;
              const isSelected = selectedCategory === cat.slug;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.slug)}
                  className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs whitespace-nowrap transition-all duration-200 shrink-0 min-h-[38px] flex items-center gap-2 cursor-pointer ${
                    isSelected
                      ? "bg-[#0B7A0B] text-white shadow-md font-bold ring-2 ring-[#0B7A0B]/20"
                      : "bg-white text-[#0A2D5B] hover:bg-[#F0FDF4] hover:text-[#0B7A0B] border border-[#34C759]/30 shadow-2xs font-semibold"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      isSelected
                        ? "bg-white/25 text-white"
                        : "bg-[#F0FDF4] text-[#0B7A0B]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Header Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 px-1">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-[#6B7280]">
          <span>
            Showing <strong className="text-[#0A2D5B] font-bold">{filteredPlants.length}</strong> of{" "}
            <strong className="text-[#0A2D5B]">{plants.length}</strong> botanical specimens
          </span>
          <span className="text-[#E5E7EB]">•</span>
          <span className="inline-flex items-center gap-1 font-bold text-[#0B7A0B]">
            <Sparkles className="w-3 h-3" />
            {activeCategoryName}
          </span>
        </div>

        {/* Reset Filter Button if active filter */}
        {(selectedCategory !== "all" || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
              if (typeof window !== "undefined") {
                const url = new URL(window.location.href);
                url.searchParams.delete("category");
                url.searchParams.delete("search");
                window.history.replaceState({}, "", url.pathname);
              }
            }}
            className="text-xs font-bold text-[#0E7CDB] hover:text-[#0A2D5B] hover:underline self-start sm:self-auto flex items-center gap-1"
          >
            <X className="w-3.5 h-3.5" />
            <span>Reset to All Plants</span>
          </button>
        )}
      </div>

      {/* Plant Grid - Immediately rendered, 100% visible, no scroll-delay */}
      {filteredPlants.length === 0 ? (
        <div className="text-center py-16 sm:py-20 bg-white rounded-2xl border-2 border-[#34C759]/25 p-6 sm:p-10 shadow-xs">
          <div className="w-14 h-14 rounded-full bg-[#F0FDF4] border border-[#34C759]/30 flex items-center justify-center mx-auto mb-3">
            <Leaf className="w-7 h-7 text-[#0B7A0B]/60" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-[#0A2D5B]">
            {selectedCategory === "other-products"
              ? "New Products Arriving Soon"
              : "No plants found"}
          </h3>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-1.5 max-w-md mx-auto leading-relaxed">
            {selectedCategory === "other-products"
              ? "We are currently preparing new botanical specimens and aquarium care supplies for this section. Check back shortly or view our other live categories."
              : searchQuery
              ? `No plants match "${searchQuery}" in ${activeCategoryName}. Try adjusting your keywords or viewing all categories.`
              : `No plants are currently listed under ${activeCategoryName}.`}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#F7C600] hover:bg-[#E5B700] text-[#0A2D5B] shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 min-h-[44px]"
          >
            <span>View All {plants.length} Plants</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 xs:gap-4 sm:gap-6 lg:gap-8">
          {filteredPlants.map((plant) => (
            <div key={plant.id} className="h-full">
              <PlantCard
                plant={plant}
                showCategoryBadge={selectedCategory === "all"}
                showFeaturedBadge={false}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
