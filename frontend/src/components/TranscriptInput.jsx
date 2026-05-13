import React from "react";

const SAMPLE_TRANSCRIPT = `So Priya has been with us for about 6 weeks now. Very regular, always on time. She noticed our rejection rates are higher on Mondays - brought me data she compiled herself over two weeks. She also sat with the QC team to understand the root cause without being asked. On the tasks I give her, she is reliable. She got the floor supervisors to log defects differently which helps us track patterns better. I think she is ready for more responsibility.`;

export default function TranscriptInput({ transcript, onChange, onAnalyze, onReset, loading, hasResults, streamTokens }) {
  const isEmpty = !transcript.trim();
  const tokenCount = streamTokens ? streamTokens.length : 0;

  return (
    <section className="glass-card p-6 animate-fade-in" id="transcript-section">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="section-title">Supervisor Transcript</p>
          <h2 className="text-lg font-semibold text-slate-800 leading-tight">Paste the feedback interview</h2>
        </div>
        <button
          onClick={() => onChange(SAMPLE_TRANSCRIPT)}
          className="text-xs text-brand-600 hover:text-brand-500 transition-colors px-3 py-1.5 rounded-lg border border-brand-200 hover:border-brand-300 bg-brand-50 hover:bg-brand-100"
        >
          Load Sample
        </button>
      </div>

      <textarea
        id="transcript-input"
        value={transcript}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste supervisor transcript here..."
        rows={10}
        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 resize-none transition-all duration-200 font-sans leading-relaxed"
      />

      <div className="flex items-center justify-between mt-4">
        <p className="text-xs text-slate-400">
          {transcript.length > 0
            ? transcript.trim().split(/\s+/).length + " words - " + transcript.length + " characters"
            : "Minimum ~50 words recommended for accurate analysis"}
        </p>
        <div className="flex items-center gap-3">
          {(hasResults || loading) && (
            <button onClick={onReset} className="text-sm text-slate-500 hover:text-slate-700 transition-colors px-4 py-2 rounded-xl border border-slate-200 hover:border-slate-300 bg-white">
              {loading ? "Cancel" : "Clear Results"}
            </button>
          )}
          <button id="analyze-btn" onClick={onAnalyze} disabled={isEmpty || loading} className="btn-primary">
            {loading ? (<><Spinner /> Analyzing...</>) : (<>Analyze Transcript</>)}
          </button>
        </div>
      </div>

      {loading && (
        <div className="mt-4 rounded-xl border border-brand-200 overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-3 bg-brand-50 border-b border-brand-100">
            <Spinner className="text-brand-500" />
            <div className="flex-1">
              <p className="text-sm font-medium text-brand-700">
                {streamTokens ? "Generating analysis..." : "Connecting to Ollama..."}
              </p>
              {streamTokens && (
                <p className="text-xs text-brand-500 mt-0.5">{tokenCount} characters generated</p>
              )}
            </div>
            <div className="h-1.5 w-24 bg-brand-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full shimmer-bg w-full" />
            </div>
          </div>

          {streamTokens && (
            <div className="px-4 py-3 bg-white max-h-40 overflow-y-auto">
              <pre className="text-xs text-slate-500 font-mono whitespace-pre-wrap leading-relaxed">
                {streamTokens}
              </pre>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function Spinner({ className = "text-white" }) {
  return (
    <svg className={"w-4 h-4 animate-spin " + className} fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}