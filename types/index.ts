export interface Signal {
  id: string;
  type: "funding" | "hiring" | "leadership" | "expansion" | "acquisition" | "tech";
  company: string;
  industry: string;
  description: string;
  date: string;
  score: number;
  location: string;
  employees?: string;
}

export interface Review {
  id: string;
  name: string;
  title: string;
  company: string;
  avatar?: string;
  rating: number;
  text: string;
  problem?: string;
  goal?: string;
  outcome?: string;
  isFeatured?: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  coverImage?: string;
  author?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSection {
  title: string;
  items: FaqItem[];
}

export interface Industry {
  name: string;
  description: string;
  signals: string[];
  icon: string;
  example: {
    company: string;
    signal: string;
    score: number;
  };
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
  size?: "large" | "small";
}
