import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/Site";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = { title: "Tattoo Removal Cost Guides by State, Size, Color & Location", description: "Browse tattoo removal cost guides by state, tattoo size, ink color and body location, each with sessions and timeline.", alternates: { canonical: "/tattoo-removal-cost" } };
const GROUPS: [string, string][] = [["topic", "Popular questions"], ["city", "By city"], ["state", "By state"], ["size", "By tattoo size"], ["color", "By ink color"], ["location", "By body location"], ["coverup", "Cover-ups"]];
export default function Page() {
  return (
    <main>
      <SiteHeader />
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold sm:text-4xl">Tattoo removal cost guides</h1>
        <p className="mt-3 text-gray-600">Estimates for common situations, each with sessions, timeline and a link to the full calculator.</p>
        {GROUPS.map(([k, label]) => (
          <section key={k} className="mt-8">
            <h2 className="text-xl font-bold">{label}</h2>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {GUIDES.filter((g) => g.kind === k).map((g) => (
                <li key={g.slug}><Link className="block rounded-lg border border-line p-3 text-primary hover:bg-section" href={`/tattoo-removal-cost/${g.slug}`}>{g.h1}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <SiteFooter />
    </main>
  );
}
