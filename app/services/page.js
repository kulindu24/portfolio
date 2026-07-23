import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./page.module.css";
import { services, process, techStackServices } from "@/data/site";

const serviceGlyphs = {
  fullstack: <><rect x="3" y="4" width="18" height="13" rx="1" /><path d="M8 21h8M12 17v4" /></>,
  backend: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M22 12h-3M5 12H2M19 5l-2 2M7 17l-2 2M19 19l-2-2M7 7 5 5" /></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></>,
  frontend: <><rect x="3" y="3" width="18" height="18" rx="1" /><path d="M3 9h18M9 9v12" /></>,
  enterprise: <><rect x="5" y="11" width="14" height="9" rx="1" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
  ai: <><circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M6 8v3l6 4M18 8v3l-6 4" /></>,
};

export default function Services() {
  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <main className="sheet">
        <section className={styles.header}>
          <span className="mono-label">What I Do</span>
          <h1 className={`display ${styles.pageTitle}`}>Services</h1>
          <p className={styles.pageSubtitle}>
            I offer end-to-end software engineering services — from ideation to deployment.
            Whether you need a full-stack web app, a scalable API, or an enterprise system, I&apos;ve got you covered.
          </p>
        </section>

        <section className={styles.servicesGrid}>
          {services.map((service, i) => (
            <div key={i} className={`panel ${styles.serviceCard}`}>
              <svg className={styles.serviceGlyph} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{serviceGlyphs[service.icon]}</svg>
              <h2 className={styles.serviceTitle}>{service.title}</h2>
              <p className={styles.serviceShort}>{service.shortDesc}</p>
              <p className={styles.serviceDesc}>{service.desc}</p>
              <ul className={styles.featureList}>
                {service.features.map((f, j) => <li key={j}>{f}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section className={styles.processSection}>
          <div className={styles.sectionHeader}>
            <span className="mono-label">How It Works</span>
            <h2 className={styles.sectionTitle}>My Development Process</h2>
            <p className={styles.sectionSubtitle}>A structured, transparent workflow from initial idea to live product.</p>
          </div>
          <div className={styles.processGrid}>
            {process.map((p, i) => (
              <div key={i} className={styles.processCard}>
                <span className={styles.processStep}>{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.techBanner}>
          <div className={styles.sectionHeader}>
            <span className="mono-label">Tech Stack</span>
            <h2 className={styles.sectionTitle}>Technologies I Work With Daily</h2>
          </div>
          <div className="ticker-wrap">
            <span className="ticker-tag">Stack</span>
            <div className="ticker">
              {[...techStackServices, ...techStackServices].map((t, i) => <span key={i}>{t}</span>)}
            </div>
          </div>
        </section>

        <section className={`panel ${styles.cta}`}>
          <h2 className={styles.ctaTitle}>Let&apos;s build something together</h2>
          <p className={styles.ctaText}>Have a project in mind? I&apos;d love to discuss how I can help.</p>
          <Link href="/contact" className="btn-primary">Get a Free Consultation →</Link>
        </section>
      </main>

      <Footer sheetNo="04" />
    </div>
  );
}
