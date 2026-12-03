"use client";

import { certifications } from "@/config/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { useEffect, useRef, useState } from "react";
import styles from "./About.module.css";

function fileId(url: string) {
  return url.match(/\/d\/([^/]+)/)?.[1] ?? "";
}

function previewSrc(url: string) {
  const id = fileId(url);
  return id ? `https://drive.google.com/file/d/${id}/preview` : url;
}

const [mern, ccc] = certifications;

export function Certificates() {
  const root = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<(typeof certifications)[number] | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 801px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-cert='back']", {
          y: 22,
          rotation: -9,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
          immediateRender: false,
        });
        gsap.from("[data-cert='front']", {
          y: 30,
          rotation: 8,
          duration: 1.05,
          delay: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
          immediateRender: false,
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={styles.certs} ref={root}>
      <h2 id="certifications" className={styles.eduHeading}>
        Certifications
      </h2>
      <div className={styles.bench}>
        <div className={`${styles.sheet} ${styles.back}`} data-cert="back">
          <span className={styles.bar}>
            <i className={styles.dot} />
            <i className={styles.dot} />
            <span>CCC</span>
          </span>
          <span className={styles.shot}>
            <iframe src={previewSrc(ccc.url)} title="" tabIndex={-1} aria-hidden="true" />
          </span>
          <button type="button" onClick={() => setOpen(ccc)}>
            Open {ccc.title} full page
          </button>
        </div>
        <div className={`${styles.sheet} ${styles.front}`} data-cert="front">
          <span className={styles.bar}>
            <i className={styles.dot} />
            <i className={styles.dot} />
            <span>MERN</span>
          </span>
          <span className={styles.shot}>
            <iframe src={previewSrc(mern.url)} title="" tabIndex={-1} aria-hidden="true" />
          </span>
          <button type="button" onClick={() => setOpen(mern)}>
            Open {mern.title} full page
          </button>
        </div>
      </div>
      {open ? (
        <div className={styles.full} role="dialog" aria-modal="true" aria-label={open.title}>
          <div className={styles.fullBar}>
            <p>{open.title}</p>
            <button ref={closeRef} type="button" onClick={() => setOpen(null)}>
              Close
            </button>
          </div>
          <iframe src={previewSrc(open.url)} title={`${open.title} full page`} />
        </div>
      ) : null}
    </div>
  );
}
