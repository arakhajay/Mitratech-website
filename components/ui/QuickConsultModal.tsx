"use client";

import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { X } from "lucide-react";
import { COMPANY_INFO } from "@/constants/companyData";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  service: z.string().min(1, "Please select a service."),
  budget: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type FormValues = z.infer<typeof formSchema>;

interface QuickConsultModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export function QuickConsultModal({ isOpen, onClose, defaultService }: QuickConsultModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { service: defaultService || "Website Development" },
  });

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("input, button")?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setIsSuccess(true);
        reset();
      } else {
        setErrorMessage(json.error || "The enquiry did not go through. Please try again, or call us.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("No connection. Please try again, or call us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const close = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-[oklch(21%_0.022_265/0.45)]" onClick={close} aria-hidden="true" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="consult-title"
        className="rise relative max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-t-panel border border-rule bg-paper p-6 sm:rounded-panel sm:p-8"
      >
        <button
          type="button"
          onClick={close}
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-control text-muted transition-colors duration-short hover:bg-paper-2 hover:text-ink"
          aria-label="Close"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>

        {isSuccess ? (
          <div className="py-8" role="status">
            <h2 id="consult-title" className="h-card">Enquiry sent</h2>
            <p className="mt-3 text-ink-2">
              It went to {COMPANY_INFO.contact.email}. Ajay or the team will reply within 24 hours, Monday to Saturday.
            </p>
            <button type="button" onClick={close} className="btn mt-8">
              Done
            </button>
          </div>
        ) : (
          <>
            <h2 id="consult-title" className="h-card pr-10">Tell us about the project</h2>
            <p className="mt-2 text-ink-2">The enquiry goes to {COMPANY_INFO.contact.email}. We reply within 24 hours.</p>

            {errorMessage && (
              <p role="alert" className="mt-5 rounded-control border border-error px-4 py-3 text-sm text-error">
                {errorMessage}
              </p>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 grid gap-x-4 sm:grid-cols-2">
              <div>
                <label htmlFor="qc-name" className="field-label">Name</label>
                <input id="qc-name" {...register("fullName")} type="text" autoComplete="name" className="field" aria-invalid={!!errors.fullName} />
                <p className="field-error">{errors.fullName?.message}</p>
              </div>
              <div>
                <label htmlFor="qc-email" className="field-label">Email</label>
                <input id="qc-email" {...register("email")} type="email" autoComplete="email" inputMode="email" className="field" aria-invalid={!!errors.email} />
                <p className="field-error">{errors.email?.message}</p>
              </div>
              <div>
                <label htmlFor="qc-phone" className="field-label">Phone</label>
                <input id="qc-phone" {...register("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" className="field" aria-invalid={!!errors.phone} />
                <p className="field-error">{errors.phone?.message}</p>
              </div>
              <div>
                <label htmlFor="qc-service" className="field-label">Service</label>
                <select id="qc-service" {...register("service")} className="field">
                  <option value="Website Design">Website design</option>
                  <option value="Website Development">Website development</option>
                  <option value="Web Application Development">Web application or SaaS</option>
                  <option value="Social Media Marketing">Social media marketing</option>
                  <option value="Creative Graphic Design">Graphic design and branding</option>
                  <option value="Google Ads">Google Ads</option>
                </select>
                <p className="field-error" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="qc-message" className="field-label">What do you need built?</label>
                <textarea id="qc-message" {...register("message")} rows={4} className="field resize-y" aria-invalid={!!errors.message} />
                <p className="field-error">{errors.message?.message}</p>
              </div>
              <div className="sm:col-span-2 mt-2">
                <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className="btn btn-accent w-full sm:w-auto">
                  {isSubmitting ? "Sending…" : "Send enquiry"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
