const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
const PORT = 5000;
const OLLAMA_URL = "http://127.0.0.1:11434/api/generate";
const MODEL = "llama3.2";

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json({ limit: "10mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", model: MODEL });
});

function buildPrompt(transcript) {
  return `Analyze this supervisor transcript. Output ONLY JSON. No markdown, no explanation.

SCORING (1-10): 1=Not Interested 2=Lacks Discipline 3=Motivated but Directionless 4=Careless and Inconsistent 5=Consistent Performer 6=Reliable and Productive 7=Problem Identifier 8=Problem Solver 9=Innovative and Experimental 10=Exceptional Performer

BAND: 1-4=Need Attention 5-7=Productivity 8-10=Performance
Score 6=executing assigned tasks. Score 7=finding problems nobody asked them to find.
Layer 2=building systems others use after they leave. Survivability test: would anything they built keep running if they left?

KPIs (include only if mentioned): lead_generation lead_conversion upselling cross_selling nps pat tat quality
type=personal (did it) or system (built something that produces it automatically).

Dimensions: execution systems_building kpi_impact change_management
Biases: Helpfulness Bias Presence Bias Halo Effect Recency Bias 3AM Heroics Vague Praise
Confidence: low=feelings only medium=behaviors described high=behaviors+measurable outcome

Return ONLY this JSON (all string fields non-empty, evidence quotes from transcript):
{"score":{"value":0,"label":"","band":"","justification":"","confidence":"","biasesDetected":[]},"evidence":[{"quote":"","signal":"positive|negative|neutral","dimension":"","interpretation":""}],"kpiMapping":[{"kpi":"","evidence":"","type":""}],"gaps":[{"dimension":"","detail":""}],"followUpQuestions":[{"question":"","targetGap":"","lookingFor":""}]}

TRANSCRIPT:
${transcript}`;
}

function extractJSON(raw) {
  try { return JSON.parse(raw.trim()); } catch (_) {}
  const m = raw.match(/\{[\s\S]*\}/);
  if (m) { try { return JSON.parse(m[0]); } catch (_) {} }
  throw new Error("Could not extract valid JSON from model response");
}

app.post("/api/analyze/stream", async (req, res) => {
  const { transcript } = req.body;
  if (!transcript || transcript.trim().length < 10) {
    return res.status(400).json({ error: "Transcript is too short or missing." });
  }

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  const send = (event, data) => {
    res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  };

  const prompt = buildPrompt(transcript.trim());
  let accumulated = "";

  try {
    const ollamaRes = await axios.post(
      OLLAMA_URL,
      { model: MODEL, stream: true, prompt, options: { temperature: 0.1, num_predict: 900 } },
      { responseType: "stream", timeout: 300000 }
    );

    ollamaRes.data.on("data", (chunk) => {
      const lines = chunk.toString().split("\n").filter(Boolean);
      for (const line of lines) {
        try {
          const parsed = JSON.parse(line);
          if (parsed.response) {
            accumulated += parsed.response;
            send("token", { text: parsed.response });
          }
        } catch (_) {}
      }
    });

    ollamaRes.data.on("end", () => {
      try {
        const analysis = extractJSON(accumulated);
        send("done", { success: true, analysis });
      } catch (e) {
        send("error", { error: "JSON parse failed", rawResponse: accumulated });
      }
      res.end();
    });

    ollamaRes.data.on("error", (err) => {
      send("error", { error: err.message });
      res.end();
    });
  } catch (err) {
    if (err.code === "ECONNREFUSED" || err.code === "ENOTFOUND") {
      send("error", { error: "ollama_not_running", message: "Cannot connect to Ollama. Run: ollama serve" });
    } else {
      send("error", { error: "analysis_failed", message: err.message });
    }
    res.end();
  }
});

app.post("/api/analyze", async (req, res) => {
  const { transcript } = req.body;
  if (!transcript || transcript.trim().length < 10) {
    return res.status(400).json({ error: "Transcript is too short or missing." });
  }

  const prompt = buildPrompt(transcript.trim());
  let rawResponse = "";

  try {
    const ollamaRes = await axios.post(
      OLLAMA_URL,
      { model: MODEL, stream: false, prompt, options: { temperature: 0.1, num_predict: 900 } },
      { timeout: 300000 }
    );

    rawResponse = ollamaRes.data.response || "";

    let parsed;
    try {
      parsed = extractJSON(rawResponse);
    } catch (_) {
      return res.status(422).json({ error: "JSON parse failed", rawResponse });
    }

    return res.json({ success: true, analysis: parsed });
  } catch (err) {
    if (err.code === "ECONNREFUSED" || err.code === "ENOTFOUND") {
      return res.status(503).json({ error: "ollama_not_running", message: "Cannot connect to Ollama. Run: ollama serve" });
    }
    return res.status(500).json({ error: "analysis_failed", message: err.message, rawResponse });
  }
});

app.listen(PORT, () => {
  console.log("Trinethra backend running on http://localhost:" + PORT);
  console.log("Model: " + MODEL + " | Endpoint: " + OLLAMA_URL);
});