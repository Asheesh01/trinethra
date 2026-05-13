const API_BASE = "http://localhost:5000";

export function analyzeTranscriptStream(transcript, { onToken, onDone, onError }) {
  const controller = new AbortController();

  fetch(`${API_BASE}/api/analyze/stream`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ transcript }),
    signal: controller.signal,
  }).then(async (res) => {
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const err = new Error(data.message || "Analysis failed");
      err.type = data.error || "unknown";
      onError(err);
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const parts = buffer.split("\n\n");
      buffer = parts.pop();

      for (const part of parts) {
        const eventMatch = part.match(/^event: (\w+)/m);
        const dataMatch = part.match(/^data: (.+)/m);
        if (!eventMatch || !dataMatch) continue;

        const event = eventMatch[1];
        let payload;
        try { payload = JSON.parse(dataMatch[1]); } catch (_) { continue; }

        if (event === "token") {
          onToken(payload.text);
        } else if (event === "done") {
          onDone(payload);
        } else if (event === "error") {
          const err = new Error(payload.message || payload.error || "Stream error");
          err.type = payload.error || "unknown";
          onError(err);
        }
      }
    }
  }).catch((err) => {
    if (err.name !== "AbortError") onError(err);
  });

  return () => controller.abort();
}

export async function analyzeTranscript(transcript) {
  const res = await fetch(`${API_BASE}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ transcript }),
  });

  const data = await res.json();

  if (res.status === 503) {
    const err = new Error(data.message || "Ollama not running");
    err.type = "ollama_not_running";
    throw err;
  }

  if (res.status === 422) {
    return { rawResponse: data.rawResponse };
  }

  if (!res.ok) {
    const err = new Error(data.message || "Analysis failed");
    err.type = data.error || "unknown";
    throw err;
  }

  return data;
}