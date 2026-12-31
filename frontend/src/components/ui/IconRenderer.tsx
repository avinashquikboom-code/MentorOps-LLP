import {
  Activity,
  Award,
  Building2,
  Car,
  ClipboardCheck,
  Compass,
  Cpu,
  Factory,
  FlaskConical,
  Gauge,
  Headphones,
  Leaf,
  RefreshCw,
  Settings,
  ShieldCheck,
  TrendingDown,
  Users,
  UtensilsCrossed,
  Wrench,
  Zap,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/types/site";

const ICON_MAP: Record<IconName, React.ComponentType<LucideProps>> = {
  Award,
  Users,
  Headphones,
  RefreshCw,
  ClipboardCheck,
  Compass,
  Activity,
  Wrench,
  Gauge,
  Settings,
  TrendingDown,
  Zap,
  ShieldCheck,
  Leaf,
  Factory,
  FlaskConical,
  UtensilsCrossed,
  Cpu,
  Car,
  Building2,
};

interface IconRendererProps extends LucideProps {
  name: IconName;
}

export function IconRenderer({ name, ...props }: IconRendererProps) {
  const Component = ICON_MAP[name];
  return <Component {...props} />;
}
