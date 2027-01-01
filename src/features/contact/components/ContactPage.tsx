import { ankitMehrotraPhone } from "@/config/contacts";
import { Mail, Phone } from "lucide-react";
import styles from "./ContactPage.module.css";

interface ContactMember {
  name: string;
  role: string;
  phone?: string;
  email: string;
  image?: string;
  initials: string;
}

const contacts: ContactMember[] = [
  {
    name: "Priya Basumatary",
    role: "General Contact",
    phone: "86381 79305",
    email: "esummit@iiitn.ac.in",
    image: "/images/team/ecell/priya-basumatary.webp",
    initials: "PB",
  },
  {
    name: "Ankit Mehrotra",
    phone: ankitMehrotraPhone,
    role: "General Contact",
    email: "esummit@iiitn.ac.in",
    image: "/images/team/ecell/ankit-mehrotra.webp",
    initials: "AM",
  },
  {
    name: "Lakshit Verma",
    role: "Technical Support",
    phone: "81078 30244",
    email: "esummit@iiitn.ac.in",
    image: "/team/lakshit.webp",
    initials: "LV",
  },
  {
    name: "Balwant Yadav",
    role: "Hospitality Team",
    phone: "81035 41189",
    email: "bt25ece052@iiitn.ac.in",
    image: "/images/team/ecell/balwant-yadav.webp",
    initials: "BY",
  },
  {
    name: "Harshit Soni",
    role: "Corporate Team",
    phone: "63996 53369",
    email: "bt25eci010@iiitn.ac.in",
    image: "/images/team/ecell/harshit-soni.webp",
    initials: "HS",
  },
  {
    name: "Udbhav Krishn",
    role: "Marketing Team",
    phone: "95714 14072",
    email: "bt25csd003@iiitn.ac.in",
    image: "/images/team/ecell/udbhav-rajput.webp",
    initials: "UK",
  },
];

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <div className={styles.gridBackdrop} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />
      <div className={styles.inner}>
        <header className={styles.header}>
          <h1 className={styles.redOutlineHeading}>CONTACT US</h1>
          <p className={styles.subtitle}>Have a question? Get in touch with the team.</p>
        </header>

        <section className={styles.contacts} aria-label="Contact the E-Summit team">
          {contacts.map((contact, idx) => (
            <article
              className={styles.card}
              key={contact.name}
              data-forge-reveal=""
              data-forge-dir={idx % 3 === 0 ? "left" : idx % 3 === 2 ? "right" : "up"}
              data-forge-glaze="true"
            >
              <div className={styles.photoFrame} data-photo-glaze="true">
                {contact.image ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={contact.image}
                    alt={contact.name}
                    className={styles.photo}
                  />
                ) : (
                  <div className={styles.initialsFallback} aria-hidden="true">
                    <span>{contact.initials}</span>
                  </div>
                )}
              </div>

              <div className={styles.cardBody}>
                <h2 className={styles.name}>{contact.name}</h2>
                <p className={styles.role}>{contact.role}</p>

                <div className={styles.details}>
                  {contact.phone && (
                    <a href={`tel:+91${contact.phone.replace(/\s+/g, "")}`}>
                      <Phone size={15} aria-hidden="true" />
                      <span>+91 {contact.phone}</span>
                    </a>
                  )}
                  <a href={`mailto:${contact.email}`}>
                    <Mail size={15} aria-hidden="true" />
                    <span>{contact.email}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
