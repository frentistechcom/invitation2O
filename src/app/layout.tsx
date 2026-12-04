import type { Metadata } from "next";
import Script from "next/script";
import { GOOGLE_FONTS_STYLESHEET } from "@/lib/fonts";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "InvitationCardMaker.in - Free Online Indian Invitation Card Maker & Templates",
  description:
    "Design high-resolution Indian wedding invitation cards, birthday cards, baby shower, and housewarming invitations online. Add Google Maps QR codes, traditional calligraphy fonts, and download print-ready 300 DPI cards instantly.",
  keywords: [
    "invitation card",
    "invitation card design",
    "invitation card maker",
    "wedding invitation card",
    "wedding invitation",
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
    "Griha Pravesh Invitation",
    "Namkaran Ceremony Card",
  ],
  authors: [{ name: "InvitationCardMaker.in" }],
  creator: "InvitationCardMaker.in",
  publisher: "InvitationCardMaker.in",
  metadataBase: new URL("https://invitationcardmaker.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "InvitationCardMaker.in - Create Beautiful Indian Invitations in 2 Minutes",
    description:
      "Thousands of customizable Indian wedding, birthday, and celebration invitation templates. High-DPI 300 DPI export, Google Maps QR code, and regional fonts.",
    url: "https://invitationcardmaker.in",
    siteName: "InvitationCardMaker.in",
    images: [
      {
        url: "/templates/previews/charming-dulha-dulhan-wedding-card.jpg",
        width: 731,
        height: 1024,
        alt: "InvitationCardMaker.in - Free Indian Wedding & Celebration Invitation Card Maker",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "InvitationCardMaker.in - Online Indian Invitation Card Maker",
    description: "Customize & download print-ready Indian invitations in seconds.",
    images: ["/templates/previews/charming-dulha-dulhan-wedding-card.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://invitationcardmaker.in/#website",
        url: "https://invitationcardmaker.in",
        name: "InvitationCardMaker.in",
        description: "Free Online Indian Invitation Card Maker & High-Resolution Templates",
        publisher: {
          "@type": "Organization",
          name: "InvitationCardMaker",
          url: "https://invitationcardmaker.in",
          logo: {
            "@type": "ImageObject",
            url: "https://invitationcardmaker.in/images/invitation-card-maker-logo-light.png",
            width: 228,
            height: 61,
          },
        },
      },
      {
        "@type": "SoftwareApplication",
        name: "InvitationCardMaker Web Studio",
        operatingSystem: "All (Web, iOS, Android, macOS, Windows)",
        applicationCategory: "DesignApplication",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
        featureList: [
          "High-DPI 300 DPI print-ready rendering",
          "Google Maps QR Code venue locator",
          "Indian regional fonts (Devanagari, Gujarati, Tamil, Telugu)",
          "Traditional cultural motifs (Ganesha, Kalash, Om, Swastik)",
          "Instant WhatsApp and PDF export",
        ],
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_STYLESHEET} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen bg-background text-foreground transition-colors duration-200">
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=G-M548QCGDRV"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-M548QCGDRV');
          `}
        </Script>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
