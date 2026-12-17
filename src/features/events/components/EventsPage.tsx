"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { getEventLayout } from "@/features/events/data/events-experience";
import type { SummitEvent } from "@/features/events/types/event";
import { eventPath } from "@/features/events/utils/event-path";
import styles from "./EventsPage.module.css";

const unit = (value: number) => `${value / 17.28}cqw`;

// Deterministic bottom-to-top gravity choreography (~1.45s total).
const DROP_CHOREOGRAPHY: Record<
  string,
  { delayMs: number; startY: string; driftX: string; tumbleDeg: number; joltDelayMs?: number }
> = {
  pitchers: { delayMs: 0, startY: "-128vh", driftX: "-44px", tumbleDeg: -14, joltDelayMs: 685 },
  hackathon: { delayMs: 75, startY: "-138vh", driftX: "36px", tumbleDeg: 12, joltDelayMs: 755 },
  "ipl-auction": { delayMs: 145, startY: "-132vh", driftX: "48px", tumbleDeg: -16, joltDelayMs: 920 },
  merger: { delayMs: 280, startY: "-142vh", driftX: "-38px", tumbleDeg: 15, joltDelayMs: 990 },
  "rebranding-wars": { delayMs: 350, startY: "-124vh", driftX: "42px", tumbleDeg: -13 },
  "startup-street": { delayMs: 440, startY: "-146vh", driftX: "-28px", tumbleDeg: 17, joltDelayMs: 1145 },
  crash: { delayMs: 515, startY: "-134vh", driftX: "54px", tumbleDeg: -18, joltDelayMs: 1145 },
  "nagpur-startup": { delayMs: 585, startY: "-148vh", driftX: "-52px", tumbleDeg: 14 },
  workshops: { delayMs: 740, startY: "-150vh", driftX: "32px", tumbleDeg: -15 },
};

const CONTAINER_PALETTES: Record<string, { top: string; side: string; dark: string }> = {
  purple: { top: "#8d2cc0", side: "#5a167f", dark: "#340a4d" },
  yellow: { top: "#ffd426", side: "#c89707", dark: "#846102" },
  orange: { top: "#ff721c", side: "#c84a05", dark: "#802b01" },
  blue: { top: "#3b6fd0", side: "#22468d", dark: "#122958" },
  pink: { top: "#ff66a6", side: "#c53b76", dark: "#7f2049" },
  "royal blue": { top: "#1564db", side: "#093e95", dark: "#04235a" },
  "dark green": { top: "#135d2c", side: "#093818", dark: "#041c0b" },
  red: { top: "#cf221a", side: "#8b120d", dark: "#540805" },
};

interface DragGesture {
  slug: string;
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  originX: number;
  originY: number;
  moved: boolean;
  z: number;
  tilt: number;
  dirty: boolean;
  x: number;
  y: number;
}

interface HoverTarget {
  slug: string;
  rect: DOMRect;
  clientX: number;
  clientY: number;
  dirty: boolean;
}

