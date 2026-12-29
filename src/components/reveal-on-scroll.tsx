"use client";

import { useEffect } from "react";

// Starts the text reveal in each [data-reveal] block the first time it scrolls into view.
export function RevealOnScroll() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    for (const block of document.querySelectorAll("[data-reveal]")) observer.observe(block);
    return () => observer.disconnect();
  }, []);

  return null;
}
