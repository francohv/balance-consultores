import {
  Receipt,
  BookOpen,
  UserRound,
  Users,
  Building2,
  LineChart,
  FileCheck2,
  Briefcase,
  Rocket,
  Home,
  Landmark,
  Store,
  Eye,
  ShieldCheck,
  LayoutGrid,
  CalendarClock,
  HeartHandshake,
  TrendingUp,
} from "lucide-react";

const ICONS = {
  Receipt,
  BookOpen,
  UserRound,
  Users,
  Building2,
  LineChart,
  FileCheck2,
  Briefcase,
  Rocket,
  Home,
  Landmark,
  Store,
  Eye,
  ShieldCheck,
  LayoutGrid,
  CalendarClock,
  HeartHandshake,
  TrendingUp,
};

export default function BCIcon({ name, className = "h-5 w-5" }) {
  const Cmp = ICONS[name] || ShieldCheck;
  return <Cmp className={className} strokeWidth={1.7} aria-hidden="true" />;
}
