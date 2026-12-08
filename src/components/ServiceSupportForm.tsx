"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ServiceSupportForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    orderOrSku: "",
    requestType: "Part Return / Replacement",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const whatsappUrl = `https://wa.me/8801777798986?text=${encodeURIComponent(
    form.name
      ? `Hello Smart Solution Support, ${form.name} (${form.requestType} - ${form.orderOrSku}): ${form.details}`
      : "Hello Smart Solution Support, I need technical / return assistance."
  )}`;

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#86bc42]/40 bg-[#f7faf4] p-6 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#86bc42]/20 text-[#5d8b24]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-bold text-[#121619]">
          Request Ready, {form.name}
        </h3>
        <p className="mt-1 text-sm text-gray-600">
          Send your <strong>{form.requestType}</strong> directly via WhatsApp or
          call our technical desk at <strong>01777798981</strong> for immediate
          processing.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1eb857]"
          >
            Send Request on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setForm({
                name: "",
                company: "",
                phone: "",
                email: "",
                orderOrSku: "",
                requestType: "Part Return / Replacement",
                details: "",
              });
            }}
            className="rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-50"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-gray-700">
            Your Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full name"
            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-bold text-gray-700">
            Factory / Company Name
          </label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Garments / Factory name"
            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-gray-700">
            Mobile Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+880 1XXX-XXXXXX"
            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-bold text-gray-700">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@factory.com"
            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-gray-700">
            Order ID / Part SKU <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={form.orderOrSku}
            onChange={(e) => setForm({ ...form, orderOrSku: e.target.value })}
            placeholder="e.g. #14250 or F0106035"
            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-bold text-gray-700">
            Request Type
          </label>
          <select
            value={form.requestType}
            onChange={(e) => setForm({ ...form, requestType: e.target.value })}
            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
          >
            <option>Part Return / Replacement</option>
            <option>Machine Servicing / Technician Visit</option>
            <option>Warranty Claim</option>
            <option>Spare Part Compatibility Check</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-bold text-gray-700">
          Issue / Return Details <span className="text-red-500">*</span>
        </label>
        <textarea
          rows={4}
          required
          value={form.details}
          onChange={(e) => setForm({ ...form, details: e.target.value })}
          placeholder="Describe the machine model, issue, or reason for return..."
          className="w-full rounded-xl border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] px-6 py-3 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-95"
      >
        <Send className="h-4 w-4" />
        <span>Submit Support / Return Request</span>
      </button>
    </form>
  );
}
