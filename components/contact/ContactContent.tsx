"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { COMPANY_INFO } from "@/constants/companyData";
import { PageHeader } from "@/components/ui/kit";

const contactSchema = z.object({
  fullName: z.string().min(2, "Full name is required."),
  email: z.string().email("Please enter a valid work email."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  service: z.string().min(1, "Please select a service."),
  budget: z.string().optional(),
  message: z.string().min(10, "Please provide brief details about your project."),
});

type FormValues = z.infer<typeof contactSchema>;

export function ContactContent() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(contactSchema),
  });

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
        setSubmissionSuccess(true);
        reset();
      } else {
        setErrorMessage(json.error || "The enquiry did not go through. Please try again, or call us.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("No connection. Please check your internet and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.contact.whatsapp}?text=${encodeURIComponent(
    "Hello Mitratech Services, I would like to schedule a project consultation."
  )}`;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_INFO.contact.address)}`;

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
        title="Tell us what you need built"
        lead={`Enquiries go straight to ${COMPANY_INFO.contact.email}. We reply within 24 hours, Monday to Saturday.`}
      />

      <section className="py-16 md:py-24">
        <div className="container-page grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {submissionSuccess ? (
              <div role="status" className="border-t border-rule-strong pt-8">
                <h2 className="h-section">Enquiry sent</h2>
                <p className="mt-4 max-w-[52ch] text-lg text-ink-2">
                  It went to {COMPANY_INFO.contact.email}. Ajay or the team will read your requirements and reply within 24 hours.
                </p>
                <button type="button" onClick={() => setSubmissionSuccess(false)} className="btn btn-quiet mt-8">
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 className="h-card">Project enquiry</h2>
                {errorMessage && (
                  <p role="alert" className="mt-5 rounded-control border border-error px-4 py-3 text-sm text-error">{errorMessage}</p>
                )}
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 grid gap-x-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="field-label">Name</label>
                    <input id="c-name" {...register("fullName")} type="text" autoComplete="name" className="field" aria-invalid={!!errors.fullName} />
                    <p className="field-error">{errors.fullName?.message}</p>
                  </div>
                  <div>
                    <label htmlFor="c-email" className="field-label">Work email</label>
                    <input id="c-email" {...register("email")} type="email" autoComplete="email" inputMode="email" className="field" aria-invalid={!!errors.email} />
                    <p className="field-error">{errors.email?.message}</p>
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="field-label">Phone</label>
                    <input id="c-phone" {...register("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" className="field" aria-invalid={!!errors.phone} />
                    <p className="field-error">{errors.phone?.message}</p>
                  </div>
                  <div>
                    <label htmlFor="c-service" className="field-label">Service</label>
                    <select id="c-service" {...register("service")} className="field">
                      <option value="Website Design">Website design</option>
                      <option value="Website Development">Website development</option>
                      <option value="Web Application Development">Web application or SaaS</option>
                      <option value="Social Media Marketing">Social media marketing</option>
                      <option value="Creative Graphic Design">Graphic design and branding</option>
                      <option value="Google Ads">Google Ads</option>
                    </select>
                    <p className="field-error">{errors.service?.message}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-message" className="field-label">Goals, timeline and anything we should know</label>
                    <textarea id="c-message" {...register("message")} rows={6} className="field resize-y" aria-invalid={!!errors.message} />
                    <p className="field-error">{errors.message?.message}</p>
                  </div>
                  <div className="sm:col-span-2 mt-2">
                    <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className="btn btn-accent">
                      {isSubmitting ? "Sending…" : "Send enquiry"}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <dl className="border-t border-rule-strong">
              <div className="border-b border-rule py-5">
                <dt className="text-sm text-muted">Phone</dt>
                <dd className="mt-1"><a href={COMPANY_INFO.contact.telLink} className="link-quiet figure text-lg">{COMPANY_INFO.contact.phone}</a></dd>
              </div>
              <div className="border-b border-rule py-5">
                <dt className="text-sm text-muted">Email</dt>
                <dd className="mt-1"><a href={`mailto:${COMPANY_INFO.contact.email}`} className="link-quiet text-lg">{COMPANY_INFO.contact.email}</a></dd>
              </div>
              <div className="border-b border-rule py-5">
                <dt className="text-sm text-muted">WhatsApp</dt>
                <dd className="mt-1"><a href={whatsappUrl} target="_blank" rel="noreferrer" className="link-quiet text-lg">Start a chat</a></dd>
              </div>
              <div className="border-b border-rule py-5">
                <dt className="text-sm text-muted">Office</dt>
                <dd className="mt-1 text-ink">
                  {COMPANY_INFO.contact.address}
                  <a href={mapUrl} target="_blank" rel="noreferrer" className="link mt-2 block text-[0.9375rem]">Open in Google Maps</a>
                </dd>
              </div>
              <div className="border-b border-rule py-5">
                <dt className="text-sm text-muted">Hours</dt>
                <dd className="mt-1 text-ink">{COMPANY_INFO.contact.hours}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
