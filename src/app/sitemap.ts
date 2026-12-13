import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
const B = "https://tattooremovalcalculator.com";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = ["", "/kirby-desai-scale", "/does-tattoo-removal-hurt", "/how-long-does-tattoo-removal-take", "/removery-cost", "/picosecond-vs-q-switched-lasers", "/tattoo-removal-cost", "/find-a-clinic", "/about", "/privacy-policy", "/terms", "/disclaimer"];
  return [
    ...fixed.map((p) => ({ url: B + p, lastModified: now })),
    ...GUIDES.map((g) => ({ url: `${B}/${g.path}`, lastModified: now })),
  ];
}
