import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Calculator from "@/components/Calculator";
import { SiteHeader, SiteFooter } from "@/components/Site";
import { GUIDES, est, usd } from "@/lib/guides";
import { STATE_RULES, READ_DATE } from "@/lib/state-rules";

const REMERY_GUIDES = ["tattoo-removal-cost-per-session", "laser-tattoo-removal-cost"];
const REMERY_ROWS: [string, string][] = [["Extra small (under 1 sq in)", "$221"], ["Small (under 4 sq in)", "$328"], ["Medium (under 9 sq in)", "$428"], ["Large (under 16 sq in)", "$550"], ["Extra large (17 to 25 sq in)", "$650"], ["Extra extra large (25 to 88 sq in)", "$743"]];

export function generateStaticParams() { return GUIDES.map((g) => ({ slug: g.path })); }
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = GUIDES.find((x) => x.path === params.slug);
  if (!g) return {};
  return { title: g.title, description: g.description, alternates: { canonical: `/${g.path}` }, openGraph: { title: g.title, description: g.description, url: `https://tattooremovalcalculator.com/${g.path}` } };
}

export default function Guide({ params }: { params: { slug: string } }) {
  const g = GUIDES.find((x) => x.path === params.slug);
  if (!g) notFound();
  const e = est(g.input);
  const CITY_RULE: Record<string, string> = { atlanta: "GA", "new-york": "NY", houston: "TX", "los-angeles": "CA", chicago: "IL" };
  const rule = g.kind === "state" ? STATE_RULES[g.input.state] : g.kind === "city" && CITY_RULE[g.slug] ? STATE_RULES[CITY_RULE[g.slug]] : undefined;
  const related = GUIDES.filter((x) => x.kind === g.kind && x.slug !== g.slug).slice(0, 4);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const calcInitial = {
    size: g.input.size, colors: g.input.colors, location: g.input.location, state: g.input.state === "US_AVG" ? "" : g.input.state,
    coverup: g.input.coverup ? "yes" : "",
  };
  return (
    <main>
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <nav className="text-sm text-gray-500"><Link href="/">Home</Link> / <Link href="/tattoo-removal-cost">Cost guides</Link></nav>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{g.h1}</h1>
        <div className="mt-4 rounded-r-xl border-l-4 border-primary bg-blue-50 px-5 py-4 text-ink">
          <div className="text-sm font-semibold text-primary">Short answer</div>
          <p className="mt-1 text-gray-900">{`${g.h1.replace(/\?$/, "")}? In our model, about ${usd(e.perSessionCost)} per session, ${usd(e.totalCostLow)} to ${usd(e.totalCostHigh)} in total over ${e.sessionsLow} to ${e.sessionsHigh} sessions, taking ${e.timelineMonthsLow} to ${e.timelineMonthsHigh} months. These are planning estimates, not quotes.`}</p>
          <p className="mt-1 text-xs text-gray-500">Updated December 2026. Estimate based on the Kirby-Desai scale and our own planning rates; see About for method.</p>
        </div>
        <p className="mt-4 text-lg text-gray-600">{g.intro}</p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[["Per session", usd(e.perSessionCost)], ["Estimated total", `${usd(e.totalCostLow)}-${usd(e.totalCostHigh)}`], ["Sessions", `${e.sessionsLow}-${e.sessionsHigh}`], ["Timeline", `${e.timelineMonthsLow}-${e.timelineMonthsHigh} months`]].map(([l, v]) => (
            <div key={l} className="rounded-xl border border-line bg-section p-4"><div className="text-sm text-gray-500">{l}</div><div className="mt-1 text-xl font-bold">{v}</div></div>
          ))}
        </div>
        <p className="mt-2 text-xs italic text-gray-500">Example: medium professional black-ink tattoo, fair skin, unless the page says otherwise. Educational estimate, not a quote.</p>

        <h2 className="mt-10 text-2xl font-bold">Compare by {g.varyLabel.toLowerCase()}</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-section"><tr><th className="p-3">{g.varyLabel}</th><th className="p-3">Per session</th><th className="p-3">Total</th><th className="p-3">Sessions</th></tr></thead>
            <tbody>
              {g.rows.map((r) => { const x = est(r.input); return (
                <tr key={r.label} className="border-t border-line"><td className="p-3 font-medium">{r.label}</td><td className="p-3">{usd(x.perSessionCost)}</td><td className="p-3">{usd(x.totalCostLow)}-{usd(x.totalCostHigh)}</td><td className="p-3">{x.sessionsLow}-{x.sessionsHigh}</td></tr>
              ); })}
            </tbody>
          </table>
        </div>

        {REMERY_GUIDES.includes(g.path) && (
          <section className="mt-10">
            <h2 className="text-2xl font-bold">What one national chain publishes</h2>
            <p className="mt-2 text-gray-600">Removery, a national tattoo removal chain, lists these pay-as-you-go prices per session on its <a className="underline" href="https://removery.com/laser-tattoo-removal-cost-guide/price-per-session" rel="noopener">price-per-session page</a> (read December 12, 2026; <Link className="underline" href="/removery-cost">full Removery cost breakdown</Link>). The page lists no location differences and says prices exclude fees and taxes.</p>
            <div className="mt-3 overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[20rem] text-left text-sm">
                <thead className="bg-section"><tr><th className="p-3">Size (Removery)</th><th className="p-3">Per session</th></tr></thead>
                <tbody>{REMERY_ROWS.map((r) => (<tr key={r[0]} className="border-t border-line"><td className="p-3">{r[0]}</td><td className="p-3">{r[1]}</td></tr>))}</tbody>
              </table>
            </div>
            <p className="mt-2 text-sm text-gray-500">This is one chain&apos;s price list, not a market average, and its size bands differ slightly from ours. Our estimates use planning midpoints across several published sources (see <Link className="underline" href="/about">how we estimate</Link>), so they will not match any single clinic. Get at least two quotes.</p>
          </section>
        )}

        {rule && (
          <section className="mt-10">
            <h2 className="text-2xl font-bold">{`Who can legally operate the laser in ${rule.state}?`}</h2>
            <p className="mt-2 text-gray-700">{rule.summary}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-600">{rule.points.map((p) => (<li key={p}>{p}</li>))}</ul>
            <p className="mt-3 text-sm text-gray-500">Official sources (read {READ_DATE}): {rule.sources.map((s, i) => (<span key={s.u}>{i > 0 ? "; " : ""}<a className="underline" href={s.u} rel="noopener">{s.t}</a></span>))}.{rule.caveat ? ` ${rule.caveat}` : ""}</p>
            <p className="mt-2 text-sm text-gray-500">General information, not legal advice. Rules change, so confirm with the state board. When you book, ask who will operate the laser and who supervises them.</p>
          </section>
        )}

        <h2 className="mt-10 text-2xl font-bold">Why the estimate looks like this</h2>
        <p className="mt-2 text-gray-600">{g.why}</p>
        <h3 className="mt-6 text-lg font-semibold">How this estimate is built</h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-gray-700">
          <li>Start from a baseline of 6 sessions (a small, amateur, black tattoo on an upper arm or thigh, older than 5 years, on light skin).</li>
          {e.whyFactors.map((f) => (<li key={f.name}><strong>{f.name} ({f.impact}).</strong> {f.reason}</li>))}
          <li>Show a range of plus or minus 2 sessions, because the Kirby-Desai study found individual results vary by roughly that much.</li>
          <li>Price per session comes from the size band ({usd(e.perSessionCost)} here), then total cost is that price (plus or minus 15%) times the session range.</li>
        </ol>
        <p className="mt-3 text-sm text-gray-500"><Link className="underline" href="/kirby-desai-scale">See every Kirby-Desai score</Link>. Wondering about discomfort and healing? <Link className="underline" href="/does-tattoo-removal-hurt">Pain and aftercare basics</Link>. Want it in months? <Link className="underline" href="/how-long-does-tattoo-removal-take">How long removal takes</Link>. The factors shown are the largest ones for this tattoo. Source: Kirby W, Desai A, et al., &quot;The Kirby-Desai scale: a proposed scale to assess tattoo-removal treatments&quot; (J Clin Aesthet Dermatol, 2009), <a className="underline" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2923953/" rel="noopener">full text</a>. Per-session prices are our own planning figures, not clinic quotes. Educational information, not medical advice: a licensed clinician must assess your tattoo.</p>
        {e.whyFactors.length > 0 && (
          <ul className="mt-3 space-y-2">{e.whyFactors.map((f) => (<li key={f.name} className="rounded-lg border border-line p-3 text-sm"><strong>{f.name}</strong> ({f.impact}): {f.reason}</li>))}</ul>
        )}

        <h2 className="mt-10 text-2xl font-bold">Get your own estimate</h2>
      </article>
      <section className="bg-section px-4 py-10"><Calculator initial={calcInitial} /></section>
      <article className="mx-auto max-w-3xl px-4 py-12">
        <h2 className="text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-4 divide-y divide-line rounded-xl border border-line">
          {g.faq.map((f) => (<details key={f.q} className="p-4"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-2 text-gray-600">{f.a}</p></details>))}
        </div>
        {related.length > 0 && (<>
          <h2 className="mt-10 text-xl font-bold">Related guides</h2>
          <ul className="mt-2 list-disc pl-5">{related.map((r) => (<li key={r.slug}><Link className="text-primary underline" href={`/${r.path}`}>{r.h1}</Link></li>))}</ul>
        </>)}
        <p className="mt-8 text-sm text-gray-500">Next: <Link className="text-primary underline" href="/find-a-clinic">what to ask a clinic</Link>. Sources and methods are on the <Link className="text-primary underline" href="/about">About page</Link>.</p>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </article>
      <SiteFooter />
    </main>
  );
}
