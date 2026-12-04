import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://invitationcardmaker.in";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/templates/previews/"],
        disallow: ["/api/", "/templates/backgrounds/", "/editor", "/template-editor"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
