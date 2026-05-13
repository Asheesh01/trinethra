# Trinethra — Supervisor Feedback Analyzer

A local AI tool for psychology interns and fellowship coordinators to analyze supervisor feedback transcripts and produce structured, bias-aware performance assessments — powered entirely by a locally running Ollama model.

---

## What It Does

You paste a raw supervisor interview transcript into the app, click **Analyze**, and within seconds the AI starts streaming back a structured breakdown:

- **Performance Score** (1–10) with band classification and justification
- **Evidence Extraction** — direct quotes from the transcript mapped to performance dimensions
- **KPI Mapping** — business metrics the Fellow is impacting (lead generation, quality, NPS, TAT, etc.)
- **Assessment Gaps** — dimensions the supervisor didn't mention (execution, systems building, KPI impact, change management)
- **Follow-Up Questions** — targeted questions to ask on the next supervisor call to fill blind spots
- **Bias Detection** — flags Helpfulness Bias, Presence Bias, Halo Effect, Recency Bias, 3AM Heroics, Vague Praise

Everything runs **100% locally** — no data leaves your machine.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js + Tailwind CSS |
| Backend | Node.js + Express |
| AI | Ollama (llama3.2) running locally |
| Streaming | Server-Sent Events (SSE) |

---

## Project Structure

```
trinethra/
├── README.md
├── backend/
│   ├── server.js          # Express server with SSE streaming endpoint
│   ├── package.json
│   └── package-lock.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js                        # Root component, streaming state
    │   ├── index.js                      # React entry point
    │   ├── index.css                     # Tailwind + custom design tokens
    │   ├── api/
    │   │   └── analyze.js                # SSE streaming client + fallback fetch
    │   └── components/
    │       ├── Header.jsx                # Sticky nav with Trinethra logo
    │       ├── TranscriptInput.jsx       # Textarea + live token preview
    │       ├── AnalysisResults.jsx       # Jump-nav assembler
    │       ├── ScoreCard.jsx             # Score + band + biases + progress bar
    │       ├── EvidenceList.jsx          # Filterable evidence with signal badges
    │       ├── KpiMapping.jsx            # KPI grid with personal vs system tags
    │       ├── GapsPanel.jsx             # Missing assessment dimensions
    │       ├── FollowUpQuestions.jsx     # Collapsible Q&A with clipboard copy
    │       └── ErrorBanner.jsx           # Error handling with Ollama instructions
    ├── tailwind.config.js
    └── package.json
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher
- [Ollama](https://ollama.com/) installed and running
- llama3.2 model pulled

---

## Setup & Running

### 1. Install Ollama and pull the model

```bash
ollama pull llama3.2
```

### 2. Start Ollama

```bash
ollama serve
```

### 3. Clone the repo

```bash
git clone https://github.com/Asheesh01/trinethra.git
cd trinethra
```

### 4. Start the backend

```bash
cd backend
npm install
node server.js
```

Backend runs on `http://localhost:5000`

### 5. Start the frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3000`

---

## API Reference

### `POST /api/analyze/stream`

Streams the analysis as Server-Sent Events.

**Request body:**
```json
{ "transcript": "Priya has been with us for about 6 weeks..." }
```

**Event types:**

| Event | Payload | Description |
|-------|---------|-------------|
| `token` | `{ text: "..." }` | One token from the model |
| `done` | `{ success: true, analysis: {...} }` | Final parsed JSON |
| `error` | `{ error: "...", message: "..." }` | Error with reason |

### `POST /api/analyze`

Non-streaming fallback. Returns the full analysis JSON in one response.

### `GET /api/health`

```json
{ "status": "ok", "model": "llama3.2" }
```

---

## Scoring Rubric

| Score | Label |
|-------|-------|
| 1 | Not Interested |
| 2 | Lacks Discipline |
| 3 | Motivated but Directionless |
| 4 | Careless and Inconsistent |
| 5 | Consistent Performer |
| 6 | Reliable and Productive |
| 7 | Problem Identifier |
| 8 | Problem Solver |
| 9 | Innovative and Experimental |
| 10 | Exceptional Performer |

**Bands:** `1–4` = Need Attention · `5–7` = Productivity · `8–10` = Performance

**Key distinction:** Score 6 means executing tasks others defined. Score 7 means finding problems nobody asked them to find.

**Layer 2 test:** *"If this Fellow left tomorrow, would anything they built keep running?"* YES = Layer 2 systems building (required for 7+).

---

## Important Notes

- The model runs locally so response time depends on your hardware (typically 30–90 seconds for llama3.2 on CPU)
- Streaming makes it feel faster — tokens appear within ~3 seconds of clicking Analyze
- All analysis is AI-generated and should be reviewed before use in any formal evaluation
- No data is sent to any external server — fully private and offline

---

## License

MIT
