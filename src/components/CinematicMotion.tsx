"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

export function CinematicMotion({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const root = scopeRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Choreographed Hero Entrance (plays smoothly on load)
      const heroItems = root.querySelectorAll("[data-hero-stagger]");
      if (heroItems.length) {
        gsap.from(heroItems, {
          y: 22,
          opacity: 0,
          duration: 0.78,
          ease: "power4.out",
          stagger: 0.075,
          clearProps: "transform,opacity",
        });
      }

      // 2. Scroll-triggered groups (immediateRender: false keeps SSR & fast-jumped content visible)
      gsap.utils.toArray<HTMLElement>("[data-reveal-group]", root).forEach((group) => {
        const items = group.querySelectorAll("[data-reveal-item]");
        if (!items.length) return;
        gsap.from(items, {
          y: 26,
          opacity: 0,
          duration: 0.78,
          ease: "power3.out",
          stagger: 0.07,
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: group,
            start: "top 92%",
            once: true,
          },
        });
      });

      // 3. Single block reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]", root).forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        });
      });

      // 4. Screenshot curtain reveals (subtle vertical lift + gentle scale settle)
      gsap.utils.toArray<HTMLElement>("[data-media-reveal]", root).forEach((frame) => {
        const img = frame.querySelector("img");
        if (!img) return;
        gsap.from(img, {
          scale: 1.05,
          duration: 1.0,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform",
          scrollTrigger: {
            trigger: frame,
            start: "top 92%",
            once: true,
          },
        });
      });
    }, root);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 220);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [pathname]);

  return <div ref={scopeRef}>{children}</div>;
}
