"use client";

import { useEffect, useMemo, useState } from "react";

type EndpointState = {
  ok: boolean;
  status: number;
  data: unknown;
};

type Overview = {
  health?: EndpointState;
  cache?: EndpointState;
  messages?: EndpointState;
  chats?: EndpointState;
};

type ChatRow = {
  id?: string | number;
  question?: string;
  answer?: string;
  created_at?: string;
  createdAt?: string;
  timestamp?: string;
};

type MessageRow = {
  id?: string | number;
  name?: string;
  email?: string;
  message?: string;
  created_at?: string;
  createdAt?: string;
  timestamp?: string;
};

type Notice = {
  type: "success" | "error";
  text: string;
};

type AnalyticsSummary = {
  total_page_views: number;
  unique_ips: number;
  top_countries: { country: string; count: number }[];
  top_pages: { page: string; count: number }[];
  recent_views: {
    ip_hash: string;
    country: string;
    city: string;
    isp: string;
    page: string;
    referrer: string | null;
    user_agent: string;
    timestamp: string;
  }[];
};


export default function AdminDashboard() {
  const [overview, setOverview] = useState<Overview>({});
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [contextDraft, setContextDraft] = useState("");
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);

  const chats = useMemo(() => normalizeRows<ChatRow>(overview.chats?.data), [
    overview.chats,
  ]);
  const messages = useMemo(
    () => normalizeRows<MessageRow>(overview.messages?.data),
    [overview.messages],
  );
  const cacheData = overview.cache?.data;
  const storedContext = extractStoredContext(cacheData);
  const responseCacheCount = extractResponseCacheCount(cacheData);
  const chatAnalytics = useMemo(() => buildChatAnalytics(chats), [chats]);

  useEffect(() => {
    void refresh();
  }, []);

  useEffect(() => {
    setContextDraft(storedContext);
  }, [storedContext]);

  async function refresh() {
    setLoading(true);
    setNotice(null);

    try {
      const [overviewRes, analyticsRes] = await Promise.all([
        fetch("/api/admin/overview", { cache: "no-store" }),
        fetch("/api/admin/analytics?format=summary", { cache: "no-store" }),
      ]);

      if (overviewRes.status === 401) {
        window.location.reload();
        return;
      }
      if (!overviewRes.ok) throw new Error("Unable to load admin data.");
      setOverview(await overviewRes.json());

      if (analyticsRes.ok) {
        setAnalytics(await analyticsRes.json());
      }
    } catch (err) {
      setNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Unable to load admin data.",
      });
    } finally {
      setLoading(false);
    }
  }

  async function runAction(name: string, action: () => Promise<Response>) {
    setBusyAction(name);
    setNotice(null);

    try {
      const response = await action();
      if (response.status === 401) {
        window.location.reload();
        return;
      }
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error ?? `Request failed with ${response.status}.`);
      }
      setNotice({ type: "success", text: "Done." });
      await refresh();
    } catch (err) {
      setNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Action failed.",
      });
    } finally {
      setBusyAction(null);
    }
  }

  return (
    <section className="space-y-10">
      <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-label-caps font-bold tracking-[0.1em] text-secondary uppercase">
            Admin
          </p>
          <h1 className="mt-4 font-serif text-h2 text-primary">
            Chatbot operations
          </h1>
          <p className="mt-4 max-w-2xl text-body-md text-on-surface-variant">
            Manage the shared context, inspect local runtime health, and review
            what visitors are asking.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <IconButton
            icon="refresh"
            label={loading ? "Refreshing" : "Refresh"}
            onClick={refresh}
            disabled={loading || Boolean(busyAction)}
          />
          <IconButton
            icon="logout"
            label="Logout"
            onClick={async () => {
              await fetch("/api/admin/logout", { method: "POST" });
              window.location.reload();
            }}
          />
        </div>
      </header>

      {notice && (
        <div
          role="status"
          className={`rounded-md border px-4 py-3 text-body-md break-words ${
            notice.type === "success"
              ? "border-secondary/30 bg-secondary-container text-on-secondary-container"
              : "border-error/30 bg-error-container text-on-error-container"
          }`}
        >
          {notice.text}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Service"
          value={overview.health?.ok ? "Online" : "Check"}
          detail={`Health ${overview.health?.status ?? "pending"}`}
          icon="monitor_heart"
        />
        <MetricCard
          label="Stored context"
          value={`${storedContext.length.toLocaleString()} chars`}
          detail={storedContext ? "Shared cache loaded" : "No shared context"}
          icon="database"
        />
        <MetricCard
          label="Response cache"
          value={String(responseCacheCount ?? "Unknown")}
          detail="Cached model responses"
          icon="cached"
        />
        <MetricCard
          label="Questions"
          value={String(chats.length)}
          detail={`${messages.length} contact messages`}
          icon="question_answer"
        />
      </div>

      {analytics && (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Page views"
            value={analytics.total_page_views.toLocaleString()}
            detail={`${analytics.unique_ips.toLocaleString()} unique visitors`}
            icon="visibility"
          />
          <MetricCard
            label="Top country"
            value={analytics.top_countries[0]?.country ?? "None"}
            detail={
              analytics.top_countries[0]
                ? `${analytics.top_countries[0].count.toLocaleString()} views`
                : "No data yet"
            }
            icon="public"
          />
          <MetricCard
            label="Top page"
            value={formatPagePath(analytics.top_pages[0]?.page)}
            detail={
              analytics.top_pages[0]
                ? `${analytics.top_pages[0].count.toLocaleString()} views`
                : "No data yet"
            }
            icon="pin"
          />
          <MetricCard
            label="Countries"
            value={String(analytics.top_countries.length)}
            detail="Distinct countries seen"
            icon="travel_explore"
          />
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)]">
        <section className="rounded-lg border border-outline-variant/40 bg-surface-container-low p-5 md:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <h2 className="font-serif text-h3 text-primary">Context</h2>
              <p className="mt-2 text-body-md text-on-surface-variant">
                Sync from the current portfolio data, edit manually, or clear
                the shared context stored in SQLite.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <IconButton
                icon="sync"
                label="Update"
                disabled={busyAction !== null}
                onClick={() =>
                  runAction("sync", () =>
                    fetch("/api/admin/context/sync", { method: "POST" }),
                  )
                }
              />
              <IconButton
                icon="save"
                label="Save"
                disabled={busyAction !== null || !contextDraft.trim()}
                onClick={() =>
                  runAction("save", () =>
                    fetch("/api/admin/cache", {
                      method: "PUT",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        context: contextDraft,
                        clear_responses: true,
                      }),
                    }),
                  )
                }
              />
              <IconButton
                icon="delete"
                label="Clear"
                disabled={busyAction !== null}
                onClick={() => {
                  if (!window.confirm("Clear shared context and cached responses?")) {
                    return;
                  }

                  return runAction("clear", () =>
                    fetch("/api/admin/cache", { method: "DELETE" }),
                  );
                }}
              />
              <IconButton
                icon="delete_sweep"
                label="Responses"
                disabled={busyAction !== null}
                onClick={() => {
                  if (!window.confirm("Clear cached model responses?")) {
                    return;
                  }

                  return runAction("clear-responses", () =>
                    fetch("/api/admin/cache/responses", { method: "DELETE" }),
                  );
                }}
              />
            </div>
          </div>

          <textarea
            value={contextDraft}
            onChange={(event) => setContextDraft(event.target.value)}
            spellCheck={false}
            className="mt-6 h-[420px] w-full resize-y rounded-md border border-outline-variant/50 bg-surface px-4 py-3 font-mono text-sm leading-6 text-on-surface outline-none focus:border-primary"
            placeholder="Stored shared context will appear here."
          />
        </section>

        <section className="rounded-lg border border-outline-variant/40 bg-surface-container-low p-5 md:p-6">
          <h2 className="font-serif text-h3 text-primary">System health</h2>
          <div className="mt-5 space-y-4">
            <JsonPanel title="Health" value={overview.health?.data} />
            <JsonPanel title="Cache" value={overview.cache?.data} />
          </div>
        </section>
      </div>

      {analytics && (
        <section className="rounded-lg border border-outline-variant/40 bg-surface-container-low p-5 md:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-serif text-h3 text-primary">Visitors</h2>
              <p className="mt-2 text-body-md text-on-surface-variant">
                Recent page views with geo data resolved via IP. Sorted newest
                first.
              </p>
            </div>
          </div>

          {analytics.top_countries.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant">
                Countries:
              </span>
              {analytics.top_countries.map((c) => (
                <span
                  key={c.country}
                  className="inline-flex items-center gap-1 rounded-full border border-outline-variant/40 bg-surface px-2.5 py-0.5 text-xs text-on-surface max-w-[200px]"
                >
                  <span className="truncate">{c.country}</span>
                  <span className="shrink-0 text-on-surface-variant">({c.count})</span>
                </span>
              ))}
            </div>
          )}

          {analytics.top_pages.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant">
                Pages:
              </span>
              {analytics.top_pages.map((p) => (
                <span
                  key={p.page}
                  className="inline-flex items-center gap-1 rounded-full border border-outline-variant/40 bg-surface px-2.5 py-0.5 text-xs text-on-surface max-w-[200px]"
                >
                  <span className="truncate">{p.page}</span>
                  <span className="shrink-0 text-on-surface-variant">({p.count})</span>
                </span>
              ))}
            </div>
          )}

          <div className="mt-6 max-h-[560px] overflow-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead className="sticky top-0 z-10 bg-surface-container-low">
                <tr className="border-b border-outline-variant/50 text-label-caps font-bold uppercase tracking-[0.1em] text-on-surface-variant">
                  <th className="py-3 pr-4">Page</th>
                  <th className="py-3 pr-4">Country</th>
                  <th className="py-3 pr-4">City</th>
                  <th className="py-3 pr-4">ISP</th>
                  <th className="py-3 pr-4">Referrer</th>
                  <th className="py-3">Time</th>
                </tr>
              </thead>
              <tbody>
                {analytics.recent_views.length ? (
                  analytics.recent_views.map((view, index) => (
                    <tr
                      key={`${view.ip_hash}-${view.timestamp}-${index}`}
                      className="border-b border-outline-variant/30"
                    >
                      <td className="py-3 pr-4 font-medium text-on-surface break-words">
                        {view.page}
                      </td>
                      <td className="py-3 pr-4 text-on-surface-variant">
                        {view.country}
                      </td>
                      <td className="py-3 pr-4 text-on-surface-variant">
                        {view.city}
                      </td>
                      <td className="py-3 pr-4 max-w-[140px] truncate text-on-surface-variant">
                        {view.isp}
                      </td>
                      <td className="py-3 pr-4 max-w-[160px] truncate text-on-surface-variant">
                        {view.referrer ? formatReferrer(view.referrer) : "Direct"}
                      </td>
                      <td className="py-3 text-on-surface-variant">
                        {formatDate(view.timestamp)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="py-6 text-on-surface-variant" colSpan={6}>
                      No page views recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="rounded-lg border border-outline-variant/40 bg-surface-container-low p-5 md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-serif text-h3 text-primary">
              Question analytics
            </h2>
            <p className="mt-2 text-body-md text-on-surface-variant">
              Questions are grouped with lightweight keyword analysis for quick
              review.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <MiniStat label="Avg words" value={String(chatAnalytics.averageWords)} />
            <MiniStat label="Top topic" value={chatAnalytics.topTopic} />
            <MiniStat label="Recent" value={chatAnalytics.mostRecent} />
          </div>
        </div>

        <div className="mt-6 max-h-[560px] overflow-auto">
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead className="sticky top-0 z-10 bg-surface-container-low">
              <tr className="border-b border-outline-variant/50 text-label-caps font-bold uppercase tracking-[0.1em] text-on-surface-variant">
                <th className="py-3 pr-4">Question</th>
                <th className="py-3 pr-4">Topic</th>
                <th className="py-3 pr-4">Words</th>
                <th className="py-3 pr-4">Asked</th>
                <th className="py-3">Answer preview</th>
              </tr>
            </thead>
            <tbody>
              {chats.length ? (
                chats.map((chat, index) => (
                  <tr
                    key={String(chat.id ?? index)}
                    className="border-b border-outline-variant/30 align-top"
                  >
                    <td className="max-w-xs py-4 pr-4 text-on-surface break-words">
                      {chat.question ?? "(missing question)"}
                    </td>
                    <td className="py-4 pr-4 text-on-surface-variant">
                      {classifyQuestion(chat.question)}
                    </td>
                    <td className="py-4 pr-4 text-on-surface-variant">
                      {countWords(chat.question)}
                    </td>
                    <td className="py-4 pr-4 text-on-surface-variant">
                      {formatDate(
                        chat.created_at ?? chat.createdAt ?? chat.timestamp,
                      )}
                    </td>
                    <td className="max-w-sm py-4 text-on-surface-variant break-words">
                      {truncate(chat.answer ?? "", 140)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="py-6 text-on-surface-variant" colSpan={5}>
                    No chat history found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-lg border border-outline-variant/40 bg-surface-container-low p-5 md:p-6">
        <h2 className="font-serif text-h3 text-primary">Contact messages</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {messages.length ? (
            messages.slice(0, 8).map((message, index) => (
              <article
                key={String(message.id ?? index)}
                className="rounded-md border border-outline-variant/40 bg-surface p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-medium text-primary">
                      {message.name ?? "Unknown"}
                    </h3>
                    <p className="text-sm text-on-surface-variant">
                      {message.email ?? "No email"}
                    </p>
                  </div>
                  <span className="text-xs text-on-surface-variant">
                    {formatDate(
                      message.created_at ??
                        message.createdAt ??
                        message.timestamp,
                    )}
                  </span>
                </div>
                <p className="mt-4 text-body-md text-on-surface break-words">
                  {message.message ?? ""}
                </p>
              </article>
            ))
          ) : (
            <p className="text-body-md text-on-surface-variant">
              No contact messages found.
            </p>
          )}
        </div>
      </section>
    </section>
  );
}

function IconButton({
  icon,
  label,
  disabled,
  onClick,
}: {
  icon: string;
  label: string;
  disabled?: boolean;
  onClick: () => void | Promise<void>;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-outline-variant/50 bg-surface px-3 text-sm font-bold uppercase tracking-[0.08em] text-primary transition-colors hover:bg-secondary-container disabled:cursor-not-allowed disabled:opacity-50"
      title={label}
    >
      <span className="material-symbols-outlined text-base">{icon}</span>
      {label}
    </button>
  );
}

function MetricCard({
  label,
  value,
  detail,
  icon,
}: {
  label: string;
  value: string;
  detail: string;
  icon: string;
}) {
  return (
    <article className="rounded-lg border border-outline-variant/40 bg-surface-container-low p-5">
      <div className="flex items-center justify-between gap-4">
        <p className="text-label-caps font-bold uppercase tracking-[0.1em] text-on-surface-variant">
          {label}
        </p>
        <span className="material-symbols-outlined text-xl text-secondary">
          {icon}
        </span>
      </div>
      <p className="mt-4 text-2xl font-semibold text-primary break-words">{value}</p>
      <p className="mt-1 text-sm text-on-surface-variant">{detail}</p>
    </article>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-outline-variant/40 bg-surface px-3 py-2">
      <p className="text-xs uppercase tracking-[0.08em] text-on-surface-variant">
        {label}
      </p>
      <p className="mt-1 max-w-28 truncate font-medium text-primary">{value}</p>
    </div>
  );
}

function JsonPanel({ title, value }: { title: string; value: unknown }) {
  return (
    <details className="rounded-md border border-outline-variant/40 bg-surface p-4" open>
      <summary className="cursor-pointer text-label-caps font-bold uppercase tracking-[0.1em] text-primary">
        {title}
      </summary>
      <pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap text-xs leading-5 text-on-surface-variant">
        {JSON.stringify(value ?? null, null, 2)}
      </pre>
    </details>
  );
}

function normalizeRows<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[];
  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>;
    for (const key of ["messages", "chats", "rows", "data", "items"]) {
      if (Array.isArray(record[key])) return record[key] as T[];
    }
  }
  return [];
}

function extractStoredContext(data: unknown) {
  if (!data || typeof data !== "object") return "";
  const record = data as Record<string, unknown>;
  const value =
    record.context ?? record.shared_context ?? record.sharedContext ?? "";
  return typeof value === "string" ? value : "";
}

function extractResponseCacheCount(data: unknown) {
  if (!data || typeof data !== "object") return null;
  const record = data as Record<string, unknown>;
  const value =
    record.response_cache_count ??
    record.responseCacheCount ??
    record.cache_count ??
    record.cacheCount;
  return typeof value === "number" || typeof value === "string" ? value : null;
}

function buildChatAnalytics(chats: ChatRow[]) {
  const topics = chats.map((chat) => classifyQuestion(chat.question));
  const topTopic =
    topics
      .filter(Boolean)
      .sort(
        (a, b) =>
          topics.filter((topic) => topic === b).length -
          topics.filter((topic) => topic === a).length,
      )[0] ?? "None";

  const totalWords = chats.reduce(
    (sum, chat) => sum + countWords(chat.question),
    0,
  );

  return {
    averageWords: chats.length ? Math.round(totalWords / chats.length) : 0,
    topTopic,
    mostRecent: formatDate(
      chats[0]?.created_at ?? chats[0]?.createdAt ?? chats[0]?.timestamp,
    ),
  };
}

function classifyQuestion(question?: string) {
  const text = question?.toLowerCase() ?? "";
  if (/(contact|email|reach|hire|available)/.test(text)) return "Contact";
  if (/(project|build|github|repo|demo)/.test(text)) return "Projects";
  if (/(experience|work|job|role|company)/.test(text)) return "Experience";
  if (/(skill|tech|stack|language|framework)/.test(text)) return "Skills";
  if (/(blog|write|article|post)/.test(text)) return "Blog";
  return "General";
}

function countWords(value?: string) {
  return value?.trim().split(/\s+/).filter(Boolean).length ?? 0;
}

function formatDate(value?: string) {
  if (!value) return "Unknown";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function truncate(value: string, maxLength: number) {
  if (!value) return "";
  return value.length > maxLength ? `${value.slice(0, maxLength - 1)}...` : value;
}

function formatPagePath(page?: string) {
  if (!page) return "None";
  if (page === "/") return "Home (/)";
  return page;
}

function formatReferrer(url: string) {
  try {
    const u = new URL(url);
    return u.hostname;
  } catch {
    return url.slice(0, 60);
  }
}
