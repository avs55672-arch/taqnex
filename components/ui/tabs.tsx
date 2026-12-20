"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

type Tab = { id: string; label: string; count?: number };

type TabsProps = {
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
  label: string;
};

function TabButton({ tab, selected, onSelect, setRef }: { tab: Tab; selected: boolean; onSelect: () => void; setRef: (node: HTMLButtonElement | null) => void }) {
  const tone = selected ? "text-white" : "text-ink-2 hover:text-ink";
  const countTone = selected ? "text-white/70" : "text-ink-3";
  const count = tab.count === undefined ? null : <span className={`text-xs tabular-nums ${countTone}`}>{tab.count}</span>;

  return (
    <button
      ref={setRef}
      type="button"
      role="tab"
      id={`tab-${tab.id}`}
      aria-selected={selected}
      aria-controls={`panel-${tab.id}`}
      onClick={onSelect}
      className={`relative z-10 flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-300 ${tone}`}
    >
      {tab.label}
      {count}
    </button>
  );
}

export function Tabs({ tabs, active, onChange, label }: TabsProps) {
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  const pill = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const place = () => {
      const button = buttons.current[active];
      const indicator = pill.current;

      if (!button || !indicator) {
        return;
      }

      indicator.style.width = `${button.offsetWidth}px`;
      indicator.style.transform = `translateX(${button.offsetLeft}px)`;
    };

    place();
    window.addEventListener("resize", place);

    return () => window.removeEventListener("resize", place);
  }, [active]);

  useEffect(() => {
    document.fonts?.ready.then(() => window.dispatchEvent(new Event("resize")));
  }, []);

  const onKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const index = tabs.findIndex((tab) => tab.id === active);

    if (event.key === "ArrowRight") {
      onChange(tabs[(index + 1) % tabs.length].id);
    }

    if (event.key === "ArrowLeft") {
      onChange(tabs[(index - 1 + tabs.length) % tabs.length].id);
    }
  };

  return (
    <div role="tablist" aria-label={label} onKeyDown={onKey} className="relative inline-flex max-w-full overflow-x-auto rounded-full bg-white p-1 shadow-[0_6px_20px_-14px_rgb(18_18_18/0.35)] ring-1 ring-line no-scrollbar">
      <span ref={pill} aria-hidden className="absolute top-1 bottom-1 left-0 rounded-full bg-ink shadow-[0_8px_20px_-10px_rgb(18_18_18/0.6)] transition-[transform,width] duration-500 ease-[var(--ease-out-soft)]" />
      {tabs.map((tab) => (
        <TabButton
          key={tab.id}
          tab={tab}
          selected={tab.id === active}
          onSelect={() => onChange(tab.id)}
          setRef={(node) => {
            buttons.current[tab.id] = node;
          }}
        />
      ))}
    </div>
  );
}
