"use client";

import { useState, type CSSProperties } from "react";
import type { SummitEvent } from "@/features/events/types/event";
import styles from "./EventDetails.module.css";

type TabId = "overview" | "timeline" | "rules" | "contacts";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "timeline", label: "Timeline" },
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
  const [showDetails, setShowDetails] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  const registerHref = event.unstopUrl ?? event.registrationUrl;
  const isExternalRegistration = Boolean(registerHref && /^https?:\/\//i.test(registerHref));

  const prizePool = event.prizePool ?? {
    total: "TBA",
    first: "TBA",
    second: "TBA",
    third: "TBA",
  };
  const rules = event.rules ?? [];
  const organizers = event.organizers ?? [];
  const deadline = event.deadline ?? "Opening Soon";
  const venue = event.venue ?? "IIIT Nagpur";

  const titleWords = event.title.trim().split(/\s+/);
  const subtitleDelay = 580 + titleWords.length * 110;
  const ctaDelay = 760 + titleWords.length * 110;

  if (!showDetails) {
    return (
      <div className={styles.introStage}>
        <div className={styles.introTopMeta}>
          <span className={styles.bayStamp}>{bayLabel} • IIIT NAGPUR</span>
        </div>

        <div className={styles.introCenter}>
          <p className={styles.presentsLine}>
            <span
              className={styles.wordReveal}
              style={{ "--delay": "80ms" } as CSSProperties}
            >
              E-SUMMIT ’27
            </span>
            <span
              className={`${styles.wordReveal} ${styles.presentsWord}`}
              style={{ "--delay": "240ms" } as CSSProperties}
            >
              PRESENTS
            </span>
          </p>

          <h1 id="event-title" className={styles.introTitle}>
            {titleWords.map((word, index) => (
              <span key={`${word}-${index}`} className={styles.titleWordClip}>
                <span
                  className={styles.titleWord}
                  style={{ "--delay": `${400 + index * 110}ms` } as CSSProperties}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          {event.subtitle && (
            <p
              className={styles.introSubtitle}
              style={{ "--delay": `${subtitleDelay}ms` } as CSSProperties}
            >
              {event.subtitle}
            </p>
          )}
        </div>

        <div
          className={styles.introBottom}
          style={{ "--delay": `${ctaDelay}ms` } as CSSProperties}
        >
          <button
            type="button"
            className={styles.moreInfoHeroBtn}
            onClick={() => setShowDetails(true)}
          >
            <span>More info</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.contentStack}>
      <header className={styles.containerHeader}>
        <div className={styles.headerMeta}>
          <span className={styles.bayStamp}>{bayLabel} • E-SUMMIT ’27</span>
          {event.subtitle && <span className={styles.subtitlePill}>{event.subtitle}</span>}
        </div>
        <h1 id="event-title" className={styles.eventTitle}>
          {event.title}
        </h1>
      </header>

      {/* Warm cream/parchment shipping manifest plate matching the yard theme */}
      <div className={styles.manifestPlate}>
        <div className={styles.manifestTopBar}>
          <div className={styles.tabs} role="tablist" aria-label="Event details sections">
            {TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={styles.tabBtn}
                  data-active={selected ? "true" : undefined}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className={styles.manifestQuickMeta}>
            <span>
              <strong>Prize:</strong> {prizePool.total}
            </span>
            <span>
              <strong>Deadline:</strong> {deadline}
            </span>
          </div>
        </div>

        <div className={styles.manifestBody} role="tabpanel">
          {activeTab === "overview" && (
            <div className={styles.overviewPane}>
              <p className={styles.descriptionText}>{event.description}</p>

              <div className={styles.specsRow}>
                <div className={styles.specCell}>
                  <span className={styles.specLabel}>Total Prize Pool</span>
                  <strong className={styles.specValue}>{prizePool.total}</strong>
                </div>
                <div className={styles.specCell}>
                  <span className={styles.specLabel}>1st / 2nd / 3rd</span>
                  <strong className={styles.specValue}>
                    {prizePool.first ?? "TBA"} • {prizePool.second ?? "TBA"} • {prizePool.third ?? "TBA"}
                  </strong>
                </div>
                <div className={styles.specCell}>
                  <span className={styles.specLabel}>Venue</span>
                  <strong className={styles.specValue}>{venue}</strong>
                </div>
              </div>
            </div>
          )}

          {activeTab === "timeline" && (
            <div className={styles.paneScroll}>
              {event.timeline.length > 0 ? (
                <ol className={styles.timelineList}>
                  {event.timeline.map((item, idx) => (
                    <li key={item.title} className={styles.timelineItem}>
                      <span className={styles.stageNum}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className={styles.emptyNote}>Timeline details will be announced soon.</p>
              )}
            </div>
          )}

          {activeTab === "rules" && (
            <div className={styles.paneScroll}>
              {rules.length > 0 ? (
                <ol className={styles.rulesList}>
                  {rules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ol>
              ) : (
                <p className={styles.emptyNote}>Rules will be published soon.</p>
              )}
            </div>
          )}

          {activeTab === "contacts" && (
            <div className={styles.contactsGrid}>
              {organizers.length > 0 ? (
                organizers.map((organizer) => (
                  <div
                    key={`${organizer.name}-${organizer.role}`}
                    className={styles.contactCard}
                  >
                    <span className={styles.contactRole}>{organizer.role}</span>
                    <h3>{organizer.name}</h3>
                    <p>{organizer.contact}</p>
                  </div>
                ))
              ) : (
                <p className={styles.emptyNote}>Organizer details coming soon.</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Black action pills matching the container screenshot */}
      <div className={styles.actionsRow}>
        {registerHref ? (
          <a
            href={registerHref}
            className={styles.actionBtnPrimary}
            target={isExternalRegistration ? "_blank" : undefined}
            rel={isExternalRegistration ? "noopener noreferrer" : undefined}
          >
            <span>Register on Unstop</span>
            <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <button type="button" className={styles.actionBtnPrimary} disabled>
            <span>Register on Unstop • Soon</span>
          </button>
        )}

        <button
          type="button"
          className={styles.actionBtnSecondary}
          onClick={() => setShowDetails(false)}
        >
          <span>← Summary</span>
        </button>
      </div>
    </div>
  );
}
