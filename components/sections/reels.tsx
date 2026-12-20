"use client";

import Image from "next/image";
import { useState } from "react";
import { reels } from "@/lib/site";
import type { Reel } from "@/lib/types";
import { Carousel } from "../ui/carousel";
import { Dialog } from "../ui/dialog";
import { ArrowUpRight, Close, InstagramIcon, Play } from "../ui/icons";

function embedUrl(reel: Reel) {
  if (reel.kind === "drive") {
    return `https://drive.google.com/file/d/${reel.id}/preview`;
  }

  return `https://www.instagram.com/reel/${reel.id}/embed`;
}

function sourceUrl(reel: Reel) {
  if (reel.kind === "drive") {
    return `https://drive.google.com/file/d/${reel.id}/view`;
  }

  return `https://www.instagram.com/reel/${reel.id}/`;
}

function Poster({ reel }: { reel: Reel }) {
  const [failed, setFailed] = useState(false);

  if (reel.kind === "instagram" || failed) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-[#1d1c1b]">
        <InstagramIcon className="size-10 text-brand" />
      </div>
    );
  }

  if (reel.poster) {
    return <Image src={reel.poster} alt="" fill sizes="260px" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />;
  }

  return (
    <Image
      src={`https://drive.google.com/thumbnail?id=${reel.id}&sz=w600`}
      alt=""
      fill
      unoptimized
      sizes="260px"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
    />
  );
}

function InlineVideo({ reel, label, onEnd }: { reel: Reel; label: string; onEnd: () => void }) {
  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[22px] bg-black ring-1 ring-brand">
      <video src={reel.video} poster={reel.poster} autoPlay controls playsInline preload="auto" onEnded={onEnd} className="h-full w-full object-cover" aria-label={`Reel ${label}`} />
    </div>
  );
}

function ReelCard({ reel, index, active, onPlay, onEnd }: { reel: Reel; index: number; active: boolean; onPlay: () => void; onEnd: () => void }) {
  const label = String(index + 1).padStart(2, "0");
  const source = reel.video ? "Tap to play" : "On Instagram";

  const renderBody = () => {
    if (active && reel.video) {
      return <InlineVideo reel={reel} label={label} onEnd={onEnd} />;
    }

    return (
      <button type="button" onClick={onPlay} className="group relative block aspect-[9/16] w-full overflow-hidden rounded-[22px] bg-ink" aria-label={`Play reel ${label}`}>
        <Poster reel={reel} />
        <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgb(10_11_14/0.85))]" />
        <span className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
          <Play />
        </span>
        <span className="absolute inset-x-4 bottom-4 flex items-center justify-between text-left text-white">
          <span className="font-display text-sm font-medium">Reel {label}</span>
          <span className="text-xs text-white/70">{source}</span>
        </span>
      </button>
    );
  };

  return <li className="w-[220px] shrink-0 snap-start md:w-[260px]">{renderBody()}</li>;
}

function Player({ reel, onClose }: { reel: Reel; onClose: () => void }) {
  return (
    <div className="flex h-[min(86dvh,780px)] w-[min(92vw,440px)] flex-col overflow-hidden rounded-[24px] bg-ink">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white">
        <a href={sourceUrl(reel)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-white/75 hover:text-white">
          Open original
          <ArrowUpRight className="size-3.5" />
        </a>
        <button type="button" className="icon-btn icon-btn-dark" onClick={onClose} aria-label="Close reel">
          <Close />
        </button>
      </div>
      <iframe src={embedUrl(reel)} title="Taqnex client reel" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="min-h-0 w-full flex-1 bg-black" />
    </div>
  );
}

export function ReelsPanel() {
  const [inline, setInline] = useState<string | null>(null);
  const [popup, setPopup] = useState<Reel | null>(null);

  const play = (reel: Reel) => {
    if (reel.video) {
      setInline(reel.id);
      return;
    }

    setPopup(reel);
  };

  const renderPlayer = () => {
    if (!popup) {
      return null;
    }

    return <Player reel={popup} onClose={() => setPopup(null)} />;
  };

  return (
    <div>
      <div>
        <Carousel label="Client reels" itemLabel="reel" autoplay={3500} gap="gap-4" stopped={inline !== null}>
          {reels.map((reel, index) => (
            <ReelCard key={reel.id} reel={reel} index={index} active={inline === reel.id} onPlay={() => play(reel)} onEnd={() => setInline(null)} />
          ))}
        </Carousel>
      </div>

      <Dialog open={popup !== null} onClose={() => setPopup(null)} label="Reel player">
        {renderPlayer()}
      </Dialog>
    </div>
  );
}
