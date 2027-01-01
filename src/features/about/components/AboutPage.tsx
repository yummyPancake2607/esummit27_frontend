"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./AboutPage.module.css";

const pillars = [
  {
    id: "iic",
    code: "01",
    title: "IIC",
    tag: "INSTITUTE INNOVATION COUNCIL",
    description:
      "The Institute Innovation Council at IIIT Nagpur fosters innovation and entrepreneurship among students, faculty, and alumni. It encourages creative thinking, idea development, startup awareness, and the creation of an entrepreneurial campus ecosystem.",
  },
  {
    id: "udyam",
    code: "02",
    title: "UDYAM",
    tag: "E-CELL · IIIT NAGPUR",
    description:
      "Udyam Entrepreneurship Cell empowers young entrepreneurs with mentorship, workshops, competitions, and networking opportunities, helping students transform ideas into real-world startups.",
  },
  {
    id: "esummit",
    code: "03",
    title: "E-SUMMIT",
    tag: "FLAGSHIP FESTIVAL",
    description:
      "E-Summit IIIT Nagpur is the flagship annual entrepreneurship festival uniting founders, investors, industry leaders, and aspiring builders across India.",
  },
] as const;

const toolkitItems = [
  {
    number: "01",
    title: "INNOVATION TALKS",
    description:
      "Candid conversations and keynotes from founders, operators, and industry leaders.",
  },
  {
    number: "02",
    title: "NETWORKING",
    description:
      "Direct access to mentors, investors, alumni, and fellow builders from across campuses.",
  },
  {
    number: "03",
    title: "STARTUP SHOWCASE",
    description:
      "Live product demos, pitch arenas, and early-stage ventures competing for backing.",
  },
  {
    number: "04",
    title: "AWARDS & RECOGNITION",
    description:
      "Grants, incubation pathways, and honors for the sharpest teams in the room.",
  },
] as const;

const years = [
  { year: "2026", metric: "2500+ REGISTRATIONS" },
  { year: "2025", metric: "2000+ REGISTRATIONS" },
  { year: "2024", metric: "1000+ REGISTRATIONS" },
  { year: "2023", metric: "800+ REGISTRATIONS" },
  { year: "2022", metric: "500+ REGISTRATIONS" },
] as const;

const stats = [
  { value: "20+", label: "SPEAKERS" },
  { value: "3000+", label: "ATTENDEES" },
  { value: "30+", label: "STARTUPS" },
  { value: "50+", label: "WORKSHOPS" },
] as const;

export default function AboutPage() {
  const [activeYearIndex, setActiveYearIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveYearIndex((prev) => (prev + 1) % years.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeYear = years[activeYearIndex];

  return (
    <div className={styles.page}>
      <div className={styles.garageBackdrop} aria-hidden="true" />

      <div className={styles.inner}>
        {/* 1. Hero Header */}
        <header className={styles.hero}>
          <h1 className={styles.redOutlineHeading}>ABOUT E-SUMMIT</h1>
          <p className={styles.heroTagline}>
            Where ideas, ambition, and entrepreneurship come together at IIIT Nagpur.
          </p>
        </header>

        {/* 2. Pin-Up Posters — The People Behind the Summit */}
        <section aria-labelledby="pillars-heading" className={styles.section}>
          <h2 id="pillars-heading" className={styles.sectionHeading}>
            THE PEOPLE BEHIND THE SUMMIT
          </h2>

          <div className={styles.postersGrid}>
            {pillars.map((pillar, idx) => (
              <article
                key={pillar.id}
                className={styles.posterCard}
                data-tilt={idx === 0 ? "left" : idx === 2 ? "right" : "center"}
                data-forge-reveal=""
                data-forge-dir={idx === 0 ? "left" : idx === 2 ? "right" : "up"}
                data-forge-glaze="true"
              >
                <span className={styles.posterPin} aria-hidden="true" />
                <div className={styles.posterHeader}>
                  <span className={styles.posterCode}>{pillar.code}</span>
                  <span className={styles.posterTag}>{pillar.tag}</span>
                </div>
                <h3 className={styles.posterTitle}>{pillar.title}</h3>
                <p className={styles.posterBody}>{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Toolkit Boxes — What's in the Toolbox? */}
        <section aria-labelledby="toolbox-heading" className={styles.section}>
          <h2 id="toolbox-heading" className={styles.sectionHeading}>
            WHAT’S IN THE TOOLBOX?
          </h2>

          <div className={styles.toolkitGrid}>
            {toolkitItems.map((item, idx) => (
              <article
                key={item.number}
                className={styles.toolkitBox}
                data-forge-reveal=""
                data-forge-dir={idx % 2 === 0 ? "left" : "right"}
                data-forge-glaze="true"
              >
                <div className={styles.toolkitLid}>
                  <span className={styles.toolkitNumber}>{item.number}</span>
                  <span className={styles.toolkitLatch} aria-hidden="true" />
                </div>
                <h3 className={styles.toolkitTitle}>{item.title}</h3>
                <p className={styles.toolkitDesc}>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Auto-Running Registration Wheel — E-Summit Through the Years */}
        <section
          aria-labelledby="years-heading"
          className={styles.section}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <h2 id="years-heading" className={styles.sectionHeading}>
            E-SUMMIT THROUGH THE YEARS
          </h2>

          <div className={styles.wheelStage} data-forge-reveal="" data-forge-dir="up">
            <div className={styles.wheelWrap}>
              <div className={styles.wheelSpinner}>
                <Image
                  src="/images/homepage/toolbox/center-gear.png"
                  alt=""
                  width={736}
                  height={736}
                  className={styles.wheelImg}
                />
              </div>
              <div className={styles.wheelHub} aria-live="polite">
                <span className={styles.wheelYear}>{activeYear.year}</span>
                <span className={styles.wheelMetric}>{activeYear.metric}</span>
              </div>
            </div>

            <div className={styles.yearTabs} role="tablist" aria-label="E-Summit years">
              {years.map((entry, idx) => {
                const active = idx === activeYearIndex;
                return (
                  <button
                    key={entry.year}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`${styles.yearTab} ${active ? styles.yearTabActive : ""}`}
                    onClick={() => setActiveYearIndex(idx)}
                  >
                    <span className={styles.tabYear}>{entry.year}</span>
                    <span className={styles.tabMetric}>{entry.metric}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. E-Summit in Numbers */}
        <section aria-labelledby="numbers-heading" className={styles.section}>
          <h2 id="numbers-heading" className={styles.sectionHeading}>
            E-SUMMIT IN NUMBERS
          </h2>

          <div className={styles.numbersGrid}>
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={styles.statCard}
                data-forge-reveal=""
                data-forge-dir="snap"
                data-forge-glaze="true"
              >
                <p className={styles.statValue}>{stat.value}</p>
                <p className={styles.statLabel}>{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
