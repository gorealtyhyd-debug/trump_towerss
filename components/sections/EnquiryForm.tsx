"use client";
import { useState } from "react";
import { budgetOptions, unitOptions } from "@/lib/content";
import { site } from "@/lib/site";

/**
 * Enquiry form (name, number, mail, unit type, budget, message).
 * Static site: validates client-side and shows a thank-you.
 * Wire `onSubmit` to your CRM / form endpoint (e.g. a webhook) before launch.
 */
export function EnquiryForm({ idPrefix = "f", defaultUnit = 0, submitLabel = "Submit Enquiry" }: { idPrefix?: string; defaultUnit?: number; submitLabel?: string }) {
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<{ name?: boolean; phone?: boolean; email?: boolean }>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").replace(/\D/g, "");
    const email = String(fd.get("email") || "").trim();
    const next = { name: name.length < 2, phone: phone.length < 10, email: email !== "" && !/^\S+@\S+\.\S+$/.test(email) };
    setErr(next);
    if (next.name || next.phone || next.email) return;
    setSent(true);
    e.currentTarget.reset();
  }

  if (sent)
    return (
      <div className="ef-sent" role="status">
        <b>Thank you.</b>
        <p>Our relationship manager will call you shortly.</p>
      </div>
    );

  const id = (n: string) => `${idPrefix}-${n}`;
  return (
    <form className="ef" onSubmit={onSubmit} noValidate>
      <div className={`ef-f full${err.name ? " err" : ""}`}>
        <label htmlFor={id("name")}>Name</label>
        <input id={id("name")} name="name" autoComplete="name" placeholder="Your full name" required aria-invalid={err.name || undefined} />
      </div>
      <div className={`ef-f${err.phone ? " err" : ""}`}>
        <label htmlFor={id("phone")}>Number</label>
        <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 00000 00000" required aria-invalid={err.phone || undefined} />
      </div>
      <div className={`ef-f${err.email ? " err" : ""}`}>
        <label htmlFor={id("email")}>Mail</label>
        <input id={id("email")} name="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={err.email || undefined} />
      </div>
      <div className="ef-f full">
        <label htmlFor={id("unit")}>Unit type</label>
        <select id={id("unit")} name="unit" defaultValue={unitOptions[defaultUnit] ?? unitOptions[0]}>
          {unitOptions.map((u) => (
            <option key={u}>{u}</option>
          ))}
        </select>
      </div>
      <div className="ef-f full">
        <label htmlFor={id("budget")}>Budget range</label>
        <select id={id("budget")} name="budget" defaultValue={budgetOptions[Math.min(defaultUnit, budgetOptions.length - 1)]}>
          {budgetOptions.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>
      <div className="ef-f full">
        <label htmlFor={id("msg")}>Message</label>
        <textarea id={id("msg")} name="message" rows={3} placeholder="Anything you'd like us to know" />
      </div>
      <div className="full">
        <button className="ef-submit" type="submit">
          {submitLabel}
        </button>
        <p className="ef-consent">
          By submitting, you agree to be contacted by an authorised channel partner about {site.name} by phone, SMS, WhatsApp or email.
        </p>
      </div>
    </form>
  );
}
