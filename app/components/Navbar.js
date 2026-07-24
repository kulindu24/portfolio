"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import styles from "./Navbar.module.css";
import { profile, siteMeta } from "@/data/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  return (
    <header className={`${styles.topbar} sheet`}>
      <Link href="/" className={styles.brandmark}>
        <span className={styles.badge}>K</span>
        <span className={styles.word}>
          {profile.name}
          <small>{profile.eyebrow} — Sheet Set 01/{String(siteMeta.totalSheets).padStart(2, "0")}</small>
        </span>
      </Link>

      <nav className={styles.navlinks}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href ? styles.active : ""}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className={styles.actions}>
        <a href={profile.cvFile} download className={`stamp-btn ${styles.cvBtn}`}>
          ↓ Download CV
        </a>
        <button
          type="button"
          className={styles.menuBtn}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.menuIcon} data-open={open}></span>
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className={styles.mobileNav}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? styles.active : ""}
            >
              {link.label}
            </Link>
          ))}
          <a href={profile.cvFile} download className={styles.mobileCv}>
            ↓ Download CV
          </a>
        </nav>
      )}
    </header>
  );
}
