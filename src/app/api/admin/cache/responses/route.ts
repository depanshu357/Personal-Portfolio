import { isAdminAuthenticated } from "@/lib/admin-auth";
import { proxyLocalAi } from "@/lib/local-ai-admin";

export const runtime = "nodejs";

export async function DELETE() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    return await proxyLocalAi("/cache/responses", { method: "DELETE" });
  } catch {
    return Response.json(
      { error: "Unable to reach the local AI service." },
      { status: 502 },
    );
  }
}
