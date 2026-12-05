import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thank you for contacting MitraTech. Our technical team will reach out to you within 24 hours.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col justify-center py-20">
      <h1 className="display">Enquiry received</h1>
      <p className="lead mt-6">
        Thank you for reaching out to MitraTech. Our team in Pune is reviewing your project details and will send a proposal and
        schedule a discovery call within 24 hours.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn">Back to the home page</Link>
        <Link href="/services" className="btn btn-quiet">See services</Link>
      </div>
    </section>
  );
}
