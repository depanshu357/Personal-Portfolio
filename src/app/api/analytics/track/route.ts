import { createHash } from "crypto";
import { readFile, writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import { headers } from "next/headers";
import path from "path";

export const runtime = "nodejs";

const TRACK_API_URL =
  process.env.ANALYTICS_TRACK_URL ?? "http://127.0.0.1:4000/analytics/track";

// --- Geo cache (moved from analytics-store.ts) ---

const DATA_DIR = path.join(process.cwd(), "data", "analytics");
const GEO_CACHE_FILE = path.join(DATA_DIR, "geo-cache.json");

type GeoInfo = {
  country: string;
  countryCode: string;
  region: string;
  regionName: string;
  city: string;
  lat: number;
  lon: number;
  isp: string;
  timezone: string;
};

type GeoCacheEntry = {
  geo: GeoInfo;
  fetchedAt: number;
};

const memGeoCache = new Map<string, GeoCacheEntry>();

async function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true });
  }
}

function hashIP(ip: string): string {
  return createHash("sha256").update(ip).digest("hex").slice(0, 16);
}

async function loadGeoCache(): Promise<Record<string, GeoCacheEntry>> {
  try {
    const raw = await readFile(GEO_CACHE_FILE, "utf-8");
    const cache = JSON.parse(raw) as Record<string, GeoCacheEntry>;
    for (const [ip, entry] of Object.entries(cache)) {
      if (!memGeoCache.has(ip)) {
        memGeoCache.set(ip, entry);
      }
    }
    return cache;
  } catch {
    return {};
  }
}

async function saveGeoCache(diskCache: Record<string, GeoCacheEntry>) {
  try {
    await ensureDataDir();
    await writeFile(GEO_CACHE_FILE, JSON.stringify(diskCache), "utf-8");
  } catch {
    // Best-effort, not critical
  }
}

async function lookupGeo(ip: string): Promise<GeoInfo | null> {
  // Skip lookup for local/private IPs
  if (
    ip === "unknown" ||
    ip === "127.0.0.1" ||
    ip === "::1" ||
    ip.startsWith("192.168.") ||
    ip.startsWith("10.") ||
    ip.startsWith("172.16.") ||
    ip.startsWith("fc00:") ||
    ip.startsWith("fd") ||
    ip === "::ffff:127.0.0.1"
  ) {
    return null;
  }

  // Check in-memory cache first
  const memEntry = memGeoCache.get(ip);
  if (memEntry) return memEntry.geo;

  // Check disk cache
  const diskCache = await loadGeoCache();
  const diskEntry = diskCache[ip];
  if (diskEntry) {
    memGeoCache.set(ip, diskEntry);
    return diskEntry.geo;
  }

  // Query ip-api.com (free, no API key needed, 45 req/min)
  try {
    const response = await fetch(
      `http://ip-api.com/json/${ip}?fields=status,message,country,countryCode,region,regionName,city,lat,lon,isp,timezone`,
    );
    if (!response.ok) return null;

    const data = await response.json();
    if (data.status !== "success") return null;

    const geo: GeoInfo = {
      country: data.country ?? "Unknown",
      countryCode: data.countryCode ?? "??",
      region: data.regionName ?? data.region ?? "Unknown",
      regionName: data.regionName ?? data.region ?? "Unknown",
      city: data.city ?? "Unknown",
      lat: data.lat ?? 0,
      lon: data.lon ?? 0,
      isp: data.isp ?? "Unknown",
      timezone: data.timezone ?? "Unknown",
    };

    // Cache in memory and on disk
    const entry: GeoCacheEntry = { geo, fetchedAt: Date.now() };
    memGeoCache.set(ip, entry);
    diskCache[ip] = entry;
    await saveGeoCache(diskCache);

    return geo;
  } catch {
    return null;
  }
}

// Initialize disk cache on first import
loadGeoCache();

// --- Route handler ---

export async function POST(request: Request) {
  try {
    const headersList = await headers();

    // Extract real IP — check forwarded headers first (for reverse proxy setups)
    const ip =
      headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      headersList.get("x-real-ip") ??
      "unknown";

    const userAgent = headersList.get("user-agent") ?? "unknown";

    let body: { page?: string; referrer?: string | null };
    try {
      body = await request.json();
    } catch {
      body = {};
    }

    const page = body.page ?? "/";
    const referrer = body.referrer ?? null;

    // Skip API routes and admin pages from tracking
    if (page.startsWith("/api/") || page.startsWith("/admin")) {
      return Response.json({ ok: true, skipped: true });
    }

    // Resolve geo data
    const geo = await lookupGeo(ip);

    const payload = {
      ip_hash: hashIP(ip),
      country: geo?.country ?? "Unknown",
      country_code: geo?.countryCode ?? "??",
      city: geo?.city ?? "Unknown",
      region: geo?.regionName ?? "Unknown",
      lat: geo?.lat ?? 0,
      lon: geo?.lon ?? 0,
      isp: geo?.isp ?? "Unknown",
      page,
      referrer,
      user_agent: userAgent,
      timestamp: new Date().toISOString(),
    };

    // POST to the Python backend
    const response = await fetch(TRACK_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Analytics track error: backend returned", response.status);
      return Response.json(
        { ok: false, error: "Backend error" },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Analytics track error:", err);
    return Response.json(
      { ok: false, error: "Internal error" },
      { status: 500 },
    );
  }
}
