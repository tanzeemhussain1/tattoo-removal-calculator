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
  { q: "Does insurance cover tattoo removal?", a: "Usually not. GoodRx reports that insurance will not cover tattoo removal, although some community programs offer free removal to people who qualify. Ask the clinic about payment plans before you start." },
  { q: "Does skin tone change the price?", a: "It can change the number of sessions, which changes the total. The Kirby-Desai scale scores skin type from I to VI, with darker types scoring more points and so more sessions, and GoodRx notes that darker skin tones typically need more treatments. Choose a clinic that is experienced with your skin type." },
  { q: "Should I use a payment plan or medical credit card?", a: "Compare the interest rate before you sign. GoodRx advises comparing medical credit card interest rates with ordinary credit card rates and asking the clinic about plans before you start. A plan only helps if the total you pay, including interest, still fits your budget." },
  { q: "Is there free or low-cost tattoo removal?", a: "Sometimes. GoodRx notes that some community programs offer free or low-cost removal to people who qualify. Availability and rules depend on where you live, so search for programs near you and ask clinics whether they run any." },
  { q: "Is a picosecond laser worth the extra cost?", a: "The evidence is mixed. A 2016 systematic review found only sparse evidence that picosecond lasers clear tattoos better than Q-switched lasers, so ask a clinic how many sessions it expects with each laser before you pay more per session." },
  { q: "Is this estimate a quote?", a: "No. It is an educational estimate based on published research and public pricing. Only a clinic that examines your tattoo can give you an actual quote." },
];

const STEPS = [
  "Ask what counts as one session.",
  "Ask whether the price is per session or a package, and what happens if you need extra sessions.",
  "Ask which laser they use and how many sessions they expect for your ink colors.",
  "Ask about consultation, aftercare and other fees.",
  "Compare their total with your estimate range.",
];

const GLANCE = [
  { size: "Extra small", area: "under 1 sq in, about a coin", per: "$170", sessions: "6 to 10", total: "$867 to $1,955", time: "12 to 16 months" },
  { size: "Small", area: "1 to 4 sq in, about a matchbook", per: "$250", sessions: "6 to 10", total: "$1,275 to $2,875", time: "12 to 16 months" },
  { size: "Medium", area: "4 to 9 sq in, credit card to palm", per: "$350", sessions: "8 to 12", total: "$2,380 to $4,830", time: "15 to 20 months" },
  { size: "Large", area: "9 to 25 sq in, bigger than a palm", per: "$600", sessions: "10 to 14", total: "$5,100 to $9,660", time: "18 to 24 months" },
  { size: "Extra large", area: "over 25 sq in, sleeve or back piece", per: "$800", sessions: "11 to 15", total: "$7,480 to $13,800", time: "20 to 26 months" },
];

const NATIONAL = [
  { src: "RealSelf", fig: "$200 to $500 per session", note: "Typical single session in the US", u: "https://www.realself.com/nonsurgical/tattoo-removal/cost" },
  { src: "American Society of Plastic Surgeons", fig: "About $697 per session", note: "Average for laser skin treatments, which includes tattoo removal", u: "https://www.plasticsurgery.org/cosmetic-procedures/tattoo-removal/cost" },
  { src: "Removery", fig: "$221 to $743 per session", note: "Pay-per-session price by size, from under 1 sq in up to 88 sq in", u: "https://www.removery.com" },
  { src: "LaserAway", fig: "$100 to $960 per treatment", note: "Its own range by size, with the low end tied to packages", u: "https://www.laseraway.com/faqs/tattoo-removal/how-much-does-laser-tattoo-removal-cost" },
  { src: "CareCredit (as cited by LaserAway)", fig: "About $353 per session", note: "Reported range of $272 to $659", u: "https://www.laseraway.com/faqs/tattoo-removal/how-much-does-laser-tattoo-removal-cost" },
];

const PRICING_MODELS = [
  { t: "By size tier", d: "A flat price for a size band, often explained with everyday objects such as a credit card or a postage stamp." },
  { t: "By square inch", d: "The clinic measures your tattoo and multiplies the area by a rate. Complex or dense designs can sit at the higher end." },
  { t: "Flat fee per session", d: "One price per visit whatever the size, which is simple but can hide a limit on how much it covers." },
];

const FACTORS = [
  { t: "Skin type", d: "Darker skin tones usually need a more careful approach, and the Kirby-Desai scale scores skin type." },
  { t: "Location", d: "The scale scores body areas by distance from the heart. Head and neck score lowest, hands and feet highest." },
  { t: "Ink colors", d: "Black-only ink scores lowest. Red and other colors add points, and green, blue and yellow are the hardest." },
  { t: "Amount of ink", d: "More ink and denser ink score more points and mean more sessions." },
  { t: "Scarring", d: "Existing scar tissue adds points and can make clearing slower." },
  { t: "Layering", d: "A cover-up over an older tattoo adds points because there is more ink to break up." },
];

