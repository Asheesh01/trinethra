import React, { useState, useRef } from "react";
import Header from "./components/Header";
import TranscriptInput from "./components/TranscriptInput";
import AnalysisResults from "./components/AnalysisResults";
import ErrorBanner from "./components/ErrorBanner";
import { analyzeTranscriptStream } from "./api/analyze";

export default function App() {
  const [transcript, setTranscript] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [streamTokens, setStreamTokens] = useState("");
  const cancelRef = useRef(null);

  const handleAnalyze = () => {
    if (!transcript.trim()) return;
    setLoading(true);
    setError(null);
    setAnalysis(null);
    setStreamTokens("");

    const cancel = analyzeTranscriptStream(transcript, {
      onToken: (text) => {
        setStreamTokens((prev) => prev + text);
      },
      onDone: (payload) => {
        setLoading(false);
        setStreamTokens("");
        if (payload.analysis) {
          setAnalysis(payload.analysis);
        } else {
          setError({ message: "No analysis returned", type: "parse_failed" });
        }
      },
      onError: (err) => {
        setLoading(false);
        setStreamTokens("");
        setError(err);
      },
    });

    cancelRef.current = cancel;
  };

  const handleReset = () => {
    if (cancelRef.current) cancelRef.current();
    setAnalysis(null);
    setError(null);
    setStreamTokens("");
    setLoading(false);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {error && <ErrorBanner error={error} onDismiss={() => setError(null)} />}

        <TranscriptInput
          transcript={transcript}
          onChange={setTranscript}
          onAnalyze={handleAnalyze}
          onReset={handleReset}
          loading={loading}
          hasResults={!!analysis}
          streamTokens={streamTokens}
        />

        {analysis && <AnalysisResults analysis={analysis} />}
      </main>

      <footer className="text-center py-8 text-slate-400 text-xs">
        Trinethra · Supervisor Feedback Analyzer · Powered by Ollama (llama3.2) · Local AI
      </footer>
    </div>
  );
}