# Trinethra — Supervisor Feedback Analyzer

> A local AI tool for psychology interns to analyze supervisor feedback transcripts and produce structured performance assessments.

---

## What It Does

Trinethra accepts raw supervisor interview transcripts (copy-paste from a call recording or notes) and uses a locally-running LLM (Ollama + llama3.2) to produce:

- **Performance score** (1–10) with band classification
- **Bias detection** — flags halo effect, recency bias, presence bias, and more
- **Evidence extraction** — quotes categorized by dimension and signal
- **KPI mapping** — identifies which of 8 business KPIs were mentioned
- **Gap analysis** — flags what the transcript didn't cover
- **Follow-up questions** — tailored questions for the next supervisor call

---

## Architecture

```
trinethra/
├── frontend/       React + Tailwind CSS (port 3000)
│   ├── src/
│   │   ├── App.js
│   │   ├── api/analyze.js        ← HTTP client
│   │   └── components/
│   │       ├── Header.jsx
│   │       ├── TranscriptInput.jsx
│   │       ├── AnalysisResults.jsx
│   │       ├── ScoreCard.jsx
│   │       ├── EvidenceList.jsx
│   │       ├── KpiMapping.jsx
│   │       ├── GapsPanel.jsx
│   │       ├── ErrorBanner.jsx
│   │       └── FollowUpQuestions.jsx
└── backend/        Node.js + Express (port 5000)
    └── server.js   ← Ollama integration + prompt
```

**Data flow:**
```
User pastes transcript
  → React frontend
  → POST /api/analyze (Express backend)
  → POST /api/generate (Ollama, local)
  → llama3.2 returns JSON string
  → Backend parses + validates JSON
  → Frontend renders structured results
```

---

## Setup Instructions

### Prerequisites

1. **Node.js** v16+ — [https://nodejs.org](https://nodejs.org)
2. **Ollama** — [https://ollama.ai](https://ollama.ai)

### Step 1 — Install Ollama and pull the model

```bash
# Install Ollama from https://ollama.ai/download
# Then pull the model (one-time, ~2GB download):
ollama pull llama3.2

# Start Ollama (if not already running as a service):
ollama serve
```

### Step 2 — Install backend dependencies

```bash
cd trinethra/backend
npm install
```

### Step 3 — Install frontend dependencies

```bash
cd trinethra/frontend
npm install
```

### Step 4 — Start both servers

**Terminal 1 — Backend:**
```bash
cd trinethra/backend
npm start
# Server running on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd trinethra/frontend
npm start
# App opens at http://localhost:3000
```

---

## Usage

1. Open [http://localhost:3000](http://localhost:3000)
2. Paste a supervisor transcript into the text area (or click **Load Sample** to try with a demo)
3. Click **Analyze Transcript**
4. Wait 30–90 seconds for Ollama to process
5. Review the AI-generated analysis — score, evidence, KPIs, gaps, and follow-up questions

> ⚠️ All analysis is AI-generated and should be treated as a **draft for human review**, not a final verdict.

---

## Design Challenges Addressed

### 1. Structured Output Reliability
LLMs frequently add markdown fences, preamble text, or hallucinate JSON keys. This was addressed with:
- A low temperature (0.2) for deterministic output
- Explicit instruction to return ONLY JSON, no fences or preamble
- Two-phase parsing: direct `JSON.parse()` → regex extraction of `{...}` block
- Retry on parse failure with a stricter prompt
- Graceful fallback: show raw response if both attempts fail

### 2. Showing Uncertainty
Performance assessments carry inherent uncertainty. The app communicates this with:
- A `confidence` field (low/medium/high) prominently displayed
- A persistent "AI-generated draft — please review before finalizing" banner
- Separate `biasesDetected` array shown as warning badges
- Distinguishing between `personal` and `system` KPI contributions

### 3. Rubric Precision (6 vs 7 boundary)
The most common scoring error is conflating "very reliable" (Score 6) with "shows initiative" (Score 7). The prompt explicitly defines this boundary with examples and instructs the model to check for self-initiated problem-finding before awarding 7+.

### 4. Layer 1 vs Layer 2 Framework
The "Survivability Test" prompt instruction forces the model to distinguish between daily task work (Layer 1) and systems/processes that outlive the Fellow (Layer 2) — the core organizational mandate.

---

## Known Limitations & Future Improvements

| Area | Current | Improvement |
|------|---------|-------------|
| Model | llama3.2 (local) | Fine-tuned model on fellowship rubrics |
| Reliability | 2-attempt retry | Structured output via JSON schema (Ollama 0.2+) |
| History | None | Save analyses per fellow per session |
| Comparison | Single transcript | Multi-transcript trend view |
| Export | Copy questions only | PDF report generation |
| Auth | None | Role-based access (intern / supervisor / admin) |
| Bias detection | Rule-based in prompt | Dedicated bias classifier |

---

## API Reference

### `POST /api/analyze`

**Request:**
```json
{ "transcript": "She has been with us 6 weeks..." }
```

**Response (success):**
```json
{
  "success": true,
  "analysis": {
    "score": { "value": 7, "label": "Problem Identifier", ... },
    "evidence": [...],
    "kpiMapping": [...],
    "gaps": [...],
    "followUpQuestions": [...]
  }
}
```

**Error responses:**
- `503` — Ollama not running
- `422` — JSON parse failed (includes `rawResponse`)
- `400` — Transcript too short
- `500` — Unexpected error

### `GET /api/health`

Returns `{ "status": "ok", "model": "llama3.2" }`.

---

## Git Commit Structure

1. `feat: project structure setup`
2. `feat: backend Express server + Ollama connection`
3. `feat: prompt engineering (rubric, biases, KPIs, layers)`
4. `feat: frontend basic UI with Tailwind`
5. `feat: frontend results display (score, evidence, KPIs, gaps)`
6. `feat: error handling, retry logic, raw fallback + polish`
