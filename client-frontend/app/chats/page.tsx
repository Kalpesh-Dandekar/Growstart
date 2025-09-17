"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Paperclip, Smile, ChevronDown, ChevronUp } from "lucide-react";

const API_BASE = "http://localhost:5000/api";

export default function ChatPage() {
  const searchParams = useSearchParams();
  const userIdParam = searchParams.get("userId");

  const [collaborators, setCollaborators] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [showInfo, setShowInfo] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [loadingCollabs, setLoadingCollabs] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // current user id from localStorage; support both _id and id shapes
  const currentUserRaw = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("user") || "null") : null;
  const currentUserId = currentUserRaw ? (currentUserRaw._id || currentUserRaw.id || null) : null;

  // util: safe sender id extraction
  const getSenderId = (sender: any) => {
    if (!sender) return null;
    if (typeof sender === "string") return sender;
    return sender._id ?? sender.id ?? null;
  };

  // --- fetch collaborators from collaboration/my ---
  const fetchCollaborators = async () => {
    if (!token) {
      setErrorMsg("No token found. Please login.");
      return;
    }
    try {
      setLoadingCollabs(true);
      const res = await fetch(`${API_BASE}/collaboration/my`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      // defensive
      if (!Array.isArray(data)) {
        console.warn("collaboration/my returned non-array:", data);
        setCollaborators([]);
        setErrorMsg(typeof data === "object" && data?.message ? data.message : "Unexpected collaborators response");
        return;
      }

      // Map each collaboration to the "other" user in the pair
      const collabList = data.map((c: any) => {
        // support both populated and unpopulated shapes
        const requesterId = c.requester?._id ?? c.requester;
        const receiverId = c.receiver?._id ?? c.receiver;

        const requesterObj = (typeof c.requester === "object") ? c.requester : null;
        const receiverObj = (typeof c.receiver === "object") ? c.receiver : null;

        const other = String(requesterId) === String(currentUserId) ? (receiverObj ?? { _id: receiverId }) : (requesterObj ?? { _id: requesterId });

        return {
          id: other._id ?? other._id ?? String(other),
          username: other.username ?? other.name ?? "Unknown",
          startupName: other.startupName ?? "",
          startupField: other.startupField ?? "",
          location: other.location ?? "",
          status: c.status ?? "Pending",
          lastMessage: "No messages yet",
        };
      });

      setCollaborators(collabList);
      setErrorMsg(null);

      // auto-select: param -> user -> first
      if (userIdParam) {
        const found = collabList.find((u) => String(u.id) === String(userIdParam));
        setSelectedUser(found || collabList[0] || null);
      } else {
        setSelectedUser(collabList[0] || null);
      }
    } catch (err) {
      console.error("fetchCollaborators error:", err);
      setCollaborators([]);
      setErrorMsg("Failed to fetch collaborators");
    } finally {
      setLoadingCollabs(false);
    }
  };

  // --- fetch messages between current user and uid ---
  const fetchMessages = async (uid: string) => {
    if (!uid) return setMessages([]);
    if (!token) return setMessages([]);
    try {
      setLoadingMessages(true);
      const res = await fetch(`${API_BASE}/chat/${uid}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      // Defensive: backend might return an object with message/error
      if (!Array.isArray(data)) {
        console.warn("chat/:userId returned non-array:", data);
        // If backend returned a helpful message, show it in UI as no messages
        setMessages([]);
        return;
      }
      setMessages(data);
      // update sidebar preview
      if (data.length > 0) {
        const last = data[data.length - 1];
        setCollaborators((prev) => prev.map((u) => (String(u.id) === String(uid) ? { ...u, lastMessage: last.content } : u)));
      }
    } catch (err) {
      console.error("fetchMessages error:", err);
      setMessages([]);
    } finally {
      setLoadingMessages(false);
    }
  };

  // --- send message ---
  const handleSend = async () => {
    if (!newMessage.trim() || !selectedUser) return;
    if (!token) {
      alert("Please login to send messages");
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/chat/send`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          receiverId: selectedUser.id,
          content: newMessage,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        console.warn("send message failed:", data);
        alert(data?.message || "Failed to send message");
        return;
      }

      // append message (backend returns created message)
      // normalize shape if needed
      const appended = Array.isArray(data) ? data : data;
      setMessages((prev) => [...prev, appended]);
      setNewMessage("");

      // update sidebar lastMessage
      setCollaborators((prev) => prev.map((u) => (String(u.id) === String(selectedUser.id) ? { ...u, lastMessage: appended.content } : u)));
    } catch (err) {
      console.error("handleSend error:", err);
    }
  };

  // init
  useEffect(() => {
    fetchCollaborators();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // when selected user changes, load messages
  useEffect(() => {
    if (selectedUser) fetchMessages(selectedUser.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedUser]);

  // auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ---- UI helpers ----
  const renderMessageBubble = (msg: any, idx: number) => {
    const senderId = getSenderId(msg.sender);
    const mine = String(senderId) === String(currentUserId);

    const key = msg._id ?? msg.id ?? `m-${idx}`;

    const timestamp = msg.createdAt ? new Date(msg.createdAt) : msg.createdAt ? new Date(msg.createdAt) : null;
    const timeStr = timestamp ? timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";

    return (
      <motion.div
        key={key}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`max-w-xs md:max-w-sm lg:max-w-md p-3 rounded-2xl ${mine ? "ml-auto bg-gradient-to-r from-blue-500 to-purple-500 text-white" : "mr-auto bg-gray-700 text-gray-200"}`}
      >
        <p>{msg.content}</p>
        <span className="block text-xs text-gray-300 mt-1 text-right">{timeStr}</span>
      </motion.div>
    );
  };

  return (
    <main className="h-screen flex bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="hidden md:block w-80 border-r border-gray-700 bg-gray-850 p-4 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">Chats</h2>

        {loadingCollabs && <p className="text-gray-400">Loading chats...</p>}
        {errorMsg && <p className="text-yellow-400 mb-3">{errorMsg}</p>}

        {!loadingCollabs && collaborators.length === 0 && (
          <div className="text-gray-400">
            <p>No collaborators yet.</p>
            <p className="text-sm">Go to Collaborations to add/accept collaborators.</p>
          </div>
        )}

        <ul className="space-y-2 mt-2">
          {collaborators.map((u) => (
            <motion.li
              key={u.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => {
                setSelectedUser(u);
                setShowInfo(false);
              }}
              className={`cursor-pointer px-4 py-3 rounded-xl flex items-center gap-3 transition ${selectedUser?.id === u.id ? "bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white" : "bg-gray-800 hover:bg-gray-700 text-gray-200"}`}
            >
              <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center text-white font-bold">{u.username?.[0] ?? "U"}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{u.username}</p>
                  <span className={`ml-2 text-xs ${u.status === "Accepted" || u.status === "Active" ? "text-green-400" : "text-yellow-400"}`}>{u.status === "Accepted" || u.status === "Active" ? "Active" : u.status}</span>
                </div>
                <p className="text-sm text-gray-400 truncate">{u.lastMessage}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </aside>

      {/* Chat Window */}
      <section className="flex-1 flex flex-col bg-gray-900">
        {/* Header */}
        {selectedUser ? (
          <div className="p-4 border-b border-gray-700 bg-gray-850 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center text-white font-bold">{selectedUser.username?.[0] ?? "U"}</div>
              <div>
                <h2 className="text-lg font-semibold">{selectedUser.username}</h2>
                <p className="text-sm text-gray-400">{selectedUser.startupName}</p>
              </div>
            </div>
            <button onClick={() => setShowInfo((s) => !s)} className="text-gray-300 hover:text-white transition">
              {showInfo ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
            </button>
          </div>
        ) : (
          <div className="p-6 text-gray-400 border-b border-gray-700">Select a chat on the left to start</div>
        )}

        {/* Collapsible Collaboration Info */}
        <AnimatePresence>
          {showInfo && selectedUser && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="bg-gray-800 p-4 border-b border-gray-700">
              <p><span className="font-medium">Startup:</span> {selectedUser.startupName}</p>
              <p><span className="font-medium">Field:</span> {selectedUser.startupField}</p>
              <p><span className="font-medium">Location:</span> {selectedUser.location}</p>
              <p><span className="font-medium">Status:</span> {selectedUser.status}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {loadingMessages && <p className="text-gray-400">Loading messages...</p>}

          {!loadingMessages && selectedUser && messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <p className="text-lg">No messages yet 💬</p>
              <p className="text-sm">Start the conversation with <b>{selectedUser.username}</b></p>
            </div>
          )}

          {/* Safe mapping: messages is guaranteed array here */}
          {Array.isArray(messages) && messages.map((msg: any, i: number) => renderMessageBubble(msg, i))}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        {selectedUser && (
          <div className="flex items-center gap-3 p-4 border-t border-gray-700 bg-gray-850">
            <button className="p-2 text-gray-400 hover:text-pink-400 transition"><Smile className="w-6 h-6" /></button>
            <button className="p-2 text-gray-400 hover:text-pink-400 transition"><Paperclip className="w-6 h-6" /></button>
            <input type="text" placeholder="Type a message..." className="flex-1 p-3 rounded-xl bg-gray-700 text-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSend()} />
            <button onClick={handleSend} className="p-3 bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 rounded-xl hover:opacity-90 transition"><Send className="w-5 h-5 text-white" /></button>
          </div>
        )}
      </section>
    </main>
  );
}
