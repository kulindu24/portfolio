import styles from "./Footer.module.css";
import { siteMeta, social, availability } from "@/data/site";

export default function Footer({ sheetNo = "01" }) {
  return (
    <footer className={`${styles.footer} sheet`}>
      <div className="titleblock">
        <div className="cell"><span className="k">Drawn by</span><span className="v">{siteMeta.drawnBy}</span></div>
        <div className="cell"><span className="k">Discipline</span><span className="v">{siteMeta.discipline}</span></div>
        <div className="cell"><span className="k">Revision</span><span className="v">{siteMeta.revision}</span></div>
        <div className="cell"><span className="k">Sheet</span><span className="v">{sheetNo} of {String(siteMeta.totalSheets).padStart(2, "0")}</span></div>
        <div className="cell">
          <span className="k">Status</span>
          <span className={`v ${availability.isAvailable ? "accent" : ""}`}>
            {availability.isAvailable ? availability.availableText : availability.unavailableText}
          </span>
        </div>
      </div>
      <div className="social-row">
        <a href={social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={social.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={social.email}>Email</a>
        <a href={social.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a href={social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href={social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
      </div>
    </footer>
  );
}
