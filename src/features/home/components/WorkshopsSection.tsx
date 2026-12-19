"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ShutterState } from "./HomeHero";
import styles from "./WorkshopsSection.module.css";

interface WorkshopShipment {
  number: string;
  code: string;
  bay: string;
  title: string;
  description: string;
  schedule: string;
  containerAsset: string;
  href: string;
}

const shipments: WorkshopShipment[] = [
  {
    number: "01",
    code: "SHIPMENT // 01",
    bay: "Product Forge",
    title: "Idea to MVP",
    description:
      "Unpack raw problem statements into working prototypes through rapid scoping and user validation.",
    schedule: "Schedule TBA",
    containerAsset: "/images/events/container-startup-street.png",
    href: "/events/workshops",
  },
  {
    number: "02",
    code: "SHIPMENT // 02",
    bay: "Founder Studio",
    title: "Pitch & Fundraising",
    description:
      "Stress-test investor decks, unit economics, and founder storytelling built to survive live Q&A.",
    schedule: "Schedule TBA",
    containerAsset: "/images/events/container-nagpur-startup.png",
    href: "/events/workshops",
  },
  {
    number: "03",
    code: "SHIPMENT // 03",
    bay: "Tech & Growth Bay",
    title: "AI, Stack & GTM",
    description:
      "Ship AI-native workflows, zero-to-one distribution loops, and lean early-user playbooks.",
    schedule: "Schedule TBA",
    containerAsset: "/images/events/container-hackathon.png",
    href: "/events/workshops",
  },
];

interface WorkshopsSectionProps {
  shutterState?: ShutterState;
}

export function WorkshopsSection({ shutterState = "open" }: WorkshopsSectionProps) {
  const router = useRouter();
  const [unpackingId, setUnpackingId] = useState<string | null>(null);
  const [washActive, setWashActive] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    router.prefetch("/events/workshops");
    function handlePageShow() {
      setUnpackingId(null);
      setWashActive(false);
    }
    window.addEventListener("pageshow", handlePageShow);
    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      timersRef.current.forEach((timer) => clearTimeout(timer));
      timersRef.current = [];
    };
  }, [router]);

  function handleUnpack(event: MouseEvent<HTMLAnchorElement>, shipment: WorkshopShipment) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    event.preventDefault();
    if (unpackingId) return;

    setUnpackingId(shipment.number);

    const washTimer = setTimeout(() => setWashActive(true), 460);
    const navTimer = setTimeout(() => router.push(shipment.href), 680);
    timersRef.current.push(washTimer, navTimer);
  }

  return (
    <section
      id="workshops"
      className={styles.section}
      aria-labelledby="workshops-heading"
      aria-hidden={shutterState !== "open"}
      inert={shutterState !== "open"}
    >
      <div className={styles.backdrop} aria-hidden="true" />
      <div className={styles.portalWash} data-active={washActive} aria-hidden="true" />

      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="workshops-heading" className={styles.heading}>
            Workshops
          </h2>
        </header>

        <div className={styles.yardStack} data-unpacking={unpackingId !== null}>
          {shipments.map((shipment) => {
            const isUnpacking = unpackingId === shipment.number;

            return (
              <article
                key={shipment.number}
                className={styles.shipmentRow}
                data-active={isUnpacking}
              >
                <div className={styles.hoistRail} aria-hidden="true">
                  <span className={styles.hoistNode}>{shipment.number}</span>
                </div>

                <Link
                  href={shipment.href}
                  className={styles.crateLink}
                  data-unpacking={isUnpacking}
                  onClick={(event) => handleUnpack(event, shipment)}
                >
                  <div className={styles.steelShell} aria-hidden="true">
                    <div className={styles.cargoInterior}>
                      <span className={styles.interiorSub}>{shipment.code}</span>
                      <span className={styles.interiorTitle}>Unpacking Workshops...</span>
                    </div>

                    <div className={styles.doorLeft}>
                      <div className={styles.containerHalfLeft}>
                        <Image
                          src={shipment.containerAsset}
                          alt=""
                          width={1536}
                          height={864}
                          className={styles.containerImage}
                        />
                      </div>
                    </div>

                    <div className={styles.doorRight}>
                      <div className={styles.containerHalfRight}>
                        <Image
                          src={shipment.containerAsset}
                          alt=""
                          width={1536}
                          height={864}
                          className={styles.containerImage}
                        />
                      </div>
                    </div>

                    <div className={styles.steelVignette} />
                  </div>

                  <div className={styles.placard}>
                    <span className={`${styles.rivet} ${styles.rivetTl}`} aria-hidden="true" />
                    <span className={`${styles.rivet} ${styles.rivetTr}`} aria-hidden="true" />
                    <span className={`${styles.rivet} ${styles.rivetBl}`} aria-hidden="true" />
                    <span className={`${styles.rivet} ${styles.rivetBr}`} aria-hidden="true" />

                    <div className={styles.placardMeta}>
                      <span className={styles.manifestCode}>{shipment.code}</span>
                      <span className={styles.bayTag}>{shipment.bay}</span>
                    </div>

                    <div className={styles.placardMain}>
                      <div className={styles.placardText}>
                        <h3 className={styles.crateTitle}>{shipment.title}</h3>
                        <p className={styles.crateDescription}>{shipment.description}</p>
                      </div>

                      <div className={styles.placardAction}>
                        <span className={styles.scheduleLabel}>{shipment.schedule}</span>
                        <span className={styles.unpackPill}>UNPACK</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
