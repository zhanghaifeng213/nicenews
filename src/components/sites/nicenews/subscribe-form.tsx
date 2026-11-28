"use client";

import { useState, type FormEvent } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setError(true);
      return;
    }
    setError(false);
    setSubscribed(true);
  }

  return (
    <section className="nn-form" aria-label="Sign up">
      <div className="nn-form-panel" hidden={subscribed}>
        <form className="nn-form-row" onSubmit={onSubmit} noValidate>
          <label className="sr-only" htmlFor="nn-subscribe-email">
            Email address
          </label>
          <input
            id="nn-subscribe-email"
            className={error ? "nn-input input-error" : "nn-input"}
            type="email"
            name="email"
            placeholder="Email Address"
            autoComplete="email"
            required
            value={email}
            aria-invalid={error}
            aria-describedby={error ? "nn-subscribe-error" : undefined}
            onChange={(event) => {
              setEmail(event.target.value);
            }}
          />
          <button type="submit" className="nn-submit">
            Sign Up
          </button>
        </form>
        <p
          id="nn-subscribe-error"
          className="nn-error"
          role="alert"
          hidden={!error}
        >
          Sorry, your email address is not valid. Please try again.
        </p>
      </div>
      <div className="nn-form-panel" hidden={!subscribed}>
        <p className="nn-success">
          Thank you for subscribing! Keep an eye out for Nice News in your
          inbox tomorrow morning.
        </p>
      </div>
    </section>
  );
}
