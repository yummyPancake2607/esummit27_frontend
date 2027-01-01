import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";

const links = [
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Workshops", href: "/events/workshops" },
  { label: "Speakers", href: "/speakers" },
  { label: "Sponsors", href: "/#industry-partners" },
  { label: "Team", href: "/team" },
  { label: "Developers", href: "/developers" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className={`site-footer ${styles.footer}`}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" aria-label="E-Summit 2027 home" className={styles.logo}>
              <Image src="/images/homepage/esummit-2027-logo.png" alt="E-Summit 2027" width={1864} height={578} />
            </Link>
            <span className={styles.edition}>2027 <span> / </span> THE GARAGE EDITION</span>
            <p>E-Cell, IIIT Nagpur</p>
          </div>
          <nav className={styles.navigation} aria-label="Footer navigation">
            <h2>QUICK LINKS</h2>
            <div className={styles.links}>{links.map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}</div>
          </nav>
          <div className={styles.visit}>
            <h2>ADDRESS &amp; CONTACT</h2>
            <p className={styles.addressHeading}>Indian Institute of Information Technology, Nagpur</p>
            <p className={styles.addressText}>
              Survey No. 140, 141/1 Behind Br. Sheshrao Wankhade Shetkari Sahkari Soot Girni,
              Waranga, PO: Dongargaon (Butibori), District: Nagpur - 441108, Maharashtra, India.
            </p>
            <a href="mailto:esummit@iiitn.ac.in" className={styles.emailLink}>
              esummit@iiitn.ac.in
            </a>
            <a
              href="https://www.instagram.com/ecell_iiitn"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="E-Cell IIIT Nagpur on Instagram"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@ecell_iiitn</span>
            </a>
          </div>
        </div>
        <div className={styles.bottom}><span>© 2027 E-CELL, IIIT NAGPUR</span><a href="#main">BACK TO TOP ↑</a></div>
      </div>
    </footer>
  );
}
