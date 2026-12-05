import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col justify-center py-20">
      <p className="figure text-sm text-muted">404</p>
      <h1 className="display mt-3">This page isn’t here</h1>
      <p className="lead mt-6">It may have moved, or the link may be mistyped. These pages are a good place to start.</p>
      <ul className="mt-10 flex flex-wrap gap-3">
        <li><Link href="/" className="btn">Home</Link></li>
        <li><Link href="/services" className="btn btn-quiet">Services</Link></li>
        <li><Link href="/contact" className="btn btn-quiet">Contact</Link></li>
      </ul>
    </section>
  );
}
