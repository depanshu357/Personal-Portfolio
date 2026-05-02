import { buildSystemPrompt } from "@/lib/chatbot-context";

export const runtime = "nodejs";

// Build the system prompt once per server process. Its content depends only on
// files on disk (SITE, ROLES, PROJECTS, MDX posts), so it stays stable across
// requests while still reflecting the portfolio content.
const SYSTEM_PROMPT = buildSystemPrompt();
const LOCAL_AI_CHAT_URL =
  process.env.LOCAL_AI_CHAT_URL ?? "http://127.0.0.1:4000/chat/stream";

type IncomingMessage = {
  role: "user" | "assistant";
  content: string;
};

type LocalAiStreamPayload = {
  context: string;
  message: string;
};

const MAX_HISTORY_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 4000;

export async function POST(req: Request) {
  let body: { messages?: IncomingMessage[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const incoming = Array.isArray(body.messages) ? body.messages : [];
  if (incoming.length === 0) {
    return Response.json({ error: "messages must be non-empty." }, { status: 400 });
  }

  // Trim to last N turns and clamp message size — defensive against runaway
  // client state and abusive payloads.
  const messages = incoming
    .slice(-MAX_HISTORY_MESSAGES)
    .filter(
      (m): m is IncomingMessage =>
        (m?.role === "user" || m?.role === "assistant") &&
        typeof m?.content === "string" &&
        m.content.length > 0
    )
    .map((m) => ({
      role: m.role,
      content: m.content.slice(0, MAX_MESSAGE_LENGTH),
    }));

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return Response.json(
      { error: "Last message must be from the user." },
      { status: 400 }
    );
  }

  let upstream: Response;
  try {
    upstream = await fetch(LOCAL_AI_CHAT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildLocalAiStreamPayload(messages)),
      signal: req.signal,
    });
  } catch {
    return Response.json(
      { error: "Failed to reach the local AI service." },
      { status: 502 }
    );
  }

  if (!upstream.ok) {
    const detail = await upstream.text().catch(() => "");
    return Response.json(
      {
        error: detail
          ? `Local AI service returned ${upstream.status}: ${detail}`
          : `Local AI service returned ${upstream.status}.`,
      },
      { status: 502 }
    );
  }

  if (!upstream.body) {
    return Response.json(
      { error: "Local AI service returned an empty stream." },
      { status: 502 }
    );
  }

  return new Response(upstream.body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}

function buildLocalAiStreamPayload(
  messages: IncomingMessage[]
): LocalAiStreamPayload {
  const latest = messages[messages.length - 1];
  const history = messages
    .slice(0, -1)
    .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
    .join("\n\n");

  const context = `${SYSTEM_PROMPT}

# Conversation so far

${history || "(no previous messages)"}

Use the portfolio context and conversation history above to answer the user's latest message.`;

  return {
    context,
    message: latest.content,
  };
}
