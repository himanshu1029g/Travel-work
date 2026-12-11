import {
  BadgeCheck,
  Briefcase,
  Building2,
  Clock,
  Gem,
  Map,
  Phone,
  Plane,
  Receipt,
  Route,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  // services
  city: Building2,
  highway: Route,
  plane: Plane,
  clock: Clock,
  briefcase: Briefcase,
  rings: Gem,
  users: Users,
  // trust + why us
  badge: BadgeCheck,
  sparkles: Sparkles,
  receipt: Receipt,
  phone: Phone,
  shield: ShieldCheck,
  map: Map,
  zap: Zap,
};

export function IconByKey({ name, className = "size-5" }: { name: string; className?: string }) {
  const Icon = map[name] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
