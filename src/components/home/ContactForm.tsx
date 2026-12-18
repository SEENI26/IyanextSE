"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ServiceSelect, type Service } from "./ServiceSelect";
import { contactSchema } from "@/lib/contact-schema";

type Errors = Partial<Record<string, string>>;
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const fieldBase =
  "mt-2 block w-full rounded-control border bg-field px-4 py-3 text-base leading-6 text-paper placeholder:text-fog transition-colors outline-none focus:border-teal focus:ring-2 focus:ring-teal/25";

function Field({
  id,
  label,
  optional,
  error,
  children,
  className = "",
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className} data-field={id}>
      <label htmlFor={id} className="text-[0.88rem] font-medium text-paper">
        {label}
        {optional && <span className="ml-1.5 font-normal text-fog">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[0.84rem] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [service, setService] = useState<Service | "">("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  useEffect(() => {
    let lastBrief = "";
    function prefill(event: Event) {
      const form = formRef.current;
      const description = form?.querySelector<HTMLTextAreaElement>("#cf-description");
      if (!description || !(event instanceof CustomEvent)) return;
      if (description.value && description.value !== lastBrief) return;
      setService("AI & Business Automation");
      description.value = lastBrief = event.detail;
      setErrors((previous) => ({ ...previous, service: undefined, description: undefined }));
    }
    window.addEventListener("agent-enquiry", prefill);
    return () => window.removeEventListener("agent-enquiry", prefill);
  }, []);

  function read(form: HTMLFormElement) {
    const fd = new FormData(form);
    return {
      fullName: String(fd.get("fullName") ?? ""),
      email: String(fd.get("email") ?? "").trim(),
      company: String(fd.get("company") ?? ""),
      country: String(fd.get("country") ?? ""),
      service: String(fd.get("service") ?? ""),
      description: String(fd.get("description") ?? ""),
      consent: fd.get("consent") === "on",
      website: String(fd.get("website") ?? ""),
    };
  }

  function validate(form: HTMLFormElement) {
    const parsed = contactSchema.safeParse(read(form));
    if (parsed.success) return { ok: true as const, data: parsed.data, errors: {} as Errors };
    const errs: Errors = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      errs[key] ??= issue.message;
    }
    return { ok: false as const, errors: errs };
  }

  /** Re-validate a single field after the user leaves it, only if it already showed an error. */
  function onBlur(name: string, form: HTMLFormElement | null) {
    if (!form || !errors[name]) return;
    const res = validate(form);
    setErrors((prev) => ({ ...prev, [name]: res.errors[name] }));
  }

  function shake(el: HTMLElement | null) {
    if (!el) return;
    el.removeAttribute("data-shake");
    // Force reflow so the animation re-plays if the user submits twice.
    void el.offsetWidth;
    el.setAttribute("data-shake", "on");
    el.addEventListener("animationend", () => el.removeAttribute("data-shake"), { once: true });
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const res = validate(form);
    setErrors(res.errors);
    if (!res.ok) {
      const first = Object.keys(res.errors)[0];
      const target = form.querySelector<HTMLElement>(first === "service" ? "#cf-service" : `[name="${first}"]`);
      target?.focus();
      shake(target?.closest<HTMLElement>("[data-field]") ?? target);
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(res.data),
      });
      const body = (await r.json().catch(() => ({}))) as { message?: string; errors?: Errors };
      if (!r.ok) {
        if (body.errors) setErrors(body.errors);
        setStatus({ kind: "error", message: body.message ?? "Your enquiry couldn't be sent. Check your connection and try again." });
        return;
      }
      form.reset();
      setService("");
      setStatus({ kind: "sent" });
    } catch {
      setStatus({ kind: "error", message: "Your enquiry couldn't be sent. Check your connection and try again." });
    }
  }

  const a11y = (name: string) => ({
    name,
    id: `cf-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `cf-${name}-error` : undefined,
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => onBlur(name, e.currentTarget.form),
    className: `${fieldBase} ${errors[name] ? "border-danger/70" : "border-line"}`,
  });

  if (status.kind === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-panel border border-teal/40 bg-ink-700/60 p-8">
        <CheckCircle2 aria-hidden="true" className="h-9 w-9 text-teal" />
        <h3 className="text-[1.5rem] font-semibold">Enquiry sent</h3>
        <p className="max-w-md leading-relaxed">
          Thanks for the details. Look for a reply at the email address you provided.
        </p>
        <Button variant="outline" onClick={() => setStatus({ kind: "idle" })}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="contact-title" className="rounded-panel border border-line bg-ink-700/50 p-6 backdrop-blur-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="cf-fullName" label="Full name" error={errors.fullName}>
          <input type="text" autoComplete="name" {...a11y("fullName")} />
        </Field>
        <Field id="cf-email" label="Email" error={errors.email}>
          <input type="email" autoComplete="email" inputMode="email" {...a11y("email")} />
        </Field>
        <Field id="cf-company" label="Company name" optional error={errors.company}>
          <input type="text" autoComplete="organization" {...a11y("company")} />
        </Field>
        <Field id="cf-country" label="Country" error={errors.country}>
          <input type="text" autoComplete="country-name" {...a11y("country")} />
        </Field>
        <Field id="cf-service" label="Service required" error={errors.service} className="min-w-0 sm:col-span-2">
          <ServiceSelect
            value={service}
            error={errors.service}
            onChange={(next) => {
              setService(next);
              setErrors((previous) => ({ ...previous, service: undefined }));
            }}
          />
        </Field>
        <Field id="cf-description" label="Project description" error={errors.description} className="sm:col-span-2">
          <textarea rows={5} placeholder="What are you building, who is it for, and is there a deadline?" {...a11y("description")} />
        </Field>
      </div>

      {/* honeypot, hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6" data-field="cf-consent">
        <label
          className={`flex items-start gap-3 rounded-control text-[0.9rem] leading-relaxed transition-colors ${
            errors.consent ? "bg-danger/5 px-3 py-2 ring-1 ring-danger/50" : ""
          }`}
        >
          <input
            type="checkbox"
            name="consent"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "cf-consent-error" : "cf-privacy"}
            className={`mt-1 h-4 w-4 shrink-0 accent-teal ${errors.consent ? "outline outline-2 outline-offset-2 outline-danger/70" : ""}`}
          />
          <span>I agree to be contacted about this enquiry.</span>
        </label>
        {errors.consent && (
          <p id="cf-consent-error" className="mt-1.5 text-[0.84rem] text-danger">
            {errors.consent}
          </p>
        )}
        <p id="cf-privacy" className="mt-3 text-[0.82rem] leading-relaxed text-fog">
          Your details are used only to reply to this enquiry. They are never sold or shared. Read the{" "}
          <a href="/privacy" className="text-mist underline underline-offset-2 hover:text-teal">
            privacy policy
          </a>
          .
        </p>
      </div>

      {status.kind === "error" && (
        <p role="alert" className="mt-5 rounded-control border border-danger/40 bg-danger/10 px-4 py-3 text-[0.9rem] text-danger">
          {status.message}
        </p>
      )}

      <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? (
          <>
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
            Sending
          </>
        ) : (
          <>
            <Send aria-hidden="true" className="h-4 w-4" />
            Send enquiry
          </>
        )}
      </Button>
    </form>
  );
}
