import React from "react";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TemplateCard } from "@/components/catalog/TemplateCard";
import { SAMPLE_TEMPLATES, CATEGORIES } from "@/data/templates";
import { CATEGORY_SEO_DATA } from "@/data/category-seo";
import { getTemplateSeoPath, getTemplateSeoSlug } from "@/lib/template-url";
import {
  ChevronRight,
  Sparkles,
  Edit3,
  QrCode,
  Printer,
  Smartphone,
  CheckCircle2,
  ArrowRight,
  Palette,
  Type,
} from "lucide-react";

interface TemplateDetailPageProps {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  return SAMPLE_TEMPLATES.map((t) => ({
    category: t.category,
    slug: getTemplateSeoSlug(t.slug),
  }));
}

export async function generateMetadata({ params }: TemplateDetailPageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const template = SAMPLE_TEMPLATES.find(
    (t) => t.category === category && (getTemplateSeoSlug(t.slug) === slug || t.slug === slug)
  );

  if (!template) {
    return { title: "Invitation Template Not Found | InvitationCardMaker.in" };
  }

  const imagePath = template.thumbnail || template.backgroundImage;
  const canonicalUrl = `https://invitationcardmaker.in${getTemplateSeoPath(template.category, template.slug)}`;
  const title = `${template.title} - Free ${template.categoryName} Invitation Card Design`;
  const description = `${template.description} Customize names, date, and venue online for free with our invitation card maker, add a Google Maps QR code, and download in 300 DPI.`;

  return {
    title: `${title} | InvitationCardMaker.in`,
    description,
    keywords: [
      template.title,
      `${template.categoryName} invitation card`,
      "invitation card",
      "invitation card design",
      "invitation card maker",
      "invitation card background",
      ...template.tags,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "InvitationCardMaker.in",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: imagePath,
          width: template.width,
          height: template.height,
          alt: `${template.title} - ${template.categoryName} Invitation Card Design`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imagePath],
    },
  };
}

function getCategoryGuideCopy(category: string, title: string) {
  switch (category) {
    case "wedding":
      return {
        occasion: "wedding, engagement, or marriage ceremony",
        wordingTips: [
          "Start with an auspicious blessing or family greeting such as '|| श्री गणेशाय नमः ||' or 'Together with their families'.",
          "Highlight the bride and groom names clearly, followed by parents' names, muhurat time, and reception venue.",
          "For engagement invitation cards with name editing free, swap the couple headline and add the ring ceremony date and dress code.",
        ],
        backgroundNote:
          "The artwork behind this wedding invitation template is balanced with generous negative space so your text stays legible both on WhatsApp mobile screens and on 300 GSM textured cardstock.",
      };
    case "birthday":
      return {
        occasion: "1st birthday, kids party, or milestone birthday celebration",
        wordingTips: [
          "Lead with the birthday star's name and milestone age (for example, 'Turning One!' or 'Join us for Aarav's 1st Birthday').",
          "Include cake-cutting time, party games or theme notes, and RSVP contact details for parents.",
          "Upload a favorite portrait of the birthday child directly onto the invitation card background in the studio.",
        ],
        backgroundNote:
          "You can create a birthday invitation card online free in under two minutes—every text layer is editable without covering up the illustrated characters or floral frame.",
      };
    case "baby-shower":
      return {
        occasion: "baby shower, Godh Bharai, Dohale Jevan, or Seemantham",
        wordingTips: [
          "Mention the parents-to-be warmly along with traditional ceremony details such as Oti Bharane or Godh Bharai timings.",
          "Pair English headers with Marathi or Hindi blessings using our built-in Devanagari calligraphy fonts.",
          "Add a Google Maps QR code so relatives traveling from across town can reach the venue effortlessly.",
        ],
        backgroundNote:
          "Crafted with soft, celebration-ready tones, this baby shower invitation card background prints cleanly at photo labs and shares crisply in family WhatsApp groups.",
      };
    case "housewarming":
      return {
        occasion: "Griha Pravesh, Vastu Shanti, or new home blessing",
        wordingTips: [
          "Include the auspicious Puja and Havan muhurat along with lunch or prasad timings.",
          "List the full flat, tower, or villa address and attach a scannable Google Maps QR code for doorstep navigation.",
          "Switch seamlessly between English, Hindi, and Marathi wording to suit elders and friends alike.",
        ],
        backgroundNote:
          "Traditional toran, Kalash, and warm architectural illustrations frame your housewarming invitation without cluttering the address block.",
      };
    default:
      return {
        occasion: "Naming Ceremony, Namkaran Sanskar, or Barse celebration",
        wordingTips: [
          "Feature the baby's name reveal or cradle ceremony timing prominently in the center.",
          "Add parents' and grandparents' names along with blessings and lunch or dinner details.",
          "Drop in a baby photo and a venue QR code in a few taps from your phone or desktop.",
        ],
        backgroundNote:
          "This invitation background is rendered at high resolution so delicate cradle, floral, and star details stay sharp in both digital shares and physical prints.",
      };
  }
}

