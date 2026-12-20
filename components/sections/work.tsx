"use client";

import Image from "next/image";
import { useState } from "react";
import { caseFacts } from "@/lib/case-facts";
import { caseStudies } from "@/lib/cases";
import { adProofs } from "@/lib/site";
import type { CaseStudy } from "@/lib/types";
import { useCaseViewer } from "../case-viewer";
import { Carousel } from "../ui/carousel";
import { ArrowUpRight } from "../ui/icons";
import { SectionHead } from "../ui/section-head";
import { Tabs } from "../ui/tabs";
import { AdProofPanel } from "./ad-proof";

const factSize = { metric: "text-xl text-brand", context: "truncate text-[15px] leading-7 text-white" };

const tints = ["bg-[#1d1d20]", "bg-[#222226]"];

function CaseVisual({ study, index }: { study: CaseStudy; index: number }) {
  const [width, height] = study.coverSize;
  const isPortrait = height >= width;
  const frame = isPortrait ? "h-full w-auto aspect-[3/4]" : "w-full h-auto";
  const number = `${String(index + 1).padStart(2, "0")} / ${caseStudies.length}`;

  return (
    <div className={`relative h-[280px] overflow-hidden rounded-[18px] md:h-[320px] ${tints[index % tints.length]}`}>
      <div className="absolute inset-x-4 top-4 flex items-center justify-between">
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/10">{study.category}</span>
        <span className="text-xs text-white/40 tabular-nums">{number}</span>
      </div>
      <div className="absolute inset-x-6 top-14 bottom-6 grid place-items-center">
        <div
          className={`relative max-h-full max-w-full overflow-hidden rounded-xl bg-white shadow-[0_24px_50px_-20px_rgb(0_0_0/0.8)] transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:-translate-y-1.5 group-hover:scale-[1.03] ${frame}`}
        >
          <Image src={study.cover} alt="" width={width} height={height} sizes="360px" className="h-full w-full object-cover object-top" />
        </div>
      </div>
    </div>
  );
}

function CaseCard({ study, index, onOpen }: { study: CaseStudy; index: number; onOpen: () => void }) {
  const stats = caseFacts(study, 2);
  const where = study.location || study.platforms;

  return (
    <li className="w-[300px] shrink-0 snap-start md:w-[380px]">
      <button type="button" onClick={onOpen} className="group flex h-full w-full flex-col rounded-[24px] bg-ink p-2 text-left text-white ring-1 ring-white/5 transition-[box-shadow] duration-500 hover:shadow-[0_30px_60px_-30px_rgb(242_84_27/0.6)] hover:ring-brand/50" aria-label={`Open ${study.name} case study`}>
        <CaseVisual study={study} index={index} />
        <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-medium tracking-[-0.03em]">{study.name}</h3>
              <p className="mt-1 text-[13px] text-white/50">{where}</p>
            </div>
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 transition-colors duration-300 group-hover:border-brand group-hover:bg-brand">
              <ArrowUpRight />
            </span>
          </div>
          <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
            {stats.map((stat) => (
              <div key={stat.label} className="mt-1">
                <dd className={`font-display font-medium tracking-[-0.03em] ${factSize[stat.kind]}`}>{stat.value}</dd>
                <dt className="mt-0.5 text-xs leading-tight text-white/45">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </button>
    </li>
  );
}

const workTabs = [
  { id: "cases", label: "Case studies", count: caseStudies.length },
  { id: "ads", label: "Ad dashboards", count: adProofs.length },
];

export function Work() {
  const { openCase } = useCaseViewer();
  const [tab, setTab] = useState("cases");

  const renderPanel = () => {
    if (tab === "ads") {
      return (
        <div className="container-x">
          <AdProofPanel />
        </div>
      );
    }

    return (
      <Carousel label="Case studies" itemLabel="case study" autoplay={4500} arrowTop="top-[150px] md:top-[170px]">
        {caseStudies.map((study, index) => (
          <CaseCard key={study.slug} study={study} index={index} onOpen={() => openCase(study.slug)} />
        ))}
      </Carousel>
    );
  };

  return (
    <section id="work" aria-labelledby="work-title" className="section overflow-hidden">
      <div className="container-x">
        <SectionHead
          index="01"
          id="work-title"
          eyebrow="Proof of work"
          title={
            <>
              Real accounts. <span className="accent">Real growth.</span>
            </>
          }
          lede="Open a case study for the brief, the work and the numbers, or check the ad dashboards behind them."
          action={<Tabs tabs={workTabs} active={tab} onChange={setTab} label="Proof of work" />}
        />
      </div>

      <div key={tab} id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-12 animate-[reveal_0.6s_var(--ease-out-soft)] md:mt-16">
        {renderPanel()}
      </div>
    </section>
  );
}
