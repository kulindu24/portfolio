import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./page.module.css";

const experience = [
  {
    role: "Software Engineer", company: "X365", period: "January 2026 – Present", duration: "Current", type: "Full-time", current: true,
    bullets: [
      "Developing and maintaining e-commerce platforms and ERP solutions using modern software engineering practices",
      "Contributing to healthcare and education-related ERP modules by implementing business logic, application workflows, and database solutions",
      "Working on full-stack development activities including system design, backend development, API integration, debugging, and continuous improvements",
    ],
    tech: ["C#", "ASP.NET Core", ".NET Web API", "SQL Server", "Azure"],
  },
  {
    role: "Associate Software Engineer", company: "Xenosys Software Solution", period: "May 2025 – December 2025", duration: "8 months", type: "Full-time",
    bullets: [
      "Developed and enhanced web applications by implementing new features, improving existing functionalities, and resolving software issues",
      "Contributed to Windows application and e-commerce platform development, including business workflows and user-focused features",
      "Collaborated with the development team to analyze requirements, design solutions, test applications, and deliver reliable software",
    ],
    tech: ["C#", ".NET Core", "ASP.NET MVC", "SQL Server", "JavaScript"],
  },
  {
    role: "Software Engineer Intern", company: "Xenosys Software Solution", period: "November 2024 – May 2025", duration: "6 months", type: "Internship",
    bullets: [
      "Started professional software development experience by learning and applying C#, .NET, ASP.NET Core, and SQL-based application development",
      "Developed and maintained web application features, including frontend implementation, backend logic, and database operations",
      "Gained experience in software development practices including debugging, version control, requirement understanding, and team collaboration",
    ],
    tech: ["C#", "ASP.NET Core", "SQL Server", "Git", "Visual Studio"],
  },
];

const education = {
  degree: "Bachelor of Science (Honours) in Information Technology",
  specialization: "Specialization in IT",
  institution: "Sri Lanka Institute of Information Technology (SLIIT)",
  period: "2022 – September 2026",
  status: "Expected Graduation: September 2026",
  desc: "Pursuing a degree in Information Technology with strong foundations in software engineering, data structures, algorithms, and system design. Actively applying academic knowledge to real-world projects.",
};

const certifications = [
  { name: "C# Mastering Course for Intermediate Level", issuer: "Udemy" },
  { name: "C# Mastering Course for Professional Level", issuer: "Udemy" },
  { name: "Complete JavaScript with HTML5 & CSS3: From Zero to Expert (2024)", issuer: "Udemy" },
  { name: "Next.js Web Development: Master this Powerful React Framework", issuer: "Udemy" },
];

const languages = [
  { code: "EN", name: "English", level: "Professional Working Proficiency" },
  { code: "SI", name: "Sinhala", level: "Native / Mother Tongue" },
];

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
            {certifications.map((cert, i) => (
              <div key={i} className={`panel ${styles.certCard}`}>
                <span className={styles.certTag}>Cert</span>
                <h3 className={styles.certName}>{cert.name}</h3>
                <p className={styles.certIssuer}>{cert.issuer}</p>
              </div>
            ))}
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
            <a href="/Kulindu_Pabasara_Fullstack.pdf" download className="btn-primary">Download Full CV</a>
            <Link href="/contact" className="btn-outline">Contact Me</Link>
          </div>
        </section>
      </main>

      <Footer sheetNo="05" />
    </div>
  );
}
