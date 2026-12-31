export type IconName =
  | "Award"
  | "Users"
  | "Headphones"
  | "RefreshCw"
  | "ClipboardCheck"
  | "Compass"
  | "Activity"
  | "Wrench"
  | "Gauge"
  | "Settings"
  | "TrendingDown"
  | "Zap"
  | "ShieldCheck"
  | "Leaf"
  | "Factory"
  | "FlaskConical"
  | "UtensilsCrossed"
  | "Cpu"
  | "Car"
  | "Building2";

export interface StatItem {
  value: string;
  label: string;
  sublabel?: string;
  icon: IconName;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: IconName;
  highlights: string[];
  deliverables: string[];
}

export interface BenefitItem {
  title: string;
  description: string;
  icon: IconName;
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  capacity: string;
  summary: string;
  outcomes: string[];
  featured: boolean;
}
