import React from "react";
import ScoreCard from "./ScoreCard";
import EvidenceList from "./EvidenceList";
import KpiMapping from "./KpiMapping";
import GapsPanel from "./GapsPanel";
import FollowUpQuestions from "./FollowUpQuestions";

export default function AnalysisResults({ analysis }) {
  if (!analysis) return null;
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <div className="space-y-6 animate-fade-in" id="results-section">
      <div className="glass-card px-4 py-3 flex flex-wrap gap-2 items-center">
        <span className="text-xs text-slate-400 mr-2">Jump to:</span>
        {[{id:"score-card",label:"Score"},{id:"evidence-section",label:"Evidence"},{id:"kpi-section",label:"KPIs"},{id:"gaps-section",label:"Gaps"},{id:"followup-section",label:"Follow-up Q's"}].map(({ id, label }) => (
          <button key={id} onClick={() => scrollTo(id)} className="text-xs px-3 py-1 rounded-lg border border-slate-200 text-slate-500 hover:border-brand-300 hover:text-brand-600 hover:bg-brand-50 transition-all duration-150">{label}</button>
        ))}
      </div>
      <ScoreCard score={analysis.score} />
      <EvidenceList evidence={analysis.evidence} />
      <KpiMapping kpiMapping={analysis.kpiMapping} />
      <GapsPanel gaps={analysis.gaps} />
      <FollowUpQuestions questions={analysis.followUpQuestions} />
    </div>
  );
}