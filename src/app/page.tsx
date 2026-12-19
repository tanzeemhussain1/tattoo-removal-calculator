import Calculator from "@/components/Calculator";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/Site";

const FAQ = [
  { q: "How much does tattoo removal cost?", a: "Most sources put laser tattoo removal at roughly $200 to $500 per session (RealSelf, Removery), while the American Society of Plastic Surgeons reports a higher national average of about $700. Size is the biggest driver of the price per session." },
  { q: "Can tattoos be 100% removed?", a: "Not always. The American Academy of Dermatology notes that a single laser cannot remove all ink colors and that a laser cannot safely break down all the layers of a tattoo in one session, and it does not promise complete removal. A 2015 clinical update (Ho and Goh) cites an online questionnaire of 157 people who had tattoo removal, in which only 38% reported complete removal. How much clears depends on the ink, the laser and the person, so ask a clinic what result to expect for your tattoo." },
  { q: "What is the average price to remove a tattoo?", a: "There is no single average, because sources measure different things. The American Society of Plastic Surgeons reports an average of $697 for laser skin treatments such as tattoo removal, and says that figure leaves out related expenses. RealSelf says a single laser session averages $200 to $500 in the U.S. Removery, a national chain, publishes pay-per-session prices from $221 (under 1 sq in) to $743 (25 to 88 sq in). Your total is the price per session times the number of sessions, so use the calculator for a range." },
  { q: "How many sessions will I need?", a: "A 2015 clinical review says an average of 7 to 10 treatments are often needed, but it varies widely. The Kirby-Desai scale scores skin type, location, ink colors, ink amount, scarring and layering, and the total roughly equals the number of sessions." },
  { q: "How long between sessions?", a: "A 2015 clinical review (Ho and Goh) says laser treatments can be repeated approximately every 8 weeks, and the studies it covers used gaps of 6 to 12 weeks, so your skin can heal and your body can clear the broken-up ink. Our estimates use 6 to 8 weeks, so 10 sessions take roughly 15 to 20 months." },
  { q: "Why do some colors cost more to remove?", a: "The Kirby-Desai scale gives black-only ink the fewest points, then adds points for red and other colors, and more points means more sessions and a higher total." },
  { q: "How long does it take to fade a tattoo for a cover-up?", a: "There is no standard number. You stop once the tattoo is light enough for your artist to cover, so the sessions needed depend on the tattoo and the design you plan, and your artist and clinic should advise. The factors that affect how fast a tattoo fades are in the Kirby-Desai scale." },
  { q: "Is package pricing cheaper than paying per session?", a: "Per-session pricing suits fading for a cover-up. For complete removal, a package usually costs less overall, but check what counts as a session and what happens if you need extra ones." },
  { q: "Does this calculator cover saline or other methods?", a: "No. The estimate assumes laser removal. Saline and other methods are not covered." },
  { q: "Is this estimate a quote?", a: "No. It is an educational estimate based on published research and public pricing. Only a clinic that examines your tattoo can give you an actual quote." },
];

const STEPS = [
  "Ask what counts as one session.",
  "Ask whether the price is per session or a package, and what happens if you need extra sessions.",
  "Ask which laser they use and how many sessions they expect for your ink colors.",
  "Ask about consultation, aftercare and other fees.",
  "Compare their total with your estimate range.",
];

