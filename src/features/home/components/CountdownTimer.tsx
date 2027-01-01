"use client";

import { useEffect, useState, type CSSProperties } from "react";
import styles from "./CountdownTimer.module.css";

const TARGET_TIMESTAMP = new Date("2027-01-29T00:00:00+05:30").getTime();

interface TimeRemaining {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function computeRemaining(): TimeRemaining {
  const diff = Math.max(0, TARGET_TIMESTAMP - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

const INITIAL_TIME: TimeRemaining = {
  days: "--",
  hours: "--",
  minutes: "--",
  seconds: "--",
};

export function CountdownTimer() {
  const [time, setTime] = useState<TimeRemaining>(INITIAL_TIME);

  useEffect(() => {
    const sync = () => setTime(computeRemaining());
    const initTimer = window.setTimeout(sync, 0);
    const interval = window.setInterval(sync, 1000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(interval);
    };
  }, []);

  const units: { label: string; value: string }[] = [
    { label: "DAYS", value: time.days },
    { label: "HOURS", value: time.hours },
    { label: "MINUTES", value: time.minutes },
    { label: "SECONDS", value: time.seconds },
  ];

  return (
    <div className={styles.timerWrap} role="timer" aria-label="Countdown to E-Summit 2027 on 29 January 2027">
      {units.map((unit, index) => (
        <div key={unit.label} className={styles.unitGroup} style={{ "--tile-order": index } as CSSProperties}>
          <div className={styles.tile} data-forge-surface>
            <span className={styles.tileSplit} aria-hidden="true" />
            <span key={unit.value} className={styles.tileValue}>{unit.value}</span>
            <span className={styles.tileLabel}>{unit.label}</span>
          </div>
          {index < units.length - 1 && (
            <span className={styles.separator} aria-hidden="true">
              <span />
              <span />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
