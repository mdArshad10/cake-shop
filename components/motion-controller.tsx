"use client";

import { useEffect } from "react";

export default function MotionController() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || !("IntersectionObserver" in window)) return;

    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (items.length === 0) return;

    const viewportHeight = window.innerHeight;
    const pending: HTMLElement[] = [];
    for (const item of items) {
      const rect = item.getBoundingClientRect();
      if (rect.top < viewportHeight && rect.bottom > 0) {
        item.classList.add("is-inview");
      } else {
        pending.push(item);
      }
    }

    root.dataset.motion = "ready";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-inview");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );

    for (const item of pending) observer.observe(item);

    return () => {
      observer.disconnect();
      delete root.dataset.motion;
      for (const item of items) item.classList.remove("is-inview");
    };
  }, []);

  return null;
}
