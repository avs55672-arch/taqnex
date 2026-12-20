import Image from "next/image";
import { heroCards } from "@/lib/site";
import { ArrowRight, FacebookIcon, InstagramIcon, LinkedInIcon, TikTokIcon } from "../ui/icons";
import { TrustedBy } from "./trusted-by";

type Platform = (typeof heroCards)[number]["platform"];

const cardSize = "h-[260px] w-[200px] md:h-[300px] md:w-[230px]";

const platformIcons: Record<Platform, typeof InstagramIcon> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
  tiktok: TikTokIcon,
};

function HeroCard({ src, alt, platform, index }: { src: string; alt: string; platform: Platform; index: number }) {
  const isCopy = index >= heroCards.length;
  const label = isCopy ? "" : alt;
  const Icon = platformIcons[platform];

  return (
    <div className={`relative mx-3 shrink-0 rounded-[22px] bg-white p-1.5 shadow-[0_24px_50px_-26px_rgb(18_18_18/0.45)] transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-2 md:mx-3 ${cardSize}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[17px] bg-surface">
        <Image src={src} alt={label} fill sizes="240px" className="object-cover" priority={index < 5} />
      </div>
      <span className="absolute bottom-4 left-4 grid size-8 place-items-center rounded-full bg-white text-ink shadow-md">
        <Icon className="size-4" />
      </span>
    </div>
  );
}

function Words({ text, start }: { text: string; start: number }) {
  return text.split(" ").map((word, index) => (
    <span key={`${word}-${index}`}>
      <span className="word-mask">
        <span className="word" style={{ animationDelay: `${start + index * 70}ms` }}>
          {word}
        </span>
      </span>{" "}
    </span>
  ));
}

export function Hero() {
  const loop = [...heroCards, ...heroCards];

  return (
    <section id="top" className="relative px-3 pt-3">
      <div className="relative overflow-hidden rounded-[28px] bg-glow-hero ring-1 ring-line md:rounded-[36px]">
        <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />

        <div className="container-x relative flex flex-col items-center pt-32 text-center md:pt-40">

          <h1 className="max-w-[23ch] text-[2.6rem] leading-[1.02] font-medium tracking-[-0.05em] text-ink sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5rem]">
            <Words text="Social media that turns" start={120} />
            <span className="accent">
              <Words text="followers into customers." start={400} />
            </span>
          </h1>

          <p className="rise mt-6 max-w-[52ch] text-base leading-relaxed text-ink-2 md:text-lg" style={{ animationDelay: "620ms" }}>
            Strategy, scroll-stopping creative and performance ads from one coordinated team, taking your brand from the
            first post to real results.
          </p>

          <div className="rise mt-9 flex flex-col items-center gap-4 sm:flex-row" style={{ animationDelay: "760ms" }}>
            <a href="#contact" className="btn-primary">
              Book a free strategy call
              <ArrowRight />
            </a>
            <a href="#work" className="group inline-flex items-center gap-2 px-3 py-2 text-[15px] font-medium text-ink">
              See our work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="rise marquee relative mt-12 pb-12 md:mt-14 md:pb-16" style={{ ["--marquee-speed" as string]: "60s", animationDelay: "900ms" }}>
          <div className="marquee-track items-center">
            {loop.map((card, index) => (
              <HeroCard key={`${card.src}-${index}`} src={card.src} alt={card.alt} platform={card.platform} index={index} />
            ))}
          </div>
        </div>
      </div>

      <TrustedBy />
    </section>
  );
}