const SAVE = [
  { t: "Compare the total, not the session price", d: "A low price per session can still cost more if you need many extra visits. Ask what the clinic expects for your ink colors." },
  { t: "Ask whether a package fits your goal", d: "For complete removal a package usually costs less overall. For fading before a cover-up, paying per session can suit you better." },
  { t: "Check the fine print on a session", d: "Ask what counts as one session, whether a consultation is charged, and what aftercare costs." },
  { t: "Know that insurance rarely helps", d: "GoodRx reports insurance will not cover tattoo removal, though some community programs offer free removal if you qualify." },
];

const GUIDES = [
  { h: "/tattoo-removal-cost", t: "Tattoo removal cost guide" },
  { h: "/kirby-desai-scale", t: "Kirby-Desai scale explained" },
  { h: "/how-long-does-tattoo-removal-take", t: "How long removal takes" },
  { h: "/does-tattoo-removal-hurt", t: "Does it hurt?" },
  { h: "/picosecond-vs-q-switched-lasers", t: "Picosecond vs Q-switched" },
  { h: "/removery-cost", t: "Removery cost" },
  { h: "/tattoo-removal-california", t: "California guide" },
  { h: "/tattoo-removal-texas", t: "Texas guide" },
  { h: "/tattoo-removal-new-york", t: "New York guide" },
  { h: "/tattoo-removal-florida", t: "Florida guide" },
  { h: "/tattoo-removal-illinois", t: "Illinois guide" },
  { h: "/find-a-clinic", t: "Find a clinic" },
];

