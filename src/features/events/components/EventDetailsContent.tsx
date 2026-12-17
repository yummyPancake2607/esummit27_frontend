"use client";

import Image from "next/image";
import { useCallback, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import type { SummitEvent } from "@/features/events/types/event";
import styles from "./EventDetails.module.css";

type TabId = "description" | "timeline" | "rules" | "contacts";

const TABS: { id: TabId; label: string }[] = [
  { id: "description", label: "Description" },
  { id: "timeline", label: "Stages & Timeline" },
  { id: "rules", label: "Rules" },
  { id: "contacts", label: "Contacts" },
];

export function EventDetailsContent({
  event,
  bayLabel,
}: {
  event: SummitEvent;
  bayLabel: string;
}) {
  const [activeTab, setActiveTab] = useState<TabId>("description");
  const [indicator, setIndicator] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    ready: boolean;
  }>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  const tabsRef = useRef<HTMLDivElement | null>(null);
  const tabButtonRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({});
  const posterRef = useRef<HTMLElement | null>(null);
  const posterRaf = useRef(0);

  const measureIndicator = useCallback(
    (animateReady: boolean) => {
      const activeEl = tabButtonRefs.current[activeTab];
      if (!activeEl) return;
      setIndicator((prev) => ({
        left: activeEl.offsetLeft,
        top: activeEl.offsetTop,
        width: activeEl.offsetWidth,
        height: activeEl.offsetHeight,
        ready: animateReady ? true : prev.ready,
      }));
    },
    [activeTab]
  );

  useLayoutEffect(() => {
    measureIndicator(true);
    const tabsEl = tabsRef.current;
    if (!tabsEl || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measureIndicator(false));
    observer.observe(tabsEl);
    return () => observer.disconnect();
  }, [measureIndicator]);

  const handlePosterMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const card = posterRef.current;
    if (!card) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (posterRaf.current) window.cancelAnimationFrame(posterRaf.current);
    posterRaf.current = window.requestAnimationFrame(() => {
      posterRaf.current = 0;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
      const rotateY = (px - 0.5) * 18;
      const rotateX = (0.5 - py) * 18;
      card.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
      card.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
      card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      card.style.setProperty("--holo-angle", `${(110 + (px - 0.5) * 65).toFixed(1)}deg`);
      card.style.setProperty("--glare-opacity", "1");
    });
  };

  const handlePosterLeave = () => {
    if (posterRaf.current) {
      window.cancelAnimationFrame(posterRaf.current);
      posterRaf.current = 0;
    }
    const card = posterRef.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--glare-opacity", "0");
  };

  const isExternalRegistration = Boolean(
    event.registrationUrl && /^https?:\/\//i.test(event.registrationUrl)
  );
  const prizePool = event.prizePool ?? {
    total: "TBA",
    first: "TBA",
    second: "TBA",
    third: "TBA",
  };
  const rules = event.rules ?? [];
  const organizers = event.organizers ?? [];

  return (
    <div className={styles.glassScrim}>
      <div className={styles.layoutGrid}>
        <div className={styles.leftColumn}>
          <header
            className={`${styles.titleBlock} ${styles.stagger}`}
            style={{ "--stagger": 0 } as CSSProperties}
          >
            <span className={styles.eyebrow}>E-Summit ’27 • IIIT Nagpur</span>
            <h1 id="event-title">{event.title}</h1>
            {event.subtitle && <p className={styles.subtitle}>{event.subtitle}</p>}
          </header>

          <div
            ref={tabsRef}
            className={`${styles.tabs} ${styles.stagger}`}
            style={{ "--stagger": 1 } as CSSProperties}
            role="tablist"
            aria-label="Event details sections"
            data-indicator-ready={indicator.ready ? "true" : undefined}
          >
            {indicator.width > 0 && (
              <span
                className={styles.tabIndicator}
                aria-hidden="true"
                style={{
                  transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
                  width: `${indicator.width}px`,
                  height: `${indicator.height}px`,
                }}
              />
            )}
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabButtonRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  className={styles.tab}
                  data-active={isActive ? "true" : undefined}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            className={`${styles.tabStage} ${styles.stagger}`}
            style={{ "--stagger": 2 } as CSSProperties}
          >
            {activeTab === "description" && (
              <div
                key="description"
                id="panel-description"
                role="tabpanel"
                aria-labelledby="tab-description"
                className={styles.panel}
              >
                <div className={styles.glassCard}>
                  <p className={styles.descriptionText}>{event.description}</p>
                </div>

                <div className={styles.prizeStrip} aria-label="Prize pool">
                  <div className={styles.prizeTotalBlock}>
                    <span className={styles.trophyWrap} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M5 3h14v3h3v3c0 2.5-1.7 4.6-4 5.2-.6 1.5-1.9 2.6-3.5 3v2.8H18v2H6v-2h3.5v-2.8c-1.6-.4-2.9-1.5-3.5-3C3.7 13.6 2 11.5 2 9V6h3V3Zm0 5H4v1c0 1.3.8 2.4 2 2.8-.6-1.1-1-2.4-1-3.8Zm14 0c0 1.4-.4 2.7-1 3.8 1.2-.4 2-1.5 2-2.8V8h-1Z" />
                      </svg>
                    </span>
                    <div>
                      <span className={styles.prizeLabel}>Total Prize Pool</span>
                      <strong className={styles.prizeAmount}>{prizePool.total}</strong>
                    </div>
                  </div>

                  <div className={styles.podium}>
                    <div
                      className={styles.podiumTier}
                      data-rank="2"
                      style={{ "--bar-delay": "90ms" } as CSSProperties}
                    >
                      <span className={styles.podiumBadge}>2ND</span>
                      <span className={styles.podiumValue}>{prizePool.second ?? "TBA"}</span>
                      <div
                        className={styles.podiumBar}
                        style={{ "--bar-scale": 0.72 } as CSSProperties}
                      />
                    </div>
                    <div
                      className={styles.podiumTier}
                      data-rank="1"
                      style={{ "--bar-delay": "20ms" } as CSSProperties}
                    >
                      <span className={styles.podiumBadge}>1ST</span>
                      <span className={styles.podiumValue}>{prizePool.first ?? "TBA"}</span>
                      <div
                        className={styles.podiumBar}
                        style={{ "--bar-scale": 1 } as CSSProperties}
                      />
                    </div>
                    <div
                      className={styles.podiumTier}
                      data-rank="3"
                      style={{ "--bar-delay": "160ms" } as CSSProperties}
                    >
                      <span className={styles.podiumBadge}>3RD</span>
                      <span className={styles.podiumValue}>{prizePool.third ?? "TBA"}</span>
                      <div
                        className={styles.podiumBar}
                        style={{ "--bar-scale": 0.56 } as CSSProperties}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "timeline" && (
              <section
                key="timeline"
                id="panel-timeline"
                role="tabpanel"
                aria-labelledby="tab-timeline"
                className={`${styles.panel} ${styles.glassCard}`}
              >
                <h2 className={styles.sectionTitle}>Stages &amp; Timeline</h2>
                {event.timeline.length > 0 ? (
                  <ol className={styles.timelineList}>
                    {event.timeline.map((item, idx) => (
                      <li key={item.title} className={styles.timelineItem}>
                        <span className={styles.stageTag}>
                          Stage {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className={styles.emptyState}>Timeline details will be announced soon.</p>
                )}
              </section>
            )}

            {activeTab === "rules" && (
              <section
                key="rules"
                id="panel-rules"
                role="tabpanel"
                aria-labelledby="tab-rules"
                className={`${styles.panel} ${styles.glassCard}`}
              >
                <h2 className={styles.sectionTitle}>Rules &amp; Regulations</h2>
                {rules.length > 0 ? (
                  <ol className={styles.rulesList}>
                    {rules.map((rule) => (
                      <li key={rule}>{rule}</li>
                    ))}
                  </ol>
                ) : (
                  <p className={styles.emptyState}>Rules and guidelines will be announced soon.</p>
                )}
              </section>
            )}

            {activeTab === "contacts" && (
              <section
                key="contacts"
                id="panel-contacts"
                role="tabpanel"
                aria-labelledby="tab-contacts"
                className={`${styles.panel} ${styles.glassCard}`}
              >
                <h2 className={styles.sectionTitle}>Contact Organizers</h2>
                {organizers.length > 0 ? (
                  <div className={styles.organizersGrid}>
                    {organizers.map((organizer) => (
                      <div
                        key={`${organizer.name}-${organizer.role}`}
                        className={styles.organizerCard}
                      >
                        <span className={styles.organizerRole}>{organizer.role}</span>
                        <h3>{organizer.name}</h3>
                        <p>{organizer.contact}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className={styles.emptyState}>
                    Organizer contact details will be announced soon.
                  </p>
                )}
              </section>
            )}
          </div>

          <div
            className={`${styles.actions} ${styles.stagger}`}
            style={{ "--stagger": 3 } as CSSProperties}
          >
            {event.registrationUrl ? (
              <a
                href={event.registrationUrl}
                className={styles.registerBtn}
                target={isExternalRegistration ? "_blank" : undefined}
                rel={isExternalRegistration ? "noopener noreferrer" : undefined}
              >
                <span>Register Now</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <button type="button" className={styles.registerBtn} disabled>
                <span>Register — Coming Soon</span>
              </button>
            )}
            <button
              type="button"
              className={styles.moreInfoBtn}
              onClick={() => setActiveTab(activeTab === "timeline" ? "description" : "timeline")}
            >
              <span>{activeTab === "timeline" ? "Back to Description" : "More Info →"}</span>
            </button>
          </div>
        </div>

        <aside
          ref={posterRef}
          className={`${styles.posterCard} ${styles.stagger}`}
          style={{ "--stagger": 2 } as CSSProperties}
          aria-label={`${event.title} showcase poster`}
          onPointerMove={handlePosterMove}
          onPointerLeave={handlePosterLeave}
        >
          <div className={styles.posterGlare} aria-hidden="true" />
          <div className={styles.posterHolo} aria-hidden="true" />
          <div className={styles.posterGridLines} aria-hidden="true" />

          <span className={styles.floatingStatus}>
            <span className={styles.statusLed} aria-hidden="true" />
            <span>{bayLabel}</span>
          </span>

          {event.poster ? (
            <Image
              src={event.poster}
              alt={`${event.title} poster`}
              fill
              sizes="(min-width: 900px) 300px, 85vw"
              className={styles.posterImage}
            />
          ) : (
            <div className={styles.posterShowcase}>
              <div className={styles.posterHeader}>
                <span className={styles.posterEdition}>E-SUMMIT ’27</span>
              </div>

              <div className={styles.dioramaStage}>
                <div className={styles.dioramaRimAmber} aria-hidden="true" />
                <div className={styles.dioramaRimSteel} aria-hidden="true" />
                <div className={styles.dioramaFloorShadow} aria-hidden="true" />
                <div className={styles.posterArtWrap}>
                  <Image
                    src={event.asset}
                    alt=""
                    fill
                    sizes="(min-width: 900px) 280px, 72vw"
                    className={styles.posterContainerThumb}
                  />
                </div>
              </div>

              <div className={styles.posterFooter}>
                <p className={styles.posterTitle}>{event.title}</p>
                <span className={styles.posterStatus}>Official Poster Dropping Soon</span>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
