"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Video } from "@/types";
import { extractYouTubeId } from "@/lib/utils";
import { StaggerContainer, StaggerItem } from "./animations/Stagger";
import { Play, Film, VolumeX, Volume2 } from "lucide-react";
import SafeImage from "./SafeImage";

interface VideoPlayerViewProps {
  videos: Video[];
}

export default function VideoPlayerView({ videos }: VideoPlayerViewProps) {
  const [activeVideo, setActiveVideo] = useState<Video | null>(videos[0] || null);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef<boolean>(false);
  const isProgrammaticPauseRef = useRef<boolean>(false);
  const isVisibleRef = useRef<boolean>(false);
  const wasPlayingBeforeHiddenRef = useRef<boolean>(false);

  // Setup Viewport-based IntersectionObserver Autoplay
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Start in muted mode for browser autoplay compatibility
    video.muted = true;
    setIsMuted(true);

    const handlePlay = () => {
      setIsPlaying(true);
      userPausedRef.current = false;
    };

    const handlePause = () => {
      setIsPlaying(false);
      // If paused manually by the user (not programmatic on scroll/hide), remember it
      if (!isProgrammaticPauseRef.current) {
        userPausedRef.current = true;
      }
      isProgrammaticPauseRef.current = false;
    };

    const handleVolumeChange = () => {
      setIsMuted(video.muted);
    };

    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);
    video.addEventListener("volumechange", handleVolumeChange);

    // Hysteresis thresholds: Enter at ~40% (0.4), exit below 20% (0.2)
    const observerOptions: IntersectionObserverInit = {
      root: null,
      threshold: [0, 0.2, 0.4],
    };

    const handleIntersection: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        const ratio = entry.intersectionRatio;

        // When ~40% or more visible: start/resume playback
        if (ratio >= 0.4) {
          isVisibleRef.current = true;
          if (document.hidden) return;

          // Only autoplay if user hasn't explicitly clicked pause while visible
          if (!userPausedRef.current && video.paused) {
            const playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.catch((err) => {
                // Handled gracefully if browser blocks autoplay
                console.debug("Autoplay prevented by browser:", err);
              });
            }
          }
        } else if (ratio < 0.2) {
          // When less than 20% visible: pause playback
          isVisibleRef.current = false;
          // Reset user manual pause flag so next scroll into view resumes automatically
          userPausedRef.current = false;

          if (!video.paused) {
            isProgrammaticPauseRef.current = true;
            video.pause();
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    observer.observe(video);

    // Pause when tab/window is hidden, resume when tab is active again and video is in viewport
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (!video.paused) {
          wasPlayingBeforeHiddenRef.current = true;
          isProgrammaticPauseRef.current = true;
          video.pause();
        }
      } else {
        if (wasPlayingBeforeHiddenRef.current && isVisibleRef.current && !userPausedRef.current) {
          const playPromise = video.play();
          if (playPromise !== undefined) {
            playPromise.catch((err) => console.debug("Autoplay resume prevented:", err));
          }
        }
        wasPlayingBeforeHiddenRef.current = false;
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("volumechange", handleVolumeChange);
    };
  }, [activeVideo]);

  const handleToggleMute = () => {
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  if (videos.length === 0) {
    return (
      <div className="text-center py-16 bg-[#F8FAFC] rounded-2xl border border-[#E5E7EB] p-8 max-w-md mx-auto">
        <Film className="w-8 h-8 text-[#0B7A0B] mx-auto mb-2 opacity-60" />
        <h3 className="text-base font-bold text-[#0A2D5B]">No videos available</h3>
        <p className="text-xs text-[#6B7280] mt-1">
          Nursery documentaries and care tutorials are currently being uploaded.
        </p>
      </div>
    );
  }

  const activeYouTubeId = activeVideo ? extractYouTubeId(activeVideo.video_url) : null;

  return (
    <div className="space-y-12">
      {/* Active Featured Player */}
      {activeVideo && (
        <div className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-[#0E7CDB]/20 shadow-xs p-3.5 xs:p-4 sm:p-6 lg:p-8">
          <div className="relative aspect-video w-full rounded-xl sm:rounded-2xl overflow-hidden bg-black shadow-inner">
            {activeYouTubeId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeYouTubeId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : (
              <>
                <video
                  ref={videoRef}
                  key={activeVideo.id || activeVideo.video_url}
                  src={activeVideo.video_url}
                  controls
                  muted
                  preload="metadata"
                  playsInline
                  className="w-full h-full object-contain"
                >
                  <source src={activeVideo.video_url} type="video/mp4" />
                  Your browser does not support the video player.
                </video>

                {/* Quick Unmute / Mute Indicator Button */}
                {isMuted && isPlaying && (
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/75 hover:bg-black/90 text-white text-xs font-semibold backdrop-blur-xs border border-white/20 shadow-lg transition-all hover:scale-105 active:scale-95"
                    aria-label="Unmute audio"
                  >
                    <VolumeX className="w-3.5 h-3.5 text-[#F7C600]" />
                    <span>Tap to Unmute</span>
                  </button>
                )}
              </>
            )}
          </div>

          <div className="mt-6 space-y-2">
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-[#F0FDF4] text-[#0B7A0B]">
              Now Playing
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0A2D5B] font-display">
              {activeVideo.title}
            </h2>
            {activeVideo.description && (
              <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed max-w-4xl">
                {activeVideo.description}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Video Playlist Grid - Only shown when multiple videos exist */}
      {videos.length > 1 && (
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#0A2D5B] mb-6 font-display">
            All Nursery & Aquascaping Videos ({videos.length})
          </h3>

          <StaggerContainer className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3.5 xs:gap-4 sm:gap-6">
            {videos.map((vid) => {
              const isSelected = activeVideo?.id === vid.id;
              return (
                <StaggerItem key={vid.id}>
                  <div
                    onClick={() => {
                      setActiveVideo(vid);
                      window.scrollTo({ top: 300, behavior: "smooth" });
                    }}
                    className={`group rounded-2xl overflow-hidden bg-white border-2 cursor-pointer transition-all duration-300 ease-out flex flex-col hover:-translate-y-2 hover:scale-[1.015] motion-reduce:transform-none ${isSelected
                      ? "border-[#0E7CDB] ring-2 ring-[#0E7CDB]/30 shadow-lg"
                      : "border-[#0E7CDB]/35 hover:border-[#0E7CDB] shadow-md hover:shadow-xl"
                      }`}
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-[#F8FAFC]">
                      <SafeImage
                        src={vid.thumbnail_url || "/images/plants-bunch/alternanthera-lilacina-bunch.jpg"}
                        alt={vid.title}
                        fallbackText={vid.title}
                        fallbackSrc="/images/plants-bunch/alternanthera-lilacina-bunch.jpg"
                        fill
                        className="object-cover group-hover:scale-108 transition-transform duration-300 ease-out motion-reduce:transform-none"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                        <div className="w-12 h-12 rounded-full bg-[#F7C600] hover:bg-[#E5B700] text-[#0A2D5B] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </div>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-[#0A2D5B] group-hover:text-[#0B7A0B] transition-colors line-clamp-2 text-sm sm:text-base font-display">
                          {vid.title}
                        </h4>
                        {vid.description && (
                          <p className="text-xs text-[#6B7280] line-clamp-2 mt-1.5 leading-relaxed">
                            {vid.description}
                          </p>
                        )}
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-bold text-[#0B7A0B]">
                        <span>{isSelected ? "Currently Playing" : "Watch Video"}</span>
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      )}
    </div>
  );
}
