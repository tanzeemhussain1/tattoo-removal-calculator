import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/Site";

export const metadata: Metadata = {
  title: "Kirby-Desai Scale Explained: Tattoo Removal Sessions",
  description: "The Kirby-Desai scale scores skin type, location, ink color, ink amount, scarring and layering to predict laser tattoo removal sessions. See every score.",
  alternates: { canonical: "/kirby-desai-scale" },
};

const TABLES: { title: string; rows: [string, number][] }[] = [
  { title: "Skin type (Fitzpatrick)", rows: [["Type I", 1], ["Type II", 2], ["Type III", 3], ["Type IV", 4], ["Type V", 5], ["Type VI", 6]] },
  { title: "Location", rows: [["Head and neck", 1], ["Upper trunk", 2], ["Lower trunk", 3], ["Proximal extremity (upper arm, thigh)", 4], ["Distal extremity (forearm, hand, lower leg, foot)", 5]] },
  { title: "Ink color", rows: [["Black only", 1], ["Mostly black with some red", 2], ["Mostly black and red with other colors", 3], ["Multiple colors", 4]] },
  { title: "Amount of ink", rows: [["Amateur", 1], ["Minimal", 2], ["Moderate", 3], ["Significant", 4]] },
  { title: "Scarring and tissue change", rows: [["No scar", 0], ["Minimal", 1], ["Moderate", 3], ["Significant", 5]] },
  { title: "Layering", rows: [["No", 0], ["Yes", 2]] },
];

const FAQ = [
  { q: "What is the Kirby-Desai scale?", a: "A scoring system published in 2009 by Kirby, Desai and colleagues that adds up points for skin type, body location, ink color, amount of ink, scarring and layering. The total predicts how many laser treatment sessions a tattoo is likely to need." },
  { q: "How do I use the total score?", a: "In the original study the total score is approximately the number of treatments needed, with individual results varying by a couple of sessions either way. Sessions are normally spaced about 6 to 8 weeks apart." },
  { q: "Is this calculator the same as the Kirby-Desai scale?", a: "No. Our calculator uses the scale's factors to adjust a baseline session count, then adds a price estimate that comes from our own planning rates. The scale itself predicts sessions only, not cost." },
];

export default function Page() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <main>
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <nav className="text-sm text-gray-500"><Link href="/">Home</Link> / Kirby-Desai scale</nav>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">The Kirby-Desai scale: how tattoo removal sessions are predicted</h1>
        <div className="mt-4 rounded-r-xl border-l-4 border-primary bg-blue-50 px-5 py-4 text-ink">
          <div className="text-sm font-semibold text-primary">Short answer</div>
          <p className="mt-1">The Kirby-Desai scale gives points for six factors. Add them up and the total is roughly the number of laser sessions a tattoo will need.</p>
        </div>
        <p className="mt-4 text-gray-600">The scale comes from a 2009 study of laser tattoo removal. Clinics use it to explain why one tattoo clears in a handful of sessions and another needs many more. Below are the point values from the published tables.</p>
        {TABLES.map((t) => (
          <section key={t.title} className="mt-8">
            <h2 className="text-xl font-bold">{t.title}</h2>
            <div className="overflow-x-auto"><table className="mt-2 w-full min-w-[20rem] text-left text-sm"><thead><tr className="border-b border-line"><th className="py-2 pr-4">Category</th><th className="py-2">Points</th></tr></thead>
              <tbody>{t.rows.map(([l, p]) => (<tr key={l} className="border-b border-line"><td className="py-2 pr-4">{l}</td><td className="py-2">{p}</td></tr>))}</tbody></table></div>
          </section>
        ))}
        <h2 className="mt-10 text-2xl font-bold">Worked example</h2>
        <p className="mt-2 text-gray-600">A professional tattoo in mostly black ink with some red (2), on the upper arm (4), on skin type II (2), with a significant amount of ink (4), no scar (0) and no layering (0) scores 12, so about 12 sessions. A small amateur black tattoo on the upper trunk of skin type II scores 2 + 2 + 1 + 1 = 6.</p>
        <h2 className="mt-10 text-2xl font-bold">How our calculator uses it</h2>
        <p className="mt-2 text-gray-600">We use the same factors but start from a baseline and adjust, so our session numbers will not always equal a hand-calculated Kirby-Desai total. Try it with your own tattoo, then compare with what a clinic tells you.</p>
        <p className="mt-4"><Link className="text-primary underline" href="/">Use the tattoo removal cost calculator</Link> read <Link className="text-primary underline" href="/tattoo-removal-sessions">how many sessions removal takes</Link>, see <Link className="text-primary underline" href="/how-long-does-tattoo-removal-take">how long removal takes in months</Link>, or see <Link className="text-primary underline" href="/does-tattoo-removal-hurt">what removal feels like and how to care for the skin</Link>.</p>
        <h2 className="mt-10 text-2xl font-bold">Questions</h2>
        {FAQ.map((f) => (<div key={f.q} className="mt-4"><h3 className="font-semibold">{f.q}</h3><p className="mt-1 text-gray-600">{f.a}</p></div>))}
        <h2 className="mt-10 text-lg font-bold">Sources</h2><p className="mt-2 text-sm text-gray-500">Last updated December 13, 2026. Source: Kirby W, Desai A, et al., &quot;The Kirby-Desai scale: a proposed scale to assess tattoo-removal treatments&quot; (J Clin Aesthet Dermatol, 2009), <a className="underline" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2923953/" rel="noopener">full text</a>. Educational information, not medical advice.</p>
      </article>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
