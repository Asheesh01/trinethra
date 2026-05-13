import React from "react";

const KPI_META = {
  lead_generation: { label: "Lead Generation", icon: "🎯", desc: "Finding new customers" },
  lead_conversion: { label: "Lead Conversion", icon: "🤝", desc: "Closing deals, new accounts" },
  upselling: { label: "Upselling", icon: "📈", desc: "Higher value from existing clients" },
  cross_selling: { label: "Cross-Selling", icon: "🔀", desc: "Additional products to clients" },
  nps: { label: "NPS", icon: "⭐", desc: "Net Promoter Score, loyalty" },
  pat: { label: "PAT", icon: "📊", desc: "Profit after tax" },
  tat: { label: "TAT", icon: "⏱", desc: "Turnaround time, speed of delivery" },
  quality: { label: "Quality", icon: "✅", desc: "Error rates, defect reduction" },
};

export default function KpiMapping({ kpiMapping }) {
  if (!kpiMapping?.length) return null;

  return (
    <div className="glass-card p-6 animate-slide-up" id="kpi-section">
      <p className="section-title">KPI Mapping</p>
      <h3 className="text-base font-semibold text-slate-800 mb-4">
        Business Metrics Referenced
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {kpiMapping.map((item, i) => {
          const meta = KPI_META[item.kpi] || { label: item.kpi, icon: "📌", desc: "" };
          return (
            <div
              key={i}
              className="glass-card-hover p-4 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{meta.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{meta.label}</p>
                    <p className="text-xs text-slate-400">{meta.desc}</p>
                  </div>
                </div>
                <span className={`badge shrink-0 ${
                  item.type === "system"
                    ? "bg-brand-50 text-brand-700 border border-brand-200"
                    : "bg-slate-100 text-slate-600 border border-slate-200"
                }`}>
                  {item.type}
                </span>
              </div>
              {item.evidence && (
                <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-2">
                  {item.evidence}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}