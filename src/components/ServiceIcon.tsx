import { Building2, ClipboardCheck, Columns3, Hammer, KeyRound, PenTool } from "lucide-react";
import type { Service } from "@/data/services";

const icons = {
  building: Building2,
  key: KeyRound,
  columns: Columns3,
  pen: PenTool,
  hammer: Hammer,
  clipboard: ClipboardCheck,
} as const;

export default function ServiceIcon({ name, className }: { name: Service["icon"]; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden strokeWidth={1.75} />;
}
