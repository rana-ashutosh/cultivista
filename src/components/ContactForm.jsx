"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";

const INQUIRY_TYPES = [
  "Land Partnership / Joint Venture",
  "Residential & Commercial Developments",
  "Institutional, Hospitality & IT Projects",
  "Corporate & General Inquiry",
];

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  inquiryType: INQUIRY_TYPES[0],
  message: "",
};

export default function ContactForm({ email, phone }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    `[Cultivista Inquiry] ${form.inquiryType} - ${form.name}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nInquiry Type: ${form.inquiryType}\n\nMessage:\n${form.message}`
  )}`;

  if (submitted) {
    return (
      <div className="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-sm sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
        </div>
        <h2 className="mt-5 text-2xl font-bold text-slate-900">
          Thank you, {form.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Your inquiry details are ready. Send them directly through your email
          app or reach our corporate office at{" "}
          <a
            href={`tel:${phone}`}
            className="font-semibold text-primary-dark hover:underline"
          >
            {phone}
          </a>
          .
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-primary-light"
          >
            <Mail aria-hidden="true" className="h-4 w-4" />
            <span>Open in Email App</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setForm(INITIAL_FORM);
              setSubmitted(false);
            }}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-sm sm:p-10"
    >
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">
        Send Us a Message
      </h2>
      <p className="mt-2 text-sm text-slate-500">
        Share your requirements and our team will get back to you during office
        hours.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Phone Number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g. 9876543210"
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-type"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Inquiry Type
          </label>
          <select
            id="contact-type"
            name="inquiryType"
            value={form.inquiryType}
            onChange={handleChange}
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            {INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us about your project, land parcel, or partnership inquiry..."
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-primary-light"
      >
        <span>Submit Inquiry</span>
        <Send aria-hidden="true" className="h-4 w-4" />
      </button>
    </form>
  );
}
