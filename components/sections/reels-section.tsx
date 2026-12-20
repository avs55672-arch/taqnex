import { SectionHead } from "../ui/section-head";
import { ReelsPanel } from "./reels";

export function ReelsSection() {
  return (
    <section id="reels" aria-labelledby="reels-title" className="section overflow-hidden">
      <div className="container-x">
        <SectionHead
          index="03"
          id="reels-title"
          eyebrow="Short-form video"
          title={
            <>
              Reels that <span className="accent">stop the scroll</span>
            </>
          }
          lede="Reels we produced and published for clients. Tap any reel to play it."
        />
      </div>
      <div className="mt-12 md:mt-16">
        <ReelsPanel />
      </div>
    </section>
  );
}
