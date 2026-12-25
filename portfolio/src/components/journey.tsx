"use client";
import { useEffect, useRef } from "react";
import { Cabin } from "./cableway";

export function Journey() {
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const track = rail.current;
    if (!track) return;
    const chapters = Array.from(
      document.querySelectorAll<HTMLElement>(".chapter"),
    );
    const stops = chapters.map(() => {
      const stop = document.createElement("i");
      track.appendChild(stop);
      return stop;
    });
    let frame = 0;
    let distance = 1;
    let positions: number[] = [];
    const update = () => {
      frame = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / distance));
      track.style.setProperty("--ride", String(progress));
      stops.forEach((stop, i) =>
        stop.classList.toggle("visited", progress >= positions[i]),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const measure = () => {
      distance = Math.max(
        1,
        document.documentElement.scrollHeight - innerHeight,
      );
      positions = chapters.map((chapter) =>
        Math.max(
          0,
          Math.min(
            1,
            (chapter.getBoundingClientRect().top +
              scrollY -
              innerHeight * 0.24) /
              distance,
          ),
        ),
      );
      stops.forEach((stop, i) => {
        stop.style.top = positions[i] * 100 + "%";
      });
      schedule();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    for (const chapter of chapters) {
      const section = chapter.closest("section,footer");
      if (section) observer.observe(section);
    }
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      stops.forEach((stop) => stop.remove());
    };
  }, []);
  return (
    <div className="journey" aria-hidden="true" ref={rail}>
      <div className="shuttle">
        <svg viewBox="-40 -8 80 96">
          <Cabin />
        </svg>
      </div>
    </div>
  );
}
