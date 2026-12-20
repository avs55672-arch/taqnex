"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { caseFacts, type CaseFact } from "@/lib/case-facts";
import { caseStudies } from "@/lib/cases";
import type { CaseStudy } from "@/lib/types";
import { Dialog } from "./ui/dialog";
import { ArrowUpRight, ChevronLeft, ChevronRight, Close, InstagramIcon } from "./ui/icons";

type CaseViewerContext = {
  openCase: (slug: string) => void;
};

const Context = createContext<CaseViewerContext>({ openCase: () => {} });

export function useCaseViewer() {
  return useContext(Context);
}

function HandleLink({ study }: { study: CaseStudy }) {
  if (!study.handle) {
    return null;
  }

  return (
    <a
      href={`https://www.instagram.com/${study.handle}/`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-brand"
    >
      <InstagramIcon />
      See @{study.handle} live
      <ArrowUpRight className="size-3.5" />
    </a>
  );
}

function Brief({ text }: { text: string }) {
  if (!text) {
    return null;
  }

  return (
    <div className="mb-8">
      <h3 className="text-[11px] font-medium tracking-[0.16em] text-ink-3 uppercase">The brief</h3>
      <p className="mt-3 text-base leading-relaxed text-ink-2 md:text-[17px]">{text}</p>
    </div>
  );
}

function StatTile({ value, label, featured, kind }: { value: string; label: string; featured: boolean; kind: CaseFact["kind"] }) {
  const tone = featured ? "bg-brand text-white" : "bg-surface text-ink";
  const sub = featured ? "text-white" : "text-ink-3";
  const size = kind === "metric" ? "text-2xl md:text-[2rem] tracking-[-0.04em]" : "text-base md:text-lg tracking-[-0.01em]";

  return (
    <div className={`flex min-h-[96px] flex-col justify-between rounded-2xl p-4 ${tone}`}>
      <dt className={`text-xs ${sub}`}>{label}</dt>
      <dd className={`mt-3 font-display font-medium ${size}`}>{value}</dd>
    </div>
  );
}


function CaseBody({ study, index, onPrev, onNext, onClose }: { study: CaseStudy; index: number; onPrev: () => void; onNext: () => void; onClose: () => void }) {
  const position = `${String(index + 1).padStart(2, "0")} / ${caseStudies.length}`;
  const [width, height] = study.coverSize;
  const facts = caseFacts(study, 3);
  const coverFit = height >= width ? "h-auto max-h-[340px] w-auto max-w-full" : "h-auto w-full";

  return (
    <div className="flex h-[min(820px,calc(100dvh-32px))] w-[calc(100vw-24px)] max-w-[860px] flex-col overflow-hidden rounded-[24px] bg-white text-ink">
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-2.5 md:px-6">
        <span className="text-[11px] tracking-[0.16em] text-ink-3 uppercase tabular-nums">Case study {position}</span>
        <div className="flex gap-2">
          <button type="button" className="icon-btn" onClick={onPrev} aria-label="Previous case study">
            <ChevronLeft />
          </button>
          <button type="button" className="icon-btn" onClick={onNext} aria-label="Next case study">
            <ChevronRight />
          </button>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close case study">
            <Close />
          </button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <header className="px-5 pt-6 md:px-7 md:pt-8">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand">{study.category}</span>
            <span className="rounded-full bg-surface px-3 py-1 text-xs text-ink-2">{study.platforms}</span>
          </div>
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-[1.75rem] leading-[1.05] font-medium tracking-[-0.04em] md:text-[2.5rem]">{study.name}</h2>
              <p className="mt-2 text-sm text-ink-3">{study.location}</p>
            </div>
            <HandleLink study={study} />
          </div>
        </header>

        <dl className="mt-6 grid gap-2.5 px-5 sm:grid-cols-3 md:px-7">
          {facts.map((fact, factIndex) => (
            <StatTile key={fact.label} value={fact.value} label={fact.label} kind={fact.kind} featured={factIndex === 0} />
          ))}
        </dl>

        <div className="mt-8 grid gap-8 px-5 md:grid-cols-[1.2fr_1fr] md:gap-10 md:px-7">
          <div>
            <Brief text={study.summary} />
            <h3 className="text-[11px] font-medium tracking-[0.16em] text-ink-3 uppercase">What we did</h3>
            <ol className="mt-2">
              {study.did.map((item, itemIndex) => (
                <li key={item} className="flex gap-4 border-b border-line py-3 text-[14px] leading-snug">
                  <span className="pt-0.5 text-xs font-medium text-brand tabular-nums">{String(itemIndex + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
          <div className="relative grid place-items-center self-start overflow-hidden rounded-[18px] bg-surface p-3 md:p-4">
            <Image src={study.cover} alt={`${study.name} social media content`} width={width} height={height} sizes="(min-width: 768px) 360px, 100vw" className={`rounded-xl shadow-[0_24px_50px_-24px_rgb(18_18_18/0.5)] ${coverFit}`} />
          </div>
        </div>

        <figure className="mt-10 px-5 pb-7 md:px-7 md:pb-8">
          <figcaption className="mb-3 flex items-center justify-between text-[11px] tracking-[0.16em] text-ink-3 uppercase">
            From the Taqnex portfolio
            <a href={study.page} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 tracking-normal normal-case hover:text-ink">
              Open full size
              <ArrowUpRight className="size-3.5" />
            </a>
          </figcaption>
          <Image src={study.page} alt={`${study.name} case study page from the Taqnex portfolio`} width={1684} height={1190} sizes="(min-width: 768px) 820px, 100vw" className="h-auto w-full rounded-2xl" />
        </figure>
      </div>
    </div>
  );
}

export function CaseViewerProvider({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;

  const openCase = useCallback((slug: string) => {
    const found = caseStudies.findIndex((study) => study.slug === slug);
    setIndex(Math.max(found, 0));
  }, []);

  const close = useCallback(() => setIndex(null), []);
  const shift = useCallback((step: number) => {
    setIndex((value) => {
      if (value === null) {
        return value;
      }

      return (value + step + caseStudies.length) % caseStudies.length;
    });
  }, []);

  const onKey = useCallback(
    (key: string) => {
      if (key === "ArrowRight") {
        shift(1);
      }

      if (key === "ArrowLeft") {
        shift(-1);
      }
    },
    [shift],
  );

  const value = useMemo(() => ({ openCase }), [openCase]);
  const study = open ? caseStudies[index] : null;
  const label = study ? `${study.name} case study` : "Case study";

  const renderBody = () => {
    if (!study || index === null) {
      return null;
    }

    return <CaseBody study={study} index={index} onPrev={() => shift(-1)} onNext={() => shift(1)} onClose={close} />;
  };

  return (
    <Context.Provider value={value}>
      {children}
      <Dialog open={open} onClose={close} label={label} onKey={onKey}>
        {renderBody()}
      </Dialog>
    </Context.Provider>
  );
}
