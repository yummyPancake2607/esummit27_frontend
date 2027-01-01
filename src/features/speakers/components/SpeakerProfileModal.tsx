"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Speaker } from "../data/speakers";
import styles from "./SpeakerProfileModal.module.css";

export function SpeakerProfileModal({ speaker, onClose }: { speaker: Speaker; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const node = dialog.current;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    node?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      node?.close();
      document.body.style.overflow = overflow;
      previous?.focus({ preventScroll: true });
    };
  }, []);
  return <motion.dialog ref={dialog} className={styles.dialog} aria-labelledby="speaker-profile-title"
    initial={{ opacity: 0, y: reduced ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : 8 }} transition={{ duration: reduced ? 0 : .2 }}
    onCancel={(event) => { event.preventDefault(); onClose(); }}
    onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className={styles.panel}>
      <button autoFocus type="button" className={styles.close} onClick={onClose} aria-label="Close speaker profile"><X size={20} /></button>
      <div className={styles.photo}>{speaker.image && <Image src={speaker.image} alt={speaker.name} fill sizes="(max-width: 700px) 90vw, 360px" className={styles.portrait} />}</div>
      <div className={styles.copy}><span className={styles.eyebrow}>E-SUMMIT ’27 / IIIT NAGPUR</span><h2 id="speaker-profile-title">{speaker.name}</h2><p className={styles.role}>{speaker.company}</p>{speaker.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<Link href={`/speakers/${speaker.slug}`} onClick={onClose}>View full profile ↗</Link></div>
    </div>
  </motion.dialog>;
}
