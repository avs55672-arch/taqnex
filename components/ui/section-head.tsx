import type { ReactNode } from "react";

type Tone = "light" | "dark";

type SectionHeadProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  tone?: Tone;
  action?: ReactNode;
  id?: string;
};

export function SectionMeta({ index, label, aside, tone = "light" }: { index: string; label: string; aside?: ReactNode; tone?: Tone }) {
  const line = tone === "dark" ? "border-white/15 text-white/60" : "border-line text-ink-3";

  return (
    <div className={`flex items-center justify-between gap-6 border-t pt-5 text-xs ${line}`}>
      <span className="flex items-center gap-3">
        <span className="font-medium text-brand tabular-nums">({index})</span>
        <span className="font-medium tracking-[0.16em] uppercase">{label}</span>
      </span>
      {aside}
    </div>
  );
}

export function SectionHead({ index, eyebrow, title, lede, tone = "light", action, id }: SectionHeadProps) {
  const ledeColor = tone === "dark" ? "text-white/65" : "text-ink-2";
  const ledeText = lede ? <p className={`t-lede mt-5 max-w-[50ch] ${ledeColor}`}>{lede}</p> : null;

  return (
    <div className="reveal">
      <SectionMeta index={index} label={eyebrow} tone={tone} />
      <div className="mt-8 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between">
        <div className="max-w-[720px]">
          <h2 id={id} className="t-section">
            {title}
          </h2>
          {ledeText}
        </div>
        {action}
      </div>
    </div>
  );
}

type BlockHeadProps = {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  tone?: Tone;
};

export function BlockHead({ eyebrow, title, text, tone = "light" }: BlockHeadProps) {
  const eyebrowTone = tone === "dark" ? "text-white/80 before:bg-white" : "";
  const textTone = tone === "dark" ? "text-white" : "";
  const body = text ? <p className={`t-lede mt-4 max-w-[38ch] ${textTone}`}>{text}</p> : null;

  return (
    <div className="reveal">
      <p className={`eyebrow ${eyebrowTone}`}>{eyebrow}</p>
      <h3 className="t-block mt-4">{title}</h3>
      {body}
    </div>
  );
}
