import { Link } from "wouter";

export function HomeInfo() {
  return (
    <section lang="en" className="container mx-auto px-4 pt-16 max-w-3xl space-y-4">
      <h2 className="text-2xl font-bold">Everyday tools that run in your browser</h2>
      <p className="text-muted-foreground leading-relaxed">
        Pocket Tools Kit is a collection of small utilities for common jobs: preparing images and PDF files,
        working out loan payments, tax and percentages, creating QR codes and invoices, and a few games for
        friends. There is nothing to install and no account to create.
      </p>
      <p className="text-muted-foreground leading-relaxed">
        The image, PDF and calculator tools do their work on your device. Some features use outside services
        or create shareable links; our <Link href="/privacy" className="text-primary underline">Privacy Policy</Link> explains
        which. Each tool page describes how to use it and what its limits are.
      </p>
      <p className="text-muted-foreground leading-relaxed">
        New to a topic? Our <Link href="/guides" className="text-primary underline">guides</Link> cover EMI, GST,
        UPI codes, passwords and preparing files. Found a mistake or want a new tool? <Link href="/contact" className="text-primary underline">Contact us</Link>.
      </p>
    </section>
  );
}
