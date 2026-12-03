"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { useRef } from "react";
import styles from "./Visuals.module.css";

const sites = {
  "review-international": {
    src: "https://review.co.zw/",
    title: "Review Zimbabwe",
    label: "Review",
  },
  commanchor: {
    src: "https://commanchor.com/",
    title: "COMMANCHOR",
    label: "COMMANCHOR",
  },
} as const;

export function ProjectVisual({ id }: { id: string }) {
  const site = sites[id as keyof typeof sites];
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 801px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-site]", {
          y: 30,
          rotation: 8,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
          immediateRender: false,
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  if (!site) return null;

  return (
    <div className={styles.bench} ref={root}>
      <div className={styles.sheet} data-site>
        <span className={styles.bar}>
          <i className={styles.dot} />
          <i className={styles.dot} />
          <span>{site.label}</span>
          <a className={styles.open} href={site.src} target="_blank" rel="noreferrer">
            Open
          </a>
        </span>
        <span className={styles.shot}>
          <iframe
            src={site.src}
            title={site.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          />
        </span>
      </div>
    </div>
  );
}
