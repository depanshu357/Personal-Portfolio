"use client";

import { FormEvent, useState } from "react";

export default function AdminLogin({ configured }: { configured: boolean }) {
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!password || status === "loading") return;

    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error ?? "Unable to sign in.");
      }

      window.location.reload();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    }
  }

  return (
    <section className="mx-auto max-w-md">
      <p className="text-label-caps font-bold tracking-[0.1em] text-secondary uppercase">
        Admin
      </p>
      <h1 className="mt-4 font-serif text-h2 text-primary">Control room</h1>
      <p className="mt-4 text-body-md text-on-surface-variant">
        Sign in to manage chatbot context, inspect health, and review visitor
        questions.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-10 rounded-lg border border-outline-variant/40 bg-surface-container-low p-6 space-y-6"
      >
        {!configured && (
          <div className="rounded-md border border-error/30 bg-error-container px-4 py-3 text-body-md text-on-error-container">
            Set <code>ADMIN_PASSWORD</code> in your environment before using
            this page.
          </div>
        )}

        <div>
          <label
            htmlFor="admin-password"
            className="block text-label-caps font-bold tracking-[0.1em] text-on-surface-variant uppercase mb-3"
          >
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            disabled={!configured || status === "loading"}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full bg-transparent border-0 border-b border-primary/30 focus:border-primary focus:outline-none focus:ring-0 py-2 text-body-md text-primary disabled:opacity-60"
          />
        </div>

        {status === "error" && (
          <p className="text-body-md text-error" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={!configured || !password || status === "loading"}
          className="inline-flex min-w-40 items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-label-caps font-bold uppercase tracking-[0.1em] text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? "Checking" : "Unlock"}
          <span className="material-symbols-outlined text-base">
            {status === "loading" ? "progress_activity" : "lock_open"}
          </span>
        </button>
      </form>
    </section>
  );
}
