import { isAdminAuthenticated } from "@/lib/admin-auth";
import { proxyLocalAi } from "@/lib/local-ai-admin";

export const runtime = "nodejs";

export async function GET() {
  if (!(await isAdminAuthenticated())) return unauthorized();

  try {
    return await proxyLocalAi("/cache");
  } catch {
    return serviceUnavailable();
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) return unauthorized();

  let payload: { context?: unknown; clear_responses?: unknown };
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const context = typeof payload.context === "string" ? payload.context : "";
  if (!context.trim()) {
    return Response.json({ error: "context is required." }, { status: 400 });
  }

  try {
    return await proxyLocalAi("/cache", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        context,
        clear_responses: payload.clear_responses !== false,
      }),
    });
  } catch {
    return serviceUnavailable();
  }
}

export async function DELETE() {
  if (!(await isAdminAuthenticated())) return unauthorized();

  try {
    return await proxyLocalAi("/cache", { method: "DELETE" });
  } catch {
    return serviceUnavailable();
  }
}

function unauthorized() {
  return Response.json({ error: "Unauthorized." }, { status: 401 });
}

function serviceUnavailable() {
  return Response.json(
    { error: "Unable to reach the local AI service." },
    { status: 502 },
  );
}
