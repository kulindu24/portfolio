import styles from "./Footer.module.css";

export default function Footer({ sheetNo = "01" }) {
  return (
    <footer className={`${styles.footer} sheet`}>
      <div className="titleblock">
        <div className="cell"><span className="k">Drawn by</span><span className="v">K. Pabasara</span></div>
        <div className="cell"><span className="k">Discipline</span><span className="v">Full-Stack Eng.</span></div>
        <div className="cell"><span className="k">Revision</span><span className="v">2026.07</span></div>
        <div className="cell"><span className="k">Sheet</span><span className="v">{sheetNo} of 06</span></div>
        <div className="cell"><span className="k">Status</span><span className="v accent">Available</span></div>
      </div>
      <div className="social-row">
        <a href={process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://linkedin.com/in/kulindupabasara"} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/kulindupr"} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={process.env.NEXT_PUBLIC_GMAIL_URL || "mailto:kulindupabasara16@gmail.com"}>Email</a>
        <a href={process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://wa.me/94717717554"} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a href={process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com"} target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href={process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://facebook.com"} target="_blank" rel="noopener noreferrer">Facebook</a>
      </div>
    </footer>
  );
}
