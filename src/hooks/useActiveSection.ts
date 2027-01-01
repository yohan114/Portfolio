"use client";

import { useEffect, useState } from "react";

export type SectionId =
  | "top"
  | "methods"
  | "erp-case-study"
  | "projects"
  | "experience"
  | "skills"
  | "contact";

const TRACKED_SECTIONS: SectionId[] = [
  "methods",
  "projects",
  "erp-case-study",
  "experience",
  "skills",
  "contact",
];

export interface ScrollSpyState {
  activeSection: SectionId;
  scrollProgress: number;
}

/**
 * Bidirectional scroll-spy hook that accurately tracks which portfolio section
 * is currently in focus when scrolling both down and up, plus overall reading progress.
 */
export function useActiveSection(): ScrollSpyState {
  const [state, setState] = useState<ScrollSpyState>({
    activeSection: "top",
    scrollProgress: 0,
  });

  useEffect(() => {
    let rafId: number | null = null;

    const compute = () => {
      rafId = null;

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const scrollable = Math.max(docHeight - viewportHeight, 1);
      const progress = Math.min(Math.max((scrollY / scrollable) * 100, 0), 100);

      // Reading trigger line sits ~30% down from the top of the viewport (below sticky navbar)
      const triggerY = scrollY + Math.min(viewportHeight * 0.3, 240);

      let current: SectionId = "top";

      // If scrolled very close to the bottom, ensure Contact footer highlights cleanly
      if (scrollY + viewportHeight >= docHeight - 48) {
        current = "contact";
      } else {
        for (const id of TRACKED_SECTIONS) {
          const el = document.getElementById(id);
          if (!el) continue;
          const top = el.getBoundingClientRect().top + scrollY;
          if (triggerY >= top) {
            current = id;
          }
        }
      }

      setState((prev) => {
        if (
          prev.activeSection === current &&
          Math.abs(prev.scrollProgress - progress) < 0.25
        ) {
          return prev;
        }
        return { activeSection: current, scrollProgress: progress };
      });
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(compute);
      }
    };

    // Run once on mount (handles reloads with a hash like /#projects or /#contact)
    compute();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("hashchange", schedule);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, []);

  return state;
}
