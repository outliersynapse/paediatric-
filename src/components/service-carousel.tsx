"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./home-editorial.module.css";

export function ServiceCarousel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    function update() {
      if (!list) return;
      const start = list.scrollLeft < 2;
      const end = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
      setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
    }
    const resize = new ResizeObserver(update);
    resize.observe(list);
    list.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: number) {
    const list = track.current;
    const [first, second] = Array.from(list?.children ?? []);
    if (!list || !first || !second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    list.scrollBy({ left: direction * step });
  }

  return (
    <>
      <div className={styles.serviceHeading}>
        <h2 id="services-heading">How we can help</h2>
        <div className={styles.carouselControls} aria-label="Service carousel controls" role="group">
          <button type="button" aria-label="Previous service" aria-controls="service-track" aria-disabled={edges.start}
            onClick={() => { if (!edges.start) move(-1); }}><ChevronLeft aria-hidden="true" /></button>
          <button type="button" aria-label="Next service" aria-controls="service-track" aria-disabled={edges.end}
            onClick={() => { if (!edges.end) move(1); }}><ChevronRight aria-hidden="true" /></button>
        </div>
      </div>
      <ul ref={track} id="service-track" className={styles.serviceTrack} tabIndex={0} aria-label="Services"
        onKeyDown={event => {
          if (event.target !== event.currentTarget) return;
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }}>
        {children}
      </ul>
    </>
  );
}
