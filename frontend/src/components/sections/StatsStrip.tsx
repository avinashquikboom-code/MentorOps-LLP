import { COMPANY_STATS } from "@/data/site-content";
import { IconRenderer } from "@/components/ui/IconRenderer";

export function StatsStrip() {
  return (
    <section
      aria-label="Company Statistics"
      className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-14 sm:-mt-16"
    >
      <div className="rounded-2xl bg-white shadow-xl shadow-[#002B45]/10 border border-slate-100 overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          {COMPANY_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex items-center gap-4 px-6 py-7 sm:px-7 sm:py-8 hover:bg-[#f4f7f9]/60 transition-colors ${
                idx >= 2 ? "sm:border-t lg:border-t-0 border-slate-100" : ""
              }`}
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#002B45]/5 text-[#002B45] border border-[#00D5E5]/30">
                <IconRenderer
                  name={stat.icon}
                  className="h-6 w-6 text-[#008fa0]"
                  strokeWidth={1.8}
                />
              </div>
              <div className="min-w-0">
                <p className="text-3xl font-extrabold tracking-tight text-[#002B45] leading-none">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-slate-700 leading-snug">
                  {stat.label}
                </p>
                {stat.sublabel && (
                  <p className="text-xs text-slate-500 mt-0.5">
                    {stat.sublabel}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