const SOURCES = [
  { t: "Kirby W, Desai A. A Clinical Scale for Predicting Tattoo Removal Sessions (2009)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2923953/" },
  { t: "American Society of Plastic Surgeons: Tattoo removal cost", u: "https://www.plasticsurgery.org/cosmetic-procedures/tattoo-removal/cost" },
  { t: "RealSelf: Laser tattoo removal cost", u: "https://www.realself.com/laser-tattoo-removal/cost" },
  { t: "Removery: Tattoo removal cost per session", u: "https://www.removery.com" },
  { t: "American Academy of Dermatology: Tattoo removal, lasers outshine other methods", u: "https://www.aad.org/public/cosmetic/hair-removal/laser-tattoo-removal" },
  { t: "Ho SG, Goh CL. Laser tattoo removal: a clinical update (2015)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4411606" },
  { t: "ASDS: Tattoo removal", u: "https://www.asds.net" },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <main>
      <SiteHeader />

      <section id="calculator" className="scroll-mt-4 bg-slate-100 px-4 pb-14 pt-10">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Free tattoo removal cost calculator</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">How much does laser tattoo removal cost?</h1>
          <p className="mt-2 max-w-2xl text-gray-600">Answer eight quick questions for a personalized estimate and see exactly why. No email required.</p>
          <ul className="mt-3 mb-8 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-gray-700"><li>✓ Free, no signup</li><li>✓ Based on Kirby-Desai research</li><li>✓ Shows why, not just a number</li><li>✓ Updated December 2026</li></ul>
        </div>
        <Calculator exampleDefaults />
        <p className="mx-auto mt-4 max-w-6xl text-xs text-gray-500">Estimates assume laser removal; saline and other methods are not covered.</p>
      </section>

      <section id="clinic-quote" className="px-4 py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold">Got a Clinic Quote? Check It in 5 Steps</h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2">
            {STEPS.map((s, i) => (
              <li key={i} className="flex gap-4 rounded-xl border border-line bg-white p-4 shadow-sm">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-white">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="bg-section px-4 py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold">Frequently asked questions</h2>
          <div className="mt-6 divide-y divide-line rounded-xl border border-line bg-white">
            {FAQ.map((f) => (
              <details key={f.q} className="group p-4 hover:bg-section">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold [&::-webkit-details-marker]:hidden">{f.q}<span aria-hidden="true" className="text-xl font-normal text-primary group-open:hidden">+</span><span aria-hidden="true" className="hidden text-xl font-normal text-primary group-open:inline">−</span></summary>
                <p className="mt-2 text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-4 text-sm text-gray-600">Read more: <Link className="text-primary underline" href="/how-long-does-tattoo-removal-take">how long tattoo removal takes</Link>, <Link className="text-primary underline" href="/does-tattoo-removal-hurt">pain and healing</Link>, the <Link className="text-primary underline" href="/kirby-desai-scale">Kirby-Desai scale</Link>, <Link className="text-primary underline" href="/picosecond-vs-q-switched-lasers">picosecond vs Q-switched lasers</Link> and <Link className="text-primary underline" href="/removery-cost">Removery package vs. pay-per-session pricing</Link>.</p>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </section>

      <section id="sources" className="px-4 py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold">How we estimate, and our sources</h2>
          <p className="mt-2 text-sm text-gray-500">Last updated: December 2026</p>
          <p className="mt-4 text-gray-600">Session counts start from a baseline and adjust for the factors in the Kirby-Desai scale (skin type, location, ink colors, ink amount, layering). Prices combine a size-based price per session with a national US planning range, shown as a range with a 15% band. We do not adjust by state because we could not verify state-by-state clinic prices. One published benchmark: Removery lists $221 to $743 per session by size, and for a small tattoo over 12 sessions $3,768 pay-per-session against $2,199 for its Complete Removal Package (see our <a className="text-primary underline" href="/removery-cost">Removery cost breakdown</a>). See <a className="text-primary underline" href="/about">About &amp; methodology</a> for details. This is a simplified educational model, not the clinical scale itself, and not a quote.</p>
          <ul className="mt-4 list-disc space-y-1 pl-5">
            {SOURCES.map((s) => (<li key={s.u}><a className="text-primary underline" href={s.u} rel="noopener noreferrer" target="_blank">{s.t}</a></li>))}
          </ul>
        </div>
      </section>

      <section className="px-4 pb-14"><div className="mx-auto max-w-3xl"><h2 className="text-2xl font-bold">Cost guides</h2><p className="mt-2 text-gray-600">Popular: <Link className="text-primary underline" href="/laser-tattoo-removal-cost">laser tattoo removal cost</Link>, <Link className="text-primary underline" href="/tattoo-removal-cost-per-session">cost per session</Link>, <Link className="text-primary underline" href="/tattoo-removal-sessions">how many sessions</Link>, <Link className="text-primary underline" href="/how-long-does-tattoo-removal-take">how long it takes</Link>, <Link className="text-primary underline" href="/removery-cost">Removery cost</Link>. Browse estimates by <Link className="text-primary underline" href="/tattoo-removal-texas">state</Link>, <Link className="text-primary underline" href="/large-tattoo-removal-cost">size</Link>, <Link className="text-primary underline" href="/blue-ink-removal">ink color</Link> and more in our <Link className="text-primary underline" href="/tattoo-removal-cost">full guide list</Link>, or see <Link className="text-primary underline" href="/find-a-clinic">what to ask a clinic</Link>.</p></div></section>
      <SiteFooter />
    </main>
  );
}
