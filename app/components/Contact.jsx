"use client";

import { createContext, useContext, useState } from "react";
import { limits, services } from "../../lib/enquiry";

const ServiceContext = createContext(null);

export function ServiceProvider({ children }) {
  const selection = useState("");
  return (
    <ServiceContext.Provider value={selection}>
      {children}
    </ServiceContext.Provider>
  );
}

export function ServiceLink({ service, children, className }) {
  const [, setService] = useContext(ServiceContext);
  return (
    <a
      href="#contact"
      className={className}
      data-service={service}
      onClick={() => setService(service)}
    >
      {children}
    </a>
  );
}

export function ContactForm() {
  const [service, setService] = useContext(ServiceContext);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setPending(true);
    setSent(false);
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setError(result.error || "Please try again or email me directly.");
        return;
      }
      form.reset();
      setService("");
      setSent(true);
    } catch {
      setError(
        "Couldn’t confirm delivery. Please try again or email me directly.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      id="contact-form"
      className="contact-form"
      method="post"
      onSubmit={submit}
      onChange={() => {
        setSent(false);
        setError("");
      }}
    >
      <div className="fieldrow">
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            placeholder="Alex Smith"
            maxLength={limits.name}
            required
            disabled={pending}
          />
        </label>
        <label>
          Your email
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="alex@company.com"
            maxLength={limits.email}
            required
            disabled={pending}
          />
        </label>
      </div>
      <label>
        What do you need help with?
        <select
          name="service"
          id="service-select"
          value={service}
          onChange={(event) => setService(event.target.value)}
          required
          disabled={pending}
        >
          <option value="">Select a service</option>
          {services.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label>
        <span>
          Website or design link <span className="optional">(optional)</span>
        </span>
        <input
          name="projectLink"
          type="url"
          placeholder="https://..."
          maxLength={limits.projectLink}
          disabled={pending}
        />
      </label>
      <label>
        Project details
        <textarea
          name="message"
          placeholder="Describe the problem, expected behaviour, or project requirements..."
          maxLength={limits.message}
          required
          disabled={pending}
        />
      </label>
      <button className="button primary" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send enquiry"}
      </button>
      <p className="help">I’ll use your email to reply about your project.</p>
      <p
        className={error ? "confirmation error" : "confirmation"}
        id="confirmation"
        role="status"
      >
        {error ||
          (sent && "Thanks for getting in touch! I’ve received your enquiry.")}
      </p>
    </form>
  );
}
