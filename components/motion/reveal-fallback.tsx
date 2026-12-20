"use client";

import { useEffect } from "react";

export function RevealFallback() {
  useEffect(() => {
    const supported = CSS.supports("animation-timeline: view()");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (supported || reduce) {
      return;
    }

    const root = document.documentElement;
    root.classList.add("reveal-js");

    const watcher = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            watcher.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const observeAll = () => {
      document.querySelectorAll(".reveal:not(.is-in)").forEach((node) => watcher.observe(node));
    };

    observeAll();
    const changes = new MutationObserver(observeAll);
    changes.observe(document.body, { childList: true, subtree: true });

    return () => {
      watcher.disconnect();
      changes.disconnect();
      root.classList.remove("reveal-js");
    };
  }, []);

  return null;
}
