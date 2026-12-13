import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/Site";

export const metadata: Metadata = {
  title: "Removery Cost: Per-Session Prices and Package Math",
  description: "Removery's published per-session prices by tattoo size, and how its pay-per-session total compares with the Complete Removal Package for a small tattoo.",
  alternates: { canonical: "/removery-cost" },
};

const PER = "https://removery.com/laser-tattoo-removal-cost-guide/price-per-session";
const GUIDE = "https://removery.com/cost-guide";
const LOC = "https://removery.com/tattoo-removal/locations/tx/houston";

const TIERS: [string, string, string][] = [
  ["Extra small", "under 1 sq in", "$221"],
  ["Small", "under 4 sq in", "$328"],
  ["Medium", "under 9 sq in", "$428"],
  ["Large", "under 16 sq in", "$550"],
  ["Extra large", "17 to 25 sq in", "$650"],
  ["Extra extra large", "25 to 88 sq in", "$743"],
];

const PLANS: [string, string, string][] = [
  ["Pay per session", "$3,768", "$314"],
  ["Four 3-packs", "$3,392", "$283"],
  ["Complete Removal Package", "$2,199", "$183"],
];

const FAQ = [
  { q: "How much does Removery cost per session?", a: "Removery's price-per-session page, read December 12, 2026, lists $221 for a tattoo under 1 sq in, $328 under 4 sq in, $428 under 9 sq in, $550 under 16 sq in, $650 for 17 to 25 sq in and $743 for 25 to 88 sq in. It says prices exclude fees and taxes." },
  { q: "Does Removery charge different prices in different cities?", a: "Removery's price-per-session page lists no location differences. Its Houston, Chicago, Miami and Los Angeles pages each show the same totals for a small tattoo over 12 sessions: $3,768 pay-per-session and $2,199 for the Complete Removal Package. Confirm with your local studio." },
  { q: "Is the Complete Removal Package cheaper than paying per session?", a: "In Removery's own small-tattoo example of 12 sessions, the package is $2,199 against $3,768 pay-per-session, which is $1,569 less. The package price is fixed, so it only saves money if you would otherwise pay for enough sessions. With pay-per-session at about $314, the break-even is roughly 7 sessions." },
  { q: "How many sessions will my tattoo need?", a: "Removery's example assumes 12 sessions for a small tattoo, but your number depends on your tattoo and skin. The Kirby-Desai scale scores six factors and the total roughly equals the number of sessions. A 2015 clinical review says an average of 7 to 10 treatments are often needed." },
  { q: "Are Removery's prices the same as other clinics?", a: "No. This is one national chain's published price list, not a market average. A common published range is $200 to $500 per session, and independent clinics set their own prices. Get at least two quotes." },
];

