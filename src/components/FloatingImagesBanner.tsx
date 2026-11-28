"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Leaf } from "lucide-react";
import SafeImage from "@/components/SafeImage";

interface FloatingPlantItem {
  id: string;
  name: string;
  scientificName: string;
  category: string;
  highlight: string;
  imageUrl: string;
  href: string;
  floatClass: string;
}

const FLOATING_PLANTS: FloatingPlantItem[] = [
  {
    id: "fp-1",
    name: "Anubias Barteri var. Nana",
    scientificName: "Anubias barteri var. nana",
    category: "Potted Plants",
    highlight: "Hardy & Established Roots",
    imageUrl: "/images/potted-plants/anubias-barteri-var-nana-potted.jpg",
    href: "/aquarium-plants/potted-plants",
    floatClass: "animate-float-1",
  },
  {
    id: "fp-2",
    name: "Rotala 'H'Ra'",
    scientificName: "Rotala rotundifolia",
    category: "Plants Bunch",
    highlight: "Vibrant Orange/Red",
    imageUrl: "/images/plants-bunch/rotala-rotundifolia-red-bunch.jpg",
    href: "/aquarium-plants/plants-bunch",
    floatClass: "animate-float-2",
  },
  {
    id: "fp-3",
    name: "Monte Carlo Carpet",
    scientificName: "Micranthemum tweediei",
    category: "Tissue Culture",
    highlight: "100% Sterile In-Vitro",
    imageUrl: "/images/tissue-culture/micranthemum-monte-carlo.jpg",
    href: "/aquarium-plants/tissue-culture",
    floatClass: "animate-float-3",
  },
  {
    id: "fp-4",
    name: "Ludwigia Rubin",
    scientificName: "Ludwigia repens 'Rubin'",
    category: "Plants Bunch",
    highlight: "Deep Crimson Foliage",
    imageUrl: "/images/plants-bunch/ludwigia-repens-rubin-bunch.jpg",
    href: "/aquarium-plants/plants-bunch",
    floatClass: "animate-float-1",
  },
  {
    id: "fp-5",
    name: "Alternanthera Reineckii Mini",
    scientificName: "Alternanthera reineckii 'Mini'",
    category: "Tissue Culture",
    highlight: "Compact Ruby Rosette",
    imageUrl: "/images/tissue-culture/alternanthera-reineckii-mini.jpg",
    href: "/aquarium-plants/tissue-culture",
    floatClass: "animate-float-2",
  },
  {
    id: "fp-6",
    name: "Amazon Sword Plant",
    scientificName: "Echinodorus bleheri",
    category: "Potted Plants",
    highlight: "Majestic Centerpiece",
    imageUrl: "/images/potted-plants/echinodorus-bleheri-amazon-sword-potted.jpg",
    href: "/aquarium-plants/potted-plants",
    floatClass: "animate-float-3",
  },
  {
    id: "fp-7",
    name: "Cryptocoryne Wendtii",
    scientificName: "Cryptocoryne wendtii 'Green'",
    category: "Potted Plants",
    highlight: "Native Ceylon Potted Flora",
    imageUrl: "/images/potted-plants/cryptocoryne-wendtii-green-potted.jpg",
    href: "/aquarium-plants/potted-plants",
    floatClass: "animate-float-1",
  },
  {
    id: "fp-8",
    name: "Water Mimosa Floating Flora",
    scientificName: "Neptunia oleracea",
    category: "Garden-Pond Plants",
    highlight: "Sensitive Surface Flora",
    imageUrl: "/images/garden-pond-plants/water-mimosa-neptunia-oleracea.jpg",
    href: "/aquarium-plants/garden-pond-plants",
    floatClass: "animate-float-2",
  },
  {
    id: "fp-9",
    name: "Aglaonema 'Silver Queen'",
    scientificName: "Aglaonema commutatum",
    category: "Terrarium Plants",
    highlight: "Moisture-Loving Terrarium Flora",
    imageUrl: "/images/terrarium-plants/aglaonema-silver-queen-terrarium.jpg",
    href: "/aquarium-plants/terrarium-plants",
    floatClass: "animate-float-3",
  },
  {
    id: "fp-10",
    name: "Hydrocotyle Tripartita",
    scientificName: "Hydrocotyle tripartita",
    category: "Tissue Culture",
    highlight: "Fast Carpet Grower",
    imageUrl: "/images/tissue-culture/hydrocotyle-tripartita-japan.jpg",
    href: "/aquarium-plants/tissue-culture",
    floatClass: "animate-float-1",
  },
];

