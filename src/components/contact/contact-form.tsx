"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { portfolio } from "@/data/portfolio";
import { contactFormSchema, type ContactFormValues } from "@/lib/contact-schema";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { Title } from "@/components/motion/title";
import { GlassCard } from "@/components/ui/glass-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

export function ContactForm() {
  const reducedMotion = useReducedMotion();
  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [copied, setCopied] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Failed to send message");
      }
      setStatus("success");
      setValues({ name: "", email: "", subject: "", message: "" });
      if (!reducedMotion) {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 } });
      }
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // The address is also visible on the page, so nothing is lost.
    }
  };

  return (
    <section id="contact" className="band contact" data-scene>
      <Title>Have a hard real-time problem?</Title>
      <div className="reach">
        <div>
          <p className="lead">Write to me about senior full stack roles. I work from Pune and remotely.</p>
          <a className="mail" href={`mailto:${portfolio.personal.email}`}>
            {portfolio.personal.email}
          </a>
          <p className="mt-3">
            <a className="underline" href={`tel:+91${portfolio.personal.phone}`}>{portfolio.personal.phone}</a>
          </p>
          <p className="row">
            <button type="button" className="btn solid" onClick={copyEmail} aria-live="polite">
              {copied ? "Copied" : "Copy email"}
            </button>
            {portfolio.social
              .filter((link) => link.href.startsWith("http"))
              .map((link) => (
                <a key={link.id} className="btn" href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              ))}
          </p>
        </div>
        <GlassCard>
          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={values.name}
                onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                aria-invalid={!!errors.name}
              />
              {errors.name ? <p className="text-sm text-red-300 mt-1">{errors.name}</p> : null}
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={values.email}
                onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                aria-invalid={!!errors.email}
              />
              {errors.email ? <p className="text-sm text-red-300 mt-1">{errors.email}</p> : null}
            </div>
            <div>
              <Label htmlFor="subject">Subject (optional)</Label>
              <Input
                id="subject"
                value={values.subject ?? ""}
                onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <textarea
                id="message"
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                className="flex min-h-[120px] w-full border-2 border-white/40 bg-transparent px-4 py-3 text-base text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-invalid={!!errors.message}
              />
              {errors.message ? (
                <p className="text-sm text-red-300 mt-1">{errors.message}</p>
              ) : null}
            </div>
            {serverError ? <p className="text-base text-red-300">{serverError}</p> : null}
            {status === "success" ? (
              <p className="text-base font-semibold text-white" role="status">
                Message sent successfully. I&apos;ll get back to you soon.
              </p>
            ) : null}
            <Button type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Sending…" : "Send Message"}
            </Button>
          </form>
        </GlassCard>
      </div>
    </section>
  );
}
