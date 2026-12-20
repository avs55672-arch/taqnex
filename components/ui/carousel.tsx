"use client";

import type { CSSProperties, ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "./icons";
import { useCarousel } from "./use-carousel";

type Tone = "light" | "dark";

type CarouselProps = {
  label: string;
  itemLabel: string;
  children: ReactNode;
  autoplay?: number;
  tone?: Tone;
  gap?: string;
  arrowTop?: string;
  stopped?: boolean;
};

function SideButton({ side, enabled, onClick, label, top }: { side: "left" | "right"; enabled: boolean; onClick: () => void; label: string; top: string }) {
  const place = side === "left" ? "left-4 lg:left-8" : "right-4 lg:right-8";
  const state = enabled ? "opacity-100" : "pointer-events-none opacity-0";
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  const focusable = enabled ? 0 : -1;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      tabIndex={focusable}
      className={`absolute z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-[0_12px_30px_-10px_rgb(18_18_18/0.35)] ring-1 ring-black/5 transition-[opacity,transform,background-color,color] duration-300 hover:scale-105 hover:bg-brand hover:text-white md:grid ${place} ${top} ${state}`}
    >
      <Icon className="size-5" />
    </button>
  );
}

export function ScrollThumb({ progress, thumb, tone = "light" }: { progress: number; thumb: number; tone?: Tone }) {
  const rail = tone === "dark" ? "bg-white/15" : "bg-line";
  const width = Math.min(Math.max(thumb, 0.08), 1);
  const left = progress * (1 - width) * 100;

  return (
    <div className={`relative h-[2px] w-full overflow-hidden rounded-full ${rail}`} aria-hidden>
      <div className="absolute inset-y-0 rounded-full bg-brand transition-[left] duration-300 ease-out" style={{ width: `${width * 100}%`, left: `${left}%` }} />
    </div>
  );
}

export function Carousel({ label, itemLabel, children, autoplay = 0, tone = "light", gap = "gap-5", arrowTop = "top-1/2", stopped = false }: CarouselProps) {
  const { ref: trackRef, progress, thumb, canPrev, canNext, prev, next } = useCarousel<HTMLUListElement>({ autoplay, stopped });
  const fadeLeft = canPrev ? "7%" : "0%";
  const fadeRight = canNext ? "93%" : "100%";
  const mask = `linear-gradient(90deg, transparent 0%, #000 ${fadeLeft}, #000 ${fadeRight}, transparent 100%)`;
  const style: CSSProperties = { maskImage: mask, WebkitMaskImage: mask };

  return (
    <div className="relative">
      <ul ref={trackRef} aria-label={label} style={style} className={`bleed-x no-scrollbar flex snap-x snap-mandatory overflow-x-auto pt-1 pb-4 ${gap}`}>
        {children}
      </ul>
      <SideButton side="left" enabled={canPrev} onClick={prev} label={`Previous ${itemLabel}`} top={arrowTop} />
      <SideButton side="right" enabled={canNext} onClick={next} label={`Next ${itemLabel}`} top={arrowTop} />
      <div className="container-x mt-8">
        <ScrollThumb progress={progress} thumb={thumb} tone={tone} />
      </div>
    </div>
  );
}
