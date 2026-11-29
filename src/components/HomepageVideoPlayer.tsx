"use client";

import React, { useRef, useEffect, useState } from "react";
import { VolumeX } from "lucide-react";

interface HomepageVideoPlayerProps {
  videoUrl: string;
  title: string;
  youtubeId?: string | null;
}

export default function HomepageVideoPlayer({
  videoUrl,
  title,
  youtubeId,
}: HomepageVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef<boolean>(false);
  const isProgrammaticPauseRef = useRef<boolean>(false);
  const isVisibleRef = useRef<boolean>(false);
  const wasPlayingBeforeHiddenRef = useRef<boolean>(false);

  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Start in muted mode for browser autoplay policy compliance
    video.muted = true;
    setIsMuted(true);

    const handlePlay = () => {
      setIsPlaying(true);
      userPausedRef.current = false;
    };

    const handlePause = () => {
      setIsPlaying(false);
      // If paused manually by the visitor (not programmatic on scroll/hide), remember it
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

          // Only autoplay if visitor hasn't explicitly clicked pause while visible
          if (!userPausedRef.current && video.paused) {
            const playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.catch((err) => {
                // Handled gracefully if browser policy blocks autoplay
                console.debug("Homepage autoplay prevented by browser:", err);
              });
            }
          }
        } else if (ratio < 0.2) {
          // When less than 20% visible: pause playback
          isVisibleRef.current = false;
          // Reset manual pause flag so scrolling back in resumes automatically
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

    // Tab visibility handling: pause when hidden, resume if visible in viewport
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
            playPromise.catch((err) => console.debug("Homepage autoplay resume prevented:", err));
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
  }, [videoUrl]);

  const handleToggleMute = () => {
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  return (
    <div className="relative aspect-video rounded-2xl sm:rounded-3xl overflow-hidden bg-black border-2 border-[#0E7CDB]/40 shadow-lg hover:shadow-xl hover:border-[#0E7CDB] transition-all duration-300 ease-out">
      {youtubeId ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=0&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-0"
        />
      ) : (
        <>
          <video
            ref={videoRef}
            src={videoUrl}
            controls
            muted
            preload="metadata"
            playsInline
            className="w-full h-full object-contain"
          >
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Quick Unmute / Mute Floating Badge Button */}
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
  );
}
