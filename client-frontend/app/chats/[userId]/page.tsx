"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Send } from "lucide-react";

// 🔹 Dummy collaborators
const dummyUsers = [
  { id: "8", username: "Riya Sharma", startupName: "FinGrow" },
  { id: "9", username: "Aarav Desai", startupName: "HealthWave" },
  { id: "10", username: "Vikram Singh", startupName: "AgriTech" },
  { id: "11", username: "Tanya Joshi", startupName: "EduPlus" },
];

const ChatPage = ({ params }: { params: { userId: string } }) => {
  const router = useRouter();
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentUser = "me"; // dummy current user
  const userInfo = dummyUsers.find((u) => u.id === params.userId);

  // Dummy conversation
  useEffect(() => {
    setMessages([
      { id: 1, sender: "me", content: "Hey 👋" },
      { id: 2, sender: "them", content: `Hi, I'm ${userInfo?.username}` },
      { id: 3, sender: "me", content: "Excited to collaborate 🚀" },
    ]);
  }, [params.userId]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle sending
  const handleSend = () => {
    if (!newMessage.trim()) return;
    const msg = { id: Date.now(), sender: "me", content: newMessage };
    setMessages((prev) => [...prev, msg]);
    setNewMessage("");
  };

  return (
    <main className="h-screen flex flex-col bg-gray-900 text-white">
      {/* Header */}
      <div className="flex items-center gap-4 p-4 border-b border-gray-700 bg-gray-800">
        <button onClick={() => router.back()} className="lg:hidden">
          <ArrowLeft className="w-6 h-6 text-gray-300" />
        </button>
        <h2 className="text-xl font-semibold">
          Chat with {userInfo?.username || "Unknown"}{" "}
          <span className="text-sm text-gray-400">
            ({userInfo?.startupName})
          </span>
        </h2>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`max-w-xs p-3 rounded-2xl ${
              msg.sender === currentUser
                ? "ml-auto bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white"
                : "mr-auto bg-gray-700 text-gray-200"
            }`}
          >
            {msg.content}
          </motion.div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex items-center gap-3 p-4 border-t border-gray-700 bg-gray-800">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 p-3 rounded-xl bg-gray-700 text-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          onClick={handleSend}
          className="p-3 bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 rounded-xl hover:opacity-90 transition"
        >
          <Send className="w-5 h-5 text-white" />
        </button>
      </div>
    </main>
  );
};

export default ChatPage;
