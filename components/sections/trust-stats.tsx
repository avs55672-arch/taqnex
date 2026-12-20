import { aboutStats } from "@/lib/site";
import { CountUp } from "../ui/count-up";

export function TrustStats() {
  return (
    <section aria-label="Taqnex in numbers" className="pb-6 md:pb-10">
      <div className="container-x">
        <dl className="grid grid-cols-2 overflow-hidden rounded-[22px] border border-line bg-white md:grid-cols-4">
          {aboutStats.map((stat) => (
            <div key={stat.label} className="reveal flex flex-col gap-1 border-line px-5 py-5 not-last:border-r max-md:[&:nth-child(2)]:border-r-0 max-md:[&:nth-child(-n+2)]:border-b md:px-7 md:py-6">
              <dd className="font-display text-3xl font-medium tracking-[-0.04em] md:text-[2.5rem]">
                <CountUp value={stat.value} />
              </dd>
              <dt className="text-[13px] text-ink-3">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
