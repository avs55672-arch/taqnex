"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Close, Plus } from "./icons";

export type LightboxItem = {
  src: string;
  alt: string;
  caption: string;
  meta?: string;
  size: number[];
};

type LightboxProps = {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onShift: (step: number) => void;
};

const zoomSteps = [1, 1.5, 2, 3];

function Minus({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" aria-hidden>
      <path d="M5 12h14" />
    </svg>
  );
}

function Stage({ item, zoom }: { item: LightboxItem; zoom: number }) {
  const [width, height] = item.size;

  if (zoom === 1) {
    return (
      <div className="relative min-h-0 flex-1">
        <Image key={item.src} src={item.src} alt={item.alt} fill sizes="96vw" className="animate-[reveal_0.4s_var(--ease-out-soft)] object-contain" />
      </div>
    );
  }

  return (
    <div className="min-h-0 flex-1 cursor-grab overflow-auto rounded-xl bg-white/5">
      <div style={{ width: `${zoom * 100}%` }}>
        <Image src={item.src} alt={item.alt} width={width} height={height} sizes="300vw" className="h-auto w-full" />
      </div>
    </div>
  );
}

export function Lightbox({ items, index, onClose, onShift }: LightboxProps) {
  const [zoomIndex, setZoomIndex] = useState(0);
  const item = items[index];
  const zoom = zoomSteps[zoomIndex];
  const many = items.length > 1;
  const percent = `${Math.round(zoom * 100)}%`;

  const zoomBy = useCallback((step: number) => {
    setZoomIndex((value) => Math.min(Math.max(value + step, 0), zoomSteps.length - 1));
  }, []);

  const move = useCallback(
    (step: number) => {
      setZoomIndex(0);
      onShift(step);
    },
    [onShift],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "+" || event.key === "=") {
        zoomBy(1);
      }

      if (event.key === "-") {
        zoomBy(-1);
      }

      if (event.key === "ArrowRight" && many) {
        move(1);
      }

      if (event.key === "ArrowLeft" && many) {
        move(-1);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [many, move, zoomBy]);

  const renderNav = () => {
    if (!many) {
      return null;
    }

    return (
      <>
        <button type="button" className="icon-btn icon-btn-dark" onClick={() => move(-1)} aria-label="Previous image">
          <ChevronLeft />
        </button>
        <button type="button" className="icon-btn icon-btn-dark" onClick={() => move(1)} aria-label="Next image">
          <ChevronRight />
        </button>
      </>
    );
  };

  const renderMeta = () => {
    if (!item.meta) {
      return null;
    }

    return <span className="text-white/55">{item.meta} · </span>;
  };

  return (
    <div className="flex h-[calc(100dvh-24px)] w-[calc(100vw-24px)] flex-col gap-3 text-white">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-0 truncate text-sm">
          {renderMeta()}
          {item.caption}
          <span className="ml-2 text-white/45 tabular-nums">
            {index + 1} / {items.length}
          </span>
        </p>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full bg-white/10 p-1">
            <button type="button" onClick={() => zoomBy(-1)} disabled={zoomIndex === 0} className="grid size-9 place-items-center rounded-full hover:bg-white/15 disabled:opacity-30" aria-label="Zoom out">
              <Minus />
            </button>
            <span className="w-12 text-center text-xs tabular-nums">{percent}</span>
            <button type="button" onClick={() => zoomBy(1)} disabled={zoomIndex === zoomSteps.length - 1} className="grid size-9 place-items-center rounded-full hover:bg-white/15 disabled:opacity-30" aria-label="Zoom in">
              <Plus />
            </button>
          </div>
          {renderNav()}
          <button type="button" className="icon-btn icon-btn-dark" onClick={onClose} aria-label="Close">
            <Close />
          </button>
        </div>
      </div>
      <Stage item={item} zoom={zoom} />
    </div>
  );
}
