"use client";

import { useCallback, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import styles from "./EventsPage.module.css";

type EventContainer = {
  id: string;
  label: string;
  color: string;
  x: number;
  y: number;
  rotation: number;
};

const eventContainers: EventContainer[] = [
  { id: "nagpur-startup", label: "NAGPUR STARTUP", color: "yellow", x: 17, y: 51, rotation: -49 },
  { id: "workshops", label: "WORKSHOPS", color: "purple", x: 67, y: 24, rotation: -4 },
  { id: "startup-street", label: "STARTUP STREET", color: "orange", x: 52, y: 47, rotation: 0 },
  { id: "crash", label: "CRASH", color: "blue", x: 83, y: 54, rotation: 49 },
  { id: "merger", label: "MERGER", color: "steel", x: 37, y: 66, rotation: 0 },
  { id: "rebranding-wars", label: "REBRANDING WARS", color: "pink", x: 66, y: 66, rotation: 0 },
  { id: "pitchers", label: "PITCHERS", color: "bright-blue", x: 24, y: 86, rotation: 0 },
  { id: "hackathon", label: "HACKATHON", color: "green", x: 52, y: 86, rotation: 0 },
  { id: "ipl-auction", label: "IPL AUCTION", color: "red", x: 80, y: 86, rotation: 0 },
];

type Position = { x: number; y: number };
const mobilePositions: Record<string, Position> = {
  "nagpur-startup": { x: 27, y: 12 },
  workshops: { x: 73, y: 12 },
  "startup-street": { x: 73, y: 30 },
  crash: { x: 27, y: 30 },
  merger: { x: 27, y: 49 },
  "rebranding-wars": { x: 73, y: 49 },
  pitchers: { x: 27, y: 68 },
  hackathon: { x: 73, y: 68 },
  "ipl-auction": { x: 50, y: 86 },
};
type DragState = {
  id: string;
  pointerId: number;
  mode: "move" | "rotate";
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
  initialRotation: number;
  initialPointerAngle: number;
};

export default function EventsPage() {
  const canvasRef = useRef<HTMLElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const subscribeToMobile = useCallback((callback: () => void) => {
    const mediaQuery = window.matchMedia("(max-width: 560px)");
    mediaQuery.addEventListener("change", callback);
    return () => mediaQuery.removeEventListener("change", callback);
  }, []);
  const isMobile = useSyncExternalStore(
    subscribeToMobile,
    () => window.matchMedia("(max-width: 560px)").matches,
    () => false,
  );
  const [positions, setPositions] = useState<Record<string, Position>>({});
  const [layers, setLayers] = useState<Record<string, number>>(
    () => Object.fromEntries(eventContainers.map(({ id }, index) => [id, index + 1])),
  );
  const [rotations, setRotations] = useState<Record<string, number>>(
    () => Object.fromEntries(eventContainers.map(({ id, rotation }) => [id, rotation])),
  );
  const [dragging, setDragging] = useState<string | null>(null);
  const nextLayer = useRef(eventContainers.length + 1);

  function getPosition(id: string): Position {
    const saved = positions[id];
    if (saved) return saved;
    if (isMobile) return mobilePositions[id];
    const initial = eventContainers.find((container) => container.id === id)!;
    return { x: initial.x, y: initial.y };
  }

  function beginDrag(event: PointerEvent<HTMLElement>, id: string, mode: DragState["mode"]) {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    const rect = canvas.getBoundingClientRect();
    const current = getPosition(id);
    const centerX = (current.x / 100) * rect.width;
    const centerY = (current.y / 100) * rect.height;
    const initialPointerAngle = Math.atan2(
      event.clientY - rect.top - centerY,
      event.clientX - rect.left - centerX,
    );
    dragRef.current = {
      id,
      pointerId: event.pointerId,
      mode,
      offsetX: mode === "move" ? event.clientX - rect.left - centerX : 0,
      offsetY: mode === "move" ? event.clientY - rect.top - centerY : 0,
      width: event.currentTarget.offsetWidth,
      height: event.currentTarget.offsetHeight,
      initialRotation: rotations[id],
      initialPointerAngle,
    };
    setDragging(id);
    setLayers((existing) => ({ ...existing, [id]: nextLayer.current++ }));
  }

  function moveDrag(event: PointerEvent<HTMLElement>) {
    const drag = dragRef.current;
    const canvas = canvasRef.current;
    if (!drag || drag.pointerId !== event.pointerId || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (drag.mode === "rotate") {
      const currentPosition = getPosition(drag.id);
      const centerX = (currentPosition.x / 100) * rect.width;
      const centerY = (currentPosition.y / 100) * rect.height;
      const pointerAngle = Math.atan2(event.clientY - rect.top - centerY, event.clientX - rect.left - centerX);
      let delta = pointerAngle - drag.initialPointerAngle;
      if (delta > Math.PI) delta -= Math.PI * 2;
      if (delta < -Math.PI) delta += Math.PI * 2;
      drag.initialPointerAngle = pointerAngle;
      drag.initialRotation += (delta * 180) / Math.PI;
      setRotations((current) => ({ ...current, [drag.id]: drag.initialRotation }));
      return;
    }
    const angle = (rotations[drag.id] * Math.PI) / 180;
    const halfWidth = (Math.abs(Math.cos(angle)) * drag.width + Math.abs(Math.sin(angle)) * drag.height) / 2;
    const halfHeight = (Math.abs(Math.sin(angle)) * drag.width + Math.abs(Math.cos(angle)) * drag.height) / 2;
    const xPixels = Math.min(rect.width - halfWidth, Math.max(halfWidth, event.clientX - rect.left - drag.offsetX));
    const yPixels = Math.min(rect.height - halfHeight, Math.max(halfHeight, event.clientY - rect.top - drag.offsetY));
    const x = (xPixels / rect.width) * 100;
    const y = (yPixels / rect.height) * 100;
    setPositions((current) => ({ ...current, [drag.id]: { x, y } }));
  }

  function endDrag(event: PointerEvent<HTMLElement>, id: string) {
    if (dragRef.current?.pointerId !== event.pointerId || dragRef.current.id !== id) return;
    dragRef.current = null;
    setDragging(null);
  }

  function rotateWithKeyboard(event: KeyboardEvent<HTMLDivElement>, id: string) {
    if (!event.altKey || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    setRotations((current) => ({
      ...current,
      [id]: current[id] + (event.key === "ArrowRight" ? 5 : -5),
    }));
    setLayers((existing) => ({ ...existing, [id]: nextLayer.current++ }));
  }

  return (
    <section
      ref={canvasRef}
      className={styles.canvas}
      aria-label="Interactive events canvas"
      onPointerMove={moveDrag}
    >
      <div className={styles.cables} aria-hidden="true">
        <span className={styles.cableOne} />
        <span className={styles.cableTwo} />
        <span className={styles.hook}><i /></span>
        <span className={styles.hookLineLeft} />
        <span className={styles.hookLineRight} />
      </div>
      <div className={styles.horizon} aria-hidden="true" />
      <div className={styles.ground} aria-hidden="true" />
      {eventContainers.map((container) => {
        const position = getPosition(container.id);
        return (
          <div
            key={container.id}
            className={`${styles.container} ${styles[container.color]} ${dragging === container.id ? styles.dragging : ""}`}
            style={{
              left: `${position.x}%`,
              top: `${position.y}%`,
              zIndex: layers[container.id],
              "--rotation": `${rotations[container.id]}deg`,
            } as CSSProperties}
            role="group"
            tabIndex={0}
            aria-label={`${container.label} event container`}
            onKeyDown={(event) => rotateWithKeyboard(event, container.id)}
            onPointerDown={(event) => beginDrag(event, container.id, "move")}
            onPointerUp={(event) => endDrag(event, container.id)}
            onPointerCancel={(event) => endDrag(event, container.id)}
            onLostPointerCapture={() => {
              if (dragRef.current?.id === container.id) {
                dragRef.current = null;
                setDragging(null);
              }
            }}
          >
            <span className={styles.hazardTop} aria-hidden="true" />
            <span className={styles.label}>{container.label}</span>
            <span className={styles.hazardBottom} aria-hidden="true" />
            <button
              className={styles.rotateGrip}
              type="button"
              aria-label={`Rotate ${container.label}; hold and drag around the box`}
              title="Drag to rotate · Alt + ←/→ also rotates"
              onPointerDown={(event) => beginDrag(event, container.id, "rotate")}
              onPointerUp={(event) => endDrag(event, container.id)}
              onPointerCancel={(event) => endDrag(event, container.id)}
              onLostPointerCapture={() => {
                if (dragRef.current?.id === container.id) {
                  dragRef.current = null;
                  setDragging(null);
                }
              }}
            >
              ↻
            </button>
          </div>
        );
      })}
    </section>
  );
}
