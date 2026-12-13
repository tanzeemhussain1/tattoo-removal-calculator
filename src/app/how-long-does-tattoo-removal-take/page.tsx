import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/Site";

export const metadata: Metadata = {
  title: "How Long Does Tattoo Removal Take? Timeline by Sessions",
  description: "Tattoo removal takes sessions spaced about 6 to 8 weeks apart. See how session count turns into months, with examples and the sources behind the numbers.",
  alternates: { canonical: "/how-long-does-tattoo-removal-take" },
};

const KD = "https://pmc.ncbi.nlm.nih.gov/articles/PMC2923953/";
const AAD = "https://www.aad.org/public/cosmetic/hair-removal/laser-tattoo-removal";
const HG = "https://pmc.ncbi.nlm.nih.gov/articles/PMC4411606/";

const ROWS: [string, string, string][] = [
  ["6", "9 to 12 months", "A small, simple tattoo with a low score"],
  ["8", "12 to 16 months", "A typical black tattoo on lighter skin"],
  ["10", "15 to 20 months", "A moderate tattoo with some color or a farther-from-the-heart location"],
  ["12", "18 to 24 months", "A larger or denser tattoo"],
  ["15", "22 to 30 months", "A dense, multi-color or layered tattoo"],
];

const FAQ = [
  { q: "How long does tattoo removal take?", a: "It depends on how many sessions the tattoo needs. Sessions are spaced about 6 to 8 weeks apart, so the total is roughly the number of sessions multiplied by 1.5 to 2 months. A tattoo that needs 10 sessions takes about 15 to 20 months." },
  { q: "How long should I wait between laser tattoo removal sessions?", a: "A 2015 clinical review says laser treatments can be repeated approximately every 8 weeks. The studies it covers used intervals from 6 to 12 weeks. Your provider will set the timing for your skin." },
  { q: "Can I get sessions closer together to finish faster?", a: "The American Academy of Dermatology says time between treatments is necessary, because skin needs to heal and the body needs time to flush out the ink. Ask your provider before shortening any interval." },
  { q: "How many sessions does a tattoo need?", a: "The Kirby-Desai scale scores six factors and the total roughly equals the number of sessions. A 2015 review says an average of 7 to 10 treatments are often needed. Your own number can be higher or lower." },
  { q: "Does the first session remove the most ink?", a: "The American Academy of Dermatology says a laser cannot safely break down all the layers in one session, which is why several treatments are needed. It does not give a figure for how much fades each time." },
];

export default function Page() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <main>
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <nav className="text-sm text-gray-500"><Link href="/">Home</Link> / How long it takes</nav>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">How long does tattoo removal take?</h1>
        <div className="mt-4 rounded-r-xl border-l-4 border-primary bg-blue-50 px-5 py-4 text-ink">
          <div className="text-sm font-semibold text-primary">Short answer</div>
          <p className="mt-1">Multiply the number of sessions your tattoo needs by about 1.5 to 2 months. A tattoo that needs 8 to 12 sessions takes roughly 12 to 24 months. Your own timeline depends on your session count.</p>
        </div>
        <p className="mt-4 text-sm text-gray-500">Educational information, not medical advice. Your provider sets the schedule.</p>

        <h2 className="mt-10 text-2xl font-bold">The timeline has two parts</h2>
        <p className="mt-2 text-gray-600"><strong>1. How many sessions.</strong> A laser cannot safely clear all the ink in one visit, so most tattoos need several. <Link className="text-primary underline" href="/kirby-desai-scale">The Kirby-Desai scale</Link> scores skin type, location, ink color, amount of ink, scarring and layering, and the total roughly equals the number of sessions. A 2015 clinical review says an average of 7 to 10 treatments are often needed.</p>
        <p className="mt-3 text-gray-600"><strong>2. The wait between sessions.</strong> The same review says treatments can be repeated approximately every 8 weeks, and the studies it covers used gaps of 6 to 12 weeks. The American Academy of Dermatology explains why: the skin needs time to heal and the body needs time to flush out the ink. See <Link className="text-primary underline" href="/does-tattoo-removal-hurt">what healing between sessions looks like</Link>.</p>

        <h2 className="mt-10 text-2xl font-bold">From sessions to months</h2>
        <p className="mt-2 text-gray-600">These are our own calculations: sessions multiplied by 6 to 8 weeks (1.5 to 2 months). They are examples, not predictions for your tattoo, and the descriptions are illustrative.</p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[20rem] text-left text-sm">
            <thead><tr className="border-b border-line"><th className="py-2 pr-4">Sessions</th><th className="py-2 pr-4">Approximate time</th><th className="py-2">Example</th></tr></thead>
            <tbody>{ROWS.map((r) => (<tr key={r[0]} className="border-b border-line"><td className="py-2 pr-4">{r[0]}</td><td className="py-2 pr-4">{r[1]}</td><td className="py-2 text-gray-600">{r[2]}</td></tr>))}</tbody>
          </table>
        </div>

        <h2 className="mt-10 text-2xl font-bold">Why sessions cannot be rushed</h2>
        <p className="mt-2 text-gray-600">The American Academy of Dermatology says time between treatments is necessary for your health. Booking sessions closer together to finish sooner is a question for your provider, not something to plan around.</p>

        <div className="mt-8 rounded-xl border border-line bg-section p-4">
          <div className="font-semibold">Get your own timeline</div>
          <p className="mt-1 text-gray-600">Enter your tattoo details and the <Link className="text-primary underline" href="/">calculator</Link> shows an estimated session count, timeline in months, cost and why. See also <Link className="text-primary underline" href="/tattoo-removal-sessions">how many sessions</Link> and the <Link className="text-primary underline" href="/laser-tattoo-removal-cost">cost of laser removal</Link>.</p>
        </div>

        <h2 className="mt-10 text-2xl font-bold">Questions</h2>
        {FAQ.map((f) => (<div key={f.q} className="mt-4"><h3 className="font-semibold">{f.q}</h3><p className="mt-1 text-gray-600">{f.a}</p></div>))}
        <section className="mt-10 border-t border-line pt-6">
          <h2 className="text-lg font-bold">Sources</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-gray-600">
            <li><a className="underline" href={KD} rel="noopener">Kirby W, Desai A, et al. The Kirby-Desai scale: a proposed scale to assess tattoo-removal treatments. J Clin Aesthet Dermatol. 2009</a></li>
            <li><a className="underline" href={AAD} rel="noopener">American Academy of Dermatology: Laser tattoo removal</a></li>
            <li><a className="underline" href={HG} rel="noopener">Ho SGY, Goh CL. Laser tattoo removal: a clinical update. J Cutan Aesthet Surg. 2015 (PMID 25949017)</a></li>
          </ul>
          <p className="mt-3 text-sm text-gray-500">Last updated December 13, 2026. Month figures are our arithmetic from the session counts and intervals above.</p>
        </section>
      </article>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
