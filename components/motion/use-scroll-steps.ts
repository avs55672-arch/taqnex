"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const stickyTop = 96;

export function useScrollSteps<T extends HTMLElement>(count: number, autoplay = 5000) {
  const track = useRef<T>(null);
  const [active, setActive] = useState(0);
  const touched = useRef(false);

  useEffect(() => {
    const node = track.current;

    if (!node) {
      return;
    }

    const desktop = window.matchMedia("(min-width: 1024px)");
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!desktop.matches) {
          return;
        }

        const box = node.getBoundingClientRect();
        const travel = box.height - window.innerHeight + stickyTop;
        const progress = Math.min(Math.max((stickyTop - box.top) / Math.max(travel, 1), 0), 0.999);
        setActive(Math.floor(progress * count));
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [count]);

  useEffect(() => {
    const node = track.current;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!node || reduce) {
      return;
    }

    let visible = false;
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    watcher.observe(node);

    const timer = window.setInterval(() => {
      if (visible && !desktop.matches && !touched.current) {
        setActive((value) => (value + 1) % count);
      }
    }, autoplay);

    return () => {
      watcher.disconnect();
      window.clearInterval(timer);
    };
  }, [autoplay, count]);

  const goTo = useCallback(
    (index: number) => {
      const node = track.current;
      touched.current = true;

      if (!node || !window.matchMedia("(min-width: 1024px)").matches) {
        setActive(index);
        return;
      }

      const top = node.getBoundingClientRect().top + window.scrollY;
      const travel = node.offsetHeight - window.innerHeight + stickyTop;
      window.scrollTo({ top: top - stickyTop + ((index + 0.5) / count) * travel, behavior: "smooth" });
    },
    [count],
  );

  return { track, active, goTo };
}
