import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2, Sparkles } from "lucide-react";

/**
 * Reusable AI chat panel UI.
 * props:
 *  - messages: [{ role: 'user'|'ai', text: string }]
 *  - onSend: (text: string) => void
 *  - isLoading: boolean
 */
export default function ChatPanel({ messages = [], onSend, isLoading = false }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, open]);

  function handleSubmit(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    onSend?.(text);
    setInput("");
  }

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close AI chat" : "Open AI chat"}
        className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-plum-600 hover:bg-plum-700 text-ivory-50 shadow-lg shadow-plum-900/30 flex items-center justify-center transition-transform hover:scale-105"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {/* Chat panel overlay */}
      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-[92vw] max-w-sm h-[70vh] max-h-[520px] flex flex-col rounded-2xl border border-plum-800/10 dark:border-ivory-100/10 bg-ivory-50 dark:bg-plum-900 shadow-2xl shadow-plum-950/20 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 bg-plum-600 text-ivory-50">
            <Sparkles size={18} className="text-brass-300" />
            <div>
              <p className="font-display font-semibold leading-tight">Style Assistant</p>
              <p className="text-xs text-ivory-100/80 leading-tight">Ask about your wardrobe</p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-3 space-y-2.5">
            {messages.length === 0 && (
              <p className="text-sm text-plum-700/70 dark:text-ivory-200/60 text-center mt-6 px-4">
                Try: "What should I wear today?" or "Do I have anything formal in my wardrobe?"
              </p>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-3.5 py-2 rounded-2xl text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-plum-600 text-ivory-50 rounded-br-sm"
                      : "bg-ivory-200 dark:bg-plum-800 text-plum-950 dark:text-ivory-100 rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="px-3.5 py-2 rounded-2xl bg-ivory-200 dark:bg-plum-800 flex items-center gap-1.5">
                  <Loader2 size={14} className="animate-spin text-plum-600 dark:text-brass-300" />
                  <span className="text-xs text-plum-700 dark:text-ivory-200/70">thinking…</span>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 p-2.5 border-t border-plum-800/10 dark:border-ivory-100/10">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your stylist…"
              className="flex-1 px-3 py-2 rounded-full text-sm bg-ivory-100 dark:bg-plum-800 text-plum-950 dark:text-ivory-100 placeholder:text-plum-700/40 dark:placeholder:text-ivory-200/40 outline-none focus:ring-2 focus:ring-brass-500"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="w-9 h-9 shrink-0 rounded-full bg-plum-600 hover:bg-plum-700 disabled:opacity-40 text-ivory-50 flex items-center justify-center transition-colors"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
