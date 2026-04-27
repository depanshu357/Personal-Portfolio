import Anthropic from "@anthropic-ai/sdk";
import { buildSystemPrompt } from "@/lib/chatbot-context";

export const runtime = "nodejs";

// Build the system prompt once per server process — its content depends only
// on files on disk (SITE, ROLES, PROJECTS, MDX posts), so the bytes are stable
// across requests. Stable bytes = Anthropic prompt cache hits.
const SYSTEM_PROMPT = buildSystemPrompt();

type IncomingMessage = {
  role: "user" | "assistant";
  content: string;
};

const MAX_HISTORY_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 4000;

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json(
      { error: "Server is missing ANTHROPIC_API_KEY." },
      { status: 500 }
    );
  }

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

  const client = new Anthropic();

  const upstream = client.messages.stream({
    model: "claude-opus-4-7",
    max_tokens: 1024,
    // Cache the portfolio context — it's identical across every chat request,
    // so after the first call subsequent ones read from cache at ~10% cost.
    system: [
      {
        type: "text",
        text: SYSTEM_PROMPT,
        cache_control: { type: "ephemeral" },
      },
    ],
    messages,
  });

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        upstream.on("text", (delta: string) => {
          controller.enqueue(encoder.encode(delta));
        });
        await upstream.finalMessage();
        controller.close();
      } catch (err) {
        const message =
          err instanceof Anthropic.APIError
            ? `[error: ${err.status ?? "unknown"} — ${err.message}]`
            : "[error: failed to reach the model]";
        controller.enqueue(encoder.encode(`\n\n${message}`));
        controller.close();
      }
    },
    cancel() {
      upstream.abort();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}
