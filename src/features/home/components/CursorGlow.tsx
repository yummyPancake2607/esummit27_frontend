"use client";

import { useEffect, useRef } from "react";
import styles from "./HomePage.module.css";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let frame = 0;
    let active = false;

    function applyPosition(x: number, y: number) {
      glow!.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }

    function step() {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25) {
        currentX = targetX;
        currentY = targetY;
        applyPosition(currentX, currentY);
        frame = 0;
        return;
      }

      currentX += dx * 0.26;
      currentY += dy * 0.26;
      applyPosition(currentX, currentY);
      frame = requestAnimationFrame(step);
    }

    function hide() {
      active = false;
      glow!.dataset.active = "false";
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }

    function move(event: PointerEvent) {
      if (motion.matches || !finePointer.matches || event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;

      if (!active) {
        currentX = targetX;
        currentY = targetY;
        applyPosition(currentX, currentY);
        active = true;
        glow!.dataset.active = "true";
        return;
      }

      if (!frame) frame = requestAnimationFrame(step);
    }

    function handleMotionChange() {
      if (motion.matches || !finePointer.matches) hide();
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    motion.addEventListener("change", handleMotionChange);
    finePointer.addEventListener("change", handleMotionChange);

    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      motion.removeEventListener("change", handleMotionChange);
      finePointer.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return <div ref={glowRef} className={styles.cursorGlow} data-active="false" aria-hidden="true" />;
}
