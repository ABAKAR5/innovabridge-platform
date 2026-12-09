import {
  PROJECT_STATUS_ORDER,
  PROJECT_STATUS_SHORT,
  projectStatusIndex,
  projectStatusLabel,
} from "@/lib/project-display";

export default function ProjectStatusProgress({ status }: { status: string }) {
  const current = projectStatusIndex(status);
  const percent = Math.round(((current + 1) / PROJECT_STATUS_ORDER.length) * 100);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
          Progression
        </p>
        <p className="text-xs text-slate-500">
          Étape <span className="font-bold text-brand-deep">{current + 1}</span> sur{" "}
          {PROJECT_STATUS_ORDER.length}
          <span className="mx-1.5 text-slate-300">·</span>
          <span className="font-semibold text-brand-turquoise">{projectStatusLabel(status)}</span>
        </p>
      </div>

      <div
        className="mt-2.5 flex gap-1"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label={`Progression du projet : ${projectStatusLabel(status)}`}
      >
        {PROJECT_STATUS_ORDER.map((step, index) => (
          <span
            key={step}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              index < current
                ? "bg-brand-turquoise"
                : index === current
                  ? "bg-brand-yellow"
                  : "bg-slate-200"
            }`}
          />
        ))}
      </div>

      <div className="mt-2 grid grid-cols-4 gap-x-2 gap-y-1 sm:grid-cols-8">
        {PROJECT_STATUS_ORDER.map((step, index) => (
          <span
            key={step}
            className={`text-[10px] leading-tight ${
              index === current ? "font-bold text-brand-deep" : "text-slate-400"
            }`}
          >
            {PROJECT_STATUS_SHORT[step]}
          </span>
        ))}
      </div>
    </div>
  );
}
