"use client";

import Image from "next/image";
import { services, steps } from "@/lib/site";
import type { Service } from "@/lib/types";
import { ArrowRight, Check, Plus } from "../ui/icons";
import { useScrollSteps } from "../motion/use-scroll-steps";
import { SectionHead } from "../ui/section-head";

function ServiceDetails({ service }: { service: Service }) {
  const fit =
    service.imageFit === "contain" ? "object-contain p-4" : "object-cover";

  return (
    <div className="pr-4 pb-5 pl-4 md:pl-[52px]">
      <p className="text-[15px] leading-relaxed text-ink-2">
        {service.description}
      </p>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
        {service.tags.map((tag) => (
          <li
            key={tag}
            className="flex items-center gap-2 text-[13px] text-ink"
          >
            <Check className="size-3.5 text-brand" />
            {tag}
          </li>
        ))}
      </ul>
      <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-2xl bg-brand-50 md:hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="100vw"
          className={fit}
        />
      </div>
    </div>
  );
}

function ServiceRow({
  service,
  index,
  active,
  onSelect,
}: {
  service: Service;
  index: number;
  active: boolean;
  onSelect: () => void;
}) {
  const rowTone = active
    ? "bg-white shadow-[0_18px_40px_-28px_rgb(16_17_20/0.4)]"
    : "hover:bg-white/60";
  const iconTone = active
    ? "rotate-45 bg-brand text-white"
    : "bg-white text-ink-2";
  const number = String(index + 1).padStart(2, "0");
  const rows = active
    ? "grid-rows-[1fr] opacity-100"
    : "grid-rows-[0fr] opacity-0";

  return (
    <li className={`rounded-2xl transition-all duration-300 ${rowTone}`}>
      <h3>
        <button
          type="button"
          aria-expanded={active}
          aria-controls={`service-${index}`}
          onClick={onSelect}
          className="flex w-full items-center gap-4 px-4 py-4 text-left"
        >
          <span
            className={`grid size-8 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 ${iconTone}`}
          >
            <Plus className="size-3.5" />
          </span>
          <span className="flex-1 font-display text-[17px] font-medium tracking-[-0.02em]">
            {service.title}
          </span>
          <span className="text-xs text-ink-3 tabular-nums">{number}</span>
        </button>
      </h3>
      <div
        id={`service-${index}`}
        inert={!active}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-soft)] ${rows}`}
      >
        <div className="overflow-hidden">
          <ServiceDetails service={service} />
        </div>
      </div>
    </li>
  );
}

export function Services() {
  const { track, active, goTo } = useScrollSteps<HTMLDivElement>(
    services.length,
  );
  const current = services[active];
  const step = `${String(active + 1).padStart(2, "0")} / ${String(services.length).padStart(2, "0")}`;
  const fit =
    current.imageFit === "contain"
      ? "object-contain p-6 md:p-10"
      : "object-cover";

  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="container-x">
        <SectionHead
          index="04"
          id="services-title"
          eyebrow="Our services"
          title={
            <>
              Everything your social needs,{" "}
              <span className="accent">under one roof</span>
            </>
          }
          lede="Six connected services that take a brand from the first audit to steady, compounding growth."
        />

        <div ref={track} className="mt-12 md:mt-16 lg:h-[calc(100vh+150vh)]">
          <div className="lg:sticky lg:top-24">
            <div className="reveal grid gap-4 rounded-[28px] bg-surface p-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:p-4">
              <ul className="flex flex-col gap-1">
                {services.map((service, index) => (
                  <ServiceRow
                    key={service.title}
                    service={service}
                    index={index}
                    active={index === active}
                    onSelect={() => goTo(index)}
                  />
                ))}
              </ul>

              <div className="relative hidden min-h-[460px] overflow-hidden rounded-[22px] md:block bg-brand-50">
                <Image
                  key={current.image}
                  src={current.image}
                  alt={current.imageAlt}
                  fill
                  sizes="(min-width: 768px) 560px, 100vw"
                  className={`animate-[reveal_0.6s_var(--ease-out-soft)] ${fit}`}
                />
              </div>
            </div>
            <div className="mt-4 hidden items-center justify-between text-xs text-ink-3 lg:flex">
              <span>Keep scrolling to see each service</span>
              <span className="tabular-nums">{step}</span>
            </div>
          </div>
        </div>


        <div className="mt-20 md:mt-28">
          <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">How we work</p>
              <h3 className="t-block mt-4">
                From first call to <span className="accent">steady growth</span>
              </h3>
            </div>
            <a href="#contact" className="btn-primary self-start md:self-auto">
              Book a discovery call
              <ArrowRight />
            </a>
          </div>

          <ol className="relative mt-10 grid gap-8 md:mt-12 md:grid-cols-5 md:gap-6">
            <span
              aria-hidden
              className="absolute top-5 right-0 left-0 hidden h-px bg-line md:block"
            >
              <span className="process-fill block h-full origin-left bg-brand" />
            </span>
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="reveal group relative flex gap-5 md:block"
              >
                <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-white font-display text-sm font-medium text-brand ring-1 ring-line transition-all duration-300 group-hover:bg-brand group-hover:text-white group-hover:ring-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4 className="font-display text-xl font-medium tracking-[-0.025em] md:mt-6">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-2">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