export default function FloatingImagesBanner() {
  const duplicatedPlants = [...FLOATING_PLANTS, ...FLOATING_PLANTS];

  return (
    <section className="relative py-12 sm:py-16 bg-[#F0FDF4] border-b border-[#34C759]/25 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#34C759]/30 text-[#0B7A0B] text-xs font-bold uppercase tracking-wider mb-2">
              <Leaf className="w-3.5 h-3.5" />
              <span>Living Botanical Collection</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2D5B] font-display tracking-tight">
              Floating Aquatic Flora Showcase
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-1 max-w-xl">
              Curated live aquarium specimens cultivated in our Sri Lanka greenhouse basins, naturally acclimatized under year-round tropical sunshine.
            </p>
          </div>

          <div className="hidden sm:block">
            <Link
              href="/aquarium-plants"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#F7C600] hover:bg-[#E5B700] text-[#0A2D5B] hover:-translate-y-0.5 active:translate-y-0 shadow-xs hover:shadow-md transition-all duration-300"
            >
              <span>View All 50+ Varieties</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#0A2D5B]" />
            </Link>
          </div>
        </div>
      </div>

      {/* Edge Gradient Masks for Seamless Edge Fade */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-[#F0FDF4] via-[#F0FDF4]/80 to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-[#F0FDF4] via-[#F0FDF4]/80 to-transparent z-10" />

      {/* Continuous Floating Marquee Moving Left-to-Right - Pauses Smoothly on Hover */}
      <div className="relative w-full overflow-hidden py-3">
        <div className="animate-marquee-ltr hover:[animation-play-state:paused] flex items-center gap-4 sm:gap-6 px-4">
          {duplicatedPlants.map((plant, index) => (
            <Link
              key={`${plant.id}-${index}`}
              href={plant.href}
              className={`group shrink-0 block w-48 xs:w-52 sm:w-64 bg-white rounded-2xl overflow-hidden border-2 border-[#34C759]/40 hover:border-[#0B7A0B] shadow-md hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 ease-out motion-reduce:transform-none ${plant.floatClass}`}
            >
              {/* Plant Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFF6FF]/40 flex items-center justify-center">
                <SafeImage
                  src={plant.imageUrl}
                  alt={`${plant.name} - Ceylon Aquatic Plants`}
                  fallbackText={plant.name}
                  fallbackSrc="/images/potted-plants/potted-plants-category.jpg"
                  fill
                  sizes="(max-width: 640px) 208px, 256px"
                  className="object-contain p-2.5 group-hover:scale-108 transition-transform duration-300 ease-out motion-reduce:transform-none"
                />

                {/* Category Pill Tag */}
                <div className="absolute top-2.5 left-2.5 z-10 pointer-events-none">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/95 backdrop-blur-xs text-[#0B7A0B] border border-[#34C759]/25 shadow-xs">
                    <Leaf className="w-2.5 h-2.5 text-[#0B7A0B]" />
                    <span>{plant.category}</span>
                  </span>
                </div>

                {/* Highlight Pill */}
                <div className="absolute bottom-2.5 right-2.5 z-10 pointer-events-none">
                  <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#0B7A0B] text-[#F7C600] shadow-xs">
                    {plant.highlight}
                  </span>
                </div>
              </div>

              {/* Plant Card Body */}
              <div className="p-3.5 sm:p-4 bg-white space-y-1">
                <p className="text-[11px] font-serif italic text-[#0B7A0B] truncate">
                  {plant.scientificName}
                </p>
                <h3 className="text-xs sm:text-sm font-bold text-[#0A2D5B] group-hover:text-[#0B7A0B] transition-colors truncate font-display">
                  {plant.name}
                </h3>

                <div className="pt-2 mt-2 border-t border-[#E5E7EB] flex items-center justify-between text-[11px]">
                  <span className="text-[#6B7280] font-medium">Export Grade</span>
                  <span className="inline-flex items-center gap-0.5 font-bold text-[#0B7A0B] group-hover:text-[#0A2D5B] group-hover:translate-x-0.5 transition-transform">
                    <span>Explore</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile-Only CTA at bottom of section */}
      <div className="mt-6 px-4 text-center sm:hidden">
        <Link
          href="/aquarium-plants"
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold bg-[#F7C600] active:bg-[#E5B700] text-[#0A2D5B] shadow-xs transition-colors min-h-[44px]"
        >
          <span>Explore All 50+ Plant Varieties</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#0A2D5B]" />
        </Link>
      </div>
    </section>
  );
}
