"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type TransitionEvent } from "react";
import Link from "next/link";
import styles from "./HomePage.module.css";
import { CursorGlow } from "./CursorGlow";
import { ESummitLogo } from "./ESummitLogo";

type ShutterState = "closed" | "opening" | "open";
const INTRO_STORAGE_KEY = "esummit-intro-complete";

function subscribeToIntroStatus(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getIntroStatus() {
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export default function HomePage() {
  const [shutterState, setShutterState] = useState<ShutterState>("closed");
  const introComplete = useSyncExternalStore(subscribeToIntroStatus, getIntroStatus, () => false);
  const visibleState: ShutterState = introComplete ? "open" : shutterState;
  const shutterAudio = useRef<HTMLAudioElement>(null);
  const homeHeading = useRef<HTMLHeadingElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const fallbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!introComplete && shutterState === "closed") {
      startButton.current?.focus({ preventScroll: true });
    }
  }, [introComplete, shutterState]);

  useEffect(() => {
    if (visibleState === "open") homeHeading.current?.focus();
  }, [visibleState]);

  useEffect(() => {
    if (visibleState === "open") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [visibleState]);

  useEffect(() => {
    if (visibleState === "open") return;
    document.body.dataset.homeShutter = "active";
    return () => { delete document.body.dataset.homeShutter; };
  }, [visibleState]);

  useEffect(() => {
    if (shutterState !== "open") return;
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
    } catch {
      // The shutter animation should still run if session storage is unavailable.
    }
  }, [shutterState]);

  useEffect(() => {
    const audio = shutterAudio.current;
    return () => {
      if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
      audio?.pause();
    };
  }, []);

  function keepFocusInIntro(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  function openShutter() {
    if (visibleState !== "closed") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShutterState("open");
      return;
    }
    const audio = shutterAudio.current;
    if (audio) {
      audio.currentTime = 0;
      audio.volume = 0.55;
      // Playback is tied to this user gesture; audio failure must not block entry.
      void audio.play().catch(() => {});
    }
    setShutterState("opening");
    // Complete the reveal if a browser suppresses transitionend.
    fallbackTimer.current = setTimeout(() => setShutterState("open"), 2050);
  }

  function finishOpening(event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
    setShutterState("open");
  }

  return (
    <>
      <CursorGlow />
      <audio ref={shutterAudio} src="/audio/garage-opening.mp3" preload="auto" aria-hidden="true" />
      <section className={styles.homePlaceholder} data-state={visibleState} aria-labelledby="home-heading" aria-hidden={visibleState !== "open"} inert={visibleState !== "open"}>
        <p className={styles.eyebrow}>IIIT Nagpur presents</p>
        <h1 id="home-heading" ref={homeHeading} tabIndex={-1}>E-Summit 2K27</h1>
        <p>The home page is taking shape. Explore what is already here.</p>
        <div className={styles.homeLinks}>
          <Link href="/events">Explore events</Link>
          <Link href="/about">About the summit</Link>
        </div>
      </section>

      {visibleState !== "open" && (
        <div className={styles.shutterStage} data-state={visibleState} role="dialog" aria-modal="true" aria-label="Welcome to E-Summit 2K27" onKeyDown={keepFocusInIntro}>
          <div className={styles.shutterViewport}>
            <div className={styles.roller} aria-hidden="true" />
            <div className={styles.shutter} onTransitionEnd={finishOpening}>
              <div className={styles.shutterTexture} aria-hidden="true" />
              <div className={styles.shutterContent}>
                <h1 className={styles.introTitle}>
                  <span className={styles.welcome}>WELCOME TO</span>
                  <span className="sr-only">ESUMMIT</span>
                </h1>
                <div className={styles.summit}>
                  <ESummitLogo />
                </div>
                <button
                  autoFocus
                  ref={startButton}
                  className={styles.startButton}
                  type="button"
                  onClick={openShutter}
                  disabled={visibleState === "opening"}
                >
                  GET STARTED
                </button>
              </div>
              <div className={styles.shutterEdge} aria-hidden="true" />
            </div>
            <div className={styles.railLeft} aria-hidden="true" />
            <div className={styles.railRight} aria-hidden="true" />
          </div>
        </div>
      )}
    </>
  );
}
