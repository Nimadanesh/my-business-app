import type { MetadataRoute } from "next";

const isProduction = process.env.NODE_ENV === "production";
const URL = isProduction
  ? process.env.NEXT_PUBLIC_SERVER_URL_PRODUCTION!
  : process.env.NEXT_PUBLIC_SERVER_URL!;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/admin",
    },
    sitemap: `${URL}/sitemap.xml`,
  };
}
