"use client";

import { useEffect, useRef } from "react";

const pattern = /^([^\d]*)([\d,]*\.?\d+)(.*)$/;

function format(value: number, decimals: number, grouped: boolean) {
  const fixed = value.toFixed(decimals);

  if (!grouped) {
    return fixed;
  }

  const [whole, fraction] = fixed.split(".");
  const withCommas = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return fraction ? `${withCommas}.${fraction}` : withCommas;
}

export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const node = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = node.current;
    const match = value.match(pattern);

    if (!element || !match || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const [, prefix, digits, suffix] = match;
    const target = parseFloat(digits.replace(/,/g, ""));
    const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
    const grouped = digits.includes(",");
    let frame = 0;

    const run = () => {
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = `${prefix}${format(target * eased, decimals, grouped)}${suffix}`;

        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        }
      };

      frame = requestAnimationFrame(tick);
    };

    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          watcher.disconnect();
          run();
        }
      },
      { threshold: 0.6 },
    );

    watcher.observe(element);

    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={node} className="tabular-nums">
      {value}
    </span>
  );
}
