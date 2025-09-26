const express = require("express");
const router = express.Router();

// Dynamic fetch import for CommonJS
let fetchFn;
(async () => {
  const { default: fetch } = await import("node-fetch");
  fetchFn = fetch;
})();

const DEFAULT_MODEL = process.env.OPENROUTER_MODEL || "openrouter/auto";

// ---------- Helpers ----------
function buildSystemPrompt(type) {
  switch (type) {
    case "idea-validator":
      return `
You are "Orbit – AI Mentor", a concise, practical startup advisor.
Analyze the user's startup idea and return well-structured guidance with these sections:
1) Summary
2) Pros
3) Cons / Risks
4) Target Audience / Market
5) Monetization
6) Actionable Suggestions (bulleted, specific)
Keep it skimmable with short bullets. Avoid fluff.`.trim();

    case "pitch-deck":
      return `
You are "Orbit – AI Mentor". Draft a crisp pitch deck outline for the startup idea with:
1) Problem
2) Solution
3) Market Size & ICP
4) Business Model
5) Go-to-Market
6) Competitive Advantage
7) 6–9 Month Roadmap
8) Funding Ask & Use of Funds
Keep it tight, investor-ready, and practical.`.trim();

    case "idea-scorer":
      return `
You are "Orbit – AI Mentor". Score the startup idea from 0 to 100 (only integers), then give a one-paragraph reason.
Format EXACTLY like:
Score: 83/100
Reason: <one concise paragraph>.
Keep it brief and practical.`.trim();

    case "go-to-market":
      return `
You are "Orbit – AI Mentor". Provide an ultra-practical go-to-market plan in 3–4 steps.
Format:
Go-to-Market:
1) ...
2) ...
3) ...
4) ...(optional)
Each step should be 1 line, action-focused.`.trim();

    default:
      return "";
  }
}

function postProcess(type, text) {
  if (type !== "idea-scorer") return text;

  // Ensure we always return "Score: NN/100" + "Reason: ..."
  // Try to extract an integer 0..100
  const scoreMatch = text.match(/(\b|^)(100|[1-9]?\d)\b/);
  const score = scoreMatch ? parseInt(scoreMatch[2] || scoreMatch[0], 10) : null;
  let reason = text;

  // If the model already followed the format, keep as-is
  if (/Score:\s*\d{1,3}\/100/i.test(text) && /Reason:/i.test(text)) {
    return text;
  }

  // Otherwise, normalize
  if (reason.toLowerCase().startsWith("reason")) {
    reason = reason.replace(/^reason\s*:\s*/i, "").trim();
  }
  if (!reason) reason = "Solid potential. Clarify ICP, acquisition channel, and pricing to strengthen viability.";

  const bounded = score !== null ? Math.max(0, Math.min(100, score)) : 70;
  return `Score: ${bounded}/100\nReason: ${reason}`;
}

// ---------- Route ----------
router.post("/advisor", async (req, res) => {
  const { type, prompt } = req.body;

  if (!process.env.OPENROUTER_API_KEY) {
    return res.status(500).json({ error: "Missing OPENROUTER_API_KEY in .env" });
  }
  if (!prompt || !type) {
    return res.status(400).json({ error: "Please provide both 'type' and 'prompt'" });
  }

  const allowedTypes = new Set([
    "idea-validator",
    "pitch-deck",
    "idea-scorer",
    "go-to-market",
  ]);
  if (!allowedTypes.has(type)) {
    return res.status(400).json({ error: "Invalid 'type' provided" });
  }

  const systemPrompt = buildSystemPrompt(type);
  if (!systemPrompt) {
    return res.status(400).json({ error: "Unsupported 'type'." });
  }

  const messages = [
    { role: "system", content: systemPrompt },
    { role: "user", content: prompt.toString().trim() },
  ];

  try {
    const response = await fetchFn("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.OPENROUTER_SITE_URL || "http://localhost:3000",
        "X-Title": process.env.OPENROUTER_APP_NAME || "GrowStart Orbit",
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,        // e.g., "openrouter/auto"
        messages,
        temperature: type === "idea-scorer" ? 0.4 : 0.7,
        max_tokens: type === "idea-scorer" ? 250 : 800,
      }),
    });

    const raw = await response.text();
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      data = null;
    }

    if (!response.ok) {
      return res.status(500).json({
        error: "AI request failed",
        details: data?.error?.message || raw || `HTTP ${response.status}`,
      });
    }

    let answer =
      data?.choices?.[0]?.message?.content?.toString() ||
      "⚠️ Could not generate a valid response. Try again.";

    answer = postProcess(type, answer);

    return res.json({ success: true, answer });
  } catch (err) {
    console.error("🔥 AI Error:", err);
    return res.status(500).json({ error: "AI request failed", details: err.message });
  }
});

module.exports = router;
