import React from "react";

const DIMENSION_LABELS = {
  execution: "Execution",
  systems_building: "Systems Building",
  kpi_impact: "KPI Impact",
  change_management: "Change Management",
};

const DIMENSION_DESC = {
  execution: "Daily task delivery and consistency",
  systems_building: "Creating processes that outlast the Fellow",
  kpi_impact: "Direct or indirect effect on business metrics",
  change_management: "Influencing how others work or think",
};

export default function GapsPanel({ gaps }) {
  if (!gaps?.length) return null;

  return (
    <div className="glass-card p-6 animate-slide-up" id="gaps-section">
      <p className="section-title">Assessment Gaps</p>
      <h3 className="text-base font-semibold text-slate-800 mb-1">
        Dimensions Not Covered
      </h3>
      <p className="text-xs text-slate-400 mb-5">
        These areas were not mentioned by the supervisor. They may represent blind spots or genuine absences.
      </p>

      <div className="space-y-3">
        {gaps.map((gap, i) => (
          <div
            key={i}
            className="flex items-start gap-4 p-4 rounded-xl bg-amber-50 border border-amber-200"
          >
            <div className="shrink-0 w-8 h-8 rounded-lg bg-amber-100 border border-amber-200 flex items-center justify-center">
              <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-semibold text-amber-800">
                  {DIMENSION_LABELS[gap.dimension] || gap.dimension}
                </p>
                <span className="text-xs text-amber-600">
                  · {DIMENSION_DESC[gap.dimension] || ""}
                </span>
              </div>
              <p className="text-sm text-amber-700 leading-relaxed">{gap.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}