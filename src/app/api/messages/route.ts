const MESSAGES_API_URL =
  process.env.MESSAGES_API_URL ?? "http://localhost:4000/messages";

type ContactMessage = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
};

export async function GET() {
  return proxyMessagesRequest();
}

export async function POST(request: Request) {
  let payload: ContactMessage;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const message = {
    name: typeof payload.name === "string" ? payload.name.trim() : "",
    email: typeof payload.email === "string" ? payload.email.trim() : "",
    message:
      typeof payload.message === "string" ? payload.message.trim() : "",
  };

  if (!message.name || !message.email || !message.message) {
    return Response.json(
      { error: "name, email, and message are required." },
      { status: 400 },
    );
  }

  return proxyMessagesRequest({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
  });
}

async function proxyMessagesRequest(init?: RequestInit) {
  try {
    const response = await fetch(MESSAGES_API_URL, {
      cache: "no-store",
      ...init,
    });

    const contentType = response.headers.get("content-type") ?? "";
    const body = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    if (typeof body === "string") {
      return new Response(body, {
        status: response.status,
        headers: { "Content-Type": contentType || "text/plain" },
      });
    }

    return Response.json(body, { status: response.status });
  } catch {
    return Response.json(
      { error: "Unable to reach the messages service." },
      { status: 502 },
    );
  }
}
