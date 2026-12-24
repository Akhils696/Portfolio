"use client";

import { useState } from "react";
import { buildEmailHref, type EmailClient } from "@/lib/email-links";

type ContactFormProps = {
  email: string;
};

export function ContactForm({ email }: ContactFormProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [emailClient, setEmailClient] = useState<EmailClient>("default");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = `Portfolio inquiry from ${form.name || "a recruiter"}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`;
    const target = buildEmailHref({
      to: email,
      client: emailClient,
      subject,
      body,
    });

    if (emailClient === "default") {
      window.location.href = target;
      return;
    }

    window.open(target, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          <span>Your name</span>
          <input
            required
            value={form.name}
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
          />
        </label>
        <label>
          <span>Your email</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm((current) => ({ ...current, email: event.target.value }))
            }
          />
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea
          required
          rows={6}
          value={form.message}
          onChange={(event) =>
            setForm((current) => ({ ...current, message: event.target.value }))
          }
        />
      </label>
      <label>
        <span>Open email in</span>
        <select
          value={emailClient}
          onChange={(event) =>
            setEmailClient(event.target.value as EmailClient)
          }
        >
          <option value="default">Default mail app</option>
          <option value="gmail">Gmail</option>
          <option value="outlook">Outlook</option>
        </select>
      </label>
      <button className="pill" type="submit">
        Continue to email
      </button>
    </form>
  );
}
