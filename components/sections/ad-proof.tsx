"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { adProofs, adTotals } from "@/lib/site";
import type { AdProof as AdProofItem } from "@/lib/types";
import { CountUp } from "../ui/count-up";
import { Dialog } from "../ui/dialog";
import { Plus } from "../ui/icons";
import { Lightbox, type LightboxItem } from "../ui/lightbox";

const cycle = 5000;

const lightboxItems: LightboxItem[] = adProofs.map((proof) => ({
  src: proof.src,
  alt: `${proof.platform} dashboard: ${proof.caption}`,
  caption: proof.caption,
  meta: proof.platform,
  size: proof.size,
}));

const metricNotes = ["From three Meta ad accounts", "Messaging and lead campaigns", "Across the same three accounts"];

function MetricTile({ value, label, note, index }: { value: string; label: string; note: string; index: number }) {
  const featured = index === 0;
  const tone = featured ? "bg-brand text-white" : "bg-surface text-ink";
  const sub = featured ? "text-white/80" : "text-ink-3";

  return (
    <div className={`flex min-h-[150px] flex-col justify-between rounded-[22px] p-5 md:min-h-[180px] md:p-6 ${tone}`}>
      <dt className={`text-[13px] ${sub}`}>{label}</dt>
      <div>
        <dd className="font-display text-4xl font-medium tracking-[-0.05em] md:text-6xl">
          <CountUp value={value} />
        </dd>
        <p className={`mt-1 text-xs ${sub}`}>{note}</p>
      </div>
    </div>
  );
}

function ProofTab({ proof, index, active, running, onSelect }: { proof: AdProofItem; index: number; active: boolean; running: boolean; onSelect: () => void }) {
  const tone = active ? "bg-white shadow-[0_18px_40px_-28px_rgb(18_18_18/0.45)]" : "hover:bg-white/60";
  const text = active ? "text-ink" : "text-ink-3";
  const badge = active ? "bg-brand text-white" : "bg-white text-ink-3";
  const state = running ? "running" : "paused";

  const renderBar = () => {
    if (!active) {
      return null;
    }

    return (
      <span className="absolute inset-x-4 bottom-0 h-[2px] overflow-hidden rounded-full bg-line">
        <span className="block h-full origin-left animate-[grow_5s_linear_forwards] bg-brand" style={{ animationPlayState: state }} />
      </span>
    );
  };

  return (
    <li>
      <button type="button" role="tab" aria-selected={active} onClick={onSelect} className={`relative flex w-full items-start gap-3 rounded-2xl px-3 py-3 text-left transition-all duration-300 ${tone}`}>
        <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-medium tabular-nums transition-colors ${badge}`}>{String(index + 1).padStart(2, "0")}</span>
        <span className={`flex-1 ${text}`}>
          <span className="block text-[11px] tracking-[0.12em] uppercase">{proof.platform}</span>
          <span className="mt-0.5 block text-[14px] leading-snug font-medium">{proof.caption}</span>
        </span>
        {renderBar()}
      </button>
    </li>
  );
}

export function AdProofPanel() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [zoom, setZoom] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const current = adProofs[active];
  const running = inView && !hovered && !zoom;

  const shift = useCallback((step: number) => {
    setActive((value) => (value + step + adProofs.length) % adProofs.length);
  }, []);

  useEffect(() => {
    const node = box.current;

    if (!node) {
      return;
    }

    const watcher = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    watcher.observe(node);

    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setTimeout(() => shift(1), cycle);

    return () => window.clearTimeout(timer);
  }, [running, active, shift]);

  const renderZoom = () => {
    if (!zoom) {
      return null;
    }

    return <Lightbox items={lightboxItems} index={active} onClose={() => setZoom(false)} onShift={shift} />;
  };

  return (
    <div>
      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {adTotals.map((total, index) => (
          <MetricTile key={total.label} value={total.value} label={total.label} note={metricNotes[index]} index={index} />
        ))}
      </dl>

      <div ref={box} className="mt-4 grid gap-4 rounded-[28px] bg-surface p-3 md:p-4 lg:grid-cols-[340px_minmax(0,1fr)]" onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)}>
        <ul role="tablist" aria-label="Ad dashboards" className="no-scrollbar flex flex-col gap-1 max-lg:flex-row max-lg:overflow-x-auto max-lg:[&>li]:w-[250px] max-lg:[&>li]:shrink-0">
          {adProofs.map((proof, index) => (
            <ProofTab key={proof.src} proof={proof} index={index} active={index === active} running={running} onSelect={() => setActive(index)} />
          ))}
        </ul>

        <div role="tabpanel" className="flex flex-col overflow-hidden rounded-[22px] bg-white ring-1 ring-line">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
            <span className="flex gap-1.5" aria-hidden>
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
            </span>
            <span className="truncate rounded-full bg-surface px-4 py-1 text-xs text-ink-3">{current.platform} Manager</span>
            <button type="button" onClick={() => setZoom(true)} className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-ink-2 hover:bg-surface" aria-label="Open full screen">
              <Plus className="size-3.5" />
              Full screen
            </button>
          </div>
          <button type="button" onClick={() => setZoom(true)} className="grid flex-1 place-items-center bg-white p-3 md:p-5" aria-label={`Open ${current.caption} full screen`}>
            <Image
              key={current.src}
              src={current.src}
              alt={`${current.platform} dashboard: ${current.caption}`}
              width={current.size[0]}
              height={current.size[1]}
              sizes="(min-width: 1024px) 800px, 100vw"
              className="h-auto w-full animate-[reveal_0.5s_var(--ease-out-soft)] rounded-lg"
            />
          </button>
        </div>
      </div>
      <p className="mt-3 text-xs text-ink-3">Totals from the three Meta account snapshots. Campaign names are hidden to protect client privacy.</p>

      <Dialog open={zoom} onClose={() => setZoom(false)} label="Ad dashboard">
        {renderZoom()}
      </Dialog>
    </div>
  );
}
