"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { useRef, type ReactNode } from "react";

type MagneticProps = {
  className?: string;
  strength?: number;
  children: ReactNode;
};

export function Magnetic({ className, strength = 0.28, children }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const node = ref.current;
        if (!node) return;
        const xTo = gsap.quickTo(node, "x", { duration: 0.45, ease: "power3.out" });
        const yTo = gsap.quickTo(node, "y", { duration: 0.45, ease: "power3.out" });

        const onMove = (event: PointerEvent) => {
          const bounds = node.getBoundingClientRect();
          const relX = event.clientX - (bounds.left + bounds.width / 2);
          const relY = event.clientY - (bounds.top + bounds.height / 2);
          xTo(relX * strength);
          yTo(relY * strength);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        node.addEventListener("pointermove", onMove);
        node.addEventListener("pointerleave", onLeave);
        return () => {
          node.removeEventListener("pointermove", onMove);
          node.removeEventListener("pointerleave", onLeave);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
