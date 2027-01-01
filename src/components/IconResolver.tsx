import React from 'react';
import {
  Award,
  Blocks,
  BookOpen,
  BrainCircuit,
  Briefcase,
  Building2,
  Code2,
  Compass,
  Cpu,
  Globe,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Layers,
  LayoutDashboard,
  Lightbulb,
  Palette,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Users,
  type LucideProps,
} from 'lucide-react';

const ICON_MAP: Record<string, React.FC<LucideProps>> = {
  Globe,
  Code2,
  BrainCircuit,
  Smartphone,
  LayoutDashboard,
  Palette,
  Blocks,
  ShoppingCart,
  TrendingUp,
  Search,
  Compass,
  Layers,
  Lightbulb,
  Cpu,
  Award,
  Sparkles,
  ShieldCheck,
  Users,
  HeartHandshake,
  BookOpen,
  Rocket,
  Building2,
  Landmark,
  Stethoscope,
  GraduationCap,
  ShoppingBag,
  Briefcase,
  RefreshCw,
};

interface IconResolverProps extends LucideProps {
  name: string;
}

export const IconResolver: React.FC<IconResolverProps> = ({ name, ...props }) => {
  const Icon = ICON_MAP[name] ?? Globe;
  return <Icon {...props} />;
};
