"use client";

import { useEffect, useRef } from "react";

type ScrollTextProps = {
  id?: string;
  text: string;
  accent?: string;
  className?: string;
};

export function ScrollText({ id, text, accent = "", className = "" }: ScrollTextProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const plain = text.split(" ");
  const lit = accent.split(" ").filter(Boolean);

  useEffect(() => {
    const heading = ref.current;

    if (!heading) {
      return;
    }

    const words = Array.from(heading.querySelectorAll<HTMLSpanElement>("[data-word]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const paint = (count: number) => {
      words.forEach((word, index) => {
        word.dataset.on = index < count ? "true" : "false";
      });
    };

    if (reduce) {
      paint(words.length);
      return;
    }

    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = heading.getBoundingClientRect();
        const view = window.innerHeight;
        const progress = (view * 0.85 - box.top) / (box.height + view * 0.35);
        const clamped = Math.min(Math.max(progress, 0), 1);
        paint(Math.round(clamped * words.length));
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
  }, []);

  return (
    <h2 id={id} ref={ref} className={className}>
      {plain.map((word, index) => (
        <span key={`p-${index}`} data-word data-on="false" className="scroll-word">
          {word}{" "}
        </span>
      ))}
      {lit.map((word, index) => (
        <span key={`a-${index}`} data-word data-on="false" className="scroll-word scroll-word-accent accent">
          {word}{" "}
        </span>
      ))}
    </h2>
  );
}
