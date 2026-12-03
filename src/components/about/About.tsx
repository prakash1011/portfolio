import { education } from "@/config/site";
import styles from "./About.module.css";
import { Certificates } from "./Certificates";

export function About() {
  return (
    <section id="about" className={styles.section}>
      <p className={styles.kicker}>About</p>
      <div className={styles.layout}>
        <div>
          <h2 className={styles.eduHeading}>Education</h2>
          <ol className={styles.edu}>
            {education.map((item) => (
              <li key={item.credential}>
                <div>
                  <strong>{item.credential}</strong>
                  <span>{item.years}</span>
                </div>
                <p>{item.school}</p>
              </li>
            ))}
          </ol>
        </div>
        <Certificates />
      </div>
    </section>
  );
}
