import { MetadataRoute } from "next";
import { CATEGORIES, SAMPLE_TEMPLATES } from "@/data/templates";
import { MULTILINGUAL_SEO_PAGES } from "@/data/multilingual-seo-pages";
import { getTemplateSeoPath } from "@/lib/template-url";

const LAST_MODIFIED = "2026-12-05T00:00:00.000Z";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://invitationcardmaker.in";

  // 1. Root and Catalog pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 1.0,
      images: [
        `${baseUrl}${SAMPLE_TEMPLATES[0].thumbnail || SAMPLE_TEMPLATES[0].backgroundImage}`,
      ],
    },
    {
      url: `${baseUrl}/templates`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  // 2. Category Pages (with category template preview images)
  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.filter((c) => c.slug !== "all").map((cat) => {
    const catImages = SAMPLE_TEMPLATES.filter((t) => t.category === cat.slug)
      .slice(0, 6)
      .map((t) => `${baseUrl}${t.thumbnail || t.backgroundImage}`);

    return {
      url: `${baseUrl}/templates/${cat.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 0.9,
      images: catImages,
    };
  });

  // 3. Individual Template / Frame SEO Pages (with image sitemap entries)
  const templateDetailRoutes: MetadataRoute.Sitemap = SAMPLE_TEMPLATES.map((template) => ({
    url: `${baseUrl}${getTemplateSeoPath(template.category, template.slug)}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.85,
    images: [`${baseUrl}${template.thumbnail || template.backgroundImage}`],
  }));

  // 4. Multilingual Landing Pages
  const multilingualRoutes: MetadataRoute.Sitemap = MULTILINGUAL_SEO_PAGES.map((page) => {
    const pageImages = SAMPLE_TEMPLATES.filter((t) => t.category === page.category)
      .slice(0, 4)
      .map((t) => `${baseUrl}${t.thumbnail || t.backgroundImage}`);

    return {
      url: `${baseUrl}/${page.lang}/${page.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.92,
      images: pageImages,
    };
  });

  // 5. Language Index Pages (/marathi, /english, /hindi)
  const languageRootRoutes: MetadataRoute.Sitemap = ["marathi", "english", "hindi"].map((lang) => ({
    url: `${baseUrl}/${lang}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.88,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...templateDetailRoutes,
    ...multilingualRoutes,
    ...languageRootRoutes,
  ];
}
