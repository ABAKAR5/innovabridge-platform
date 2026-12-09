import { NavIcon } from "@/components/connected/NavIcon";
import { VISIBILITY_LABELS, type ProjectVisibility } from "@/lib/project-display";

const CONFIG: Record<ProjectVisibility, { className: string; icon: string }> = {
  PRIVATE: {
    className: "bg-slate-100 text-slate-600 ring-slate-200",
    icon: "lock",
  },
  PARTNERS_ONLY: {
    className: "bg-brand-turquoise/10 text-brand-turquoise ring-brand-turquoise/20",
    icon: "handshake",
  },
  PUBLIC: {
    className: "bg-brand-yellow/15 text-[#8a6400] ring-brand-yellow/30",
    icon: "globe",
  },
};

export default function VisibilityBadge({ visibility }: { visibility: ProjectVisibility }) {
  const config = CONFIG[visibility];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 ${config.className}`}
    >
      <NavIcon name={config.icon} className="h-3 w-3" />
      {VISIBILITY_LABELS[visibility]}
    </span>
  );
}
