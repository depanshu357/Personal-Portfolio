import { isAdminAuthenticated } from "@/lib/admin-auth";
import { buildSystemPrompt } from "@/lib/chatbot-context";
import { proxyLocalAi } from "@/lib/local-ai-admin";

export const runtime = "nodejs";

export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    return await proxyLocalAi("/cache", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        context: buildSystemPrompt(),
        clear_responses: true,
      }),
    });
  } catch {
    return Response.json(
      { error: "Unable to reach the local AI service." },
      { status: 502 },
    );
  }
}
