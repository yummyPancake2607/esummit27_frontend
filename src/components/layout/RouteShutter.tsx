"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./RouteShutter.module.css";

type ShutterPhase = "idle" | "ready" | "closing" | "closed" | "opening";

export function RouteShutter() {
  const pathname = usePathname();
  const router = useRouter();
  const prevPathname = useRef<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pendingHrefRef = useRef<string | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const intervalsRef = useRef<ReturnType<typeof setInterval>[]>([]);
  const rafsRef = useRef<number[]>([]);
  const [phase, setPhase] = useState<ShutterPhase>("idle");

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
    intervalsRef.current.forEach((i) => clearInterval(i));
    intervalsRef.current = [];
    rafsRef.current.forEach((id) => window.cancelAnimationFrame(id));
    rafsRef.current = [];
  }, []);

  const playSoothingAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = 0;
    audio.volume = 0.04;
    void audio.play().catch(() => {});

    // Gentle fade-in to 0.34, then gentle fade-out as shutter settles open.
    const fadeIn = setInterval(() => {
      if (audio.volume >= 0.32) {
        audio.volume = 0.34;
        clearInterval(fadeIn);
        return;
      }
      audio.volume = Math.min(0.34, audio.volume + 0.05);
    }, 35);
    intervalsRef.current.push(fadeIn);

    const startFadeOut = setTimeout(() => {
      clearInterval(fadeIn);
      const fadeOut = setInterval(() => {
        if (audio.volume <= 0.03) {
          audio.pause();
          clearInterval(fadeOut);
          return;
        }
        audio.volume = Math.max(0, audio.volume - 0.04);
      }, 40);
      intervalsRef.current.push(fadeOut);
    }, 760);
    timersRef.current.push(startFadeOut);
  }, []);

  const openShutterCleanly = useCallback(() => {
    clearTimers();
    playSoothingAudio();

    const raf1 = window.requestAnimationFrame(() => {
      const raf2 = window.requestAnimationFrame(() => {
        setPhase("opening");
      });
      rafsRef.current.push(raf2);
    });
    rafsRef.current.push(raf1);

    const done = setTimeout(() => {
      setPhase("idle");
      audioRef.current?.pause();
    }, 1160);

    timersRef.current.push(done);
  }, [clearTimers, playSoothingAudio]);

  // Intercept internal link clicks to drop the shutter BEFORE swapping routes.
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const target = e.target as Element | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      // Only trigger the garage shutter when switching pages via the Navbar.
      if (!anchor.closest(".site-navbar")) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname === pathname && !url.hash) return;
      if (url.pathname === pathname && url.hash) return;

      e.preventDefault();
      clearTimers();

      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      pendingHrefRef.current = url.pathname;
      setPhase("ready");

      const raf1 = window.requestAnimationFrame(() => {
        const raf2 = window.requestAnimationFrame(() => {
          setPhase("closing");
        });
        rafsRef.current.push(raf2);
      });
      rafsRef.current.push(raf1);

      const navTimer = setTimeout(() => {
        setPhase("closed");
        router.push(nextUrl);
      }, 270);

      // Safety fallback in case navigation is blocked or delayed.
      const safetyTimer = setTimeout(() => {
        if (pendingHrefRef.current) {
          pendingHrefRef.current = null;
          openShutterCleanly();
        }
      }, 1800);

      timersRef.current.push(navTimer, safetyTimer);
    };

    document.addEventListener("click", onDocumentClick, { capture: true });
    return () => {
      document.removeEventListener("click", onDocumentClick, { capture: true });
    };
  }, [clearTimers, openShutterCleanly, pathname, router]);

  // Trigger roll-up once the destination route actually mounts.
  useEffect(() => {
    if (prevPathname.current === null) {
      prevPathname.current = pathname;
      return;
    }
    if (pathname === prevPathname.current) return;
    prevPathname.current = pathname;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const wasNavbarTransition = Boolean(pendingHrefRef.current);
    pendingHrefRef.current = null;

    if (!wasNavbarTransition) return;

    const settle = setTimeout(() => {
      openShutterCleanly();
    }, 65);
    timersRef.current.push(settle);
  }, [openShutterCleanly, pathname]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/garage-opening.mp3"
        preload="auto"
        aria-hidden="true"
      />
      {phase !== "idle" && (
        <div className={styles.stage} data-phase={phase} aria-hidden="true">
          <div className={styles.backdrop} />
          <div className={styles.roller} />
          <div className={styles.shutter}>
            <div className={styles.shutterTexture} />
            <div className={styles.shutterEdge} />
          </div>
          <div className={styles.railLeft} />
          <div className={styles.railRight} />
        </div>
      )}
    </>
  );
}
