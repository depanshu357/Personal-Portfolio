import {
  isAdminPasswordConfigured,
  setAdminSessionCookie,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isAdminPasswordConfigured()) {
    return Response.json(
      { error: "ADMIN_PASSWORD is not configured." },
      { status: 503 },
    );
  }

  let payload: { password?: unknown };
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const password = typeof payload.password === "string" ? payload.password : "";
  if (!verifyAdminPassword(password)) {
    return Response.json({ error: "Incorrect password." }, { status: 401 });
  }

  await setAdminSessionCookie();
  return Response.json({ ok: true });
}
