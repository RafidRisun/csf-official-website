import {
  Glasses,
  Eye,
  ClipboardList,
  Sparkles,
  Stethoscope,
  Accessibility,
  Ear,
  Scan,
  UserCheck,
  Activity,
  GraduationCap,
  UserCog,
  MessageSquare,
  Award,
  Users,
  HeartPulse,
  Building2,
  PhoneCall,
  Apple,
  Briefcase,
  Network,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Glasses,
  Eye,
  ClipboardList,
  Sparkles,
  Stethoscope,
  Accessibility,
  Ear,
  Scan,
  UserCheck,
  Activity,
  GraduationCap,
  UserCog,
  MessageSquare,
  Award,
  Users,
  HeartPulse,
  Building2,
  PhoneCall,
  Apple,
  Briefcase,
  Network,
};

export default function ImpactIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name] || HeartPulse;
  return <Icon className={className} aria-hidden="true" />;
}
