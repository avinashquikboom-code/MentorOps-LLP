"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/site-content";
import { apiFetch } from "@/lib/api";

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Assessment");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = "Please enter your full name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid work email address.";
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 8) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = "Please share brief project details (at least 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitError("");
    setSubmitting(true);
    try {
      await apiFetch("/api/public/enquiries", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim() || undefined,
          email: email.trim(),
          phone: phone.trim(),
          service,
          message: message.trim(),
        }),
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Could not submit your enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setService("Assessment");
    setMessage("");
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#008fa0]">
              Contact Us
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002B45]">
              Let&apos;s Engineer Your Next Industrial Project
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Reach out to our Vadodara engineering desk for plant audits, new
              chiller installations, cleanroom upgrades, or AMC support.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-start gap-4 rounded-xl border border-slate-200 p-4 hover:border-[#00D5E5] hover:bg-[#f4f7f9]/60 transition-colors"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#002B45] text-[#00D5E5]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Direct Line
                  </p>
                  <p className="text-base font-bold text-[#002B45]">
                    {COMPANY_INFO.phone}
                  </p>
                </div>
              </a>

              <a
                href={COMPANY_INFO.emailHref}
                className="flex items-start gap-4 rounded-xl border border-slate-200 p-4 hover:border-[#00D5E5] hover:bg-[#f4f7f9]/60 transition-colors"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#002B45] text-[#00D5E5]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Email Inquiry
                  </p>
                  <p className="text-base font-bold text-[#002B45] break-all">
                    {COMPANY_INFO.email}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-4 bg-[#f4f7f9]/40">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#002B45] text-[#00D5E5]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Engineering Office
                  </p>
                  <p className="text-base font-bold text-[#002B45]">
                    {COMPANY_INFO.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-4 bg-[#f4f7f9]/40">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#002B45] text-[#00D5E5]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Support Availability
                  </p>
                  <p className="text-sm font-semibold text-[#002B45]">
                    Mon–Sat Engineering Desk · 24/7 Emergency Plant Support
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#f4f7f9]/70 p-6 sm:p-9 shadow-sm">
              {submitted ? (
                <div className="py-10 text-center animate-scale-in">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#00D5E5]/20 text-[#008fa0]">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-[#002B45]">
                    Inquiry Received Successfully
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-md mx-auto">
                    Thank you, <span className="font-semibold text-[#002B45]">{name}</span>.
                    Our industrial HVAC engineering team will contact you within
                    one business day regarding your{" "}
                    <span className="font-semibold text-[#002B45]">{service}</span>{" "}
                    requirement.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex items-center justify-center rounded-xl bg-[#002B45] px-6 py-3 text-sm font-bold text-white hover:bg-[#0a3d5c] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-xl font-bold text-[#002B45]">
                      Request an Engineering Consultation
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Fill out the form below and our specialists will get back
                      with tailored recommendations.
                    </p>
                  </div>

                  {submitError && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#002B45] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Rajesh Patel"
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-base sm:text-sm text-[#002B45] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00D5E5] ${
                          errors.name ? "border-red-400" : "border-slate-200"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-bold uppercase tracking-wider text-[#002B45] mb-1.5"
                      >
                        Company / Plant
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Apex Manufacturing Ltd."
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base sm:text-sm text-[#002B45] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00D5E5]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#002B45] mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-base sm:text-sm text-[#002B45] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00D5E5] ${
                          errors.email ? "border-red-400" : "border-slate-200"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#002B45] mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-base sm:text-sm text-[#002B45] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00D5E5] ${
                          errors.phone ? "border-red-400" : "border-slate-200"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-bold uppercase tracking-wider text-[#002B45] mb-1.5"
                    >
                      Service Required
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base sm:text-sm text-[#002B45] focus:outline-none focus:ring-2 focus:ring-[#00D5E5]"
                    >
                      {SERVICES.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                      <option value="Full Turnkey HVAC Solution">
                        Full Turnkey HVAC Solution
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-wider text-[#002B45] mb-1.5"
                    >
                      Project Requirements *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your facility type, cooling capacity (TR), timeline, or operational challenge..."
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-base sm:text-sm text-[#002B45] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00D5E5] resize-none ${
                        errors.message ? "border-red-400" : "border-slate-200"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-[#002B45] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#002B45]/15 hover:bg-[#0a3d5c] disabled:opacity-70 transition-all cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-[#00D5E5]" />
                        <span>Submitting Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Inquiry</span>
                        <Send className="h-4 w-4 text-[#00D5E5]" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
