import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | InvitationCardMaker.in",
  description:
    "Read the Terms of Service for using InvitationCardMaker.in templates, online card studio, and 300 DPI downloads.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-foreground tracking-tight mb-2">
          Terms of Service
        </h1>
        <p className="text-xs text-muted-foreground mb-8">Last updated: December 5, 2026</p>

        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-serif font-bold text-foreground">1. Permitted Personal &amp; Family Use</h2>
            <p>
              All invitation card templates on InvitationCardMaker.in are provided free of charge for personal, family, and event invitations (including digital sharing on WhatsApp and physical printing at local print shops).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-serif font-bold text-foreground">2. Restrictions</h2>
            <p>
              You may not scrape, redistribute, resell, or repackage our raw template artwork or backgrounds as competing template packs or stock assets without written permission from InvitationCardMaker.in.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-serif font-bold text-foreground">3. User-Provided Content</h2>
            <p>
              When you upload photos, custom text, or venue links into the editor, you confirm that you have the right to use those materials. Please review all names, dates, muhurat timings, and QR code destinations carefully before sending or printing your final card.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-serif font-bold text-foreground">4. Support &amp; Contact</h2>
            <p>
              If you have questions about these terms, contact us at{" "}
              <a href="mailto:hello@invitationcardmaker.in" className="text-amber-500 hover:underline">
                hello@invitationcardmaker.in
              </a>{" "}
              or call{" "}
              <a href="tel:+918208493820" className="text-amber-500 hover:underline">
                +91 8208493820
              </a>{" "}
              (R7, Life Republic, Hinjewadi, Pune).
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
