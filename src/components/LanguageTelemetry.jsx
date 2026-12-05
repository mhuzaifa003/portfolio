import React, { useMemo } from "react";
import { Code2, Filter, X } from "lucide-react";

const LANGUAGE_THEMES = {
  JavaScript: {
    bar: "bg-cyan-400",
    glow: "shadow-[0_0_12px_rgba(34,211,238,0.55)]",
    text: "text-cyan-300",
    border: "border-cyan-400/50",
    dot: "bg-cyan-400",
  },
  "C++": {
    bar: "bg-indigo-400",
    glow: "shadow-[0_0_12px_rgba(129,140,248,0.55)]",
    text: "text-indigo-300",
    border: "border-indigo-400/50",
    dot: "bg-indigo-400",
  },
  PHP: {
    bar: "bg-violet-400",
    glow: "shadow-[0_0_12px_rgba(167,139,250,0.55)]",
    text: "text-violet-300",
    border: "border-violet-400/50",
    dot: "bg-violet-400",
  },
  SQL: {
    bar: "bg-emerald-400",
    glow: "shadow-[0_0_12px_rgba(52,211,153,0.55)]",
    text: "text-emerald-300",
    border: "border-emerald-400/50",
    dot: "bg-emerald-400",
  },
  CSS: {
    bar: "bg-sky-400",
    glow: "shadow-[0_0_12px_rgba(56,189,248,0.55)]",
    text: "text-sky-300",
    border: "border-sky-400/50",
    dot: "bg-sky-400",
  },
  HTML: {
    bar: "bg-amber-400",
    glow: "shadow-[0_0_12px_rgba(251,191,36,0.55)]",
    text: "text-amber-300",
    border: "border-amber-400/50",
    dot: "bg-amber-400",
  },
};

const DEFAULT_THEME = {
  bar: "bg-teal-400",
  glow: "shadow-[0_0_12px_rgba(45,212,191,0.5)]",
  text: "text-teal-300",
  border: "border-teal-400/50",
  dot: "bg-teal-400",
};

