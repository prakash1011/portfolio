"use client";

import { nav, site } from "@/config/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { useEffect, useRef, useState } from "react";
import styles from "./Nav.module.css";

export function Nav() {
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = nav
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0, 0.25, 0.5] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 801px)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useGSAP(
    () => {
      const panel = panelRef.current;
      if (!panel) return;
      if (first.current) {
        first.current = false;
        gsap.set(panel, { autoAlpha: 0, y: -8 });
        return;
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(panel, { autoAlpha: open ? 1 : 0, y: 0 });
        return;
      }
      if (open) {
        gsap.fromTo(panel, { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" });
        return;
      }
      gsap.to(panel, { autoAlpha: 0, y: -8, duration: 0.25, ease: "power2.in" });
    },
    { scope: headerRef, dependencies: [open], revertOnUpdate: true },
  );

  return (
    <header ref={headerRef} className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <a className={styles.logo} href="#top">
        {site.name}
      </a>
      <nav className={styles.links} aria-label="Primary">
        {nav.map((item) => (
          <a
            key={item.id}
            className={`${styles.link} ${active === item.id ? styles.current : ""}`}
            href={item.href}
            aria-current={active === item.id ? "location" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <a className={`${styles.cta} ${styles.desktopCta}`} href="#contact">
        Get in touch
      </a>
      <button
        className={styles.menuButton}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <div
        id="site-menu"
        ref={panelRef}
        className={styles.menu}
        hidden={false}
        inert={open ? undefined : true}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile">
          {nav.map((item) => (
            <a key={item.id} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
              <span>{item.index}</span>
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}>
            Contact
            <span>05</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
