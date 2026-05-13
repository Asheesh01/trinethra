import React, { useState } from "react";

const SIGNAL_STYLES = {
  positive: {
    badge: "badge-positive",
    icon: "↑",
    border: "border-l-emerald-400",
    bg: "hover:bg-emerald-50",
  },
  negative: {
    badge: "badge-negative",
    icon: "↓",
    border: "border-l-red-400",
    bg: "hover:bg-red-50",
  },
  neutral: {
    badge: "badge-neutral",
    icon: "→",
    border: "border-l-slate-300",
    bg: "hover:bg-slate-50",
  },
};

const DIMENSION_LABELS = {
  execution: "Execution",
  systems_building: "Systems Building",
  kpi_impact: "KPI Impact",
  change_management: "Change Management",
};

export default function EvidenceList({ evidence }) {
  const [filter, setFilter] = useState("all");

  if (!evidence?.length) return null;

  const filtered = filter === "all" ? evidence : evidence.filter((e) => e.signal === filter);

  const counts = {
    positive: evidence.filter((e) => e.signal === "positive").length,
    negative: evidence.filter((e) => e.signal === "negative").length,
    neutral: evidence.filter((e) => e.signal === "neutral").length,
  };

  return (
    <div className="glass-card p-6 animate-slide-up" id="evidence-section">
      <p className="section-title">Evidence Extraction</p>
      <h3 className="text-base font-semibold text-slate-800 mb-4">Quotes from Transcript</h3>

      <div className="flex gap-2 mb-5 flex-wrap">
        {[
          { key: "all", label: `All (${evidence.length})` },
          { key: "positive", label: `Positive (${counts.positive})` },
          { key: "negative", label: `Negative (${counts.negative})` },
          { key: "neutral", label: `Neutral (${counts.neutral})` },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-all duration-150 ${
              filter === key
                ? "bg-brand-100 border-brand-300 text-brand-700 font-medium"
                : "border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-700 bg-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((item, i) => {
          const styles = SIGNAL_STYLES[item.signal] || SIGNAL_STYLES.neutral;
          return (
            <div
              key={i}
              className={`border-l-2 ${styles.border} pl-4 py-3 pr-3 rounded-r-xl bg-white ${styles.bg} transition-colors duration-150 border border-slate-100`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <p className="text-sm text-slate-700 italic leading-relaxed flex-1">
                  "{item.quote}"
                </p>
                <span className={`${styles.badge} shrink-0`}>
                  {styles.icon} {item.signal}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-info">
                  {DIMENSION_LABELS[item.dimension] || item.dimension}
                </span>
                <span className="text-xs text-slate-500 leading-relaxed">
                  {item.interpretation}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-sm text-slate-400 text-center py-4">No {filter} evidence found.</p>
      )}
    </div>
  );
}