"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ScrollMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-reveal", "visible");
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px -5% 0px" });

    container.querySelectorAll("[data-reveal]").forEach((element) => {
      element.setAttribute("data-reveal", "waiting");
      observer.observe(element);
    });

    const timeline = container.querySelector<HTMLOListElement>("[data-timeline]");
    const markers = timeline?.querySelectorAll("li");
    const last = timeline?.lastElementChild as HTMLElement | null;
    let frame = 0;

    function measure() {
      frame = 0;
      if (!timeline || !markers || !last) return;
      const top = timeline.getBoundingClientRect().top;
      const limit = window.innerHeight * .64 - top;
      const length = last.offsetTop;
      timeline.style.setProperty("--length", length + "px");
      timeline.style.setProperty("--progress", Math.min(1, Math.max(0, limit / length)).toString());
      markers.forEach((li) => li.toggleAttribute("data-active", li.offsetTop <= limit));
    }

    function queue() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    measure();
    const resize = new ResizeObserver(queue);
    resize.observe(container);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
