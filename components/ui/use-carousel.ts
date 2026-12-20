"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type CarouselState = {
  progress: number;
  thumb: number;
  canPrev: boolean;
  canNext: boolean;
};

type CarouselOptions = {
  autoplay?: number;
  stopped?: boolean;
};

export function useCarousel<T extends HTMLElement>({ autoplay = 0, stopped = false }: CarouselOptions = {}) {
  const ref = useRef<T>(null);
  const paused = useRef(false);
  const visible = useRef(false);
  const halted = useRef(stopped);
  const [state, setState] = useState<CarouselState>({ progress: 0, thumb: 1, canPrev: false, canNext: true });

  useEffect(() => {
    const track = ref.current;

    if (!track) {
      return;
    }

    let frame = 0;

    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = track.scrollWidth - track.clientWidth;
        setState({
          progress: max > 0 ? track.scrollLeft / max : 0,
          thumb: track.scrollWidth > 0 ? track.clientWidth / track.scrollWidth : 1,
          canPrev: track.scrollLeft > 4,
          canNext: track.scrollLeft < max - 4,
        });
      });
    };

    measure();
    track.addEventListener("scroll", measure, { passive: true });
    const resize = new ResizeObserver(measure);
    resize.observe(track);

    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", measure);
      resize.disconnect();
    };
  }, []);

  const step = useCallback((direction: 1 | -1) => {
    const track = ref.current;

    if (!track) {
      return;
    }

    const first = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const distance = first ? first.offsetWidth + gap : track.clientWidth * 0.8;
    const max = track.scrollWidth - track.clientWidth;

    if (direction === 1 && track.scrollLeft >= max - 4) {
      track.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }

    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  }, []);

  useEffect(() => {
    halted.current = stopped;
  }, [stopped]);

  useEffect(() => {
    const track = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!track || !autoplay || reduce) {
      return;
    }

    let touchTimer = 0;

    const pause = () => {
      window.clearTimeout(touchTimer);
      paused.current = true;
    };
    const resume = () => {
      paused.current = false;
    };
    const resumeLater = () => {
      window.clearTimeout(touchTimer);
      touchTimer = window.setTimeout(resume, 6000);
    };

    const seen = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
    });
    seen.observe(track);

    track.addEventListener("pointerenter", pause);
    track.addEventListener("pointerleave", resume);
    track.addEventListener("focusin", pause);
    track.addEventListener("focusout", resume);
    track.addEventListener("touchstart", pause, { passive: true });
    track.addEventListener("touchend", resumeLater, { passive: true });

    const timer = window.setInterval(() => {
      if (!paused.current && !halted.current && visible.current && !document.querySelector("dialog[open]")) {
        step(1);
      }
    }, autoplay);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(touchTimer);
      seen.disconnect();
      track.removeEventListener("pointerenter", pause);
      track.removeEventListener("pointerleave", resume);
      track.removeEventListener("focusin", pause);
      track.removeEventListener("focusout", resume);
      track.removeEventListener("touchstart", pause);
      track.removeEventListener("touchend", resumeLater);
    };
  }, [autoplay, step]);

  return {
    ref,
    ...state,
    prev: () => step(-1),
    next: () => step(1),
  };
}
