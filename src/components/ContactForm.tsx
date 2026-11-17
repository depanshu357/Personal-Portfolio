"use client";

import { FormEvent, useEffect, useState } from "react";

const MESSAGES_ENDPOINT = "/api/messages";

type SubmitState = "idle" | "sending" | "sent" | "error";

type Toast = {
  type: "success" | "error";
  message: string;
};

export default function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    if (!toast) return;

    const timeout = window.setTimeout(() => {
      setToast(null);
    }, 3600);

    return () => window.clearTimeout(timeout);
  }, [toast]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setSubmitState("error");
      const message = "Please fill out all fields before sending.";
      setErrorMessage(message);
      setToast({ type: "error", message });
      return;
    }

    setSubmitState("sending");
    setErrorMessage("");
    setToast(null);

    try {
      const [response] = await Promise.all([
        fetch(MESSAGES_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }),
        delay(500),
      ]);

      if (!response.ok) {
        const message =
          (await response.text().catch(() => "")) ||
          `Request failed with status ${response.status}.`;
        throw new Error(message);
      }

      form.reset();
      setSubmitState("sent");
      setToast({ type: "success", message: "Your message has been sent." });
    } catch (error) {
      setSubmitState("error");
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong while sending your message.";
      setErrorMessage(message);
      setToast({ type: "error", message });
    }
  }

  const isSending = submitState === "sending";

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-8 md:p-10 space-y-8"
      >
        <FormField
          name="name"
          label="Name"
          type="text"
          placeholder="Your name"
          required
        />
        <FormField
          name="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          required
        />
        <FormTextArea
          name="message"
          label="Message"
          placeholder="What's on your mind?"
          required
        />
        <div className="pt-2 space-y-4">
          <button
            type="submit"
            disabled={isSending}
            className="inline-flex min-w-44 items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-md text-label-caps font-bold tracking-[0.1em] uppercase hover:bg-primary-container disabled:opacity-70 disabled:cursor-not-allowed transition-colors duration-300"
          >
            {isSending ? "Sending" : "Send Message"}
            <span
              className={`material-symbols-outlined text-base ${
                isSending ? "animate-spin" : ""
              }`}
            >
              {isSending ? "progress_activity" : "send"}
            </span>
          </button>

          {submitState === "error" && (
            <p className="text-body-md text-primary" role="alert">
              {errorMessage}
            </p>
          )}
        </div>
      </form>

      {toast && <ToastNotice toast={toast} onClose={() => setToast(null)} />}
    </>
  );
}

function delay(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function ToastNotice({
  toast,
  onClose,
}: {
  toast: Toast;
  onClose: () => void;
}) {
  const isSuccess = toast.type === "success";

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-6 top-6 z-[70] w-[min(360px,calc(100vw-3rem))] animate-[toast-in_250ms_ease-out] rounded-lg border border-outline-variant/40 bg-surface-container-lowest px-4 py-3 shadow-[0_20px_60px_-20px_rgba(74,55,40,0.45)]"
    >
      <div className="flex items-start gap-3">
        <span
          className={`material-symbols-outlined mt-0.5 text-lg ${
            isSuccess ? "text-secondary" : "text-primary"
          }`}
        >
          {isSuccess ? "check_circle" : "error"}
        </span>
        <p className="flex-1 text-body-md text-on-surface">{toast.message}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="text-on-surface-variant hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined text-lg">close</span>
        </button>
      </div>
    </div>
  );
}

type FieldProps = {
  name: string;
  label: string;
  type: "text" | "email";
  placeholder: string;
  required?: boolean;
};

function FormField({ name, label, type, placeholder, required }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-label-caps font-bold tracking-[0.1em] text-on-surface-variant uppercase mb-3"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full bg-transparent border-0 border-b border-primary/30 focus:border-primary focus:outline-none focus:ring-0 py-2 text-body-md text-primary placeholder:text-on-surface-variant/40 transition-colors"
      />
    </div>
  );
}

type AreaProps = {
  name: string;
  label: string;
  placeholder: string;
  required?: boolean;
};

function FormTextArea({ name, label, placeholder, required }: AreaProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-label-caps font-bold tracking-[0.1em] text-on-surface-variant uppercase mb-3"
      >
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={6}
        placeholder={placeholder}
        required={required}
        className="w-full bg-transparent border-0 border-b border-primary/30 focus:border-primary focus:outline-none focus:ring-0 py-2 text-body-md text-primary placeholder:text-on-surface-variant/40 transition-colors resize-none"
      />
    </div>
  );
}
