"use client";

import React, { useState } from "react";
import { GalleryImage } from "@/types";
import ImageLightbox from "./ImageLightbox";
import SafeImage from "./SafeImage";
import { StaggerContainer, StaggerItem } from "./animations/Stagger";

interface GalleryViewProps {
  initialImages: GalleryImage[];
}

export default function GalleryView({ initialImages }: GalleryViewProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (initialImages.length === 0) {
    return null;
  }

  return (
    <div>
      {/* Photos-Only Responsive Grid with Stagger Entrance */}
      <StaggerContainer className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {initialImages.map((image, index) => {
          const isSpecimenPhoto =
            image.image_url?.includes("plants-bunch") ||
            image.image_url?.includes("potted-plants") ||
            image.image_url?.includes("tissue-culture") ||
            image.image_url?.includes("garden-pond-plants") ||
            image.image_url?.includes("plant-production");
          return (
            <StaggerItem key={image.id}>
              <div
                onClick={() => setLightboxIndex(index)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border-2 border-[#34C759]/35 shadow-md hover:shadow-xl hover:border-[#0B7A0B] hover:-translate-y-2 hover:scale-[1.015] cursor-pointer transition-all duration-300 ease-out motion-reduce:transform-none"
                role="button"
                tabIndex={0}
                aria-label={`View photo ${index + 1}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxIndex(index);
                  }
                }}
              >
                <SafeImage
                  src={image.image_url}
                  alt={image.title || "Ceylon Aquatic Plants Photography"}
                  fallbackText="Ceylon Aquatic Plants"
                  fallbackSrc="/images/plants-bunch/alternanthera-lilacina-bunch.jpg"
                  fill
                  sizes="(max-width: 400px) 100vw, (max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  className={`${
                    isSpecimenPhoto ? "object-contain p-1.5 bg-[#F8FAFC]" : "object-cover"
                  } group-hover:scale-108 transition-transform duration-300 ease-out motion-reduce:transform-none`}
                />
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {/* Lightbox Modal (Clean, Photos-Only) */}
      {lightboxIndex !== null && (
        <ImageLightbox
          images={initialImages}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(newIdx) => setLightboxIndex(newIdx)}
        />
      )}
    </div>
  );
}
