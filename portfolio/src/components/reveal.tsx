"use client";
import { useEffect } from "react";
export function Reveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("entered");
          observer.unobserve(entry.target);
        }
      }),
    );
    document
      .querySelectorAll(
        ".row,.instrument,.board-view,.terrain,.git-calendar,.milestones > div,#contact form",
      )
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}
