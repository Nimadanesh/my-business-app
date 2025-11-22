import { getLocalApi } from "@/lib/getLocalApi";
import type { MetadataRoute } from "next";

const isProduction = process.env.NODE_ENV === "production";
const baseURL = isProduction
  ? process.env.NEXT_PUBLIC_SERVER_URL_PRODUCTION!
  : process.env.NEXT_PUBLIC_SERVER_URL!;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    { url: baseURL, lastModified: new Date(), priority: 1.0 },
    { url: `${baseURL}/about`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseURL}/contact`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseURL}/projects`, lastModified: new Date(), priority: 0.8 },
  ];

  const payload = await getLocalApi();

  const products = await payload.find({ collection: "products" });
  const tutorials = await payload.find({ collection: "tutorials" });
  const solutions = await payload.find({ collection: "solutions" });

  const productUrls = products.docs.map((product) => ({
    url: `${baseURL}/products/${product.slug}`,
    lastModified: product.updatedAt || new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const tutorialUrls = tutorials.docs.map((tutorial) => ({
    url: `${baseURL}/tutorials/${tutorial.slug}`,
    lastModified: tutorial.updatedAt || new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const solutionUrls = solutions.docs.map((solution) => ({
    url: `${baseURL}/solutions/${solution.slug}`,
    lastModified: solution.updatedAt || new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...productUrls, ...tutorialUrls, ...solutionUrls];
}
