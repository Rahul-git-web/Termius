"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Mail,
  Phone,
  MessageCircle,
  ArrowUpRight,
  Send,
  CheckCircle2,
  AlertCircle,
  Globe,
  Share2,
  Loader2,
  FileText,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface ContactFormProps {
  initialSubject?: string;
}

function ContactFormInner({ initialSubject = "" }: ContactFormProps) {
  const { developer } = PORTFOLIO_DATA;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: initialSubject,
    message: "",
    website: "", // Anti-spam honeypot
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [lastSubmittedName, setLastSubmittedName] = useState("");

  const validateClientSide = (): boolean => {
    const errors: Record<string, string> = {};

    const trimmedName = formData.name.trim();
    if (!trimmedName) {
      errors.name = "Name is required.";
    } else if (trimmedName.length < 2) {
      errors.name = "Name must be at least 2 characters.";
    } else if (trimmedName.length > 100) {
      errors.name = "Name cannot exceed 100 characters.";
    }

    const trimmedEmail = formData.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail) {
      errors.email = "Email address is required.";
    } else if (!emailRegex.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address (e.g., name@domain.com).";
    } else if (trimmedEmail.length > 150) {
      errors.email = "Email cannot exceed 150 characters.";
    }

    const trimmedSubject = formData.subject.trim();
    if (!trimmedSubject) {
      errors.subject = "Subject is required.";
    } else if (trimmedSubject.length < 2) {
      errors.subject = "Subject must be at least 2 characters.";
    } else if (trimmedSubject.length > 150) {
      errors.subject = "Subject cannot exceed 150 characters.";
    }

    const trimmedMessage = formData.message.trim();
    if (!trimmedMessage) {
      errors.message = "Message is required.";
    } else if (trimmedMessage.length < 10) {
      errors.message = "Message must be at least 10 characters.";
    } else if (trimmedMessage.length > 2000) {
      errors.message = "Message cannot exceed 2000 characters.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validateClientSide()) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          website: formData.website, // honeypot
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        if (data?.details && Array.isArray(data.details)) {
          const apiFieldErrors: Record<string, string> = {};
          data.details.forEach((d: { field: string; message: string }) => {
            if (d.field) apiFieldErrors[d.field] = d.message;
          });
          setFieldErrors(apiFieldErrors);
        }
        setServerError(
          data?.error ||
            "Unable to deliver your message at this time. Please try again shortly."
        );
        setLoading(false);
        return;
      }

      // Success
      setLastSubmittedName(formData.name.trim());
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });
      setFieldErrors({});
    } catch {
      setServerError(
        "A network error occurred while sending your message. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handlePrefillResume = () => {
    setFormData((prev) => ({
      ...prev,
      subject: `Resume Request - ${developer.name}`,
      message: `Hello ${developer.name},\n\nI came across your portfolio and would like to request a copy of your updated resume for an upcoming software engineering role.\n\nBest regards,`,
    }));
    setFieldErrors({});
    setServerError(null);
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      {/* Resume Prefill Helper */}
      <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-950/40 to-cyan-950/30 border border-indigo-500/20 space-y-2.5">
        <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold">
          <FileText className="w-4 h-4 text-cyan-400" />
          <span>Quick Action: Recruiter &amp; Hiring Team Helper</span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Request an updated resume with one click, or fill out the custom form below.
        </p>
        <button
          type="button"
          onClick={handlePrefillResume}
          className="text-left px-3 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-mono text-cyan-300 hover:text-cyan-200 transition-colors flex items-center justify-between w-full"
        >
          <span>Prefill Form with Resume Request</span>
          <span className="text-[10px] font-sans text-slate-400">Click to fill →</span>
        </button>
      </div>

      {submitted ? (
        <div
          role="status"
          aria-live="polite"
          className="p-6 sm:p-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-center space-y-4"
        >
          <div className="w-14 h-14 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white">Message Delivered</h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              Thank you{lastSubmittedName ? `, ${lastSubmittedName}` : ""}! Your message has been safely recorded in the database. I will review it and follow up with you promptly.
            </p>
          </div>
          <div className="pt-2">
            <Button
              variant="secondary"
              size="md"
              icon={<RotateCcw className="w-3.5 h-3.5" />}
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  name: "",
                  email: "",
                  subject: "",
                  message: "",
                  website: "",
                });
              }}
              className="text-xs font-semibold"
            >
              Send Another Message
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Honeypot Anti-Spam Field (hidden from screen & readers) */}
          <div
            aria-hidden="true"
            style={{ display: "none", position: "absolute", left: "-9999px" }}
          >
            <label htmlFor="website">Leave this field blank</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={handleInputChange}
            />
          </div>

          {/* Server error notification */}
          {serverError && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-2.5 text-xs text-rose-300"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <div className="space-y-0.5">
                <p className="font-semibold">Unable to Send Message</p>
                <p className="text-rose-200/90 leading-relaxed">{serverError}</p>
              </div>
            </div>
          )}

          {/* Name & Email Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="text-xs font-mono uppercase dark:text-slate-300 text-slate-700 flex items-center justify-between"
              >
                <span>
                  Your Name <span className="dark:text-cyan-400 text-indigo-600">*</span>
                </span>
                <span className="text-[10px] dark:text-slate-500 text-slate-400">2–100 chars</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                maxLength={100}
                disabled={loading}
                placeholder="e.g. Jane Doe"
                value={formData.name}
                onChange={handleInputChange}
                aria-invalid={!!fieldErrors.name}
                aria-describedby={fieldErrors.name ? "name-error" : undefined}
                className={`w-full px-3.5 py-2.5 rounded-xl dark:bg-white/[0.04] bg-white border dark:text-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none transition-colors shadow-sm ${
                  fieldErrors.name
                    ? "border-rose-500/80 focus:border-rose-400 dark:bg-rose-500/[0.03] bg-rose-50/50"
                    : "dark:border-white/10 border-slate-300 dark:focus:border-cyan-400 focus:border-indigo-500"
                }`}
              />
              {fieldErrors.name && (
                <p id="name-error" role="alert" className="text-[11px] text-rose-400 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  <span>{fieldErrors.name}</span>
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-email"
                className="text-xs font-mono uppercase dark:text-slate-300 text-slate-700 flex items-center justify-between"
              >
                <span>
                  Your Email <span className="dark:text-cyan-400 text-indigo-600">*</span>
                </span>
                <span className="text-[10px] dark:text-slate-500 text-slate-400">Valid email</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                maxLength={150}
                disabled={loading}
                placeholder="e.g. jane@company.com"
                value={formData.email}
                onChange={handleInputChange}
                aria-invalid={!!fieldErrors.email}
                aria-describedby={fieldErrors.email ? "email-error" : undefined}
                className={`w-full px-3.5 py-2.5 rounded-xl dark:bg-white/[0.04] bg-white border dark:text-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none transition-colors shadow-sm ${
                  fieldErrors.email
                    ? "border-rose-500/80 focus:border-rose-400 dark:bg-rose-500/[0.03] bg-rose-50/50"
                    : "dark:border-white/10 border-slate-300 dark:focus:border-cyan-400 focus:border-indigo-500"
                }`}
              />
              {fieldErrors.email && (
                <p id="email-error" role="alert" className="text-[11px] text-rose-400 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  <span>{fieldErrors.email}</span>
                </p>
              )}
            </div>
          </div>

          {/* Subject */}
          <div className="space-y-1.5">
            <label
              htmlFor="contact-subject"
              className="text-xs font-mono uppercase dark:text-slate-300 text-slate-700 flex items-center justify-between"
            >
              <span>
                Subject <span className="dark:text-cyan-400 text-indigo-600">*</span>
              </span>
              <span className="text-[10px] dark:text-slate-500 text-slate-400">2–150 chars</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              maxLength={150}
              disabled={loading}
              placeholder="Project Inquiry / Full Stack Role / Resume Request"
              value={formData.subject}
              onChange={handleInputChange}
              aria-invalid={!!fieldErrors.subject}
              aria-describedby={fieldErrors.subject ? "subject-error" : undefined}
              className={`w-full px-3.5 py-2.5 rounded-xl dark:bg-white/[0.04] bg-white border dark:text-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none transition-colors shadow-sm ${
                fieldErrors.subject
                  ? "border-rose-500/80 focus:border-rose-400 dark:bg-rose-500/[0.03] bg-rose-50/50"
                  : "dark:border-white/10 border-slate-300 dark:focus:border-cyan-400 focus:border-indigo-500"
              }`}
            />
            {fieldErrors.subject && (
              <p id="subject-error" role="alert" className="text-[11px] text-rose-400 flex items-center gap-1 font-mono">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{fieldErrors.subject}</span>
              </p>
            )}
          </div>

          {/* Message */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono uppercase dark:text-slate-300 text-slate-700">
              <label htmlFor="contact-message">
                Message <span className="dark:text-cyan-400 text-indigo-600">*</span>
              </label>
              <span
                className={`text-[10px] font-mono ${
                  formData.message.length > 1900
                    ? "text-amber-500 font-bold"
                    : "dark:text-slate-500 text-slate-400"
                }`}
              >
                {formData.message.length} / 2000
              </span>
            </div>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              maxLength={2000}
              disabled={loading}
              placeholder="Describe your inquiry, project scope, job opening, or message details..."
              value={formData.message}
              onChange={handleInputChange}
              aria-invalid={!!fieldErrors.message}
              aria-describedby={fieldErrors.message ? "message-error" : undefined}
              className={`w-full px-3.5 py-2.5 rounded-xl dark:bg-white/[0.04] bg-white border dark:text-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none transition-colors resize-y min-h-[110px] shadow-sm ${
                fieldErrors.message
                  ? "border-rose-500/80 focus:border-rose-400 dark:bg-rose-500/[0.03] bg-rose-50/50"
                  : "dark:border-white/10 border-slate-300 dark:focus:border-cyan-400 focus:border-indigo-500"
              }`}
            />
            {fieldErrors.message && (
              <p id="message-error" role="alert" className="text-[11px] text-rose-400 flex items-center gap-1 font-mono">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{fieldErrors.message}</span>
              </p>
            )}
          </div>

          {/* Submit Button & Processing Status */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={loading}
              icon={
                loading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                ) : (
                  <Send className="w-4 h-4" />
                )
              }
              iconPosition="right"
              className="w-full sm:w-auto"
            >
              {loading ? "Sending Message..." : "Send Message"}
            </Button>

            <p className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Transmitted over HTTPS &amp; validated</span>
            </p>
          </div>
        </form>
      )}
    </div>
  );
}

