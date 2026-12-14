"use client";

import { useState } from "react";
import { consultingPlans, type ConsultingPlan } from "@/lib/consulting";

const featureOptions = [
  "Contact forms",
  "Events/calendar",
  "Donations/payments",
  "CMS/content editing",
  "Blog/news",
  "Authentication/member area",
  "Analytics",
  "Existing-site migration",
  "Third-party integrations",
  "Not sure",
  "Other",
];
const fieldClass =
  "block w-full min-w-0 min-h-11 rounded-none border-b border-[#807466] bg-transparent py-2 text-base font-normal placeholder:text-[#685e54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--print-red)";
const labelClass = "block min-w-0 text-sm font-semibold";

export default function IntakeForm({ selectedPlan }: { selectedPlan?: ConsultingPlan["slug"] }) {
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = new FormData(event.currentTarget);
    const data = Object.fromEntries(form);
    const features = form.getAll("features").map(String);
    try {
      const response = await fetch("/api/consulting-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, features }),
      });
      if (!response.ok) {
        const { error } = await response.json();
        throw new Error(error ?? "Unable to submit your request.");
      }
      window.location.assign("/consulting/request-received");
    } catch (submissionError) {
      setStatus("error");
      setError(submissionError instanceof Error ? submissionError.message : "Unable to submit your request.");
    }
  }

  return (
    <form className="min-w-0 space-y-9" onSubmit={submit}>
      <div aria-hidden="true" className="hidden">
        <label>Company website<input autoComplete="off" name="companyWebsite" tabIndex={-1} /></label>
      </div>
      <div>
        <label htmlFor="plan" className="print-label text-(--print-red)">Selected service</label>
        <select
          id="plan"
          className={`${fieldClass} print-heading text-[clamp(1.25rem,7.5vw,1.65rem)]! lg:text-[clamp(1.65rem,3vw,2.7rem)]! leading-snug!`}
          name="plan"
          defaultValue={selectedPlan ?? ""}
          required
        >
          <option disabled value="">Select a service</option>
          {consultingPlans.map(({ slug, name }) => (
            <option key={slug} value={slug}>{name}</option>
          ))}
        </select>
      </div>
      <fieldset data-reveal className="min-w-0">
        <legend className="print-label mb-5">Contact details</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className={labelClass}>
            Full name
            <input className={fieldClass} name="name" autoComplete="name" required />
          </label>
          <label className={labelClass}>
            Organization name (if applicable)
            <input className={fieldClass} name="organization" autoComplete="organization" />
          </label>
          <label className={labelClass}>
            Email
            <input className={fieldClass} name="email" required type="email" autoComplete="email" />
          </label>
          <label className={labelClass}>
            Phone (optional)
            <input className={fieldClass} name="phone" type="tel" autoComplete="tel" />
          </label>
        </div>
      </fieldset>
      <fieldset data-reveal className="min-w-0">
        <legend className="print-label mb-5">Project details</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className={`${labelClass} sm:col-span-2`}>
            Existing website URL (optional)
            <input className={fieldClass} name="websiteUrl" placeholder="https://" type="url" />
          </label>
          <label className={`${labelClass} sm:col-span-2`}>
            Project description
            <textarea className={fieldClass} name="description" required rows={4} />
          </label>
          <label className={labelClass}>Approximate site size
            <select className={fieldClass} name="siteSize" required>
              <option value="">Select one</option>
              {["1–5 pages", "6–10 pages", "10+ pages", "Not sure", "Not applicable"].map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label className={labelClass}>Domain status
            <select className={fieldClass} name="domainStatus" required>
              <option value="">Select one</option>
              {["I already own a domain", "I need a domain", "I’m not sure", "Not applicable"].map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label className={`${labelClass} sm:col-span-2`}>Desired timeline
            <select className={fieldClass} name="timeline" required>
              <option value="">Select one</option>
              {["Flexible", "Within 1 month", "1–2 months", "2–3 months", "Not sure"].map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
        </div>
      </fieldset>
      <fieldset data-reveal className="min-w-0">
        <legend className="print-label">Desired features</legend>
        <p className="mt-2 text-sm">These help with discovery and do not promise inclusion in a package.</p>
        <div className="mt-3 grid gap-x-4 sm:grid-cols-2">
          {featureOptions.map((feature) => (
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm" key={feature}>
              <input className="size-5 shrink-0 accent-(--print-red)" name="features" type="checkbox" value={feature} />
              {feature}
            </label>
          ))}
        </div>
      </fieldset>
      <label className={labelClass}>
        Additional notes (optional)
        <textarea className={fieldClass} name="notes" rows={3} />
      </label>
      <div>
        <p className="mb-6 max-w-[66ch] text-sm leading-6">Submitting this request does not create a service agreement or initiate billing. Availability, project scope, final pricing, and any applicable sales tax will be confirmed before services begin.</p>
        <button className="print-link print-link--offset cursor-pointer disabled:cursor-wait" disabled={status === "sending"} type="submit">
          <span>{status === "sending" ? "Submitting…" : "Submit Project Request"}</span>
        </button>
        {status === "error" && <p className="mt-4 text-sm text-(--print-red)" role="alert">{error}</p>}
      </div>
    </form>
  );
}
