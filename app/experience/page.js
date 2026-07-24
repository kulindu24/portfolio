import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./page.module.css";
import { profile, experience, education, certifications, languages } from "@/data/site";

export default function Experience() {
  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <main className="sheet">
        <section className={styles.header}>
          <span className="mono-label">Background</span>
          <h1 className={`display ${styles.pageTitle}`}>Experience &amp; Education</h1>
          <p className={styles.pageSubtitle}>
            2 years of hands-on industry experience combined with a strong academic background in Information Technology.
          </p>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className="mono-label">Work</span>
            <h2 className={styles.sectionTitle}>Work Experience</h2>
          </div>

          <div className={styles.timeline}>
            {experience.map((exp, i) => (
              <div key={i} className={styles.timelineItem}>
                <div className={styles.spine}>
                  <span className={`${styles.tickMark} ${exp.current ? styles.tickCurrent : ""}`}></span>
                  {i < experience.length - 1 && <span className={styles.spineLine}></span>}
                </div>
                <div className={`panel ${styles.timelineCard}`}>
                  <div className={styles.cardTop}>
                    <div>
                      <span className={styles.typeBadge}>{exp.type}</span>
                      <h3 className={styles.expRole}>{exp.role}</h3>
                      <p className={styles.expCompany}>{exp.company}</p>
                    </div>
                    <div className={styles.timelineRight}>
                      <span className={styles.expPeriod}>{exp.period}</span>
                      <span className={styles.expDuration}>{exp.duration}</span>
                    </div>
                  </div>
                  <ul className={styles.expBullets}>
                    {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                  <div className={styles.techTags}>
                    {exp.tech.map((t) => <span key={t} className={styles.techTag}>{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className="mono-label">Academics</span>
            <h2 className={styles.sectionTitle}>Education</h2>
          </div>
          <div className={`panel ${styles.eduCard}`}>
            <div className={styles.eduTop}>
              <div>
                <h3 className={styles.eduDegree}>{education.degree}</h3>
                <p className={styles.eduSpec}>{education.specialization}</p>
                <p className={styles.eduInstitution}>{education.institution}</p>
              </div>
              <div className={styles.timelineRight}>
                <span className={styles.expPeriod}>{education.period}</span>
                <span className={styles.expDuration}>{education.status}</span>
              </div>
            </div>
            <p className={styles.eduDesc}>{education.desc}</p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className="mono-label">Learning</span>
            <h2 className={styles.sectionTitle}>Certifications</h2>
          </div>
          <div className={styles.certGrid}>
            {certifications.map((cert, i) =>
              cert.url ? (
                <a key={i} href={cert.url} target="_blank" rel="noopener noreferrer" className={`panel ${styles.certCard}`}>
                  <span className={styles.certTag}>Cert</span>
                  <h3 className={styles.certName}>{cert.name}</h3>
                  <p className={styles.certIssuer}>{cert.issuer}</p>
                  <p className={styles.certProof}>View Certificate →</p>
                </a>
              ) : (
                <div key={i} className={`panel ${styles.certCard}`}>
                  <span className={styles.certTag}>Cert</span>
                  <h3 className={styles.certName}>{cert.name}</h3>
                  <p className={styles.certIssuer}>{cert.issuer}</p>
                </div>
              )
            )}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className="mono-label">Languages</span>
            <h2 className={styles.sectionTitle}>Languages</h2>
          </div>
          <div className={styles.langRow}>
            {languages.map((lang, i) => (
              <div key={i} className={`panel ${styles.langCard}`}>
                <span className={styles.langCode}>{lang.code}</span>
                <div>
                  <h3 className={styles.langName}>{lang.name}</h3>
                  <p className={styles.langLevel}>{lang.level}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={`panel ${styles.cta}`}>
          <h2 className={styles.ctaTitle}>Ready to hire?</h2>
          <p className={styles.ctaText}>Download my full CV or get in touch directly.</p>
          <div className={styles.ctaActions}>
            <a href={profile.cvFile} download className="btn-primary">Download Full CV</a>
            <Link href="/contact" className="btn-outline">Contact Me</Link>
          </div>
        </section>
      </main>

      <Footer sheetNo="05" />
    </div>
  );
}
