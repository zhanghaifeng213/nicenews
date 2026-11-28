"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setSent(true);
  }

  if (sent) {
    return <p>Thanks for writing to Nice News. This form stays on this page and is not sent to the newsroom.</p>;
  }

  return (
    <form className="nn-form-grid" onSubmit={onSubmit}>
      <label className="nn-field">
        First
        <input name="first" required />
      </label>
      <label className="nn-field">
        Last
        <input name="last" required />
      </label>
      <label className="nn-field nn-field-wide">
        Email
        <input name="email" type="email" required />
      </label>
      <label className="nn-field nn-field-wide">
        Message
        <textarea name="message" rows={6} />
      </label>
      <button className="nn-contact-submit" type="submit">
        Submit
      </button>
    </form>
  );
}
