"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

type Message = { role: "user" | "assistant"; content: string };

type StreamChatArgs = {
  messages: Message[];
  signal?: AbortSignal;
  onToken: (token: string) => void;
};

const SUGGESTIONS = [
  "What am I working on?",
  "Tell me about your projects.",
  "What's your experience?",
  "How do I get in touch?",
];

const LOADING_MESSAGES = [
  "Thinking",
  "Collecting information",
  "Checking portfolio context",
  "Writing a concise answer",
  "Reviewing project details",
  "Scanning experience notes",
  "Connecting the dots",
  "Finding the most relevant bits",
  "Sorting through highlights",
  "Checking technical background",
  "Looking at recent work",
  "Preparing a helpful summary",
  "Reading between the portfolio lines",
  "Finding the best example",
  "Keeping it short and useful",
  "Matching your question to the context",
  "Gathering career details",
  "Polishing the response",
  "Checking contact details",
  "Pulling together the answer",
  "Reviewing skills and projects",
  "Almost ready",
  "Making sure this is accurate",
  "Turning notes into an answer",
];

const CHAT_ERROR_MESSAGE =
  "Sorry, the chat assistant is unavailable right now. Please try again in a moment.";
const HTTPS_URL_PATTERN = /(https:\/\/[^\s]+)/g;
const TRAILING_URL_PUNCTUATION_PATTERN = /[),.!?:;]+$/;

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Other components (e.g. the hero) open the chat via this event.
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("open-chat", onOpen);
    return () => window.removeEventListener("open-chat", onOpen);
  }, []);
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

  useEffect(() => {
    if (!streaming) {
      setLoadingMessageIndex(0);
      return;
    }

    const timer = window.setInterval(() => {
      setLoadingMessageIndex((index) => (index + 1) % LOADING_MESSAGES.length);
    }, 1800);

    return () => window.clearInterval(timer);
  }, [streaming]);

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
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = {
          role: "assistant",
          content:
            err instanceof Error && err.message ? err.message : CHAT_ERROR_MESSAGE,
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
        aria-label={open ? "Close chat" : "Ask my doppelgänger about this site"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-[60] flex items-center gap-2 bg-primary text-on-primary pl-4 pr-5 py-3 rounded-full shadow-[0_10px_30px_-10px_rgba(74,55,40,0.5)] hover:bg-primary-container transition-colors duration-300"
      >
        <span className="material-symbols-outlined text-base">
          {open ? "close" : "forum"}
        </span>
        <span className="text-label-caps font-bold tracking-[0.1em] uppercase">
          {open ? "Close" : "Ask my doppelgänger"}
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
                My doppelgänger
              </p>
              <p className="font-serif italic text-ink text-sm mt-0.5">
                answers about {SITE.name}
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
                <Bubble
                  key={i}
                  message={m}
                  streaming={
                    streaming &&
                    i === messages.length - 1 &&
                    m.role === "assistant"
                  }
                  loadingMessage={LOADING_MESSAGES[loadingMessageIndex]}
                />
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
            <p className="mt-2 flex items-center gap-1.5 text-[10px] tracking-wider uppercase text-on-surface-variant/50">
              Powered by{" "}
              <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 font-bold text-primary">
                Local AI
              </span>
              <span aria-hidden="true">·</span>
              answers may be imperfect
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
    const errMessage = await readErrorMessage(res);
    throw new Error(errMessage);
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

async function readErrorMessage(res: Response) {
  const fallback = CHAT_ERROR_MESSAGE;

  try {
    const data = (await res.clone().json()) as { error?: unknown };
    if (typeof data.error === "string" && data.error.trim()) {
      return data.error;
    }
  } catch {
    // Fall back to plain text below for non-JSON responses.
  }

  const text = await res.text().catch(() => "");
  return text.trim() || fallback;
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

function renderLinkedText(text: string) {
  const parts: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(HTTPS_URL_PATTERN)) {
    const rawUrl = match[0];
    const trailingPunctuation = rawUrl.match(TRAILING_URL_PUNCTUATION_PATTERN)?.[0] ?? "";
    const url = trailingPunctuation
      ? rawUrl.slice(0, -trailingPunctuation.length)
      : rawUrl;
    const index = match.index ?? 0;

    if (index > lastIndex) {
      parts.push(text.slice(lastIndex, index));
    }

    parts.push(
      <a
        key={`${url}-${index}`}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium underline underline-offset-2 break-all hover:opacity-80"
      >
        {url}
      </a>
    );

    if (trailingPunctuation) {
      parts.push(trailingPunctuation);
    }

    lastIndex = index + rawUrl.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}

function Welcome({ onPick }: { onPick: (q: string) => void }) {
  return (
    <div>
      <p className="font-serif italic text-body-lg text-on-surface-variant mb-5 leading-snug">
        Hi — I&apos;m {SITE.name}&apos;s digital doppelgänger. Ask me anything
        about their work, projects, or how to get in touch.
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
  loadingMessage,
}: {
  message: Message;
  streaming: boolean;
  loadingMessage: string;
}) {
  const isUser = message.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`min-w-0 max-w-[85%] overflow-hidden rounded-md px-4 py-2.5 text-body-md whitespace-pre-wrap break-words [overflow-wrap:anywhere] leading-relaxed ${
          isUser
            ? "bg-primary text-on-primary"
            : "bg-surface-container-low border border-outline-variant/40 text-on-surface"
        }`}
      >
        {message.content
          ? renderLinkedText(message.content)
          : streaming
            ? <TypingDots label={loadingMessage} />
            : null}
        {streaming && message.content && (
          <span className="inline-block w-2 h-4 ml-0.5 bg-current opacity-60 animate-pulse align-middle" />
        )}
      </div>
    </div>
  );
}

function TypingDots({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 py-1 text-on-surface-variant">
      <span>{label}</span>
      <span className="inline-flex gap-1 items-center" aria-hidden="true">
        <span
          className="w-1.5 h-1.5 rounded-full bg-on-surface-variant/60 animate-bounce"
          style={{ animationDelay: "0ms" }}
        />
        <span
          className="w-1.5 h-1.5 rounded-full bg-on-surface-variant/60 animate-bounce"
          style={{ animationDelay: "150ms" }}
        />
        <span
          className="w-1.5 h-1.5 rounded-full bg-on-surface-variant/60 animate-bounce"
          style={{ animationDelay: "300ms" }}
        />
      </span>
    </span>
  );
}