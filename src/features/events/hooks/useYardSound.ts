"use client";

import { useEffect } from "react";

const SHUTTER_AUDIO_SRC = "/audio/garage-opening.mp3";

/**
 * Plays the garage shutter opening sound once on mount when the hydraulic
 * shutter rolls up on `/events/[slug]`, safely handling browser autoplay blocks.
 */
export function useShutterAudio(active = true) {
  useEffect(() => {
    if (!active || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const audio = new Audio(SHUTTER_AUDIO_SRC);
    audio.preload = "auto";
    audio.volume = 0.45;

    let fadeTimer: ReturnType<typeof setInterval> | null = null;
    let stopTimer: ReturnType<typeof setTimeout> | null = null;

    const startTimer = setTimeout(() => {
      void audio.play().catch(() => {});

      // Fade out cleanly as the 560ms hydraulic shutter finishes opening.
      stopTimer = setTimeout(() => {
        fadeTimer = setInterval(() => {
          if (audio.volume <= 0.06) {
            audio.pause();
            if (fadeTimer) clearInterval(fadeTimer);
            fadeTimer = null;
            return;
          }
          audio.volume = Math.max(0, audio.volume - 0.08);
        }, 35);
      }, 520);
    }, 140);

    return () => {
      clearTimeout(startTimer);
      if (stopTimer) clearTimeout(stopTimer);
      if (fadeTimer) clearInterval(fadeTimer);
      audio.pause();
    };
  }, [active]);
}
