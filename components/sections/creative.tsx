import { SectionHead } from "../ui/section-head";
import { ContentPanel } from "./content-lab";

export function Creative() {
  return (
    <section id="creative" aria-labelledby="creative-title" className="section bg-surface">
      <div className="container-x">
        <SectionHead
          index="02"
          id="creative-title"
          eyebrow="Creative studio"
          title={
            <>
              Content made for <span className="accent">every niche</span>
            </>
          }
          lede="Posts and ad creatives we produced for clients, grouped by industry."
        />
        <div className="mt-12 md:mt-16">
          <ContentPanel />
        </div>
      </div>
    </section>
  );
}
