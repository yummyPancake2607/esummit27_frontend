"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type TransitionEvent } from "react";
import Link from "next/link";
import styles from "./HomePage.module.css";
import { CursorGlow } from "./CursorGlow";
import { ESummitLogo } from "./ESummitLogo";

type ShutterState = "closed" | "opening" | "open";

// Persists across client-side navigation so returning to Home doesn't re-lock behind the welcome shutter,
// while resetting automatically on a full page load/refresh.
let hasEnteredHome = false;

export default function HomePage() {
  const [shutterState, setShutterState] = useState<ShutterState>(() =>
    hasEnteredHome ? "open" : "closed"
  );
  const shutterAudio = useRef<HTMLAudioElement>(null);
  const homeHeading = useRef<HTMLHeadingElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const fallbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    startButton.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (shutterState === "open") homeHeading.current?.focus();
  }, [shutterState]);

  useEffect(() => {
    if (shutterState === "open") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [shutterState]);

  useEffect(() => {
    if (shutterState === "open") return;
    document.body.dataset.homeShutter = "active";
    return () => { delete document.body.dataset.homeShutter; };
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
    if (shutterState !== "closed") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hasEnteredHome = true;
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
    fallbackTimer.current = setTimeout(() => {
      hasEnteredHome = true;
      setShutterState("open");
    }, 2050);
  }

  function finishOpening(event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
    hasEnteredHome = true;
    setShutterState("open");
  }

  return (
    <>
      <CursorGlow />
      <audio ref={shutterAudio} src="/audio/garage-opening.mp3" preload="auto" aria-hidden="true" />
      <section className={styles.homePlaceholder} data-state={shutterState} aria-labelledby="home-heading" aria-hidden={shutterState !== "open"} inert={shutterState !== "open"}>
        <p className={styles.eyebrow}>IIIT Nagpur presents</p>
        <h1 id="home-heading" ref={homeHeading} tabIndex={-1}>E-Summit 2K27</h1>
        <p>The home page is taking shape. Explore what is already here.</p>
        <div className={styles.homeLinks}>
          <Link href="/events">Explore events</Link>
          <Link href="/about">About the summit</Link>
        </div>
      </section>

      {shutterState !== "open" && (
        <div className={styles.shutterStage} data-state={shutterState} role="dialog" aria-modal="true" aria-label="Welcome to E-Summit 2K27" onKeyDown={keepFocusInIntro}>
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
                  disabled={shutterState === "opening"}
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
