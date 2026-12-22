
/// <reference types="@cloudflare/workers-types" />

interface Env {
  DB: D1Database;
  ALLOWED_ORIGIN: string;
  ADMIN_TOKEN: string;
}

const COOKIE_NAME = "portfolio_visitor";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function json(
  data: unknown,
  status = 200,
  headers = new Headers(),
): Response {
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", "no-store");

  return new Response(JSON.stringify(data), {
    status,
    headers,
  });
}

function getCorsHeaders(request: Request, env: Env): Headers {
  const headers = new Headers();
  const origin = request.headers.get("Origin");

  if (origin && origin === env.ALLOWED_ORIGIN) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Credentials", "true");
    headers.set("Vary", "Origin");
  }

  headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  headers.set(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization",
  );
  headers.set("Access-Control-Max-Age", "86400");

  return headers;
}

function getVisitorId(request: Request): string | null {
  const cookies = request.headers.get("Cookie") ?? "";

  const match = cookies.match(
    new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([0-9a-f-]{36})(?:;|$)`, "i"),
  );

  return match?.[1] ?? null;
}

async function hashVisitorId(visitorId: string): Promise<string> {
  const data = new TextEncoder().encode(visitorId);
  const digest = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function getTotalVisitors(env: Env): Promise<number> {
  const result = await env.DB
    .prepare("SELECT COUNT(*) AS total FROM visitors")
    .first<{ total: number }>();

  return result?.total ?? 0;
}

async function getTodayVisitors(env: Env): Promise<number> {
  const result = await env.DB
    .prepare(
      "SELECT COUNT(*) AS total FROM daily_visits WHERE visit_date = ?",
    )
    .bind(new Date().toISOString().slice(0, 10))
    .first<{ total: number }>();

  return result?.total ?? 0;
}

async function recordVisit(
  request: Request,
  env: Env,
  headers: Headers,
): Promise<Response> {
  const existingVisitorId = getVisitorId(request);
  const visitorId = existingVisitorId ?? crypto.randomUUID();
  const visitorHash = await hashVisitorId(visitorId);

  const now = Math.floor(Date.now() / 1000);
  const today = new Date().toISOString().slice(0, 10);

  await env.DB.batch([
    env.DB
      .prepare(
        `INSERT OR IGNORE INTO visitors
         (visitor_hash, first_seen_at)
         VALUES (?, ?)`,
      )
      .bind(visitorHash, now),

    env.DB
      .prepare(
        `INSERT OR IGNORE INTO daily_visits
         (visitor_hash, visit_date, visited_at)
         VALUES (?, ?, ?)`,
      )
      .bind(visitorHash, today, now),
  ]);

  if (!existingVisitorId) {
    const secure = new URL(request.url).protocol === "https:";

    headers.append(
      "Set-Cookie",
      `${COOKIE_NAME}=${visitorId}; Max-Age=${COOKIE_MAX_AGE}; Path=/; HttpOnly; SameSite=Lax${secure ? "; Secure" : ""}`,
    );
  }

  return json(
    {
      total: await getTotalVisitors(env),
      today: await getTodayVisitors(env),
    },
    200,
    headers,
  );
}

async function getAdminStats(
  request: Request,
  env: Env,
  headers: Headers,
): Promise<Response> {
  if (!env.ADMIN_TOKEN) {
    return json({ error: "Admin authentication is not configured" }, 503);
  }

  const authorization = request.headers.get("Authorization") ?? "";
  const suppliedToken = authorization.replace(/^Bearer\s+/i, "");

  if (suppliedToken !== env.ADMIN_TOKEN) {
    return json({ error: "Unauthorized" }, 401);
  }

  const url = new URL(request.url);
  const requestedDays = Number.parseInt(
    url.searchParams.get("days") ?? "30",
    10,
  );

  const days = Number.isFinite(requestedDays)
    ? Math.min(Math.max(requestedDays, 1), 90)
    : 30;

  const daily = await env.DB
    .prepare(
      `SELECT visit_date, COUNT(*) AS visitors
       FROM daily_visits
       WHERE visit_date >= date('now', ?)
       GROUP BY visit_date
       ORDER BY visit_date DESC`,
    )
    .bind(`-${days - 1} days`)
    .all<{ visit_date: string; visitors: number }>();

  return json({
    total: await getTotalVisitors(env),
    today: await getTodayVisitors(env),
    periodDays: days,
    daily: daily.results ?? [],
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const headers = getCorsHeaders(request, env);
    const origin = request.headers.get("Origin");

    if (origin && origin !== env.ALLOWED_ORIGIN) {
      return json({ error: "Origin not allowed" }, 403);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (url.pathname === "/api/views" && request.method === "GET") {
      return json(
        { total: await getTotalVisitors(env) },
        200,
        headers,
      );
    }

    if (url.pathname === "/api/views" && request.method === "POST") {
      return recordVisit(request, env, headers);
    }

    if (
      url.pathname === "/api/admin/stats" &&
      request.method === "GET"
    ) {
      return getAdminStats(request, env, headers);
    }

    return json({ error: "Not found" }, 404);
  },
} satisfies ExportedHandler<Env>;
