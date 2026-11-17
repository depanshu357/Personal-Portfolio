import { isAdminAuthenticated } from "@/lib/admin-auth";

export const runtime = "nodejs";

const ANALYTICS_API_URL =
  process.env.ANALYTICS_API_URL ?? "http://127.0.0.1:4000/analytics";

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format");
  const limit = searchParams.get("limit") ?? "100";
  const offset = searchParams.get("offset") ?? "0";

  let url: string;
  if (format === "summary") {
    url = `${ANALYTICS_API_URL}?format=summary`;
  } else {
    url = `${ANALYTICS_API_URL}?limit=${limit}&offset=${offset}`;
  }

  try {
    const response = await fetch(url, { cache: "no-store" });

    const contentType = response.headers.get("content-type") ?? "";
    const body = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    return Response.json(body, { status: response.status });
  } catch {
    return Response.json(
      { error: "Unable to reach the analytics service." },
      { status: 502 },
    );
  }
}
