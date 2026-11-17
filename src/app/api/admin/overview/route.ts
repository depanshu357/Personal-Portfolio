import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getLocalAiUrl, readLocalAiResponse } from "@/lib/local-ai-admin";

export const runtime = "nodejs";

const ENDPOINTS = {
  health: "/health",
  cache: "/cache",
  messages: "/messages",
  chats: "/chats",
} as const;

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const entries = await Promise.all(
    Object.entries(ENDPOINTS).map(async ([key, endpoint]) => {
      try {
        const response = await fetch(getLocalAiUrl(endpoint), {
          cache: "no-store",
        });
        return [
          key,
          {
            ok: response.ok,
            status: response.status,
            data: await readLocalAiResponse(response),
          },
        ];
      } catch {
        return [
          key,
          {
            ok: false,
            status: 0,
            data: { error: "Unable to reach the local AI service." },
          },
        ];
      }
    }),
  );

  return Response.json(Object.fromEntries(entries));
}
