import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/cocina-admin", "/api/"] }, sitemap: "https://misscrunch.vercel.app/sitemap.xml" };
}
