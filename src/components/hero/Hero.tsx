"use client";

import { site } from "@/config/site";
import { gsap, useGSAP } from "@/lib/gsap";
import Image from "next/image";
import { useRef } from "react";
import styles from "./Hero.module.css";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 981px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-sheet='resume']", {
          y: 24,
          duration: 1.05,
          ease: "power3.out",
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className={styles.hero}>
      <div className={styles.stage}>
        <div>
          <h1 className={styles.headline}>
            I build complete products, <em>from the screen to the database.</em>
          </h1>
          <p className={styles.intro}>{site.intro}</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#work">
              See the work
            </a>
            <a className={styles.secondary} href="#contact">
              Get in touch
            </a>
          </div>
        </div>
        <div className={styles.bench}>
          <div className={styles.resume} data-sheet="resume">
            <div className={styles.shot}>
              <Image
                src="/resume/page-1.png"
                alt="Prakash Pandey resume"
                fill
                sizes="(max-width: 980px) 100vw, 22rem"
                priority
              />
            </div>
            <a className={styles.open} href={site.resumeUrl} target="_blank" rel="noreferrer">
              Open
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
