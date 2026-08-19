"use client";

import { useState } from "react";
import { Bot, Send, User, Sparkles, AlertCircle } from "lucide-react";
import { fetchApi } from "@/lib/api";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  resources?: string[];
  disclaimer?: string;
}

export function SafetyAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m1",
      sender: "bot",
      text: "Hello! I am SHE-SAFE AI Assistant. Ask me about personal travel safety tips, cyber harassment reporting, or legal rights guidance.",
      resources: ["Emergency Helplines", "Legal Resource Guide"],
      disclaimer: "Information provided is for general awareness and does not replace professional legal or emergency services (911/112).",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: input,
    };
    setMessages((prev) => [...prev, userMsg]);
    const queryText = input;
    setInput("");
    setLoading(true);

    try {
      const res = await fetchApi<{ reply: string; resources: string[]; disclaimer: string }>("/ai/safety-assistant", {
        method: "POST",
        body: JSON.stringify({ message: queryText }),
      });

      const botMsg: Message = {
        id: `b-${Date.now()}`,
        sender: "bot",
        text: res.reply,
        resources: res.resources,
        disclaimer: res.disclaimer,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      // Local fallback assistant
      const botMsg: Message = {
        id: `b-${Date.now()}`,
        sender: "bot",
        text: "When traveling alone, keep live tracking active with trusted contacts, stay on well-lit main streets, and keep your phone accessible.",
        resources: ["Live Geolocation", "Safe Route Planner"],
        disclaimer: "SHE-SAFE AI Assistant guidance is for general awareness only.",
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-5 border border-purple-800/30 flex flex-col h-[500px]">
      <div className="flex items-center justify-between border-b border-purple-900/40 pb-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-purple-600 to-fuchsia-600 text-white shadow-md">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <span>SHE-SAFE AI Assistant</span>
              <Sparkles className="h-3.5 w-3.5 text-fuchsia-400" />
            </h3>
            <p className="text-[10px] text-purple-300/70">Interactive Safety & Legal Guidance AI</p>
          </div>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-2 text-xs">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-2.5 ${m.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            {m.sender === "bot" && (
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-800/50 text-fuchsia-300 flex-shrink-0 mt-0.5">
                <Bot className="h-4 w-4" />
              </div>
            )}

            <div
              className={`max-w-[80%] rounded-2xl p-3.5 border ${
                m.sender === "user"
                  ? "bg-purple-700/40 text-white border-purple-500/40 rounded-tr-none"
                  : "bg-slate-900/80 text-purple-200 border-purple-900/40 rounded-tl-none space-y-2"
              }`}
            >
              <p className="whitespace-pre-line leading-relaxed">{m.text}</p>

              {m.resources && m.resources.length > 0 && (
                <div className="border-t border-purple-800/40 pt-2 flex flex-wrap gap-1">
                  {m.resources.map((r, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-purple-950/80 text-[10px] font-semibold text-fuchsia-300 border border-purple-700/40"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              )}

              {m.disclaimer && (
                <p className="text-[9px] text-purple-400/60 pt-1 italic">{m.disclaimer}</p>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-2.5 items-center text-xs text-purple-400">
            <Bot className="h-4 w-4 animate-spin text-fuchsia-400" />
            <span>AI Assistant thinking...</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="mt-3 flex gap-2 border-t border-purple-900/40 pt-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask safety questions (e.g., 'How to handle cyber harassment?')..."
          className="flex-1 rounded-xl bg-slate-900 border border-purple-800/50 px-3.5 py-2 text-xs text-white placeholder-purple-400/50 focus:outline-none focus:border-fuchsia-500"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-2 text-xs font-bold text-white hover:opacity-90 transition-opacity"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
