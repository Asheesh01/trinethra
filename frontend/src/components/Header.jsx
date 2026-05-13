import React from "react";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-md shadow-brand-200">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
              <ellipse cx="5.5" cy="12" rx="3" ry="2" fill="white" opacity="0.7" />
              <circle cx="5.5" cy="12" r="1" fill="white" />
              <ellipse cx="18.5" cy="12" rx="3" ry="2" fill="white" opacity="0.7" />
              <circle cx="18.5" cy="12" r="1" fill="white" />
              <ellipse cx="12" cy="12" rx="4" ry="3" fill="white" />
              <circle cx="12" cy="12" r="1.5" fill="#6271f1" />
              <circle cx="12.5" cy="11.5" r="0.4" fill="white" />
            </svg>
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-800 tracking-tight leading-none">Trinethra</h1>
            <p className="text-xs text-slate-400 leading-none mt-0.5">Supervisor Feedback Analyzer</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-soft"></span>
          Local - llama3.2
        </div>
      </div>
    </header>
  );
}