import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import styles from "./page.module.css";

const stack = ["C# / .NET Core", "ASP.NET Core", "SQL Server", "MongoDB", "React.js", "Next.js", "TypeScript", "Node.js"];

const index = [
  {
    sheet: "SHEET 02", title: "About", desc: "Stack proficiency, stats, and background.", href: "/about",
    glyph: <><path d="M12 2v20M2 12h20" /><circle cx="12" cy="12" r="9" /></>,
  },
  {
    sheet: "SHEET 03", title: "Projects", desc: "Leonara, Milan POS, and client builds.", href: "/projects",
    glyph: <><rect x="3" y="6" width="18" height="14" /><path d="M3 6l3-3h5l2 3" /></>,
  },
  {
    sheet: "SHEET 04", title: "Services", desc: "What's available to hire for.", href: "/services",
    glyph: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M22 12h-3M5 12H2M19 5l-2 2M7 17l-2 2M19 19l-2-2M7 7 5 5" /></>,
  },
  {
    sheet: "SHEET 05", title: "Experience", desc: "Role history and timeline.", href: "/experience",
    glyph: <><line x1="3" y1="12" x2="21" y2="12" /><circle cx="7" cy="12" r="1.5" fill="currentColor" /><circle cx="14" cy="12" r="1.5" fill="currentColor" /><circle cx="20" cy="12" r="1.5" fill="currentColor" /></>,
  },
  {
    sheet: "SHEET 06", title: "Contact", desc: "Get in touch about a project.", href: "/contact",
    glyph: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 6l9 7 9-7" /></>,
  },
];

export default function Home() {
  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <main className="sheet">
        <section className={styles.hero}>
          <div>
            <div className={`eyebrow ${styles.eyebrowGap}`}>
              <span className="dot"></span>
              <span className="mono-label">Full-Stack Software Engineer</span>
            </div>
            <h1 className={`display ${styles.heroTitle}`}>Kulindu<br />Pabasara</h1>
            <p className={styles.dek}>
              I design and build <b>e-commerce platforms, ERP modules, and POS systems</b> end to end —
              schema to interface — with C#, .NET, SQL Server, React, and Next.js. Currently engineering
              healthcare and education ERP modules at <b>X365</b>.
            </p>
            <div className={styles.ctaRow}>
              <Link href="/projects" className="btn-primary">View Projects →</Link>
              <a href="/Kulindu_Pabasara_Fullstack.pdf" download className="btn-outline">Download CV</a>
            </div>
            <div className={styles.statLine}>
              <div className="stat-callout"><span className="num">2+</span><span className="lbl">Years experience</span></div>
              <div className="stat-callout"><span className="num">10+</span><span className="lbl">Projects delivered</span></div>
              <div className="stat-callout"><span className="num">3</span><span className="lbl">Companies</span></div>
              <div className="stat-callout"><span className="num">4</span><span className="lbl">Certifications</span></div>
            </div>
          </div>

          <div className={`viewport ${styles.heroViewport}`}>
            <span className="tick tl"></span><span className="tick tr"></span><span className="tick bl"></span><span className="tick br"></span>
            <div className={styles.figureStage}>
              <Image
                src="/NewProfile.png"
                alt="Kulindu Pabasara"
                width={420}
                height={520}
                className={styles.heroImage}
                priority
              />
            </div>
            <div className="viewport-caption">
              <span>Fig. 01 — K. Pabasara</span>
              <span>Scale 1:1</span>
            </div>
          </div>
        </section>

        <div className="ticker-wrap">
          <span className="ticker-tag">Stack</span>
          <div className="ticker">
            {[...stack, ...stack].map((t, i) => <span key={i}>{t}</span>)}
          </div>
        </div>

        <section className={styles.indexSection}>
          <div className={styles.indexHead}>
            <h2 className="mono-label" style={{ fontSize: "1rem", color: "var(--ink)" }}>Sheet Index</h2>
            <span className="mono-label">6 sheets total</span>
          </div>
          <div className={styles.indexGrid}>
            {index.map((item) => (
              <Link key={item.href} href={item.href} className={styles.indexCard}>
                <span className={styles.sheetNo}>{item.sheet}</span>
                <svg className={styles.glyph} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{item.glyph}</svg>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </Link>
            ))}
            <div className={styles.indexCard} style={{ cursor: "default" }}>
              <span className={styles.sheetNo}>STATUS</span>
              <div style={{ marginTop: "auto" }}>
                <div className="mono-label" style={{ color: "var(--accent)", fontWeight: 700 }}>● Available for work</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer sheetNo="01" />
    </div>
  );
}