export default async function TemplateDetailPage({ params }: TemplateDetailPageProps) {
  const { category, slug } = await params;
  const template = SAMPLE_TEMPLATES.find(
    (t) => t.category === category && (getTemplateSeoSlug(t.slug) === slug || t.slug === slug)
  );

  if (!template) {
    notFound();
  }

  const canonicalSeoSlug = getTemplateSeoSlug(template.slug);
  if (slug !== canonicalSeoSlug) {
    permanentRedirect(getTemplateSeoPath(template.category, template.slug));
  }

  const currentCategory = CATEGORIES.find((c) => c.slug === category);
  const categorySeo = CATEGORY_SEO_DATA[category];
  const imagePath = template.thumbnail || template.backgroundImage;
  const webpPath = imagePath.match(/\.(jpg|jpeg|png)$/i)
    ? imagePath.replace(/\.(jpg|jpeg|png)$/i, ".webp")
    : null;

  const relatedTemplates = SAMPLE_TEMPLATES.filter(
    (t) => t.category === category && t.slug !== template.slug
  ).slice(0, 4);

  const guide = getCategoryGuideCopy(category, template.title);

  const sampleTextLayers = template.layers
    .filter((l) => l.type === "text" && "text" in l && l.text.trim().length > 0)
    .slice(0, 5);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://invitationcardmaker.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Templates",
        item: "https://invitationcardmaker.in/templates",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: currentCategory?.name || template.categoryName,
        item: `https://invitationcardmaker.in/templates/${category}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: template.title,
        item: `https://invitationcardmaker.in${getTemplateSeoPath(category, template.slug)}`,
      },
    ],
  };

  const imageObjectJsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    name: template.title,
    description: template.description,
    contentUrl: `https://invitationcardmaker.in${imagePath}`,
    thumbnailUrl: `https://invitationcardmaker.in${imagePath}`,
    width: template.width,
    height: template.height,
    encodingFormat: "image/jpeg",
    creator: {
      "@type": "Organization",
      name: "InvitationCardMaker.in",
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200 font-sans">
      <Navbar />

      <script
        id="template-breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        id="template-image-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageObjectJsonLd) }}
      />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground mb-6"
        >
          <Link href="/" className="hover:text-amber-500 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/templates" className="hover:text-amber-500 transition-colors">
            Templates
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href={`/templates/${category}`} className="hover:text-amber-500 transition-colors">
            {currentCategory?.name || template.categoryName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-foreground font-medium">{template.title}</span>
        </nav>

        {/* Hero Preview + Details */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
          {/* Left: High-Res Card Frame Preview */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-card border border-border rounded-3xl p-4 shadow-xl">
              <div className="relative aspect-[2/3] w-full rounded-2xl overflow-hidden bg-secondary">
                <picture className="w-full h-full block">
                  {webpPath && <source srcSet={webpPath} type="image/webp" />}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imagePath}
                    alt={`${template.title} - ${template.categoryName} Invitation Card Design`}
                    width={template.width}
                    height={template.height}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </picture>
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/75 backdrop-blur-md text-amber-300 border border-amber-500/30">
                  300 DPI Print Ready
                </div>
              </div>
            </div>
          </div>

          {/* Right: Title, CTA, Specs & Default Wording */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25 w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Free {template.categoryName} Invitation Card Design</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-foreground tracking-tight leading-tight">
              {template.title}
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {template.description}
            </p>

            {/* Primary CTA */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link
                href={`/editor?template=${template.id}`}
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Edit3 className="w-4 h-4" />
                <span>Customize This Invitation Card Free</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`/templates/${category}`}
                className="px-5 py-3.5 rounded-xl bg-card hover:bg-secondary border border-border text-foreground font-medium text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <span>More {currentCategory?.name || template.categoryName}</span>
              </Link>
            </div>

            {/* Key Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-2xl bg-card border border-border">
                <Printer className="w-4 h-4 text-amber-500 mb-1" />
                <div className="text-xs font-semibold text-foreground">300 DPI Export</div>
                <div className="text-[11px] text-muted-foreground">PNG, JPG &amp; PDF</div>
              </div>
              <div className="p-3 rounded-2xl bg-card border border-border">
                <QrCode className="w-4 h-4 text-amber-500 mb-1" />
                <div className="text-xs font-semibold text-foreground">Maps QR Code</div>
                <div className="text-[11px] text-muted-foreground">Instant venue pin</div>
              </div>
              <div className="p-3 rounded-2xl bg-card border border-border">
                <Type className="w-4 h-4 text-amber-500 mb-1" />
                <div className="text-xs font-semibold text-foreground">Regional Fonts</div>
                <div className="text-[11px] text-muted-foreground">English, Hindi, Marathi</div>
              </div>
              <div className="p-3 rounded-2xl bg-card border border-border">
                <Smartphone className="w-4 h-4 text-amber-500 mb-1" />
                <div className="text-xs font-semibold text-foreground">No Watermark</div>
                <div className="text-[11px] text-muted-foreground">100% Free to edit</div>
              </div>
            </div>

            {/* Included Demo Wording Preview */}
            {sampleTextLayers.length > 0 && (
              <div className="p-5 rounded-2xl bg-secondary/40 border border-border">
                <h2 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-2">
                  Editable Text Included on This Invitation Card
                </h2>
                <ul className="space-y-1.5 text-xs text-muted-foreground">
                  {sampleTextLayers.map((layer) => (
                    <li key={layer.id} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{"text" in layer ? layer.text : ""}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {template.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs bg-card border border-border text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Rich Human-Written Guide for This Frame/Template */}
        <section className="mb-14 p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm">
          <div className="max-w-4xl space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
                Design &amp; Customization Guide
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mt-1">
                How to Personalize the {template.title} Card
              </h2>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Designing a memorable {guide.occasion} invite should feel effortless, not like learning complicated desktop software. With our free online invitation card maker, you can open this{" "}
              <strong className="text-foreground font-medium">{template.title}</strong> layout directly in your browser, tap any line of text to replace the sample names and dates, adjust font styles or colors, and export a crisp, watermark-free file in seconds.
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {guide.backgroundNote} Unlike heavy wedding invitation video files that take forever to download or get compressed awkwardly in chat apps, a high-DPI digital invitation card opens instantly on every guest&apos;s phone and can also be handed straight to a local print shop.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-5 rounded-2xl bg-secondary/50 border border-border/70">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
                  <Palette className="w-4 h-4 text-amber-500" />
                  <span>Wording &amp; Layout Tips</span>
                </h3>
                <ul className="space-y-2 text-xs text-muted-foreground leading-relaxed">
                  {guide.wordingTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-secondary/50 border border-border/70">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Why Families Prefer This Card Maker</span>
                </h3>
                <ul className="space-y-2 text-xs text-muted-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>Zero sign-up, zero watermarks, and instant 300 DPI PNG, JPG, or PDF export.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>Built-in Google Maps QR code generator so guests never get lost finding the venue.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>Full support for English, Marathi, and Hindi Devanagari fonts like Rozha One and Yatra One.</span>
                  </li>
                </ul>
              </div>
            </div>

            {categorySeo?.regionalLinks && (
              <div className="pt-4 border-t border-border flex flex-wrap items-center gap-3 text-xs">
                <span className="font-semibold text-foreground">Explore Regional Editions:</span>
                {categorySeo.regionalLinks.map((r) => (
                  <Link
                    key={r.href}
                    href={r.href}
                    className="px-3 py-1.5 rounded-lg bg-secondary hover:bg-amber-500/15 hover:text-amber-600 dark:hover:text-amber-400 border border-border transition-colors"
                  >
                    {r.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Related Templates in Same Category */}
        {relatedTemplates.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
                  More Designs
                </span>
                <h2 className="text-2xl font-serif font-bold text-foreground">
                  Similar {currentCategory?.name || template.categoryName} Templates
                </h2>
              </div>
              <Link
                href={`/templates/${category}`}
                className="text-xs font-semibold text-amber-500 hover:underline flex items-center gap-1"
              >
                <span>View All</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {relatedTemplates.map((rel) => (
                <TemplateCard key={rel.id} template={rel} compact={true} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
