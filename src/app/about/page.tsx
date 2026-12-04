import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Sparkles, Printer, QrCode, Smartphone, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | InvitationCardMaker.in",
  description:
    "Learn about InvitationCardMaker.in—India's free online invitation card maker for weddings, birthdays, baby showers, Griha Pravesh, and Namkaran ceremonies.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25 mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>About InvitationCardMaker.in</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-foreground tracking-tight mb-4">
          Crafted for Indian Celebrations, Built for Simplicity
        </h1>

        <div className="space-y-4 text-sm text-muted-foreground leading-relaxed mb-10">
          <p>
            <strong className="text-foreground font-medium">InvitationCardMaker.in</strong> was created in Pune with a simple goal: helping families design warm, culturally authentic invitation cards in minutes without paying designer fees, installing heavy apps, or dealing with watermarks.
          </p>
          <p>
            Whether you are preparing a Hindu wedding invitation card, a Marathi Lagna Patrika, a Dohale Jevan or Godh Bharai invite, a 1st birthday card, a Griha Pravesh announcement, or a Namkaran Sanskar patrika, our studio gives you high-resolution templates with true 300 DPI clarity, regional Devanagari typography, and scannable Google Maps venue QR codes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <div className="p-5 rounded-2xl bg-card border border-border">
            <Printer className="w-5 h-5 text-amber-500 mb-2" />
            <h2 className="text-sm font-semibold text-foreground mb-1">300 DPI Print &amp; WhatsApp Quality</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Every card exports sharply for both instant WhatsApp sharing and local 300 GSM cardstock printing.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-card border border-border">
            <QrCode className="w-5 h-5 text-amber-500 mb-2" />
            <h2 className="text-sm font-semibold text-foreground mb-1">Google Maps Venue QR Codes</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Embed your exact banquet hall, temple, or home pin directly onto the card so guests navigate effortlessly.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-card border border-border">
            <Smartphone className="w-5 h-5 text-amber-500 mb-2" />
            <h2 className="text-sm font-semibold text-foreground mb-1">Mobile-First Browser Studio</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Edit names, dates, photos, and shlokas directly on your phone or laptop—no sign-up required.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-card border border-border">
            <ShieldCheck className="w-5 h-5 text-amber-500 mb-2" />
            <h2 className="text-sm font-semibold text-foreground mb-1">100% Free &amp; Zero Watermarks</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Download clean, unbranded PNG, JPG, and PDF invitation cards completely free.
            </p>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-card border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-serif font-bold text-foreground">Have a question or template request?</h2>
            <p className="text-xs text-muted-foreground mt-1">
              Reach our Pune team at hello@invitationcardmaker.in or +91 8208493820.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
