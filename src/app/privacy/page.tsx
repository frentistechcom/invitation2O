import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | InvitationCardMaker.in",
  description:
    "Read the Privacy Policy for InvitationCardMaker.in, including how invitation edits, uploaded photos, and analytics are handled.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-foreground tracking-tight mb-2">
          Privacy Policy
        </h1>
        <p className="text-xs text-muted-foreground mb-8">Last updated: December 5, 2026</p>

        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-serif font-bold text-foreground">1. Browser-First Card Editing</h2>
            <p>
              InvitationCardMaker.in is designed so you can customize invitation cards directly in your web browser without creating an account. Text edits, uploaded family photos, and generated Google Maps QR codes are processed locally on your device to render your downloadable PNG, JPG, or PDF file.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-serif font-bold text-foreground">2. Information You Voluntarily Share</h2>
            <p>
              If you contact our support team via email (<a href="mailto:hello@invitationcardmaker.in" className="text-amber-500 hover:underline">hello@invitationcardmaker.in</a>) or phone (<a href="tel:+918208493820" className="text-amber-500 hover:underline">+91 8208493820</a>), we use your contact details solely to respond to your inquiry or support request. We do not sell or rent your personal contact information to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-serif font-bold text-foreground">3. Analytics &amp; Cookies</h2>
            <p>
              We use Google Analytics (Measurement ID: G-M548QCGDRV) to understand aggregate traffic patterns—such as which invitation categories and templates are most helpful—so we can improve the studio experience. You can disable cookies or analytics tracking anytime through your browser settings.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-serif font-bold text-foreground">4. Contact Us</h2>
            <p>
              For any privacy-related questions, please write to{" "}
              <a href="mailto:hello@invitationcardmaker.in" className="text-amber-500 hover:underline">
                hello@invitationcardmaker.in
              </a>{" "}
              or reach us at R7, Life Republic, Hinjewadi, Pune, Maharashtra, India.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
