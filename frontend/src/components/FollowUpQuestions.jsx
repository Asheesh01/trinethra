import React, { useState } from "react";

export default function FollowUpQuestions({ questions }) {
  const [expanded, setExpanded] = useState(null);

  if (!questions?.length) return null;

  return (
    <div className="glass-card p-6 animate-slide-up" id="followup-section">
      <p className="section-title">Follow-Up Questions</p>
      <h3 className="text-base font-semibold text-slate-800 mb-1">
        Questions for the Next Supervisor Call
      </h3>
      <p className="text-xs text-slate-400 mb-5">
        These are targeted to fill the gaps identified above. Click any question to see what a strong answer would reveal.
      </p>

      <ol className="space-y-3">
        {questions.map((item, i) => {
          const isOpen = expanded === i;
          return (
            <li key={i}>
              <button
                onClick={() => setExpanded(isOpen ? null : i)}
                className="w-full text-left flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 hover:border-brand-300 hover:bg-brand-50 transition-all duration-200"
              >
                <span className="shrink-0 w-7 h-7 rounded-lg bg-brand-100 border border-brand-200 flex items-center justify-center text-brand-700 text-sm font-bold mt-0.5">
                  {i + 1}
                </span>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 leading-relaxed">
                    {item.question}
                  </p>

                  {isOpen && (
                    <div className="mt-3 space-y-2 animate-fade-in">
                      <div className="flex gap-2 text-xs">
                        <span className="badge-info shrink-0">Targets</span>
                        <span className="text-slate-500">{item.targetGap}</span>
                      </div>
                      <div className="flex gap-2 text-xs">
                        <span className="badge bg-purple-50 text-purple-700 border border-purple-200 shrink-0">
                          Looking for
                        </span>
                        <span className="text-slate-500">{item.lookingFor}</span>
                      </div>
                    </div>
                  )}
                </div>

                <svg
                  className={`w-4 h-4 text-slate-400 shrink-0 mt-1 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </li>
          );
        })}
      </ol>

      <button
        onClick={() => {
          const text = questions.map((q, i) => `${i + 1}. ${q.question}`).join("\n");
          navigator.clipboard.writeText(text);
        }}
        className="mt-5 text-xs text-slate-400 hover:text-slate-600 transition-colors flex items-center gap-2"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        Copy all questions to clipboard
      </button>
    </div>
  );
}