"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, X, Copy, Check, Sparkles, Loader2, Trash } from "lucide-react";

type Role = "user" | "bot";
type FeatureType = "idea-validator" | "pitch-deck" | "idea-scorer" | "go-to-market";

type ChatMessage = {
  id: string;
  role: Role;
  text: string;
  feature: FeatureType;
  ts: number;
};

const STORAGE_KEYS = {
  messages: "orbit_messages_v1",
  feature: "orbit_feature_v1",
};

const API_URL = "http://localhost:5000/api/ai/advisor";

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [feature, setFeature] = useState<FeatureType>("idea-validator");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  // 🧹 Clear conversation on new login
  useEffect(() => {
    localStorage.removeItem(STORAGE_KEYS.messages);
    localStorage.removeItem(STORAGE_KEYS.feature);
  }, []);

  // 🧠 Load saved messages & feature
  useEffect(() => {
    const savedMsgs = localStorage.getItem(STORAGE_KEYS.messages);
    if (savedMsgs) setMessages(JSON.parse(savedMsgs));
    const savedFeature = localStorage.getItem(STORAGE_KEYS.feature) as FeatureType | null;
    if (savedFeature) setFeature(savedFeature);
  }, []);

  // 💾 Save messages & feature changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.feature, feature);
  }, [feature]);

  // 👋 Welcome message on open
  useEffect(() => {
    if (open && messages.length === 0) {
      addBotMessage(
        "👋 Hi, I’m **Orbit – AI Mentor**.\nI can validate ideas, draft pitch decks, score ideas, or generate go-to-market plans.\n\nStart by telling me about your startup!"
      );
    }
  }, [open]); // eslint-disable-line

  // 📜 Auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const toggleOpen = () => setOpen((o) => !o);

  const addUserMessage = (text: string) =>
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: "user", text, feature, ts: Date.now() },
    ]);

  const addBotMessage = (text: string) =>
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: "bot", text, feature, ts: Date.now() },
    ]);

  // 🧠 Build context
  const contextForAPI = useMemo(() => {
    return messages
      .filter((m) => m.feature === feature)
      .slice(-12)
      .map((m) => `${m.role === "user" ? "User" : "AI"}: ${m.text}`)
      .join("\n");
  }, [messages, feature]);

  // 📤 Send message
  const send = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    addUserMessage(trimmed);
    setInput("");
    setLoading(true);

    try {
      const payloadPrompt =
        (contextForAPI ? `Context:\n${contextForAPI}\n\n` : "") + `New request:\n${trimmed}`;

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: feature, prompt: payloadPrompt }),
      });

      const data = await res.json();
      console.log("📩 AI Response:", data);

      if (data?.answer) {
        addBotMessage(data.answer);
      } else if (data?.error) {
        addBotMessage(`⚠️ Backend Error: ${data.error}`);
      } else {
        addBotMessage("⚠️ Couldn’t generate a response. Please try again.");
      }
    } catch (e) {
      console.error("❌ Fetch error:", e);
      addBotMessage("❌ Server issue. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const copyText = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  // 🗑️ Clear conversation manually
  const clearConversation = () => {
    setMessages([]);
    localStorage.removeItem(STORAGE_KEYS.messages);
  };

  // 🧹 Auto-clear when switching feature
  const handleFeatureChange = (newFeature: FeatureType) => {
    if (newFeature !== feature) {
      setMessages([]);
      setFeature(newFeature);
      localStorage.removeItem(STORAGE_KEYS.messages);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={toggleOpen}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-6 right-6 z-[60] rounded-full p-4 shadow-xl text-white
                   bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600
                   hover:shadow-2xl"
      >
        <Sparkles className="w-6 h-6" />
      </motion.button>

      {/* Chat Popup */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-6 z-[60] w-[360px] max-w-[92vw] h-[540px]
                       rounded-2xl overflow-hidden shadow-2xl border border-gray-200
                       bg-white text-gray-900"
          >
            {/* Header */}
            <div className="px-4 py-3 text-white flex items-center justify-between bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600">
              <div className="flex items-center gap-2">
                <div className="bg-white/20 rounded-full p-2">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold leading-none">Orbit – AI Mentor</div>
                  <div className="text-xs opacity-90">Your Startup Growth Co-pilot</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={clearConversation} title="Clear Conversation" className="hover:opacity-80">
                  <Trash className="w-5 h-5" />
                </button>
                <button onClick={toggleOpen}>
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-2 gap-2 p-2 bg-gray-50 border-b">
              {[
                { key: "idea-validator", label: "💡 Idea Validator" },
                { key: "pitch-deck", label: "📊 Pitch Deck" },
                { key: "idea-scorer", label: "📈 Idea Scorer" },
                { key: "go-to-market", label: "🚀 Go-to-Market" },
              ].map((t) => (
                <button
                  key={t.key}
                  onClick={() => handleFeatureChange(t.key as FeatureType)}
                  className={`text-sm px-3 py-1.5 rounded-lg border transition ${
                    feature === (t.key as FeatureType)
                      ? "bg-white border-gray-300 shadow-sm"
                      : "bg-gray-100 border-transparent hover:bg-gray-200"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="h-[360px] overflow-y-auto p-3 space-y-3 bg-gray-50">
              {messages.length === 0 && (
                <div className="text-center text-gray-500 text-sm mt-10">
                  👋 Start by describing your startup.  
                  Try: <span className="font-medium">“Validate my AI SaaS idea for HR.”</span>
                </div>
              )}

              {messages.map((m) => {
                const isUser = m.role === "user";
                return (
                  <div key={m.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[78%] rounded-2xl px-3 py-2 text-sm shadow ${
                        isUser
                          ? "bg-gradient-to-br from-indigo-600 to-blue-600 text-white"
                          : "bg-white border border-gray-200 text-gray-800"
                      }`}
                    >
                      <MessageText text={m.text} />
                      {!isUser && (
                        <div className="flex justify-end mt-1">
                          <button
                            onClick={() => copyText(m.id, m.text)}
                            className="text-xs flex items-center gap-1 opacity-70 hover:opacity-100"
                          >
                            {copiedId === m.id ? (
                              <>
                                <Check className="w-3.5 h-3.5" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" /> Copy
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 text-gray-700 rounded-2xl px-3 py-2 text-sm shadow flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Thinking…
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-3 bg-white border-t flex items-center gap-2">
              <input
                id="orbit-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder={
                  feature === "idea-validator"
                    ? "Describe your startup idea…"
                    : feature === "pitch-deck"
                    ? "Share details for your pitch outline…"
                    : feature === "idea-scorer"
                    ? "Ask for a score for your idea…"
                    : "Request a go-to-market plan…"
                }
                className="flex-1 rounded-xl border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={send}
                disabled={loading || !input.trim()}
                className={`rounded-xl px-3 py-2 text-white text-sm font-medium flex items-center gap-1 ${
                  loading ? "bg-gray-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"
                }`}
              >
                <Send className="w-4 h-4" />
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MessageText({ text }: { text: string }) {
  const html = useMemo(() => {
    let t = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    t = t.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    t = t.replace(/(^|\n)###?\s*(.+)/g, "$1<strong>$2</strong>");
    t = t.replace(/\n/g, "<br/>");
    return t;
  }, [text]);

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
