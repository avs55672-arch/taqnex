import { ChevronLeft, ChevronRight } from "./icons";

type CarouselControlsProps = {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  label: string;
  tone?: "light" | "dark";
};

export function CarouselControls({ onPrev, onNext, canPrev, canNext, label, tone = "light" }: CarouselControlsProps) {
  const extra = tone === "dark" ? "icon-btn-dark" : "";

  return (
    <div className="flex gap-2">
      <button type="button" className={`icon-btn ${extra}`} onClick={onPrev} disabled={!canPrev} aria-label={`Previous ${label}`}>
        <ChevronLeft />
      </button>
      <button type="button" className={`icon-btn ${extra}`} onClick={onNext} disabled={!canNext} aria-label={`Next ${label}`}>
        <ChevronRight />
      </button>
    </div>
  );
}