export default function Page() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <main>
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <nav className="text-sm text-gray-500"><Link href="/">Home</Link> / Removery cost</nav>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Removery cost: per-session prices and package math</h1>
        <div className="mt-4 rounded-r-xl border-l-4 border-primary bg-blue-50 px-5 py-4 text-ink">
          <div className="text-sm font-semibold text-primary">Short answer</div>
          <p className="mt-1">Removery&apos;s published pay-as-you-go prices run from $221 per session for a tattoo under 1 sq in to $743 for 25 to 88 sq in. For a small tattoo over 12 sessions, its own example shows $3,768 pay-per-session against $2,199 for the Complete Removal Package.</p>
        </div>
        <p className="mt-4 text-sm text-gray-500">We are not affiliated with Removery. Prices are from its website, read December 12, 2026, and exclude fees and taxes. Confirm with your studio. Educational information, not a quote.</p>

        <h2 className="mt-10 text-2xl font-bold">Removery price per session by size</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[20rem] text-left text-sm">
            <thead className="bg-section"><tr><th className="p-3">Size</th><th className="p-3">Area</th><th className="p-3">Per session</th></tr></thead>
            <tbody>{TIERS.map((r) => (<tr key={r[0]} className="border-t border-line"><td className="p-3 font-medium">{r[0]}</td><td className="p-3">{r[1]}</td><td className="p-3">{r[2]}</td></tr>))}</tbody>
          </table>
        </div>
        <p className="mt-2 text-sm text-gray-500">Source: <a className="underline" href={PER} rel="noopener">Removery price-per-session page</a>. Removery&apos;s listed size bands leave small gaps and overlaps (for example, large ends under 16 sq in and extra large starts at 17), so ask the studio how it measures your tattoo.</p>

        <h2 className="mt-10 text-2xl font-bold">Pay per session vs. package: a small tattoo</h2>
        <p className="mt-2 text-gray-600">Removery&apos;s Houston, Chicago, Miami and Los Angeles pages each show this comparison for a small tattoo, assuming 12 sessions. The per-session figures are our division of the published totals by 12.</p>
        <div className="mt-3 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[20rem] text-left text-sm">
            <thead className="bg-section"><tr><th className="p-3">Option</th><th className="p-3">Total, 12 sessions</th><th className="p-3">Per session (our math)</th></tr></thead>
            <tbody>{PLANS.map((r) => (<tr key={r[0]} className="border-t border-line"><td className="p-3 font-medium">{r[0]}</td><td className="p-3">{r[1]}</td><td className="p-3">{r[2]}</td></tr>))}</tbody>
          </table>
        </div>
        <p className="mt-2 text-sm text-gray-500">Sources: Removery location pages, for example <a className="underline" href={LOC} rel="noopener">Houston</a>. The $314 pay-per-session figure from this example is a little below the $328 listed for the small tier on the price-per-session page, so the two pages do not use exactly the same assumption.</p>
        <p className="mt-4 text-gray-600">The package is a fixed price, so the saving depends on how many sessions you would otherwise pay for. At about $314 a session, pay-per-session would match $2,199 at roughly 7 sessions, and would cost more beyond that. If your tattoo needs fewer sessions, or you only want to fade it before a cover-up, paying per session can cost less. Ask what counts as a session and what happens if you need extra ones.</p>
        <p className="mt-3 text-gray-600">Removery also lists its Complete Removal Package as monthly payments over 24 months, starting from $69 for extra small, $95 small, $124 medium, $160 large, $189 extra large and $216 extra extra large (<a className="underline" href={GUIDE} rel="noopener">cost guide</a>). Check the full terms before you sign.</p>

        <h2 className="mt-10 text-2xl font-bold">How many sessions will you need?</h2>
        <p className="mt-2 text-gray-600">Removery&apos;s example assumes 12 sessions for a small tattoo, but the real number depends on your skin type, tattoo location, ink colors, amount of ink, scarring and layering. <Link className="text-primary underline" href="/kirby-desai-scale">The Kirby-Desai scale</Link> scores each one. See <Link className="text-primary underline" href="/how-long-does-tattoo-removal-take">how long removal takes</Link> and <Link className="text-primary underline" href="/tattoo-removal-cost-per-session">how per-session prices compare</Link>.</p>
        <div className="mt-6 rounded-xl border border-line bg-section p-4">
          <div className="font-semibold">Estimate your own tattoo</div>
          <p className="mt-1 text-gray-600">Our <Link className="text-primary underline" href="/">calculator</Link> estimates sessions, timeline and cost for your tattoo. Our figures are planning midpoints, not Removery&apos;s prices, so they will differ from any one clinic. Compare them with quotes.</p>
        </div>

        <h2 className="mt-10 text-2xl font-bold">Questions</h2>
        {FAQ.map((f) => (<div key={f.q} className="mt-4"><h3 className="font-semibold">{f.q}</h3><p className="mt-1 text-gray-600">{f.a}</p></div>))}
        <section className="mt-10 border-t border-line pt-6">
          <h2 className="text-lg font-bold">Sources</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-gray-600">
            <li><a className="underline" href={PER} rel="noopener">Removery: price per session</a></li>
            <li><a className="underline" href={GUIDE} rel="noopener">Removery: cost guide</a></li>
            <li><a className="underline" href={LOC} rel="noopener">Removery: Houston location page</a></li>
          </ul>
          <p className="mt-3 text-sm text-gray-500">Last updated December 13, 2026. Prices were read from Removery&apos;s website on December 12, 2026 and may change.</p>
        </section>
      </article>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