function ContactFormWithParams() {
  const searchParams = useSearchParams();
  const subjectParam = searchParams.get("subject") || "";
  return <ContactFormInner initialSubject={subjectParam} />;
}

export function ContactSection() {
  const { contact, developer } = PORTFOLIO_DATA;

  // Determine if a real, non-placeholder email address is configured
  const hasValidEmail = Boolean(
    contact.email &&
      contact.email.trim().length > 0 &&
      contact.email !== "YOUR_EMAIL_ADDRESS" &&
      !contact.email.includes("example.com")
  );

  return (
    <section id="contact" className="py-8 sm:py-12 scroll-mt-20">
      <SectionHeading
        title="Get In Touch"
        description="Have an opportunity, technical question, or collaboration proposal? Reach out directly via phone, WhatsApp, or through the verified contact form below."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-8 max-w-6xl mx-auto">
        {/* Contact Info & Channels */}
        <div className="lg:col-span-5 space-y-4">
          <GlassCard className="p-6 sm:p-8 space-y-6">
            {/* Developer Header */}
            <div className="flex items-center justify-between pb-3 border-b dark:border-white/[0.06] border-slate-200">
              <div>
                <h3 className="text-xl font-bold dark:text-white text-slate-900 tracking-tight">
                  {contact.name || developer.name}
                </h3>
                <p className="text-xs dark:text-cyan-400 text-indigo-600 font-mono">
                  Full Stack Developer
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl dark:bg-cyan-500/10 bg-indigo-50 dark:border-cyan-500/20 border-indigo-200 flex items-center justify-center dark:text-cyan-400 text-indigo-600">
                <Phone className="w-4 h-4" />
              </div>
            </div>

            <p className="text-xs sm:text-sm dark:text-slate-300 text-slate-600 leading-relaxed">
              {contact.ctaMessage}
            </p>

            <div className="space-y-3.5 pt-1">
              {/* Direct Email Channel (Displayed when valid email is configured) */}
              {hasValidEmail && contact.email ? (
                <div className="p-4 rounded-xl dark:bg-white/[0.03] bg-white border dark:border-white/[0.08] border-slate-200 shadow-sm hover:border-purple-500/40 hover:dark:bg-white/[0.05] hover:bg-slate-50/80 transition-all duration-300 group">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg dark:bg-purple-500/10 bg-purple-50 dark:border-purple-500/20 border-purple-200 flex items-center justify-center dark:text-purple-400 text-purple-600 shrink-0 group-hover:scale-105 group-hover:border-purple-400/40 transition-all">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-[10px] uppercase font-mono tracking-wider dark:text-slate-400 text-slate-500">
                          Email Address
                        </p>
                        <span className="text-[9px] px-1.5 py-0.5 rounded dark:bg-purple-500/10 bg-purple-50 dark:text-purple-300 text-purple-700 border dark:border-purple-500/20 border-purple-200 font-mono">
                          Send Mail
                        </span>
                      </div>
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-sm sm:text-base dark:text-white text-slate-900 font-mono font-semibold hover:text-purple-600 dark:hover:text-purple-300 transition-colors inline-flex items-center gap-1.5 mt-0.5"
                        aria-label={`Send email to ${contact.email}`}
                      >
                        <span className="truncate">{contact.email}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-purple-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                      <p className="text-[11px] dark:text-slate-400 text-slate-500 mt-0.5">
                        Direct communication for inquiries &amp; proposals
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Phone Channel */}
              <div className="p-4 rounded-xl dark:bg-white/[0.03] bg-white border dark:border-white/[0.08] border-slate-200 shadow-sm hover:border-cyan-500/40 hover:dark:bg-white/[0.05] hover:bg-slate-50/80 transition-all duration-300 group">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg dark:bg-cyan-500/10 bg-cyan-50 dark:border-cyan-500/20 border-cyan-200 flex items-center justify-center dark:text-cyan-400 text-cyan-600 shrink-0 group-hover:scale-105 group-hover:border-cyan-400/40 transition-all">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-[10px] uppercase font-mono tracking-wider dark:text-slate-400 text-slate-500">
                        Phone Number
                      </p>
                      <span className="text-[9px] px-1.5 py-0.5 rounded dark:bg-cyan-500/10 bg-cyan-50 dark:text-cyan-300 text-cyan-700 border dark:border-cyan-500/20 border-cyan-200 font-mono">
                        Direct Call
                      </span>
                    </div>
                    <a
                      href={`tel:${contact.phoneRaw}`}
                      className="text-sm sm:text-base dark:text-white text-slate-900 font-mono font-semibold hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5 mt-0.5"
                      aria-label={`Call Rahul Yadav at ${contact.phone}`}
                    >
                      <span>{contact.phone}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 dark:text-cyan-400 text-cyan-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                    <p className="text-[11px] dark:text-slate-400 text-slate-500 mt-0.5">
                      Tap to dial directly from your device
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Contact Channel & Button */}
              <div className="p-4 rounded-xl dark:bg-emerald-500/[0.04] bg-emerald-50/70 border dark:border-emerald-500/25 border-emerald-200/80 hover:border-emerald-500/50 hover:dark:bg-emerald-500/[0.08] hover:bg-emerald-50 transition-all duration-300 group shadow-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg dark:bg-emerald-500/10 bg-emerald-100 dark:border-emerald-500/25 border-emerald-300 flex items-center justify-center dark:text-emerald-400 text-emerald-700 shrink-0 group-hover:scale-105 group-hover:border-emerald-400/50 transition-all">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-[10px] uppercase font-mono tracking-wider dark:text-emerald-400 text-emerald-700 font-medium">
                        WhatsApp
                      </p>
                      <span className="text-[9px] px-1.5 py-0.5 rounded dark:bg-emerald-500/10 bg-emerald-100 dark:text-emerald-300 text-emerald-800 border dark:border-emerald-500/20 border-emerald-300 font-mono">
                        Fast Response
                      </span>
                    </div>
                    <a
                      href={contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base dark:text-emerald-200 text-emerald-900 font-mono font-semibold hover:dark:text-white hover:text-emerald-700 transition-colors inline-flex items-center gap-1.5 mt-0.5"
                      aria-label="Message Rahul Yadav on WhatsApp"
                    >
                      <span>{contact.phone}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 dark:text-emerald-400 text-emerald-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                    <p className="text-[11px] dark:text-slate-400 text-slate-600 mt-0.5">
                      Instant chat for quick discussions &amp; queries
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 pt-2.5 border-t dark:border-emerald-500/15 border-emerald-200">
                  <a
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg dark:bg-emerald-500/15 bg-emerald-600 hover:dark:bg-emerald-500/25 hover:bg-emerald-700 border dark:border-emerald-500/30 border-emerald-600 dark:text-emerald-300 text-white text-xs font-mono font-medium transition-all duration-300 shadow-[0_0_15px_rgba(16,185,129,0.12)] hover:shadow-[0_0_20px_rgba(16,185,129,0.25)] active:scale-[0.98]"
                    aria-label="Chat on WhatsApp with Rahul Yadav"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
                  </a>
                </div>
              </div>

              {/* GitHub Channel */}
              <div className="flex items-center gap-3 p-3.5 rounded-xl dark:bg-white/[0.03] bg-white border dark:border-white/[0.06] border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-lg dark:bg-indigo-500/10 bg-indigo-50 dark:border-indigo-500/20 border-indigo-200 flex items-center justify-center dark:text-indigo-400 text-indigo-600 shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-[10px] uppercase font-mono tracking-wider dark:text-slate-400 text-slate-500">
                      GitHub Profile
                    </p>
                    <span className="text-[9px] px-1.5 py-0.5 rounded dark:bg-indigo-500/10 bg-indigo-50 dark:text-indigo-300 text-indigo-700 border dark:border-indigo-500/20 border-indigo-200 font-mono">
                      Upon Request
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm dark:text-slate-400 text-slate-600 font-mono truncate">
                    Available Upon Direct Request
                  </p>
                </div>
              </div>

              {/* LinkedIn Channel */}
              <div className="flex items-center gap-3 p-3.5 rounded-xl dark:bg-white/[0.03] bg-white border dark:border-white/[0.06] border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-lg dark:bg-purple-500/10 bg-purple-50 dark:border-purple-500/20 border-purple-200 flex items-center justify-center dark:text-purple-400 text-purple-600 shrink-0">
                  <Share2 className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-[10px] uppercase font-mono tracking-wider dark:text-slate-400 text-slate-500">
                      LinkedIn Profile
                    </p>
                    <span className="text-[9px] px-1.5 py-0.5 rounded dark:bg-purple-500/10 bg-purple-50 dark:text-purple-300 text-purple-700 border dark:border-purple-500/20 border-purple-200 font-mono">
                      Upon Request
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm dark:text-slate-400 text-slate-600 font-mono truncate">
                    Available Upon Direct Request
                  </p>
                </div>
              </div>
            </div>

            {/* Availability & Security Note */}
            <div className="pt-2 border-t dark:border-white/[0.06] border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono dark:text-cyan-400 text-indigo-600">
                <span className="w-2 h-2 rounded-full dark:bg-cyan-400 bg-indigo-600 animate-pulse" />
                <span>Available for Full Stack Opportunities</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-mono dark:text-slate-500 text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Spam-protected &amp; database secured</span>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Contact Form Container */}
        <div className="lg:col-span-7">
          <GlassCard className="p-6 sm:p-8">
            <h3 className="text-lg font-bold dark:text-white text-slate-900 mb-2">Send a Message</h3>
            <p className="text-xs sm:text-sm dark:text-slate-400 text-slate-600 mb-6">
              Complete the fields below to initiate direct communication. All submissions are stored securely.
            </p>

            <Suspense
              fallback={
                <div className="p-8 text-center text-slate-400 text-xs font-mono">
                  Loading contact form...
                </div>
              }
            >
              <ContactFormWithParams />
            </Suspense>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
