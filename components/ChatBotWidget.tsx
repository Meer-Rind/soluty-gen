"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

type Message = {
  id: number;
  from: "user" | "bot";
  text: string;
};

export default function ChatBotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      from: "bot",
      text: "Hi! I’m your SolutyGen assistant. Ask me anything about AI agents, pricing, or use cases. 🚀",
    },
  ]);
  const [isThinking, setIsThinking] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const el = containerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: Message = {
      id: Date.now(),
      from: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsThinking(true);

    // Fake bot response – replace with real API call later
    setTimeout(() => {
      const botMsg: Message = {
        id: Date.now() + 1,
        from: "bot",
        text:
          "Thanks for your question! A real AI agent would answer this with live knowledge. " +
          "Right now this is a demo reply – you can hook this up to your backend or OpenAI API.",
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsThinking(false);
    }, 1200);
  };

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="
          fixed bottom-6 right-6 z-40
          flex items-center gap-2
          rounded-full
          bg-gradient-to-r from-blue-600 to-cyan-500
          text-white shadow-lg hover:shadow-2xl
          px-4 py-2
          text-sm font-semibold
        "
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
          <MessageCircle className="h-5 w-5" />
        </div>
        <span className="hidden sm:inline">Chat with an AI bot</span>
      </button>

      {/* Chat window */}
      {isOpen && (
        <div
          className="
            fixed bottom-20 right-4 sm:right-6 z-40
            w-[320px] sm:w-[360px]
            rounded-2xl border border-slate-200
            bg-white shadow-2xl
            flex flex-col
            overflow-hidden
          "
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-gradient-to-r from-blue-50 to-cyan-50">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  SolutyGen Assistant
                </p>
                <p className="text-[10px] text-slate-500">
                  Online · typically replies in seconds
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={containerRef}
            className="flex-1 px-3 py-3 space-y-2 overflow-y-auto bg-slate-50/60"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${
                  m.from === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {m.from === "bot" && (
                  <div className="mr-2 mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white">
                    <Bot className="h-3 w-3" />
                  </div>
                )}

                <div
                  className={`
                    max-w-[80%] rounded-2xl px-3 py-2 text-xs leading-relaxed
                    ${
                      m.from === "user"
                        ? "bg-blue-600 text-white rounded-br-sm"
                        : "bg-white text-slate-800 border border-slate-200 rounded-bl-sm"
                    }
                  `}
                >
                  {m.text}
                </div>

                {m.from === "user" && (
                  <div className="ml-2 mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-slate-700">
                    <User className="h-3 w-3" />
                  </div>
                )}
              </div>
            ))}

            {isThinking && (
              <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-2">
                <div className="h-6 w-6 flex items-center justify-center rounded-full bg-blue-500 text-white">
                  <Bot className="h-3 w-3" />
                </div>
                <div className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-[typingDot_1.2s_infinite]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-[typingDot_1.2s_infinite_0.15s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-[typingDot_1.2s_infinite_0.3s]" />
                </div>
                <span>Thinking…</span>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-slate-200 bg-white px-3 py-2"
          >
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about AI agents..."
                className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md disabled:opacity-40"
                disabled={!input.trim() || isThinking}
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
