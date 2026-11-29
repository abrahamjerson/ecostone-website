"use client";

import { useState } from "react";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { site, whatsappLink } from "@/data/site";

const projectTypes = [
  "New construction",
  "Turnkey project",
  "Structural works",
  "Renovation / facelift",
  "Design & 3D visualisation",
  "Project management",
  "Other",
];

type State = "idle" | "sending" | "sent" | "error";

// Sends enquiries by email through Web3Forms (no server needed). The access key lives in src/data/site.ts.
export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.botcheck) return; // honeypot filled in: a spam bot

    if (site.web3formsKey.startsWith("YOUR-")) {
      setState("error");
      setError("The enquiry form is not connected yet. Please call or WhatsApp us instead.");
      return;
    }

    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `New website enquiry from ${data.name}`,
          from_name: "Ecostone website",
          ...data,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || "Something went wrong.");
      setState("sent");
      form.reset();
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (state === "sent") {
    return (
      <div className="flex flex-col items-start rounded-2xl border border-line bg-white p-8 sm:p-10" role="status">
        <CheckCircle2 className="size-12 text-success" aria-hidden />
        <h2 className="mt-5 text-2xl font-bold">Thank you, we&apos;ve got your enquiry.</h2>
        <p className="mt-3 leading-relaxed">
          Our team will call you back within one working day. For anything urgent, call{" "}
          <a href={`tel:${site.phones[0].tel}`} className="font-semibold text-brand">
            {site.phones[0].display}
          </a>
          .
        </p>
        <button type="button" onClick={() => setState("idle")} className="btn-outline mt-8">
          Send another enquiry
        </button>
      </div>
    );
  }

  const field =
    "mt-2 block w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-slate/60 transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10";
  const label = "text-sm font-semibold text-ink";

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-white p-6 sm:p-10" noValidate={false}>
      <h2 className="text-2xl font-bold">Send us an enquiry</h2>
      <p className="mt-2 text-sm">Fields marked * are required. We reply within one working day.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Name *</span>
          <input name="name" required autoComplete="name" className={field} placeholder="Your full name" />
        </label>
        <label className="block">
          <span className={label}>Phone *</span>
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            pattern="[0-9+\s\-()]{8,}"
            title="Please enter a valid phone number"
            className={field}
            placeholder="+91 ..."
          />
        </label>
        <label className="block">
          <span className={label}>Email</span>
          <input name="email" type="email" autoComplete="email" className={field} placeholder="you@example.com" />
        </label>
        <label className="block">
          <span className={label}>Project type</span>
          <select name="project_type" className={field} defaultValue="">
            <option value="" disabled>
              Select one
            </option>
            {projectTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className={label}>Site location</span>
          <input name="location" className={field} placeholder="e.g. Kakkanad, Ernakulam" />
        </label>
        <label className="block sm:col-span-2">
          <span className={label}>Tell us about your project *</span>
          <textarea
            name="message"
            required
            rows={5}
            className={field}
            placeholder="Plot size, type of building, budget range, when you'd like to start..."
          />
        </label>
        {/* Honeypot: hidden from people, bots fill it in */}
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      </div>

      {state === "error" && (
        <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {error}{" "}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
            WhatsApp us
          </a>
        </p>
      )}

      <button type="submit" disabled={state === "sending"} className="btn-primary mt-8 w-full py-4 text-base disabled:opacity-70 sm:w-auto sm:px-10">
        {state === "sending" ? (
          <>
            <LoaderCircle className="size-5 animate-spin" aria-hidden /> Sending...
          </>
        ) : (
          <>
            Send enquiry <Send className="size-4" aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}
