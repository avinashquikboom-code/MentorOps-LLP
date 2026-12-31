"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, X, Send } from "lucide-react";
import { SERVICES } from "@/data/site-content";
import { apiFetch } from "@/lib/api";

interface ConsultationModalProps {
  isOpen: boolean;
  defaultService?: string;
  onClose: () => void;
}

export function ConsultationModal({
  isOpen,
  defaultService,
  onClose,
}: ConsultationModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService || "Assessment");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please complete your name, email, and phone number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please provide a valid email address.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await apiFetch("/api/public/consultations", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          notes: notes.trim() || undefined,
        }),
      });
      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not submit consultation request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSuccess(false);
    setError("");
    setName("");
    setEmail("");
    setPhone("");
    setNotes("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))] bg-[#001523]/75 backdrop-blur-sm animate-fade-in"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-[#002B45] px-6 py-5 text-white">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#00D5E5]">
              MentorOps Engineering Desk
            </p>
            <h2 id="consultation-modal-title" className="text-xl font-bold mt-0.5">
              Book a Free Consultation
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-[#00D5E5] hover:text-[#002B45] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {success ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#00D5E5]/20 text-[#008fa0]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#002B45]">
                Consultation Scheduled
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                We&apos;ve received your request for{" "}
                <span className="font-semibold text-[#002B45]">{service}</span>. A
                senior HVAC engineer will reach out to{" "}
                <span className="font-semibold text-[#002B45]">{phone}</span>{" "}
                shortly.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 rounded-xl bg-[#002B45] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#0a3d5c] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}
              <div>
                <label
                  htmlFor="modal-name"
                  className="block text-xs font-bold uppercase tracking-wider text-[#002B45] mb-1"
                >
                  Full Name *
                </label>
                <input
                  id="modal-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-base sm:text-sm text-[#002B45] focus:outline-none focus:ring-2 focus:ring-[#00D5E5]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[#002B45] mb-1"
                  >
                    Email *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@plant.com"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-base sm:text-sm text-[#002B45] focus:outline-none focus:ring-2 focus:ring-[#00D5E5]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-[#002B45] mb-1"
                  >
                    Phone *
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-base sm:text-sm text-[#002B45] focus:outline-none focus:ring-2 focus:ring-[#00D5E5]"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="modal-service"
                  className="block text-xs font-bold uppercase tracking-wider text-[#002B45] mb-1"
                >
                  Area of Interest
                </label>
                <select
                  id="modal-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#002B45] focus:outline-none focus:ring-2 focus:ring-[#00D5E5]"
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
                  htmlFor="modal-notes"
                  className="block text-xs font-bold uppercase tracking-wider text-[#002B45] mb-1"
                >
                  Brief Note (Optional)
                </label>
                <textarea
                  id="modal-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share plant location, cooling load, or preferred call time..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-base sm:text-sm text-[#002B45] focus:outline-none focus:ring-2 focus:ring-[#00D5E5] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#00D5E5] px-5 py-3 text-sm font-bold text-[#002B45] shadow-md shadow-[#00D5E5]/25 hover:bg-[#00c1d1] disabled:opacity-70 transition-colors cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Request...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm Consultation Request</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
