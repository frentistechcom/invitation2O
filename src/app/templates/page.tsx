import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TemplatesCatalogClient } from "@/components/catalog/TemplatesCatalogClient";
import { CATEGORIES, SAMPLE_TEMPLATES } from "@/data/templates";
import { Sparkles, CheckCircle2, ChevronRight } from "lucide-react";

const firstPreview = SAMPLE_TEMPLATES[0].thumbnail || SAMPLE_TEMPLATES[0].backgroundImage;

export const metadata: Metadata = {
  title: "Free Invitation Card Templates & Designs Online | InvitationCardMaker.in",
  description:
    "Browse 40+ free invitation card designs for Indian weddings, engagement ceremonies, 1st birthdays, baby showers, Griha Pravesh, and Namkaran. Customize invitation card backgrounds with name editing free and download in 300 DPI.",
  keywords: [
    "invitation card",
    "invitation card design",
    "invitation card maker",
    "wedding invitation card",
    "wedding invitation templates",
    "marriage invitation card",
    "engagement invitation card",
    "engagement invitation card with name editing free",
    "birthday invitation card",
    "1st birthday invitation card",
    "create birthday invitation card online free",
    "baby shower invitation",
    "baby shower invitation card",
    "invitation card background",
    "invitation background",
  ],
  alternates: {
    canonical: "/templates",
  },
  openGraph: {
    title: "Free Invitation Card Templates & Designs Online | InvitationCardMaker.in",
    description:
      "Customize wedding invitation templates, engagement cards, birthday invitations, and baby shower cards online for free in 300 DPI.",
    url: "https://invitationcardmaker.in/templates",
    siteName: "InvitationCardMaker.in",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: firstPreview,
        width: 731,
        height: 1024,
        alt: "Indian Invitation Card Templates Collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Invitation Card Templates & Designs Online",
    description:
      "Design and download 300 DPI wedding, birthday, engagement, and baby shower invitation cards online for free.",
    images: [firstPreview],
  },
};

export default function TemplatesPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Indian Invitation Card Templates",
    description:
      "Browse customizable wedding invitation templates, engagement cards, birthday invitation cards, baby shower invites, and housewarming designs.",
    url: "https://invitationcardmaker.in/templates",
    numberOfItems: SAMPLE_TEMPLATES.length,
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200">
      <Navbar />

      <script
        id="templates-collection-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25 mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>High-Resolution Invitation Card Maker • 100% Free</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-foreground tracking-tight">
            Free Invitation Card Templates &amp; Designs
          </h1>
          <p className="text-sm text-muted-foreground mt-2.5 leading-relaxed">
            Explore ready-to-edit wedding invitation templates, engagement invitation cards with name editing free, 1st birthday cards, baby shower invitations, and Griha Pravesh designs. Pick any invitation card background, add your Google Maps QR code, and download in 300 DPI.
          </p>
        </div>

        <TemplatesCatalogClient />

        {/* Category Quick Links */}
        <section className="mt-16 pt-10 border-t border-border">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-foreground mb-4">
            Browse Invitation Cards by Occasion
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CATEGORIES.filter((c) => c.slug !== "all").map((cat) => (
              <Link
                key={cat.id}
                href={`/templates/${cat.slug}`}
                className="p-4 rounded-2xl bg-card border border-border hover:border-amber-500/50 transition-all group flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-sm font-semibold text-foreground group-hover:text-amber-500 transition-colors flex items-center justify-between">
                    <span>{cat.name}</span>
                    <ChevronRight className="w-4 h-4 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <span className="text-[11px] font-medium text-amber-600 dark:text-amber-400 mt-3">
                  {cat.count} Templates →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Rich Editorial Guide for SEO & Visitors */}
        <section className="mt-12 p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm">
          <div className="max-w-4xl space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
                Complete Guide
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mt-1">
                Choosing the Right Invitation Card Design &amp; Background
              </h2>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Every family celebration deserves an invitation card that feels warm, personal, and easy to read on a phone screen. Whether you are planning a grand Hindu marriage invitation card, a modern engagement invitation, or a joyful 1st birthday invitation card, starting with a well-balanced invitation background saves hours of formatting. Each template in our invitation card maker pairs illustrated cultural artwork—such as marigold torans, sacred Ganesha motifs, royal mandaps, and pastel nursery cradles—with clean typography zones so your names, muhurat, and venue stand out clearly.
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Many families ask whether they should send a heavy wedding invitation video or a crisp digital card. While videos can take time to buffer or get compressed by messaging apps, a 300 DPI digital wedding invitation card opens instantly on WhatsApp, keeps every detail readable at a glance, and can also be printed at any local photo lab or offset press. You can even create a birthday invitation card online free or edit an engagement invitation card with name editing free right from your phone—no sign-up or watermark required.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-secondary/50 border border-border/70">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Wedding, Marriage &amp; Engagement Invites</span>
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed pl-6">
                  Customize Lagna Patrika, Vivah Nimantran, and engagement invitation cards with regional Marathi, Hindi, and English fonts plus a scannable Google Maps venue QR code.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-secondary/50 border border-border/70">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Birthday, Baby Shower &amp; Home Ceremonies</span>
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed pl-6">
                  Personalize baby shower invitation cards (Godh Bharai &amp; Dohale Jevan), 1st birthday party invites, Namkaran Sanskar, and Griha Pravesh cards in under two minutes.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
