export type LocalAiEndpoint =
  | "/health"
  | "/cache"
  | "/cache/responses"
  | "/messages"
  | "/chats";

export function getLocalAiUrl(endpoint: LocalAiEndpoint) {
  const configured =
    process.env.LOCAL_AI_BASE_URL ??
    process.env.LOCAL_AI_CHAT_URL ??
    "http://127.0.0.1:4000/chat/stream";

  const url = new URL(configured);
  return new URL(endpoint, `${url.protocol}//${url.host}`).toString();
}

export async function readLocalAiResponse(response: Response) {
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();
  if (!text.trim()) return null;

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export async function proxyLocalAi(
  endpoint: LocalAiEndpoint,
  init?: RequestInit,
) {
  const response = await fetch(getLocalAiUrl(endpoint), {
    cache: "no-store",
    ...init,
  });
  const body = await readLocalAiResponse(response);

  return Response.json(body, { status: response.status });
}
