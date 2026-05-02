"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

type Message = { role: "user" | "assistant"; content: string };

type StreamChatArgs = {
  messages: Message[];
  signal?: AbortSignal;
  onToken: (token: string) => void;
};

const SUGGESTIONS = [
  "What are they working on?",
  "Tell me about their projects.",
  "What's their experience?",
  "How do I get in touch?",
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) {
      // Focus a moment after the panel mounts so the textarea is ready.
      const t = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, streaming]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(prompt: string) {
    const trimmed = prompt.trim();
    if (!trimmed || streaming) return;

    const next: Message[] = [
      ...messages,
      { role: "user", content: trimmed },
      { role: "assistant", content: "" },
    ];
    setMessages(next);
    setInput("");
    setStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      await streamChat({
        messages: next.slice(0, -1), // drop the empty assistant placeholder
        signal: controller.signal,
        onToken: (token) => {
          setMessages((prev) => appendToLastAssistantMessage(prev, token));
        },
      });
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      const message =
        err instanceof Error && err.message
          ? `Sorry — ${err.message}`
          : "Sorry — something went wrong.";
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = {
          role: "assistant",
          content: message,
        };
        return copy;
      });
    } finally {
      setStreaming(false);
      abortRef.current = null;
    }
  }

  function reset() {
    abortRef.current?.abort();
    setMessages([]);
    setInput("");
    setStreaming(false);
  }

  return (
    <>
      {/* Floating launcher */}
      <button
        type="button"
        aria-label={open ? "Close chat" : "Ask a question about this site"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-[60] flex items-center gap-2 bg-primary text-on-primary pl-4 pr-5 py-3 rounded-full shadow-[0_10px_30px_-10px_rgba(74,55,40,0.5)] hover:bg-primary-container transition-colors duration-300"
      >
        <span className="material-symbols-outlined text-base">
          {open ? "close" : "forum"}
        </span>
        <span className="text-label-caps font-bold tracking-[0.1em] uppercase">
          {open ? "Close" : "Ask me"}
        </span>
      </button>

      {/* Panel */}
      {open && (
        <div
          role="dialog"
          aria-label={`Chat about ${SITE.name}`}
          className="fixed bottom-24 right-6 z-[60] w-[min(380px,calc(100vw-3rem))] h-[min(560px,calc(100vh-8rem))] flex flex-col bg-surface-container-lowest border border-outline-variant/40 rounded-lg shadow-[0_30px_80px_-20px_rgba(74,55,40,0.45)] overflow-hidden"
        >
          {/* Header */}
          <header className="flex items-center justify-between px-5 py-4 border-b border-outline-variant/40 bg-cream">
            <div>
              <p className="text-label-caps font-bold tracking-[0.1em] text-secondary uppercase">
                Ask me
              </p>
              <p className="font-serif italic text-ink text-sm mt-0.5">
                about {SITE.name}
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="text-label-caps font-bold tracking-[0.1em] text-on-surface-variant hover:text-primary uppercase transition-colors"
              aria-label="Clear conversation"
            >
              Reset
            </button>
          </header>

          {/* Conversation */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-5 py-5 space-y-4 bg-surface"
          >
            {messages.length === 0 ? (
              <Welcome onPick={send} />
            ) : (
              messages.map((m, i) => (
                <Bubble key={i} message={m} streaming={streaming && i === messages.length - 1 && m.role === "assistant"} />
              ))
            )}
          </div>

          {/* Input */}
          <form
            className="border-t border-outline-variant/40 bg-cream px-4 py-3"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                placeholder="Type a question…"
                rows={1}
                className="flex-1 resize-none bg-transparent border-0 focus:outline-none focus:ring-0 text-body-md text-primary placeholder:text-on-surface-variant/50 max-h-32"
              />
              <button
                type="submit"
                disabled={!input.trim() || streaming}
                aria-label="Send"
                className="shrink-0 w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <span className="material-symbols-outlined text-lg">
                  {streaming ? "more_horiz" : "arrow_upward"}
                </span>
              </button>
            </div>
            <p className="mt-2 text-[10px] tracking-wider uppercase text-on-surface-variant/50">
              Powered by local AI · answers may be imperfect
            </p>
          </form>
        </div>
      )}
    </>
  );
}

async function streamChat({ messages, signal, onToken }: StreamChatArgs) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
    signal,
  });

  if (!res.ok || !res.body) {
    const errText =
      (await res.text().catch(() => "")) ||
      `Request failed: ${res.status}`;
    throw new Error(errText);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { value, done } = await reader.read();

    if (done) break;

    onToken(decoder.decode(value, { stream: true }));
  }

  const finalText = decoder.decode();
  if (finalText) onToken(finalText);
}

function appendToLastAssistantMessage(messages: Message[], token: string) {
  const copy = [...messages];
  const last = copy[copy.length - 1];
  copy[copy.length - 1] = {
    role: "assistant",
    content: last.content + token,
  };
  return copy;
}

function Welcome({ onPick }: { onPick: (q: string) => void }) {
  return (
    <div>
      <p className="font-serif italic text-body-lg text-on-surface-variant mb-5 leading-snug">
        Hi — ask me anything about {SITE.name}&apos;s work, projects, or how to
        get in touch.
      </p>
      <div className="flex flex-col gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onPick(s)}
            className="text-left text-body-md text-primary bg-surface-container-low border border-outline-variant/40 rounded-md px-4 py-2 hover:bg-surface-container hover:border-outline-variant/70 transition-colors"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function Bubble({
  message,
  streaming,
}: {
  message: Message;
  streaming: boolean;
}) {
  const isUser = message.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-md px-4 py-2.5 text-body-md whitespace-pre-wrap leading-relaxed ${
          isUser
            ? "bg-primary text-on-primary"
            : "bg-surface-container-low border border-outline-variant/40 text-on-surface"
        }`}
      >
        {message.content || (streaming ? <TypingDots /> : null)}
        {streaming && message.content && (
          <span className="inline-block w-2 h-4 ml-0.5 bg-current opacity-60 animate-pulse align-middle" />
        )}
      </div>
    </div>
  );
}

function TypingDots() {
  return (
    <span className="inline-flex gap-1 items-center py-1">
      <span className="w-1.5 h-1.5 rounded-full bg-on-surface-variant/60 animate-bounce" style={{ animationDelay: "0ms" }} />
      <span className="w-1.5 h-1.5 rounded-full bg-on-surface-variant/60 animate-bounce" style={{ animationDelay: "150ms" }} />
      <span className="w-1.5 h-1.5 rounded-full bg-on-surface-variant/60 animate-bounce" style={{ animationDelay: "300ms" }} />
    </span>
  );
}
