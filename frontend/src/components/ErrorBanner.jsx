import React from "react";

export default function ErrorBanner({ error, onDismiss }) {
  const isOllama = error?.type === "ollama_not_running";
  return (
    <div className="animate-fade-in glass-card border-red-200 bg-red-50 p-5 flex gap-4">
      <div className="shrink-0 w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
        <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        </svg>
      </div>
      <div className="flex-1">
        {isOllama ? (
          <>
            <p className="font-semibold text-red-700 text-sm">Ollama is not running</p>
            <p className="text-slate-600 text-sm mt-1">Open a terminal and run:</p>
            <code className="inline-block mt-2 px-3 py-1.5 bg-slate-800 rounded-lg text-emerald-400 text-sm font-mono">ollama serve</code>
            <p className="text-slate-500 text-xs mt-2">Then: <code className="text-slate-600 font-mono">ollama pull llama3.2</code></p>
          </>
        ) : (
          <>
            <p className="font-semibold text-red-700 text-sm">Analysis Failed</p>
            <p className="text-slate-600 text-sm mt-1">{error?.message || "An unexpected error occurred."}</p>
          </>
        )}
      </div>
      <button onClick={onDismiss} className="shrink-0 w-6 h-6 rounded-full hover:bg-red-100 flex items-center justify-center text-red-400 hover:text-red-600 transition-colors">x</button>
    </div>
  );
}