export default function EventsPage({
  events,
  className,
  animateEntrance = true,
}: {
  events: SummitEvent[];
  className: string;
  animateEntrance?: boolean;
}) {
  const router = useRouter();
  const pageRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const craneTrackRef = useRef<HTMLDivElement | null>(null);
  const craneSwingRef = useRef<HTMLDivElement | null>(null);
  const craneDropRef = useRef<HTMLDivElement | null>(null);
  const cableSpoolRef = useRef<HTMLDivElement | null>(null);
  const slotRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const rotatorRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const rotationsRef = useRef<Record<string, number>>({});
  const shadowRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const positionsRef = useRef<Record<string, { x: number; y: number; z: number }>>({});
  const sceneRectRef = useRef<DOMRect | null>(null);
  const order = useRef(20);
  const gesture = useRef<DragGesture | null>(null);
  const hoverTarget = useRef<HoverTarget | null>(null);
  const launchTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const launchingSlugRef = useRef<string | null>(null);
  const reducedMotionRef = useRef(false);
  const [launchingSlug, setLaunchingSlug] = useState<string | null>(null);

  const craneState = useRef({
    x: 0,
    targetX: 0,
    swing: 0,
    speed: 0.24,
    active: false,
  });

  const rafIdRef = useRef(0);

  const runFrame = useCallback(function frameStep() {
    rafIdRef.current = 0;
    let keepRunning = false;

    // 1. Crane tracking & pendulum lag
    const crane = craneState.current;
    if (crane.active) {
      const dx = crane.targetX - crane.x;
      const vx = dx * crane.speed;
      crane.x += vx;

      const desiredSwing = Math.max(-18, Math.min(18, -vx * 0.46));
      crane.swing += (desiredSwing - crane.swing) * 0.22;

      if (craneTrackRef.current) {
        craneTrackRef.current.style.willChange = "transform";
        craneTrackRef.current.style.transform = `translate3d(${crane.x.toFixed(1)}px, 0, 0)`;
      }
      if (craneSwingRef.current) {
        craneSwingRef.current.style.willChange = "transform";
        craneSwingRef.current.style.transform = `rotate(${crane.swing.toFixed(2)}deg)`;
      }

      if (Math.abs(dx) > 0.2 || Math.abs(crane.swing) > 0.08) {
        keepRunning = true;
      } else {
        crane.x = crane.targetX;
        crane.swing = 0;
        crane.active = false;
        if (craneTrackRef.current) {
          craneTrackRef.current.style.transform = `translate3d(${crane.x.toFixed(1)}px, 0, 0)`;
          craneTrackRef.current.style.willChange = "auto";
        }
        if (craneSwingRef.current) {
          craneSwingRef.current.style.transform = "rotate(0deg)";
          craneSwingRef.current.style.willChange = "auto";
        }
      }
    }

    // 2. Active container drag (pure style.transform, zero React state)
    const g = gesture.current;
    if (g && g.moved && g.dirty) {
      g.dirty = false;
      const btnEl = buttonRefs.current[g.slug];
      const slotEl = slotRefs.current[g.slug];
      if (btnEl) {
        btnEl.style.setProperty("--drag-tilt", `${g.tilt.toFixed(2)}deg`);
      }
      if (slotEl) {
        slotEl.style.willChange = "transform";
        slotEl.style.transform = `translate3d(${g.x.toFixed(1)}px, ${g.y.toFixed(1)}px, 0)`;
        slotEl.style.zIndex = String(g.z);
      }
    }

    // 3. Active container 3D hover tilt (cached rect, zero layout thrash)
    const h = hoverTarget.current;
    if (h && h.dirty && (!g || !g.moved)) {
      h.dirty = false;
      const btn = buttonRefs.current[h.slug];
      const shadow = shadowRefs.current[h.slug];
      const rect = h.rect;
      if (btn && rect.width > 0 && rect.height > 0) {
        const px = Math.min(1, Math.max(0, (h.clientX - rect.left) / rect.width));
        const py = Math.min(1, Math.max(0, (h.clientY - rect.top) / rect.height));
        const rx = (0.5 - py) * 18;
        const ry = (px - 0.5) * 20;
        btn.style.willChange = "transform";
        btn.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        btn.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        btn.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        btn.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
        btn.style.setProperty("--glare", "1");

        if (shadow) {
          shadow.style.setProperty("--sx", `${((0.5 - px) * 18).toFixed(1)}px`);
          shadow.style.setProperty("--sy", `${((0.5 - py) * 10).toFixed(1)}px`);
        }
      }
    }

    if (keepRunning) {
      rafIdRef.current = window.requestAnimationFrame(frameStep);
    }
  }, []);

  const scheduleFrame = useCallback(() => {
    if (!rafIdRef.current) {
      rafIdRef.current = window.requestAnimationFrame(runFrame);
    }
  }, [runFrame]);

  useEffect(() => {
    if (!animateEntrance) return;
    const pageEl = pageRef.current;
    const sceneEl = sceneRef.current;
    if (!pageEl || !sceneEl) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    reducedMotionRef.current = reducedMotion.matches;

    const refreshSceneRect = () => {
      sceneRectRef.current = sceneEl.getBoundingClientRect();
    };
    refreshSceneRect();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(refreshSceneRect);
      resizeObserver.observe(sceneEl);
    }
    window.addEventListener("resize", refreshSceneRect, { passive: true });
    window.addEventListener("scroll", refreshSceneRect, { passive: true });

    // Pause ambient animations when tab is hidden or page scrolled offscreen.
    const syncPausedState = () => {
      if (document.visibilityState === "hidden") {
        pageEl.dataset.paused = "true";
      } else {
        delete pageEl.dataset.paused;
      }
    };
    document.addEventListener("visibilitychange", syncPausedState);

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (!entry.isIntersecting || document.visibilityState === "hidden") {
            pageEl.dataset.paused = "true";
          } else {
            delete pageEl.dataset.paused;
          }
        },
        { threshold: 0.01 }
      );
      io.observe(pageEl);
    }

    const crane = craneState.current;

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion.matches || !finePointer.matches || e.pointerType !== "mouse") return;
      if (launchingSlugRef.current) return;
      const rect = sceneRectRef.current ?? sceneEl.getBoundingClientRect();
      sceneRectRef.current = rect;
      if (!rect.width) return;
      const minX = -rect.width * 0.04;
      const maxX = rect.width * 0.81;
      const relX = e.clientX - rect.left - rect.width * 0.1023;
      crane.speed = 0.24;
      crane.targetX = Math.max(minX, Math.min(maxX, relX));
      crane.active = true;
      scheduleFrame();
    };

    const onPointerLeaveWindow = () => {
      if (reducedMotion.matches || !finePointer.matches || launchingSlugRef.current) return;
      crane.speed = 0.24;
      crane.targetX = 0;
      crane.active = true;
      scheduleFrame();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeaveWindow);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeaveWindow);
      window.removeEventListener("resize", refreshSceneRect);
      window.removeEventListener("scroll", refreshSceneRect);
      document.removeEventListener("visibilitychange", syncPausedState);
      resizeObserver?.disconnect();
      io?.disconnect();
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
    };
  }, [animateEntrance, scheduleFrame]);

  useEffect(() => {
    const activeLaunchTimers = launchTimers.current;
    return () => {
      activeLaunchTimers.forEach((t) => clearTimeout(t));
    };
  }, []);

  const triggerCraneOpen = useCallback(
    (slug: string) => {
      if (launchingSlugRef.current) return;

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || !animateEntrance) {
        router.push(eventPath(slug));
        return;
      }

      launchingSlugRef.current = slug;
      setLaunchingSlug(slug);

      const btnEl = buttonRefs.current[slug];
      const slotEl = slotRefs.current[slug];
      const rotatorEl = rotatorRefs.current[slug];
      const sceneEl = sceneRef.current;
      const isDesktopCraneVisible =
        typeof window !== "undefined" && window.innerWidth > 900;

      if (btnEl && slotEl && sceneEl && isDesktopCraneVisible) {
        const sceneRect = sceneEl.getBoundingClientRect();
        const slotRect = slotEl.getBoundingClientRect();
        const rotationDeg = rotationsRef.current[slug] ?? 0;
        const isTilted = Math.abs(rotationDeg) > 0.5;

        // Clear any hover tilt so the box levels cleanly.
        btnEl.dataset.launching = "true";
        btnEl.style.setProperty("--rx", "0deg");
        btnEl.style.setProperty("--ry", "0deg");
        btnEl.style.setProperty("--glare", "0");

        // Compute in-place straightening translation so the visual center stays put
        // instead of swinging wildly around the (0,0) top-left transform origin.
        let straightenDx = 0;
        let straightenDy = 0;
        if (isTilted && rotatorEl) {
          const rad = (rotationDeg * Math.PI) / 180;
          const cx0 = slotRect.width * 0.5;
          const cy0 = slotRect.height * 0.505;
          const rx = cx0 * Math.cos(rad) - cy0 * Math.sin(rad);
          const ry = cx0 * Math.sin(rad) + cy0 * Math.cos(rad);
          straightenDx = rx - cx0;
          straightenDy = ry - cy0;

          // Keep the straightened box comfortably inside the scene bounds.
          const visibleLeft = slotRect.left + straightenDx + slotRect.width * 0.155;
          const minLeft = sceneRect.left + sceneRect.width * 0.02;
          if (visibleLeft < minLeft) {
            straightenDx += minLeft - visibleLeft;
          }
          const visibleRight = slotRect.left + straightenDx + slotRect.width * 0.845;
          const maxRight = sceneRect.right - sceneRect.width * 0.02;
          if (visibleRight > maxRight) {
            straightenDx -= visibleRight - maxRight;
          }
          const visibleTop = slotRect.top + straightenDy + slotRect.height * 0.21;
          const minTop = sceneRect.top + sceneRect.height * 0.14;
          if (visibleTop < minTop) {
            straightenDy += minTop - visibleTop;
          }

          btnEl.dataset.latchPhase = "straightening";
          rotatorEl.style.willChange = "transform";
          rotatorEl.style.transition = "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)";
          rotatorEl.style.transform = `translate3d(${straightenDx.toFixed(1)}px, ${straightenDy.toFixed(1)}px, 0) rotate(0deg)`;
        }

        // Compute crane target on the straightened container's center & top steel roof.
        const targetCenterX = slotRect.left + straightenDx + slotRect.width * 0.5;
        const restCableX = sceneRect.left + sceneRect.width * 0.10228;
        const targetCraneX = Math.max(
          -sceneRect.width * 0.04,
          Math.min(sceneRect.width * 0.85, targetCenterX - restCableX)
        );

        const restHookGrabY = sceneRect.top + sceneRect.width * 0.255;
        const targetTopY = slotRect.top + straightenDy + slotRect.height * 0.215;
        const dropY = Math.max(0, targetTopY - restHookGrabY);
        const spoolScale = sceneRect.width > 0 ? dropY / sceneRect.width : 0;

        // Trolley glides over the target immediately while tilted boxes straighten first.
        const crane = craneState.current;
        crane.speed = 0.38;
        crane.targetX = targetCraneX;
        crane.active = true;
        scheduleFrame();

        const straightenDelay = isTilted ? 280 : 0;

        const tDrop = setTimeout(() => {
          if (craneDropRef.current) {
            craneDropRef.current.style.willChange = "transform";
            craneDropRef.current.style.transform = `translate3d(0, ${dropY.toFixed(1)}px, 0)`;
          }
          if (cableSpoolRef.current) {
            cableSpoolRef.current.style.willChange = "transform";
            cableSpoolRef.current.style.transform = `scale3d(1, ${spoolScale.toFixed(4)}, 1)`;
          }
        }, straightenDelay);

        const tLatch = setTimeout(() => {
          btnEl.dataset.latchPhase = "latched";
        }, straightenDelay + 190);

        const tLift = setTimeout(() => {
          const liftedY = Math.max(0, dropY - 18);
          const liftedScale = sceneRect.width > 0 ? liftedY / sceneRect.width : 0;
          if (craneDropRef.current) {
            craneDropRef.current.style.transform = `translate3d(0, ${liftedY.toFixed(1)}px, 0)`;
          }
          if (cableSpoolRef.current) {
            cableSpoolRef.current.style.transform = `scale3d(1, ${liftedScale.toFixed(4)}, 1)`;
          }
          btnEl.dataset.latchPhase = "lifting";
        }, straightenDelay + 310);

        const tNav = setTimeout(() => {
          router.push(eventPath(slug));
        }, straightenDelay + 560);

        launchTimers.current.push(tDrop, tLatch, tLift, tNav);
      } else {
        if (btnEl) btnEl.dataset.latchPhase = "lifting";
        const tNav = setTimeout(() => {
          router.push(eventPath(slug));
        }, 280);
        launchTimers.current.push(tNav);
      }
    },
    [animateEntrance, router, scheduleFrame]
  );

  const handleContainerPointerEnter = (slug: string, e: React.PointerEvent<HTMLButtonElement>) => {
    if (!animateEntrance || launchingSlugRef.current || reducedMotionRef.current) return;
    if (e.pointerType !== "mouse") return;
    const btn = buttonRefs.current[slug];
    if (!btn) return;
    hoverTarget.current = {
      slug,
      rect: btn.getBoundingClientRect(),
      clientX: e.clientX,
      clientY: e.clientY,
      dirty: true,
    };
    scheduleFrame();
  };

  const handleContainerHoverMove = (slug: string, e: React.PointerEvent<HTMLButtonElement>) => {
    if (!animateEntrance || launchingSlugRef.current || reducedMotionRef.current) return;
    if (e.pointerType !== "mouse") return;
    if (gesture.current?.slug === slug && gesture.current.moved) return;

    const existing = hoverTarget.current;
    if (existing && existing.slug === slug) {
      existing.clientX = e.clientX;
      existing.clientY = e.clientY;
      existing.dirty = true;
    } else {
      const btn = buttonRefs.current[slug];
      if (!btn) return;
      hoverTarget.current = {
        slug,
        rect: btn.getBoundingClientRect(),
        clientX: e.clientX,
        clientY: e.clientY,
        dirty: true,
      };
    }
    scheduleFrame();
  };

  const handleContainerHoverLeave = (slug: string) => {
    if (hoverTarget.current?.slug === slug) {
      hoverTarget.current = null;
    }
    const btn = buttonRefs.current[slug];
    const shadow = shadowRefs.current[slug];
    if (btn && btn.dataset.latchPhase == null) {
      btn.style.willChange = "auto";
      btn.style.setProperty("--rx", "0deg");
      btn.style.setProperty("--ry", "0deg");
      btn.style.setProperty("--glare", "0");
    }
    if (shadow) {
      shadow.style.setProperty("--sx", "0px");
      shadow.style.setProperty("--sy", "0px");
    }
  };

  return (
    <div
      ref={pageRef}
      className={`${styles.page} ${className}`}
      data-animated={animateEntrance ? "true" : "false"}
    >
      <div ref={sceneRef} className={styles.scene}>
        <h1 className={styles.srOnly}>E-Summit ’27 Events</h1>
        <a href="#event-containers" className={styles.skip}>
          Skip to events
        </a>

        <div ref={craneTrackRef} className={styles.craneTrack} aria-hidden="true">
          <div ref={craneSwingRef} className={styles.craneSwing}>
            <div className={styles.crane}>
              <Image
                className={styles.cable}
                src="/images/events/crane-upper-cable.svg"
                alt=""
                width={154.387}
                height={4}
              />
              <div ref={cableSpoolRef} className={styles.cableSpool} />
              <div ref={craneDropRef} className={styles.craneDrop}>
                <Image
                  className={styles.connector}
                  src="/images/events/crane-cable-connector.svg"
                  alt=""
                  width={30.2722}
                  height={6.00004}
                />
                <Image
                  className={styles.hook}
                  src="/images/events/crane-hook.png"
                  alt=""
                  width={1024}
                  height={1280}
                  sizes="(min-width: 901px) 17vw, 22vw"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>

        <div className={styles.waves} aria-hidden="true">
          <Image
            className={styles.tealWave}
            src="/images/events/wave-teal.svg"
            alt=""
            width={1796.77}
            height={278.539}
          />
          <Image
            className={styles.yellowWave}
            src="/images/events/wave-yellow.svg"
            alt=""
            width={1796.77}
            height={289.606}
          />
        </div>

        <ul
          id="event-containers"
          className={styles.containers}
          data-launching={launchingSlug ? "true" : undefined}
          aria-label="Explore events"
        >
          {events.map((event, index) => {
            const layout = getEventLayout(event, index);
            rotationsRef.current[event.slug] = layout.rotation;
            const palette = CONTAINER_PALETTES[event.color] ?? CONTAINER_PALETTES.blue;
            const drop = DROP_CHOREOGRAPHY[event.slug] ?? {
              delayMs: index * 70,
              startY: "-130vh",
              driftX: `${index % 2 === 0 ? -36 : 36}px`,
              tumbleDeg: index % 2 === 0 ? -13 : 13,
            };

            return (
              <li
                key={event.slug}
                ref={(el) => {
                  slotRefs.current[event.slug] = el;
                }}
                className={styles.slot}
                style={
                  {
                    "--x": unit(layout.x),
                    "--y": unit(layout.y),
                    "--rotation": `${layout.rotation}deg`,
                    "--label-x": unit(layout.labelX),
                    "--label-y": unit(layout.labelY),
                    "--label-width": unit(layout.labelWidth),
                    "--label-rotation": `${layout.labelRotation}deg`,
                    "--label-size": unit(layout.fontSize),
                    "--drop-delay": `${drop.delayMs}ms`,
                    "--drop-y": drop.startY,
                    "--drop-drift-x": drop.driftX,
                    "--drop-tumble": `${drop.tumbleDeg}deg`,
                    "--impact-tilt-a": `${(-drop.tumbleDeg * 0.28).toFixed(2)}deg`,
                    "--impact-tilt-b": `${(drop.tumbleDeg * 0.12).toFixed(2)}deg`,
                    "--impact-tilt-c": `${(-drop.tumbleDeg * 0.05).toFixed(2)}deg`,
                    "--jolt-delay": drop.joltDelayMs ? `${drop.joltDelayMs}ms` : undefined,
                    "--c-top": palette.top,
                    "--c-side": palette.side,
                    "--c-dark": palette.dark,
                  } as CSSProperties
                }
              >
                <div className={animateEntrance ? styles.entrance : styles.staticEntrance}>
                  <div
                    className={
                      animateEntrance && drop.joltDelayMs ? styles.joltWrap : styles.staticEntrance
                    }
                  >
                    <div
                      ref={(el) => {
                        rotatorRefs.current[event.slug] = el;
                      }}
                      className={styles.rotator}
                    >
                      {animateEntrance && (
                        <>
                          <div className={styles.shockwaveRing} aria-hidden="true" />
                          <div className={styles.dustPuff} aria-hidden="true" />
                        </>
                      )}
                      <div
                        ref={(el) => {
                          shadowRefs.current[event.slug] = el;
                        }}
                        className={styles.contactShadow}
                        aria-hidden="true"
                      />
                      <button
                        ref={(el) => {
                          buttonRefs.current[event.slug] = el;
                        }}
                        type="button"
                        className={styles.container}
                        disabled={launchingSlug !== null && launchingSlug !== event.slug}
                        onDragStart={(e) => e.preventDefault()}
                        onPointerEnter={(e) => handleContainerPointerEnter(event.slug, e)}
                        onPointerDown={(e) => {
                          if (e.button !== 0 || launchingSlugRef.current) return;
                          e.currentTarget.setPointerCapture(e.pointerId);
                          const current = positionsRef.current[event.slug];
                          gesture.current = {
                            slug: event.slug,
                            pointerId: e.pointerId,
                            startX: e.clientX,
                            startY: e.clientY,
                            lastX: e.clientX,
                            originX: current?.x ?? 0,
                            originY: current?.y ?? 0,
                            moved: false,
                            z: current?.z ?? 0,
                            tilt: 0,
                            dirty: false,
                            x: current?.x ?? 0,
                            y: current?.y ?? 0,
                          };
                        }}
                        onPointerMove={(e) => {
                          const g = gesture.current;
                          if (!g || g.slug !== event.slug || g.pointerId !== e.pointerId) {
                            handleContainerHoverMove(event.slug, e);
                            return;
                          }
                          if (launchingSlugRef.current) return;
                          const dx = e.clientX - g.startX;
                          const dy = e.clientY - g.startY;
                          const vx = e.clientX - g.lastX;
                          g.lastX = e.clientX;

                          if (!g.moved && Math.hypot(dx, dy) >= 6) {
                            g.moved = true;
                            g.z = ++order.current;
                            hoverTarget.current = null;
                            e.currentTarget.dataset.dragging = "true";
                            e.currentTarget.style.willChange = "transform";
                            e.currentTarget.style.setProperty("--rx", "6deg");
                            e.currentTarget.style.setProperty("--ry", "0deg");
                            e.currentTarget.style.setProperty("--glare", "0.45");
                          }
                          if (g.moved) {
                            const targetTilt = Math.max(-7, Math.min(7, vx * 0.5));
                            g.tilt = g.tilt * 0.65 + targetTilt * 0.35;
                            g.x = g.originX + dx;
                            g.y = g.originY + dy;
                            g.dirty = true;
                            positionsRef.current[event.slug] = { x: g.x, y: g.y, z: g.z };
                            scheduleFrame();
                          }
                        }}
                        onPointerUp={(e) => {
                          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                            e.currentTarget.releasePointerCapture(e.pointerId);
                          }
                          delete e.currentTarget.dataset.dragging;
                          e.currentTarget.style.setProperty("--drag-tilt", "0deg");
                          const slotEl = slotRefs.current[event.slug];
                          if (slotEl) slotEl.style.willChange = "auto";
                          const g = gesture.current;
                          if (!g || g.slug !== event.slug || g.pointerId !== e.pointerId) return;
                          gesture.current = null;
                          if (!g.moved) {
                            triggerCraneOpen(event.slug);
                          } else {
                            e.currentTarget.style.willChange = "auto";
                            e.currentTarget.style.setProperty("--rx", "0deg");
                            e.currentTarget.style.setProperty("--ry", "0deg");
                            e.currentTarget.style.setProperty("--glare", "0");
                          }
                        }}
                        onPointerCancel={(e) => {
                          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                            e.currentTarget.releasePointerCapture(e.pointerId);
                          }
                          delete e.currentTarget.dataset.dragging;
                          e.currentTarget.style.willChange = "auto";
                          e.currentTarget.style.setProperty("--drag-tilt", "0deg");
                          e.currentTarget.style.setProperty("--rx", "0deg");
                          e.currentTarget.style.setProperty("--ry", "0deg");
                          e.currentTarget.style.setProperty("--glare", "0");
                          const slotEl = slotRefs.current[event.slug];
                          if (slotEl) slotEl.style.willChange = "auto";
                          const g = gesture.current;
                          if (g && g.slug === event.slug && g.pointerId === e.pointerId) {
                            gesture.current = null;
                          }
                        }}
                        onPointerLeave={() => handleContainerHoverLeave(event.slug)}
                        onClick={(e) => {
                          if (e.detail === 0) triggerCraneOpen(event.slug);
                        }}
                        aria-label={`Explore ${event.title}`}
                      >
                        {animateEntrance && (
                          <div className={styles.cube} aria-hidden="true">
                            <div className={styles.faceBack} />
                            <div className={styles.faceTop} />
                            <div className={styles.faceBottom} />
                            <div className={styles.faceLeft} />
                            <div className={styles.faceRight} />
                          </div>
                        )}

                        <div className={styles.faceFront}>
                          <Image
                            src={event.asset}
                            alt=""
                            fill
                            sizes="(min-width: 901px) 34vw, (min-width: 600px) 46vw, 94vw"
                            loading="eager"
                            priority={animateEntrance && index >= 5}
                            draggable={false}
                          />
                          {animateEntrance && (
                            <>
                              <span className={styles.landingSheen} aria-hidden="true" />
                              <span className={styles.latchFlash} aria-hidden="true" />
                              <span className={styles.hoverGlare} aria-hidden="true" />
                            </>
                          )}
                          <span className={styles.label}>{layout.label}</span>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
