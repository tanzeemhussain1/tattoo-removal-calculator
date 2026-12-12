import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://tattooremovalcalculator.com", lastModified: new Date() }];
}
