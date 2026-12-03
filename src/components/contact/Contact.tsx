"use client";

import { Magnetic } from "@/components/magnetic/Magnetic";
import { mailHref, site } from "@/config/site";
import styles from "./Contact.module.css";

export function Contact() {
  const resumeIsFile = site.resumeUrl.startsWith("/");

  return (
    <section id="contact" className={styles.section}>
      <h2 className={styles.heading}>Contact</h2>
      <Magnetic className={styles.magnetic} strength={0.18}>
        <a className={styles.email} href={mailHref()}>
          {site.email}
          <i aria-hidden="true">→</i>
        </a>
      </Magnetic>
      <div className={styles.actions}>
        <a href={site.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={site.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        {site.resumeUrl ? (
          <a
            href={site.resumeUrl}
            {...(resumeIsFile
              ? { download: site.resumeUrl.split("/").pop() }
              : { target: "_blank", rel: "noreferrer" })}
          >
            Resume
          </a>
        ) : (
          <a href={mailHref("Resume request")}>Request resume</a>
        )}
      </div>
      <footer className={styles.footer}>
        <p>
          © {site.footerYear} {site.name}
        </p>
        <p>{site.location}</p>
        <a href="#top">Back to top</a>
      </footer>
    </section>
  );
}
