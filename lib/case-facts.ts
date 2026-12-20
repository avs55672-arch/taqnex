import type { CaseStudy, Stat } from "./types";

export type CaseFact = Stat & { kind: "metric" | "context" };

export function caseFacts(study: CaseStudy, count: number): CaseFact[] {
  const facts: CaseFact[] = study.stats.map((stat) => ({ ...stat, kind: "metric" }));
  const context: CaseFact[] = [
    { value: study.platforms, label: study.platforms.includes("+") ? "Platforms" : "Platform", kind: "context" },
    { value: study.location, label: "Market", kind: "context" },
  ];

  context.forEach((fact) => {
    if (facts.length < count && fact.value) {
      facts.push(fact);
    }
  });

  return facts.slice(0, count);
}
