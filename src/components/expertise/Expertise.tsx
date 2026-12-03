import { expertise } from "@/config/site";
import styles from "./Expertise.module.css";

export function Expertise() {
  return (
    <section id="stack" className={styles.section}>
      <header className={styles.intro}>
        <h2 className={styles.heading}>Stack</h2>
      </header>
      <div>
        {expertise.map((group) => (
          <article className={styles.group} key={group.title}>
            <h3 className={styles.label}>
              <span className={styles.index}>{group.index}</span>
              {group.title}
            </h3>
            <ul className={styles.list}>
              {group.items.map((item) => (
                <li className={styles.name} key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
