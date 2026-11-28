import Image from "next/image";
import Link from "next/link";
import styles from "./ProjectRecord.module.css";

function Status({ project }) {
  if (project.demo) {
    return (
      <span className="status-badge is-live">
        <span className="dot"></span>Live
      </span>
    );
  }
  if (project.type.includes("In Development")) {
    return (
      <span className="status-badge is-muted">
        <span className="dot"></span>In Development
      </span>
    );
  }
  return (
    <span className="status-badge is-muted">
      <span className="dot"></span>Private / Internal
    </span>
  );
}

export default function ProjectRecord({ project, variant = "full" }) {
  const isFeatured = variant === "full" && !!project.image;

  if (variant === "compact") {
    return (
      <Link href="/projects" className={`record is-live ${styles.compact}`}>
        {project.image && (
          <div className={styles.compactShot}>
            <Image src={project.image} alt={`${project.title} interface`} fill sizes="(max-width: 640px) 100vw, 50vw" className={styles.shotImg} />
          </div>
        )}
        <div className={styles.compactBody}>
          <Status project={project} />
          <h3 className={styles.compactTitle}>{project.title}</h3>
          <p className={styles.compactDesc}>{project.highlights[0]}</p>
          <span className={styles.compactTech}>{project.tech.slice(0, 3).join(" · ")}</span>
        </div>
      </Link>
    );
  }

  return (
    <article className={`record ${project.demo ? "is-live" : ""} ${styles.full} ${isFeatured ? styles.featured : ""}`}>
      {project.image && (
        <div className={styles.shot}>
          <Image src={project.image} alt={`${project.title} interface`} fill sizes="(max-width: 860px) 100vw, 50vw" className={styles.shotImg} />
        </div>
      )}

      <div className={styles.body}>
        <div className={styles.top}>
          <span className={styles.dwgCode}>DWG-{String(project.id).padStart(2, "0")}</span>
          <Status project={project} />
        </div>

        <h2 className={styles.title}>{project.title}</h2>
        <p className={styles.meta}>{project.category} · {project.type} · {project.period}</p>
        <p className={styles.desc}>{project.description}</p>

        <ul className={styles.highlights}>
          {project.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>

        <div className={styles.techRow}>
          {project.tech.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>

        <div className={styles.actions}>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-outline">Live Demo</a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="stamp-btn">GitHub</a>
          )}
        </div>
      </div>
    </article>
  );
}
