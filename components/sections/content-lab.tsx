"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { niches } from "@/lib/niches";
import type { Niche } from "@/lib/types";
import { Dialog } from "../ui/dialog";
import { Plus } from "../ui/icons";
import { Lightbox, type LightboxItem } from "../ui/lightbox";

const featured: Niche = {
  title: "Featured",
  description: "A mix of posts and ad creatives from every niche we work in.",
  items: niches.flatMap((niche) => niche.items.slice(0, 2)),
};

const tabs = [featured, ...niches];
const previewCount = 6;

type TabProps = { title: string; count: number; active: boolean; onSelect: () => void };

function NicheChip({ title, count, active, onSelect }: TabProps) {
  const tone = active ? "bg-ink text-white border-ink" : "bg-white text-ink-2 border-line";

  return (
    <button type="button" role="tab" aria-selected={active} onClick={onSelect} className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[13px] whitespace-nowrap transition-colors ${tone}`}>
      {title}
      <span className="text-[11px] opacity-60 tabular-nums">{count}</span>
    </button>
  );
}

function NicheRow({ title, count, active, onSelect }: TabProps) {
  const tone = active ? "bg-white text-ink shadow-[0_10px_24px_-18px_rgb(18_18_18/0.45)]" : "text-ink-2 hover:bg-white/60 hover:text-ink";
  const badge = active ? "bg-brand text-white" : "bg-white text-ink-3 ring-1 ring-line";
  const pill = active ? "bg-brand-50 text-brand" : "text-ink-3";
  const mark = title === "Featured" ? "✦" : title.charAt(0);

  return (
    <button type="button" role="tab" aria-selected={active} onClick={onSelect} className={`group flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-all duration-300 ${tone}`}>
      <span className={`grid size-8 shrink-0 place-items-center rounded-lg font-display text-[13px] font-semibold transition-colors duration-300 ${badge}`}>{mark}</span>
      <span className="flex-1 truncate text-[14px] font-medium">{title}</span>
      <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums transition-colors ${pill}`}>{count}</span>
    </button>
  );
}

export function ContentPanel() {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const niche = tabs[active];
  const pieces = `${String(niche.items.length).padStart(2, "0")} pieces`;
  const hidden = expanded ? 0 : Math.max(niche.items.length - previewCount, 0);
  const lightboxItems: LightboxItem[] = niche.items.map((item) => ({ src: item.src, alt: item.caption, caption: item.caption, meta: niche.title, size: item.size }));

  const pick = (index: number) => {
    setActive(index);
    setZoom(null);
    setExpanded(false);
  };

  const itemVisibility = (index: number) => (expanded || index < previewCount ? "" : "max-lg:hidden");

  const renderMore = () => {
    if (hidden <= 0) {
      return null;
    }

    return (
      <button type="button" onClick={() => setExpanded(true)} className="mt-5 inline-flex items-center gap-2 self-start lg:hidden rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-ink">
        Show {hidden} more
        <Plus className="size-4" />
      </button>
    );
  };

  const shift = useCallback(
    (step: number) => {
      setZoom((value) => {
        if (value === null) {
          return value;
        }

        return (value + step + niche.items.length) % niche.items.length;
      });
    },
    [niche.items.length],
  );

  const renderLightbox = () => {
    if (zoom === null) {
      return null;
    }

    return <Lightbox items={lightboxItems} index={zoom} onClose={() => setZoom(null)} onShift={shift} />;
  };

  return (
    <div>
      <div role="tablist" aria-label="Content niches" className="no-scrollbar -mx-5 mb-4 flex gap-2 overflow-x-auto px-5 md:-mx-8 md:px-8 lg:hidden">
        {tabs.map((item, index) => (
          <NicheChip key={item.title} title={item.title} count={item.items.length} active={index === active} onSelect={() => pick(index)} />
        ))}
      </div>

      <div className="grid gap-2 rounded-[28px] bg-white p-2 shadow-[0_30px_80px_-60px_rgb(18_18_18/0.35)] ring-1 ring-line lg:h-[720px] lg:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="hidden min-h-0 flex-col rounded-[22px] bg-surface p-3 lg:flex">
          <div className="flex items-center justify-between px-2.5 pt-2 pb-4">
            <p className="eyebrow">Niches</p>
            <span className="text-xs text-ink-3 tabular-nums">{niches.length}</span>
          </div>
          <div role="tablist" aria-label="Content niches" aria-orientation="vertical" className="soft-scroll -mr-1 flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto pr-1">
            {tabs.map((item, index) => (
              <NicheRow key={item.title} title={item.title} count={item.items.length} active={index === active} onSelect={() => pick(index)} />
            ))}
          </div>
        </aside>

        <div role="tabpanel" aria-label={niche.title} className="flex min-h-0 min-w-0 flex-col p-3 md:p-5">
          <div key={niche.title} className="mb-5 flex animate-[reveal_0.5s_var(--ease-out-soft)] flex-col gap-2 border-b border-line pb-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium text-brand tabular-nums">{pieces}</p>
              <h3 className="t-block mt-1.5">{niche.title}</h3>
            </div>
            <p className="max-w-[40ch] text-[14px] text-ink-2 md:text-right">{niche.description}</p>
          </div>

          <div key={`${niche.title}-scroll`} className="soft-scroll min-h-0 flex-1 lg:-mr-2 lg:overflow-y-auto lg:pr-2">
            <ul key={`${niche.title}-grid`} className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {niche.items.map((item, index) => (
                <li key={item.src} className={`animate-[reveal_0.6s_var(--ease-out-soft)_both] ${itemVisibility(index)}`} style={{ animationDelay: `${(index % previewCount) * 50}ms` }}>
                  <button type="button" onClick={() => setZoom(index)} className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-surface" aria-label={`Enlarge ${item.caption}`}>
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      sizes="(min-width: 1024px) 280px, (min-width: 768px) 33vw, 50vw"
                      className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                    />
                    <span className="absolute inset-x-3 bottom-3 translate-y-2 rounded-full bg-white/95 px-3 py-1.5 text-left text-xs font-medium text-ink opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      {item.caption}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          {renderMore()}
        </div>
      </div>

      <Dialog open={zoom !== null} onClose={() => setZoom(null)} label="Content preview">
        {renderLightbox()}
      </Dialog>
    </div>
  );
}