const SOURCES = [
  { t: "Kirby W, Desai A. A Clinical Scale for Predicting Tattoo Removal Sessions (2009)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2923953/" },
  { t: "American Society of Plastic Surgeons: Tattoo removal cost", u: "https://www.plasticsurgery.org/cosmetic-procedures/tattoo-removal/cost" },
  { t: "RealSelf: Laser tattoo removal cost", u: "https://www.realself.com/laser-tattoo-removal/cost" },
  { t: "Removery: Tattoo removal cost per session", u: "https://www.removery.com" },
  { t: "American Academy of Dermatology: Tattoo removal, lasers outshine other methods", u: "https://www.aad.org/public/cosmetic/hair-removal/laser-tattoo-removal" },
  { t: "Ho SG, Goh CL. Laser tattoo removal: a clinical update (2015)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4411606" },
  { t: "ASDS: Tattoo removal", u: "https://www.asds.net" },
  { t: "LaserAway: How much does laser tattoo removal cost", u: "https://www.laseraway.com/faqs/tattoo-removal/how-much-does-laser-tattoo-removal-cost" },
  { t: "GoodRx: Tattoo removal cost", u: "https://www.goodrx.com/health-topic/dermatology/tattoo-removal-cost" },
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

      <section id="calculator" className="scroll-mt-4 bg-gradient-to-b from-blue-50 via-slate-50 to-slate-100 px-4 pb-14 pt-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Free tattoo removal cost calculator</p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">How much does laser tattoo removal cost?</h1>
          <p className="mt-2 max-w-2xl text-gray-600">Answer eight quick questions for a personalized estimate and see exactly why. No email required.</p>
          <ul className="mt-3 mb-8 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-gray-700"><li>✓ Free, no signup</li><li>✓ Based on Kirby-Desai research</li><li>✓ Shows why, not just a number</li><li>✓ Updated December 2026</li></ul>
        </div>
        <Calculator exampleDefaults />
        <p className="mx-auto mt-4 max-w-6xl text-xs text-gray-500">Estimates assume laser removal; saline and other methods are not covered.</p>
      </section>

      <section id="key-takeaways" className="px-4 pt-14">
        <div className="mx-auto max-w-5xl rounded-3xl border border-primary/20 bg-blue-50 p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Key takeaways</p>
          <ul className="mt-3 grid gap-3 text-gray-800 sm:grid-cols-2">
            <li>Published figures run from about $200 to $500 per session (RealSelf) up to an average near $697 (ASPS), because each source measures something different.</li>
            <li>The total matters more than the session price. It is the price per session times the number of sessions, which depends on size, ink, location and skin type.</li>
            <li>Insurance usually does not cover removal, so ask about payment plans and compare interest rates.</li>
            <li>Ask every clinic what counts as one session and whether a package fits your goal.</li>
          </ul>
          <p className="mt-4 text-xs text-gray-500">Prices checked December 2026. Independent and educational; not medically reviewed, and not a quote.</p>
        </div>
      </section>

      <section id="at-a-glance" className="px-4 py-14">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Cost at a glance</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight">Laser tattoo removal cost by size</h2>
          <p className="mt-3 max-w-3xl text-gray-600">These are our planning figures for a black-ink tattoo on the arm, on skin type III, treated by a professional. Colors, location, scarring and layering move the numbers, so use the calculator above for your own range.</p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-section text-xs uppercase tracking-wide text-gray-500">
                <tr><th className="p-4">Size</th><th className="p-4">Per session</th><th className="p-4">Sessions</th><th className="p-4">Total range</th><th className="p-4">Timeline</th></tr>
              </thead>
              <tbody className="divide-y divide-line">
                {GLANCE.map((g) => (
                  <tr key={g.size}><td className="p-4 font-semibold">{g.size}<span className="block text-xs font-normal text-gray-500">{g.area}</span></td><td className="p-4">{g.per}</td><td className="p-4">{g.sessions}</td><td className="p-4 font-semibold text-primary">{g.total}</td><td className="p-4">{g.time}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3"><a href="#calculator" className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">Get my personal estimate</a><span className="text-sm text-gray-500">Takes about a minute. No email needed.</span></div>
          <p className="mt-3 text-xs text-gray-500">Planning estimates, not quotes. Per-session figures are our midpoints of published ranges and include a 15% price margin in the total. Sessions are spaced 6 to 8 weeks apart.</p>
        </div>
      </section>

      <section id="national-prices" className="bg-section px-4 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold tracking-tight">What published sources report per session</h2>
          <p className="mt-3 max-w-3xl text-gray-600">Numbers online disagree because each source measures something different: one treatment type, one company, or a different year. GoodRx, for example, cites an older American Society of Plastic Surgeons figure of $423 from 2020, while the society now reports about $697.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {NATIONAL.map((n) => (
              <a key={n.src} href={n.u} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{n.src}</p>
                <p className="mt-2 text-xl font-bold text-primary">{n.fig}</p>
                <p className="mt-1 text-sm text-gray-600">{n.note}</p>
              </a>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900"><b>Why the numbers disagree.</b> One source may count a single treatment type, another averages many laser skin procedures, a third is one company&apos;s own price list, and some figures are from different years. Treat them as a range of what people report, not as a promise for your tattoo.</div>
          <h3 className="mt-10 text-xl font-semibold">How clinics price a session</h3>
          <p className="mt-2 text-gray-600">RealSelf notes that providers use different pricing policies, so two quotes are only comparable once you know which model each one uses.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {PRICING_MODELS.map((m) => (
              <div key={m.t} className="rounded-2xl border border-line bg-white p-5"><p className="font-semibold">{m.t}</p><p className="mt-1 text-sm text-gray-600">{m.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="worked-example" className="bg-section px-4 py-14">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Worked example</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight">How one estimate is built</h2>
          <p className="mt-3 max-w-3xl text-gray-600">A medium (4 to 9 sq in), black-ink, professionally done tattoo on the arm, five or more years old, on skin type III. This is how our model gets from those answers to a range. The session adjustments are our own model, informed by the Kirby-Desai scale, not scores copied from the paper.</p>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">Step 1 · Sessions</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex justify-between"><span>Baseline</span><b>6</b></li>
                <li className="flex justify-between"><span>Medium size</span><b>+2</b></li>
                <li className="flex justify-between"><span>Professional ink</span><b>+2</b></li>
                <li className="flex justify-between border-t border-line pt-2"><span>Expected sessions</span><b>10</b></li>
              </ul>
              <p className="mt-3 text-xs text-gray-500">We show 2 either side, so 8 to 12.</p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">Step 2 · Price</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex justify-between"><span>Medium size per session</span><b>$350</b></li>
                <li className="flex justify-between"><span>Low (15% under)</span><b>$297.50</b></li>
                <li className="flex justify-between"><span>High (15% over)</span><b>$402.50</b></li>
              </ul>
              <p className="mt-3 text-xs text-gray-500">The margin covers regional and clinic differences.</p>
            </div>
            <div className="rounded-2xl border border-primary/30 bg-blue-50 p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">Step 3 · Total</p>
              <p className="mt-3 text-3xl font-extrabold text-primary">$2,380 to $4,830</p>
              <p className="mt-2 text-sm text-gray-600">Low price times fewest sessions, to high price times most sessions. Timeline: 15 to 20 months at 6 to 8 weeks between sessions.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="factors" className="px-4 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold tracking-tight">What decides how many sessions you need</h2>
          <p className="mt-3 max-w-3xl text-gray-600">More sessions is the biggest driver of total cost. The Kirby-Desai scale scores six factors, and the total roughly equals the number of treatments. <Link className="text-primary underline" href="/kirby-desai-scale">Read the full scale explained</Link>.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FACTORS.map((f, i) => (
              <div key={f.t} className="rounded-2xl border border-line bg-white p-5 shadow-sm">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-primary">{i + 1}</span>
                <p className="mt-3 font-semibold">{f.t}</p>
                <p className="mt-1 text-sm text-gray-600">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="clinic-quote" className="bg-blue-50 px-4 py-14">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Before you pay</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight">Got a clinic quote? Check it in 5 steps</h2>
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

      <section id="save-money" className="bg-section px-4 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold tracking-tight">How to avoid overpaying</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {SAVE.map((x) => (
              <div key={x.t} className="rounded-2xl border border-line bg-white p-5 shadow-sm"><p className="font-semibold">{x.t}</p><p className="mt-1 text-sm text-gray-600">{x.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="px-4 py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight">Frequently asked questions</h2>
          <div className="mt-6 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-line bg-white p-5 shadow-sm transition open:border-primary/40 open:shadow-md hover:border-primary/40">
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
          <h2 className="text-3xl font-bold tracking-tight">How we estimate, and our sources</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[["1","Sessions","Start from a baseline, then adjust for Kirby-Desai factors."],["2","Price","A size-based per-session price from published ranges, with a 15% margin."],["3","Total","Sessions times price, shown as a range, never a single promise."]].map(([n,t,d]) => (<div key={t} className="rounded-xl border border-line bg-white p-4"><span className="text-xs font-bold text-primary">STEP {n}</span><p className="mt-1 font-semibold">{t}</p><p className="mt-1 text-sm text-gray-600">{d}</p></div>))}
          </div>
          <p className="mt-2 text-sm text-gray-500">Last updated: December 2026</p>
          <p className="mt-4 text-gray-600">Session counts start from a baseline and adjust for the factors in the Kirby-Desai scale (skin type, location, ink colors, ink amount, layering). Prices combine a size-based price per session with a national US planning range, shown as a range with a 15% band. We do not adjust by state because we could not verify state-by-state clinic prices. One published benchmark: Removery lists $221 to $743 per session by size, and for a small tattoo over 12 sessions $3,768 pay-per-session against $2,199 for its Complete Removal Package (see our <a className="text-primary underline" href="/removery-cost">Removery cost breakdown</a>). See <a className="text-primary underline" href="/about">About &amp; methodology</a> for details. This is a simplified educational model, not the clinical scale itself, and not a quote.</p>
          <ul className="mt-4 list-disc space-y-1 pl-5">
            {SOURCES.map((s) => (<li key={s.u}><a className="text-primary underline" href={s.u} rel="noopener noreferrer" target="_blank">{s.t}</a></li>))}
          </ul>
        </div>
      </section>

      <section id="bottom-line" className="px-4 pb-14">
        <div className="mx-auto grid max-w-5xl gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold tracking-tight">The bottom line</h2>
            <p className="mt-3 text-gray-600">Budget for the whole course of treatment, not one visit. Use the calculator for a range, collect two or three clinic quotes, and compare the total, the laser used and what a session includes. Complete removal is not always possible, and the American Academy of Dermatology notes that a single laser cannot remove every ink color, so ask what result a clinic expects for your tattoo.</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold tracking-tight">Why trust this page</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-600">
              <li>We are independent and not a clinic. We take no payment from clinics today, and any sponsored placement added later will be clearly labelled.</li>
              <li>Every figure is either linked to a published source or labelled as our own planning estimate.</li>
              <li>We show the working, so you can see why your estimate is what it is.</li>
              <li>We are not medical professionals and this page is not medical advice. Read our <Link className="text-primary underline" href="/disclaimer">disclaimer</Link>.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="px-4 pb-10">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 p-8 text-center text-white shadow-lg sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">See your own range in a minute</h2>
          <p className="mx-auto mt-2 max-w-xl text-blue-100">Eight questions, a clear estimate and the reasons behind it. Independent and free.</p>
          <a href="#calculator" className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50">Calculate my cost</a>
        </div>
      </section>

      <section className="px-4 pb-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold">Guides and state rules</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GUIDES.map((g) => (<Link key={g.h} href={g.h} className="rounded-xl border border-line bg-white px-4 py-3 text-sm font-medium transition hover:border-primary hover:text-primary">{g.t} <span aria-hidden="true">&rarr;</span></Link>))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
