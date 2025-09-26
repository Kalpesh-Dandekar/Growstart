"use client";
import { useState } from "react";

export default function AIAdvisorPage() {
  const [type, setType] = useState("idea-validator");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleSubmit = async () => {
    if (!prompt) {
      alert("Please enter your startup idea or details.");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const res = await fetch("http://localhost:5000/api/ai/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, prompt }),
      });

      const data = await res.json();
      if (data.success) {
        setResult(data.answer);
      } else {
        setResult("⚠️ Something went wrong: " + (data.error || "Unknown error"));
      }
    } catch (err) {
      setResult("❌ Failed to connect to AI server.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <h1 className="text-3xl font-bold mb-6">🤖 AI Startup Advisor</h1>

      <div className="w-full max-w-3xl bg-white shadow-md rounded-lg p-6 space-y-6">
        {/* Feature Selection */}
        <div>
          <label className="block text-lg font-semibold mb-2">Choose Feature:</label>
          <select
            className="w-full p-3 border rounded-md"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="idea-validator">💡 Startup Idea Validator</option>
            <option value="pitch-deck">📊 Pitch Deck Outline Generator</option>
            <option value="gtm-plan">🚀 Go-To-Market Strategy</option>
          </select>
        </div>

        {/* Idea Input */}
        <div>
          <label className="block text-lg font-semibold mb-2">Describe your startup or product:</label>
          <textarea
            className="w-full p-3 border rounded-md min-h-[120px]"
            placeholder="e.g., I want to build a platform that connects startups with freelance developers..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
        </div>

        {/* Generate Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`w-full py-3 rounded-md text-white text-lg font-semibold transition ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "⚙️ Generating..." : "🚀 Generate Advice"}
        </button>

        {/* Result Box */}
        {result && (
          <div className="mt-6 bg-gray-100 p-4 rounded-lg border">
            <h2 className="text-xl font-semibold mb-2">🧠 AI Response:</h2>
            <pre className="whitespace-pre-wrap text-gray-800">{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
