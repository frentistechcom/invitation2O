import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MapPin, Phone, Mail, Clock, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Support | InvitationCardMaker.in",
  description:
    "Contact InvitationCardMaker.in in Hinjewadi, Pune. Reach us by email at hello@invitationcardmaker.in or phone at +91 8208493820.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25 mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>We&apos;re Here to Help</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-foreground tracking-tight mb-3">
          Contact InvitationCardMaker.in
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-2xl">
          Have a question about customizing a template, adding regional Marathi or Hindi fonts, or requesting a new ceremony theme? Reach out to our team directly.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">Office Address</h2>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                R7, Life Republic, Hinjewadi,<br />
                Pune, Maharashtra, India
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">Mobile / Phone</h2>
              <a
                href="tel:+918208493820"
                className="text-xs text-amber-600 dark:text-amber-400 font-medium hover:underline mt-1 inline-block"
              >
                +91 8208493820
              </a>
              <p className="text-[11px] text-muted-foreground mt-1">
                Call or WhatsApp for quick assistance.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">Email Support</h2>
              <a
                href="mailto:hello@invitationcardmaker.in"
                className="text-xs text-amber-600 dark:text-amber-400 font-medium hover:underline mt-1 inline-block"
              >
                hello@invitationcardmaker.in
              </a>
              <p className="text-[11px] text-muted-foreground mt-1">
                We typically reply within 24 hours.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">Support Hours</h2>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Monday – Saturday<br />
                10:00 AM – 7:00 PM IST
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
