import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import styles from "./page.module.css";
import { profile, stats, techStackHome, siteSections, availability } from "@/data/site";

const glyphs = {
  about: <><path d="M12 2v20M2 12h20" /><circle cx="12" cy="12" r="9" /></>,
  projects: <><rect x="3" y="6" width="18" height="14" /><path d="M3 6l3-3h5l2 3" /></>,
  services: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M22 12h-3M5 12H2M19 5l-2 2M7 17l-2 2M19 19l-2-2M7 7 5 5" /></>,
  experience: <><line x1="3" y1="12" x2="21" y2="12" /><circle cx="7" cy="12" r="1.5" fill="currentColor" /><circle cx="14" cy="12" r="1.5" fill="currentColor" /><circle cx="20" cy="12" r="1.5" fill="currentColor" /></>,
  contact: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 6l9 7 9-7" /></>,
};

export default function Home() {
  const [firstName, ...rest] = profile.name.split(" ");
  const lastName = rest.join(" ");

  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <main className="sheet">
        <section className={styles.hero}>
          <div>
            <div className={`eyebrow ${styles.eyebrowGap}`}>
              <span className="dot"></span>
              <span className="mono-label">{profile.eyebrow}</span>
            </div>
            <h1 className={`display ${styles.heroTitle}`}>{firstName}<br />{lastName}</h1>
            <p className={styles.dek}>{profile.heroBio}</p>
            <div className={styles.ctaRow}>
              <Link href="/projects" className="btn-primary">View Projects →</Link>
              <a href={profile.cvFile} download className="btn-outline">Download CV</a>
            </div>
            <div className={styles.statLine}>
              {stats.map((s, i) => (
                <div key={i} className="stat-callout"><span className="num">{s.value}</span><span className="lbl">{s.label}</span></div>
              ))}
            </div>
          </div>

          <div className={`viewport ${styles.heroViewport}`}>
            <span className="tick tl"></span><span className="tick tr"></span><span className="tick bl"></span><span className="tick br"></span>
            <div className={styles.figureStage}>
              <Image
                src={profile.photo}
                alt={profile.name}
                width={420}
                height={520}
                className={styles.heroImage}
                priority
              />
            </div>
            <div className="viewport-caption">
              <span>Fig. 01 — {profile.name}</span>
              <span>Scale 1:1</span>
            </div>
          </div>
        </section>

        <div className="ticker-wrap">
          <span className="ticker-tag">Stack</span>
          <div className="ticker">
            {[...techStackHome, ...techStackHome].map((t, i) => <span key={i}>{t}</span>)}
          </div>
        </div>

        <section className={styles.indexSection}>
          <div className={styles.indexHead}>
            <h2 className="mono-label" style={{ fontSize: "1rem", color: "var(--ink)" }}>Sheet Index</h2>
            <span className="mono-label">{siteSections.length + 1} sheets total</span>
          </div>
          <div className={styles.indexGrid}>
            {siteSections.map((item) => (
              <Link key={item.href} href={item.href} className={styles.indexCard}>
                <span className={styles.sheetNo}>{item.sheet}</span>
                <svg className={styles.glyph} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{glyphs[item.icon]}</svg>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </Link>
            ))}
            <div className={styles.indexCard} style={{ cursor: "default" }}>
              <span className={styles.sheetNo}>STATUS</span>
              <div style={{ marginTop: "auto" }}>
                <div className="mono-label" style={{ color: availability.isAvailable ? "var(--accent)" : "var(--ink-dim)", fontWeight: 700 }}>
                  ● {availability.isAvailable ? availability.availableText : availability.unavailableText}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer sheetNo="01" />
    </div>
  );
}
