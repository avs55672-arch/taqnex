import { reasons } from "@/lib/site";
import { ScrollText } from "../motion/scroll-text";
import { SectionMeta } from "../ui/section-head";

function WhyCard({ title, text, index }: { title: string; text: string; index: number }) {
  return (
    <li className="reveal border-t border-white/25 pt-4">
      <span className="text-xs font-medium text-white/70 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="mt-2 font-display text-lg font-medium tracking-[-0.02em]">{title}</h3>
      <p className="mt-1.5 text-[14px] leading-relaxed text-white/90">{text}</p>
    </li>
  );
}

export function About() {
  const why = reasons.slice(0, 4);

  return (
    <section id="about" aria-labelledby="about-title" className="section pb-0 lg:pb-0">
      <div className="container-x">
        <div className="reveal">
          <SectionMeta index="05" label="About us" aside={<span className="hidden sm:inline">Social media marketing agency</span>} />
        </div>

        <ScrollText
          id="about-title"
          className="mt-10 text-[2rem] leading-[1.1] font-medium tracking-[-0.04em] md:mt-14 md:text-[3.4rem] lg:text-[4rem]"
          text="We're a social media marketing agency for ambitious brands. One coordinated team runs your strategy, content, pages and ads, from the first post to"
          accent="measurable results."
        />

      </div>

      <div className="mt-14 px-3 md:mt-20">
        <div className="overflow-hidden rounded-[28px] bg-brand-soft text-white md:rounded-[36px]">
          <div className="container-x grid gap-10 py-10 md:py-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
            <div className="reveal">
              <p className="eyebrow text-white/80 before:bg-white">Why brands choose Taqnex</p>
              <p className="t-block mt-4">
                Creative and campaigns that <span className="accent accent-inverse">move together.</span>
              </p>
            </div>

            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {why.map((reason, index) => (
                <WhyCard key={reason.title} title={reason.title} text={reason.text} index={index} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
