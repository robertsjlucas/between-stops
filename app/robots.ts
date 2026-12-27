import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.beyondthestops.com";
  return {
    rules: [{
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/creator", "/login", "/preview", "/walks/api/"],
    }],
    sitemap: [`${baseUrl}/sitemap.xml`, `${baseUrl}/walks/sitemap.xml`],
  };
}
