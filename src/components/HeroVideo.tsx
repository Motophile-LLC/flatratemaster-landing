"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { ANALYTICS_EVENTS, trackEvent } from "@/lib/analytics";

/**
 * Interactive 9:16 hero product demo player.
 * Starts muted and loops silently for scrollers (unless prefers-reduced-motion
 * is active, in which case it stays paused on the crisp poster frame).
 * Unmuting restarts at 0:00 with full audio and stops looping on completion.
 */
export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasUnmutedOnce, setHasUnmutedOnce] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      if (video.ended) {
        video.currentTime = 0;
        setIsEnded(false);
      }
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const handleSoundAction = () => {
    const video = videoRef.current;
    if (!video) return;

    if (!hasUnmutedOnce) {
      setHasUnmutedOnce(true);
      setIsMuted(false);
      setIsEnded(false);
      video.currentTime = 0;
      video.muted = false;
      video.loop = false;
      video.play().catch(() => {});
      trackEvent(ANALYTICS_EVENTS.HERO_VIDEO_UNMUTED, { location: "hero" });
      return;
    }

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (video.paused && !nextMuted) {
      video.play().catch(() => {});
    }
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;

    setIsEnded(false);
    setIsMuted(false);
    video.muted = false;
    video.loop = false;
    video.currentTime = 0;
    video.play().catch(() => {});
    trackEvent(ANALYTICS_EVENTS.HERO_VIDEO_REPLAYED, { location: "hero" });
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress(Math.min(100, (video.currentTime / video.duration) * 100));
  };

  return (
    <figure className="mx-auto w-full max-w-[300px] sm:max-w-[325px]">
      <figcaption className="sr-only">
        Flat Rate Master 26-second hero walkthrough featuring a flat-rate
        technician introducing the app followed by real app screens showing AI
        photo RO scanning, private gross pay tracking, and pay sheet auditing.
      </figcaption>

      <div className="rounded-[2rem] border border-slate-700/80 bg-slate-900 p-2 shadow-2xl shadow-slate-950/90 ring-1 ring-white/10">
        <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.5rem] bg-slate-950">
          <video
            ref={videoRef}
            src="/videos/hero-demo.mp4"
            poster="/videos/hero-demo-poster.jpg"
            playsInline
            muted={isMuted}
            loop={isMuted}
            preload="metadata"
            width={1080}
            height={1920}
            aria-label="Flat Rate Master 26-second product demo showing photo RO scanning, private pay tracking, and pay sheet auditing"
            onClick={handleTogglePlay}
            onPlay={() => {
              setIsPlaying(true);
              setIsEnded(false);
            }}
            onPause={() => setIsPlaying(false)}
            onEnded={() => {
              setIsPlaying(false);
              setIsEnded(true);
            }}
            onTimeUpdate={handleTimeUpdate}
            className="h-full w-full cursor-pointer object-cover"
          />

          {/* Centered Play button when paused before ending */}
          {!isPlaying && !isEnded && (
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label="Play hero demo video"
              className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full border border-blue-400/50 bg-blue-600/90 text-white shadow-xl shadow-blue-950/70 backdrop-blur-sm transition-transform hover:scale-105 hover:bg-blue-500"
            >
              <Play className="ml-0.5 h-7 w-7 fill-current" aria-hidden="true" />
            </button>
          )}

          {/* Replay overlay after unmuted playback finishes */}
          {isEnded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-950/70 backdrop-blur-[2px]">
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-2 rounded-full border border-blue-400/50 bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-950/60 transition-transform hover:scale-105 hover:bg-blue-500"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Watch Again</span>
              </button>
            </div>
          )}

          {/* Bottom control bar */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent px-2.5 pt-8 pb-2.5">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-slate-600/80 bg-slate-900/90 text-slate-100 shadow-md backdrop-blur-sm transition-colors hover:border-slate-400 hover:bg-slate-800"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                )}
              </button>

              {!hasUnmutedOnce ? (
                <button
                  type="button"
                  onClick={handleSoundAction}
                  aria-label="Watch video with sound from beginning"
                  className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-blue-400/50 bg-blue-600/95 px-3 py-1.5 text-xs font-bold tracking-tight text-white shadow-lg shadow-blue-950/60 backdrop-blur-sm transition-colors hover:bg-blue-500"
                >
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tap for Sound</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSoundAction}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-slate-600/80 bg-slate-900/90 text-slate-100 shadow-md backdrop-blur-sm transition-colors hover:border-slate-400 hover:bg-slate-800"
                >
                  {isMuted ? (
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>

            <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800/90">
              <div
                className="h-full rounded-full bg-blue-500 transition-[width] duration-150 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs font-medium text-slate-400">
        26-sec walkthrough &middot; Real app screens
      </p>
    </figure>
  );
}
