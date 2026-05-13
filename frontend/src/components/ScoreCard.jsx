import React from "react";

const BAND_STYLES = {
  "Need Attention": {
    bg: "bg-red-50",
    border: "border-red-200",
    text: "text-red-600",
    ring: "score-ring-attention",
    scoreColor: "text-red-600",
    scoreBg: "bg-red-50",
    dot: "bg-red-400",
  },
  Productivity: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-700",
    ring: "score-ring-productivity",
    scoreColor: "text-amber-600",
    scoreBg: "bg-amber-50",
    dot: "bg-amber-400",
  },
  Performance: {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-700",
    ring: "score-ring-performance",
    scoreColor: "text-emerald-600",
    scoreBg: "bg-emerald-50",
    dot: "bg-emerald-400",
  },
};

const SCORE_LABELS = {
  1: "Not Interested",
  2: "Lacks Discipline",
  3: "Motivated but Directionless",
  4: "Careless and Inconsistent",
  5: "Consistent Performer",
  6: "Reliable and Productive",
  7: "Problem Identifier",
  8: "Problem Solver",
  9: "Innovative and Experimental",
  10: "Exceptional Performer",
};

export default function ScoreCard({ score }) {
  const band = score?.band || "Productivity";
  const styles = BAND_STYLES[band] || BAND_STYLES["Productivity"];
  const value = score?.value || 0;

  const confidenceColors = {
    low: "bg-red-50 text-red-600 border-red-200",
    medium: "bg-amber-50 text-amber-700 border-amber-200",
    high: "bg-emerald-50 text-emerald-700 border-emerald-200",
  };
  const confStyle = confidenceColors[score?.confidence] || confidenceColors.medium;

  const progressPercent = (value / 10) * 100;

  return (
    <div className={`glass-card border ${styles.border} p-6 animate-slide-up`} id="score-card">
      <div className="mb-5 flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200">
        <svg className="w-4 h-4 text-amber-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        <p className="text-xs text-amber-700 font-medium">
          AI-generated draft - please review before finalizing
        </p>
      </div>

      <p className="section-title">Performance Score</p>

      <div className="flex items-start gap-6">
        <div className={`shrink-0 w-28 h-28 rounded-2xl ${styles.scoreBg} ${styles.ring}
                         flex flex-col items-center justify-center border ${styles.border}`}>
          <span className={`text-5xl font-black ${styles.scoreColor} leading-none`}>
            {value}
          </span>
          <span className="text-slate-400 text-xs mt-1 font-medium">/10</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={`text-xl font-bold ${styles.scoreColor}`}>
              {score?.label || SCORE_LABELS[value] || "-"}
            </span>
            <span className={`badge ${styles.bg} ${styles.text} border ${styles.border}`}>
              {band}
            </span>
            <span className={`badge border ${confStyle}`}>
              {score?.confidence || "-"} confidence
            </span>
          </div>

          <div className="mb-4">
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ease-out ${
                  band === "Need Attention"
                    ? "bg-gradient-to-r from-red-500 to-red-400"
                    : band === "Productivity"
                    ? "bg-gradient-to-r from-amber-500 to-amber-400"
                    : "bg-gradient-to-r from-emerald-500 to-emerald-400"
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>1</span>
              <span>5</span>
              <span>10</span>
            </div>
          </div>

          <div className="flex gap-3 text-xs">
            {Object.entries(BAND_STYLES).map(([bLabel, bStyle]) => (
              <div key={bLabel} className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${bStyle.dot}`} />
                <span className={band === bLabel ? "text-slate-700 font-medium" : "text-slate-400"}>
                  {bLabel}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {score?.justification && (
        <div className="mt-5 pt-5 border-t border-slate-100">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">
            Scoring Rationale
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">{score.justification}</p>
        </div>
      )}

      {score?.biasesDetected?.length > 0 && (
        <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
            <p className="text-xs font-semibold text-amber-700 uppercase tracking-widest">
              Supervisor Biases Detected
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {score.biasesDetected.map((bias, i) => (
              <span key={i} className="badge-warn">{bias}</span>
            ))}
          </div>
          <p className="text-xs text-amber-600 mt-2">
            These biases may inflate or deflate the apparent score. Review the evidence section carefully.
          </p>
        </div>
      )}
    </div>
  );
}