export default function LanguageTelemetry({
  projects,
  selectedLanguage,
  onSelectLanguage,
}) {
  const languageStats = useMemo(() => {
    const totals = {};
    let grandTotal = 0;

    projects.forEach((project) => {
      if (!project.languages) return;

      const entries = Object.entries(project.languages);
      const projectSum = entries.reduce((acc, [, weight]) => acc + weight, 0);
      if (projectSum <= 0) return;

      entries.forEach(([lang, rawWeight]) => {
        // Normalize each project's language share to 100 points
        const normalizedShare = (rawWeight / projectSum) * 100;

        if (!totals[lang]) {
          totals[lang] = {
            name: lang,
            weightedPoints: 0,
            projectCount: 0,
            breakdown: [],
          };
        }

        totals[lang].weightedPoints += normalizedShare;
        totals[lang].projectCount += 1;
        totals[lang].breakdown.push({
          id: project.id,
          title: project.title,
          share: Math.round(normalizedShare),
        });

        grandTotal += normalizedShare;
      });
    });

    if (grandTotal === 0) return [];

    return Object.values(totals)
      .map((item) => ({
        ...item,
        globalPercentage: Number(
          ((item.weightedPoints / grandTotal) * 100).toFixed(1)
        ),
      }))
      .sort((a, b) => b.globalPercentage - a.globalPercentage);
  }, [projects]);

  if (languageStats.length === 0) return null;

  return (
    <div className="hud-chamfer border border-cyan-500/25 bg-[#0b0f19]/90 p-6 backdrop-blur-md sm:p-7">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-3 border-b border-slate-800 pb-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <Code2 className="h-4 w-4 text-cyan-400" />
          <span className="font-mono text-xs font-bold tracking-wider text-cyan-300">
            LANGUAGE_TELEMETRY // GLOBAL_WEIGHTED_DISTRIBUTION
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400">
          <span>ACROSS {projects.length} DEPLOYED MODULES</span>
          {selectedLanguage && (
            <button
              type="button"
              onClick={() => onSelectLanguage(null)}
              className="flex items-center gap-1 border border-cyan-400/50 bg-cyan-500/15 px-2 py-0.5 text-cyan-200 transition-colors hover:bg-cyan-400/25 cursor-pointer"
            >
              <span>FILTER: {selectedLanguage.toUpperCase()}</span>
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Stacked 100% Global Overview Bar */}
      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-slate-500">
          <span>AGGREGATE_CODEBASE_COMPOSITION</span>
          <span>100.0% TOTAL</span>
        </div>
        <div className="flex h-3 w-full overflow-hidden border border-slate-800 bg-slate-950 p-0.5 gap-0.5">
          {languageStats.map((lang) => {
            const theme = LANGUAGE_THEMES[lang.name] || DEFAULT_THEME;
            const isDimmed =
              selectedLanguage && selectedLanguage !== lang.name;
            return (
              <button
                key={lang.name}
                type="button"
                onClick={() =>
                  onSelectLanguage(
                    selectedLanguage === lang.name ? null : lang.name
                  )
                }
                title={`${lang.name}: ${lang.globalPercentage}% (Click to filter projects)`}
                style={{ width: `${lang.globalPercentage}%` }}
                className={`h-full transition-all duration-500 cursor-pointer ${
                  theme.bar
                } ${isDimmed ? "opacity-25" : "opacity-95 hover:opacity-100"}`}
              />
            );
          })}
        </div>
      </div>

      {/* Individual Weighted Language Progress Bars */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {languageStats.map((lang) => {
          const theme = LANGUAGE_THEMES[lang.name] || DEFAULT_THEME;
          const isSelected = selectedLanguage === lang.name;

          return (
            <div
              key={lang.name}
              onClick={() =>
                onSelectLanguage(isSelected ? null : lang.name)
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectLanguage(isSelected ? null : lang.name);
                }
              }}
              className={`group border p-4 transition-all cursor-pointer ${
                isSelected
                  ? `${theme.border} bg-cyan-950/20 shadow-[0_0_20px_rgba(34,211,238,0.12)]`
                  : "border-slate-800/90 bg-slate-950/60 hover:border-slate-700"
              }`}
            >
              {/* Language Title & Stat Readout */}
              <div className="flex items-center justify-between font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${theme.dot}`} />
                  <span className="font-bold text-white">{lang.name}</span>
                  <span className="text-[10px] text-slate-500">
                    ({lang.projectCount}{" "}
                    {lang.projectCount === 1 ? "MOD" : "MODS"})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Filter
                    className={`h-3 w-3 transition-opacity ${
                      isSelected
                        ? "text-cyan-400 opacity-100"
                        : "text-slate-500 opacity-0 group-hover:opacity-100"
                    }`}
                  />
                  <span className={`font-bold ${theme.text}`}>
                    {lang.globalPercentage}%
                  </span>
                </div>
              </div>

              {/* Segmented HUD Progress Bar */}
              <div className="relative mt-2.5 h-2.5 w-full overflow-hidden border border-slate-800 bg-[#06080d]">
                <div
                  className={`h-full transition-all duration-700 ease-out ${theme.bar} ${theme.glow}`}
                  style={{ width: `${lang.globalPercentage}%` }}
                />
                {/* HUD Tick Overlay */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(to right, transparent, transparent 11px, #06080d 11px, #06080d 13px)",
                  }}
                />
              </div>

              {/* Per-Project Weighted Contribution Pills */}
              <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[10px] text-slate-400">
                {lang.breakdown.map((entry) => (
                  <span
                    key={entry.id}
                    className="border border-slate-800/80 bg-slate-900/80 px-1.5 py-0.5"
                  >
                    {entry.id}: <span className="text-slate-200">{entry.share}%</span>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}