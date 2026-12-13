"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const EMPTY = { name: "", email: "", message: "", website: "" };

// Each page passes its own CSS module so its responsive tweaks are kept.
export default function ContactForm({
  styles,
  reveal = false,
}: {
  styles: Record<string, string>;
  reveal?: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [form, setForm] = useState(EMPTY);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed");

      setStatus("done");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className={styles.contactBox}>
      <div className={`${styles.quoteImage} ${reveal ? "scroll-reveal reveal-left slow" : ""}`} />
      <div className={`${styles.form} ${reveal ? "scroll-reveal reveal-right" : ""}`}>
        <p>
          Whether it&apos;s an internship, collaboration, or just saying hello,
          I&apos;d love to hear from you.
        </p>
        <input
          aria-label="Your name"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          aria-label="Your email address"
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
        />
        {/* Honeypot: hidden from people, bots fill it in */}
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: "absolute", left: "-9999px" }}
          value={form.website}
          onChange={handleChange}
        />
        <textarea
          aria-label="Your message"
          name="message"
          placeholder="Tell me about your project..."
          value={form.message}
          onChange={handleChange}
        />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={status === "loading"}
        >
          {status === "done"
            ? "Message sent — thank you"
            : status === "loading"
              ? "Sending…"
              : status === "error"
                ? "Failed — try again"
                : <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>Send Message <ArrowUpRight size={15} /></span>}
        </button>
      </div>
    </div>
  );
}
