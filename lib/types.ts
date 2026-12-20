export type Stat = {
  value: string;
  label: string;
};

export type CaseStudy = {
  slug: string;
  name: string;
  category: string;
  platforms: string;
  location: string;
  handle: string | null;
  summary: string;
  stats: Stat[];
  did: string[];
  cover: string;
  coverSize: number[];
  page: string;
};

export type NicheItem = {
  src: string;
  caption: string;
  size: number[];
};

export type Niche = {
  title: string;
  description: string;
  items: NicheItem[];
};

export type Service = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  imageFit: "cover" | "contain";
};

export type AdProof = {
  src: string;
  platform: string;
  caption: string;
  size: number[];
};

export type Reel = {
  id: string;
  kind: "drive" | "instagram";
  video?: string;
  poster?: string;
};
