import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./page.module.css";
import { profile, experience, education, certifications, languages } from "@/data/site";

// Systems named in each role's own bullets above — surfaced as tags, not new copy.
const systemsByRole = {
  "X365": ["E-Commerce", "ERP"],
  "Xenosys Software Solution|Associate Software Engineer": ["Windows Applications", "E-Commerce"],
};
function systemsFor(exp) {
  return systemsByRole[`${exp.company}|${exp.role}`] || systemsByRole[exp.company] || null;
}

export default function Experience() {
  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <main className="sheet">
        <section className={styles.header}>
          <h1 className={`display ${styles.pageTitle}`}>Experience &amp; Education</h1>
          <p className={styles.pageSubtitle}>
            2 years of hands-on industry experience combined with a strong academic background in Information Technology.
          </p>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className="section-title">Work Experience</h2>
          </div>

          <div className={styles.timeline}>
            {experience.map((exp, i) => (
              <div key={i} className={styles.timelineItem}>
                <div className={styles.spine}>
                  <span className={`${styles.tickMark} ${exp.current ? styles.tickCurrent : ""}`}></span>
                  {i < experience.length - 1 && <span className={styles.spineLine}></span>}
                </div>
                <div className={`record ${exp.current ? "is-current" : ""} ${styles.timelineCard}`}>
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
                  {systemsFor(exp) && (
                    <div className={styles.systemsRow}>
                      {systemsFor(exp).map((s) => <span key={s} className={styles.systemTag}>{s}</span>)}
                    </div>
                  )}
                  <ul className={styles.expBullets}>
                    {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                  <div className={styles.techTags}>
                    {exp.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className="section-title">Education</h2>
          </div>
          {education.map((edu, i) => (
            <div key={i} className={`panel ${styles.eduCard}`} style={i > 0 ? { marginTop: "1rem" } : undefined}>
              <div className={styles.eduTop}>
                <div>
                  <h3 className={styles.eduDegree}>{edu.degree}</h3>
                  <p className={styles.eduSpec}>{edu.specialization}</p>
                  <p className={styles.eduInstitution}>{edu.institution}</p>
                </div>
                <div className={styles.timelineRight}>
                  <span className={styles.expPeriod}>{edu.period}</span>
                  <span className={styles.expDuration}>{edu.status}</span>
                </div>
              </div>
              {edu.desc && <p className={styles.eduDesc}>{edu.desc}</p>}
            </div>
          ))}
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className="section-title">Certifications</h2>
          </div>
          <div className={styles.certGrid}>
            {certifications.map((cert, i) =>
              cert.url ? (
                <a key={i} href={cert.url} target="_blank" rel="noopener noreferrer" className={`panel ${styles.certCard}`}>
                  <span className={styles.certTag}>Cert</span>
                  <h3 className={styles.certName}>{cert.name}</h3>
                  <p className={styles.certIssuer}>{cert.issuer}</p>
                  <p className={styles.certProof}>View Certificate</p>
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
            <h2 className="section-title">Languages</h2>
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
