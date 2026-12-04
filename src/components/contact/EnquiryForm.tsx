"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  budgetOptions,
  contactMethods,
  serviceOptions,
  validateEnquiry,
  type Enquiry,
  type FieldErrors,
} from "@/lib/enquiry";
import { whatsappHref } from "@/content/site";

type Status = "idle" | "submitting" | "success" | "error";

const empty: Enquiry = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  description: "",
  contactMethod: "Email",
};

const inputCls =
  "peer w-full border-0 border-b border-ink/20 bg-transparent px-0 pb-3 pt-2 text-[1.0625rem] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-magenta-deep focus:ring-0 aria-[invalid=true]:border-red-600";

function Field({
  id,
  label,
  error,
  optional,
  children,
  className = "",
}: {
  id: keyof Enquiry;
  label: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="t-eyebrow flex justify-between text-smoke">
        <span>{label}</span>
        {optional && <span className="normal-case tracking-normal text-ink/40">Optional</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-[0.8125rem] text-red-700"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function EnquiryForm() {
  const [data, setData] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const set = (k: keyof Enquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const v = e.target.value;
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const a11y = (k: keyof Enquiry) => ({
    id: k,
    name: k,
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  const [sentUrl, setSentUrl] = useState("");

  /** Builds the enquiry as a WhatsApp message to Kross. */
  function buildMessage(d: Enquiry) {
    const lines = [
      "Hello Kross, I'd like to start a project.",
      "",
      `*Name:* ${d.fullName.trim()}`,
      d.businessName.trim() && `*Business:* ${d.businessName.trim()}`,
      `*Email:* ${d.email.trim()}`,
      d.phone.trim() && `*Phone:* ${d.phone.trim()}`,
      `*Service:* ${d.service}`,
      `*Budget:* ${d.budget}`,
      `*Preferred contact:* ${d.contactMethod}`,
      "",
      `*Project:* ${d.description.trim()}`,
    ];
    return lines.filter(Boolean).join("\n").replace("project.\n*Name", "project.\n\n*Name").replace("\n*Project", "\n\n*Project");
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Bots fill the hidden field or submit instantly — accept quietly, send nothing.
    if (honeypot.current?.value || Date.now() - startedAt.current < 3000) {
      setStatus("success");
      return;
    }
    const v = validateEnquiry(data);
    setErrors(v);
    if (Object.keys(v).length) {
      const first = Object.keys(v)[0];
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    const url = whatsappHref(buildMessage(data));
    if (!url) {
      setServerError("WhatsApp isn't set up yet. Please email us using the details on this page.");
      setStatus("error");
      return;
    }
    setStatus("submitting");
    setServerError("");
    // Open WhatsApp straight from the click so browsers don't block it.
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = url;
    // Optional email copy — only sends if Resend is configured (see README). Failures are ignored.
    fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, website: "", startedAt: startedAt.current }),
    }).catch(() => {});
    setSentUrl(url);
    setStatus("success");
  }

  const wa = whatsappHref();

  if (status === "success") {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[28rem] flex-col justify-center"
      >
        <span className="flex size-14 items-center justify-center bg-magenta text-ink">
          <Check className="size-6" strokeWidth={2.5} />
        </span>
        <h2 className="t-display text-title mt-8">Almost there.</h2>
        <p className="t-lede mt-4 max-w-md text-smoke">
          Your enquiry is ready in WhatsApp. Tap <strong className="text-ink">Send</strong> there and we&rsquo;ll reply
          by {data.contactMethod.toLowerCase()}.
        </p>
        {sentUrl && (
          <a
            href={sentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-14 items-center gap-3 self-start bg-[#25D366] px-6 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-ink"
          >
            WhatsApp didn&rsquo;t open? Tap here
          </a>
        )}
        <button
          type="button"
          className="t-eyebrow mt-8 self-start text-magenta-deep underline underline-offset-4"
          onClick={() => {
            setData(empty);
            setSentUrl("");
            setStatus("idle");
            startedAt.current = Date.now();
          }}
        >
          Send another enquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
      {/* Honeypot — hidden from people, tempting to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input ref={honeypot} id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Field id="fullName" label="Full name" error={errors.fullName}>
        <input {...a11y("fullName")} className={inputCls} value={data.fullName} onChange={set("fullName")} autoComplete="name" required />
      </Field>
      <Field id="businessName" label="Business name" error={errors.businessName} optional>
        <input {...a11y("businessName")} className={inputCls} value={data.businessName} onChange={set("businessName")} autoComplete="organization" />
      </Field>
      <Field id="email" label="Email address" error={errors.email}>
        <input
          {...a11y("email")}
          type="email"
          inputMode="email"
          className={inputCls}
          value={data.email}
          onChange={set("email")}
          autoComplete="email"
          required
        />
      </Field>
      <Field id="phone" label="Phone number" error={errors.phone} optional={data.contactMethod === "Email"}>
        <input
          {...a11y("phone")}
          type="tel"
          inputMode="tel"
          className={inputCls}
          value={data.phone}
          onChange={set("phone")}
          autoComplete="tel"
          placeholder="+234"
        />
      </Field>
      <Field id="service" label="Service required" error={errors.service}>
        <select {...a11y("service")} className={`${inputCls} cursor-pointer`} value={data.service} onChange={set("service")} required>
          <option value="" disabled>
            Choose a service
          </option>
          {serviceOptions.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </Field>
      <Field id="budget" label="Estimated budget" error={errors.budget}>
        <select {...a11y("budget")} className={`${inputCls} cursor-pointer`} value={data.budget} onChange={set("budget")} required>
          <option value="" disabled>
            Choose a range
          </option>
          {budgetOptions.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </Field>
      <Field id="description" label="Project description" error={errors.description} className="sm:col-span-2">
        <textarea
          {...a11y("description")}
          rows={5}
          className={`${inputCls} resize-y`}
          value={data.description}
          onChange={set("description")}
          placeholder="What are you looking to achieve, and by when?"
          required
        />
      </Field>

      <fieldset className="sm:col-span-2" aria-describedby={errors.contactMethod ? "contactMethod-error" : undefined}>
        <legend className="t-eyebrow text-smoke">Preferred contact method</legend>
        <div className="mt-4 flex flex-wrap gap-3">
          {contactMethods.map((m) => (
            <label
              key={m}
              className="cursor-pointer border border-ink/20 px-5 py-3 text-[0.9375rem] transition-colors has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-magenta"
            >
              <input
                type="radio"
                name="contactMethod"
                value={m}
                checked={data.contactMethod === m}
                onChange={set("contactMethod")}
                className="sr-only"
              />
              {m}
            </label>
          ))}
        </div>
        {errors.contactMethod && (
          <p id="contactMethod-error" role="alert" className="mt-2 text-[0.8125rem] text-red-700">
            {errors.contactMethod}
          </p>
        )}
      </fieldset>

      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[0.8125rem] text-smoke">
          Your enquiry opens in WhatsApp, ready to send. We use these details only to respond. See our{" "}
          <a href="/privacy" className="underline underline-offset-2">
            privacy policy
          </a>
          .
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group relative isolate inline-flex h-14 items-center justify-center gap-3 overflow-hidden bg-ink px-8 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-ink disabled:cursor-wait disabled:opacity-80"
        >
          <span
            aria-hidden
            className="absolute inset-0 -z-0 translate-y-full bg-magenta transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-disabled:translate-y-full"
          />
          <span className="relative z-10 flex items-center gap-3">
            {status === "submitting" ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Opening WhatsApp…
              </>
            ) : (
              "Send via WhatsApp"
            )}
          </span>
        </button>
      </div>

      <AnimatePresence>
        {status === "error" && serverError && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="border-l-2 border-red-600 bg-red-50 p-4 text-[0.9375rem] text-red-800 sm:col-span-2"
          >
            {serverError}
            {wa && (
              <>
                {" "}
                <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                  Message us on WhatsApp
                </a>
                .
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
