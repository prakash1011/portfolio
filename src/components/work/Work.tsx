import { projects, type Project } from "@/config/projects";
import { experience } from "@/config/site";
import styles from "./Work.module.css";
import { ProjectVisual } from "./Visuals";

function external(href: string) {
  const remote = href.startsWith("http");
  return {
    href,
    ...(remote ? { target: "_blank" as const, rel: "noreferrer" } : {}),
  };
}

function CaseStudy({ project }: { project: Project }) {
  return (
    <article id={project.id} className={`${styles.case} ${styles[project.layout]}`}>
      <div className={styles.copy}>
        <p className={styles.index}>{project.index}</p>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>
        {project.technologies.length ? (
          <ul className={styles.tech}>
            {project.technologies.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        {project.sourceUrl ? (
          <div className={styles.links}>
            <a {...external(project.sourceUrl)}>Source</a>
          </div>
        ) : null}
      </div>
      <div className={styles.figure}>
        <ProjectVisual id={project.id} />
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className={styles.section}>
      <header className={styles.header}>
        <h2 className={styles.heading}>Work</h2>
        <ul className={styles.roles}>
          {experience.map((item) => (
            <li key={item.company}>
              <strong>{item.role}</strong>
              <span>{item.company}</span>
            </li>
          ))}
        </ul>
      </header>
      {projects.map((project) => (
        <CaseStudy key={project.id} project={project} />
      ))}
    </section>
  );
}
