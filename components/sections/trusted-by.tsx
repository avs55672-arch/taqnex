"use client";

import Image from "next/image";
import { caseStudies } from "@/lib/cases";
import { clientLogos } from "@/lib/logos";
import type { CaseStudy } from "@/lib/types";
import { useCaseViewer } from "../case-viewer";


function shortName(name: string) {
  return name.replace(/\s*\(.*\)/, "").replace(" Restaurant & Cafe", "").replace(" Restaurant", "");
}

function LogoContent({ study }: { study: CaseStudy }) {
  const logo = clientLogos[study.slug];

  if (!logo) {
    return <span className="font-display text-base font-semibold tracking-[-0.02em] whitespace-nowrap text-ink/45 transition-colors duration-300 group-hover:text-ink">{shortName(study.name)}</span>;
  }

  const invert = logo.tone === "dark" ? "invert" : "";

  return (
    <Image
      src={logo.src}
      alt={`${study.name} logo`}
      width={logo.width}
      height={logo.height}
      sizes="120px"
      className={`h-auto max-h-7 w-auto max-w-[112px] object-contain opacity-60 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0 md:max-h-8 ${invert}`}
    />
  );
}

function LogoItem({ study, hidden, onOpen }: { study: CaseStudy; hidden: boolean; onOpen: () => void }) {
  const focusable = hidden ? -1 : 0;

  return (
    <li aria-hidden={hidden} className="shrink-0 px-6 md:px-8">
      <button type="button" tabIndex={focusable} onClick={onOpen} aria-label={`Open the ${study.name} case study`} className="group flex h-12 items-center">
        <LogoContent study={study} />
      </button>
    </li>
  );
}

export function TrustedBy() {
  const { openCase } = useCaseViewer();
  const loop = [...caseStudies, ...caseStudies];

  return (
    <div aria-label="Trusted by" className="container-x py-10 md:py-12">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-8">
        <p className="eyebrow shrink-0 whitespace-nowrap">Trusted by</p>
        <div className="marquee min-w-0 flex-1 overflow-hidden" style={{ ["--marquee-speed" as string]: "60s" }}>
          <ul className="marquee-track items-center">
            {loop.map((study, index) => (
              <LogoItem key={`${study.slug}-${index}`} study={study} hidden={index >= caseStudies.length} onOpen={() => openCase(study.slug)} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
