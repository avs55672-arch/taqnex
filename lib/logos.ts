export type ClientLogo = {
  src: string;
  width: number;
  height: number;
  tone: "light" | "dark";
};

export const clientLogos: Record<string, ClientLogo> = {
  "appaswamy-real-estates": { src: "/logos/appaswamy-real-estates.webp", width: 212, height: 53, tone: "light" },
  "beauty-icon-by-mn": { src: "/logos/beauty-icon-by-mn.webp", width: 480, height: 105, tone: "light" },
  "melbas-restaurant": { src: "/logos/melbas-restaurant.webp", width: 136, height: 120, tone: "light" },
  "barcode-jackets": { src: "/logos/barcode-jackets.webp", width: 353, height: 120, tone: "light" },
  "the-health-healer": { src: "/logos/the-health-healer.webp", width: 480, height: 61, tone: "light" },
  "eventica-travels": { src: "/logos/eventica-travels.webp", width: 193, height: 120, tone: "light" },
  "xcel-sports-and-fitness": { src: "/logos/xcel-sports-and-fitness.webp", width: 208, height: 120, tone: "dark" },
  eventions: { src: "/logos/eventions.webp", width: 478, height: 120, tone: "light" },
  "hamzas-production": { src: "/logos/hamzas-production.webp", width: 244, height: 36, tone: "light" },
  "beaconhouse-pechs-campus": { src: "/logos/beaconhouse-pechs-campus.webp", width: 193, height: 64, tone: "light" },
  "ricotta-restaurant-and-cafe": { src: "/logos/ricotta-restaurant-and-cafe.webp", width: 417, height: 120, tone: "dark" },
  decivantiq: { src: "/logos/decivantiq.webp", width: 480, height: 98, tone: "light" },
  "curation-ai": { src: "/logos/curation-ai.webp", width: 177, height: 120, tone: "light" },
  "crest-and-claw": { src: "/logos/crest-and-claw.webp", width: 118, height: 120, tone: "light" },
};
