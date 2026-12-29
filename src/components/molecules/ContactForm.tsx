"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm({
  labels,
}: {
  labels: {
    name: string; email: string; message: string; send: string;
    sent: string; error: string;
  };
}) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const inputClass =
    "w-full rounded-xl border border-white/20 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-primary";
  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"), email: form.get("email"), message: form.get("message"),
        }),
      });
      if (!response.ok) throw new Error("failed");
      setState("sent");
      formElement.reset();
    } catch {
      setState("error");
    }
  }
  return (
    <form onSubmit={onSubmit} className="grid w-full max-w-xl gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="name" required placeholder={labels.name} aria-label={labels.name} className={inputClass} />
        <input name="email" type="email" required placeholder={labels.email} aria-label={labels.email} className={inputClass} />
      </div>
      <textarea name="message" required rows={3} placeholder={labels.message} aria-label={labels.message} className={inputClass} />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit" disabled={state === "sending"}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-ink disabled:opacity-60"
        >
          <Send className="size-4" aria-hidden="true" /> {labels.send}
        </button>
        {state === "sent" && <p role="status" className="text-sm text-white/80">{labels.sent}</p>}
        {state === "error" && <p role="alert" className="text-sm text-red-300">{labels.error}</p>}
      </div>
    </form>
  );
}
