"use client";

import { useState, type FormEvent } from "react";

type FormStatus = { kind: "success" | "error"; message: string } | null;

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus(null);
    setPending(true);

    try {
      const formData = new FormData(form);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          company: formData.get("company"),
        }),
      });
      const result: { message?: string } = await response.json();

      if (!response.ok) {
        setStatus({
          kind: "error",
          message: result.message ?? "Your message could not be sent. Please try again.",
        });
        return;
      }

      form.reset();
      setStatus({ kind: "success", message: result.message ?? "Your message was sent." });
    } catch {
      setStatus({
        kind: "error",
        message: "We could not reach the server. Please try again or use the contact details below.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      {status && (
        <p
          className={`notice is-visible${status.kind === "error" ? " error" : ""}`}
          role={status.kind === "error" ? "alert" : "status"}
          aria-live={status.kind === "error" ? "assertive" : "polite"}
        >
          {status.message}
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            maxLength={100}
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            maxLength={254}
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={6} required minLength={10} maxLength={2000} />
        </div>
        <div className="hp" aria-hidden="true">
          <label htmlFor="company">Leave this field empty</label>
          <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <button type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
        </button>
      </form>
    </>
  );
}
