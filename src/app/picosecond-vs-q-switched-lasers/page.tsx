import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/Site";

export const metadata: Metadata = {
  title: "Picosecond vs Q-Switched Laser for Tattoo Removal",
  description: "What peer-reviewed reviews say about picosecond and Q-switched lasers for tattoo removal: pulse duration, wavelengths by ink color, evidence quality and skin type.",
  alternates: { canonical: "/picosecond-vs-q-switched-lasers" },
};

const HG = "https://pmc.ncbi.nlm.nih.gov/articles/PMC4411606/";
const RE = "https://pubmed.ncbi.nlm.nih.gov/27311768/";
const GU = "https://pubmed.ncbi.nlm.nih.gov/32763326/";

const WAVES: [string, string][] = [
  ["Black and blue ink", "Q-switched ruby (694 nm), Nd:YAG (1064 nm) or alexandrite (755 nm)"],
  ["Red, orange and red-brown ink", "532 nm"],
  ["Green ink", "Q-switched alexandrite is considered the modality of choice; green is recalcitrant to Nd:YAG"],
  ["Purple and violet ink", "Q-switched ruby works well"],
];

const TABLE: [string, string, string][] = [
  ["Pulse duration", "Nanosecond range", "Picosecond range (10⁻¹² seconds)"],
  ["Black ink", "Effective", "Effective"],
  ["Blue, green and yellow ink", "Effective, but a 2022 review found picosecond lasers superior", "A 2022 review found superiority for these pigments"],
  ["Evidence that picosecond clears faster overall", "Q-switched Nd:YAG described as safe and effective (2022 review)", "Sparse; most studies small and non-comparative"],
  ["Darker skin types", "Ho & Goh recommend Q-switched Nd:YAG to reduce pigment-change risk", "No picosecond-specific safety data in the reviews we used"],
];

const FAQ = [
  { q: "Is a picosecond laser better than a Q-switched laser for tattoo removal?", a: "The evidence is mixed. A 2016 systematic review found sparse evidence that picosecond lasers are more effective than nanosecond ones, and most of its studies were non-comparative with medium to high risk of bias. A 2022 systematic review found both types effective for black ink and picosecond lasers superior for blue, green and yellow pigments." },
  { q: "What is the difference between picosecond and Q-switched lasers?", a: "The difference is pulse duration. A 2015 clinical review says tattoo removal needs very short pulses in the nanosecond or picosecond range, and picosecond lasers have a pulse duration of 10⁻¹² seconds. Wavelength is a separate setting that matters for ink color." },
  { q: "Does a picosecond laser remove all ink colors?", a: "No. Each laser still needs a wavelength that suits the ink. The 2015 review lists 694, 755 and 1064 nm for black and blue ink and 532 nm for red, orange and red-brown ink, and it names alexandrite as the modality of choice for green." },
  { q: "Do picosecond lasers need fewer sessions?", a: "Some small studies report 75% clearance after 2 to 4 treatments with a picosecond alexandrite laser, but the 2015 review notes the picosecond evidence comes from small studies and gives no direct session-count comparison. The 2016 review found 69 to 100% of tattoos reached over 70% clearance after 1 to 10 treatments." },
  { q: "Which laser is safer for darker skin?", a: "The 2015 review says patients with darker skin types are at higher risk of complications and recommends Q-switched Nd:YAG to reduce the risk of post-inflammatory hyper- and hypopigmentation. The reviews we used report no picosecond-specific dyspigmentation data, so ask your provider about test spots and their experience." },
  { q: "What should I ask a clinic about its laser?", a: "Ask which laser and wavelengths they use for your ink colors, how many sessions they expect, and how they treat your skin type." },
];

export default function Page() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <main>
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <nav className="text-sm text-gray-500"><Link href="/">Home</Link> / Picosecond vs Q-switched lasers</nav>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Picosecond vs Q-switched lasers for tattoo removal</h1>
        <div className="mt-4 rounded-r-xl border-l-4 border-primary bg-blue-50 px-5 py-4 text-ink">
          <div className="text-sm font-semibold text-primary">Short answer</div>
          <p className="mt-1">Both laser types remove tattoos, and both work on black ink. Peer-reviewed evidence that picosecond lasers clear tattoos faster overall is sparse, though a 2022 review found them superior for blue, green and yellow ink. Which laser suits you also depends on its wavelength and your skin type.</p>
        </div>
        <p className="mt-4 text-sm text-gray-500">Based on three peer-reviewed sources, listed below. Educational information, not medical advice. A provider must assess your tattoo and skin.</p>

        <h2 className="mt-10 text-2xl font-bold">Pulse duration: what the two names mean</h2>
        <p className="mt-2 text-gray-600">Tattoo ink sits inside skin cells. A 2015 clinical review says removing it needs rapid heating with very short pulses, in the nanosecond or picosecond range, to rupture the pigment-containing cells. Q-switched lasers work in the nanosecond range. Picosecond lasers have a pulse duration of 10⁻¹² seconds and are described in that review as the newest lasers, promising fast and efficacious removal, based on small studies.</p>

        <h2 className="mt-10 text-2xl font-bold">Wavelength: a separate choice that depends on ink color</h2>
        <p className="mt-2 text-gray-600">Pulse duration and wavelength are two different settings. A picosecond laser still needs a wavelength that the ink absorbs. The 2015 review lists:</p>
        <div className="mt-3 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[20rem] text-left text-sm">
            <thead className="bg-section"><tr><th className="p-3">Ink color</th><th className="p-3">Wavelength or laser (Q-switched)</th></tr></thead>
            <tbody>{WAVES.map((r) => (<tr key={r[0]} className="border-t border-line"><td className="p-3 font-medium">{r[0]}</td><td className="p-3">{r[1]}</td></tr>))}</tbody>
          </table>
        </div>
        <p className="mt-2 text-sm text-gray-500">Source: Ho and Goh, 2015. The wavelengths above are for Q-switched lasers. The 2016 review found most picosecond studies used 755, 758, 795 and 1064 nm lasers, mostly on black and blue ink.</p>

        <h2 className="mt-10 text-2xl font-bold">What the reviews found</h2>
        <h3 className="mt-4 text-lg font-semibold">Reiter et al., 2016 (systematic review of picosecond lasers)</h3>
        <p className="mt-1 text-gray-600">Eight trials were included: six in humans (160 people) and two in animals. In the human trials, 69 to 100% of tattoos reached over 70% clearance after 1 to 10 treatments. Side effects included pain, pigment changes, blistering, redness, swelling and pinpoint bleeding. Most studies were non-comparative with medium to high risk of bias, and the authors concluded there is sparse evidence that picosecond lasers are more effective than nanosecond lasers.</p>
        <h3 className="mt-4 text-lg font-semibold">Gurnani et al., 2022 (systematic review of laser types)</h3>
        <p className="mt-1 text-gray-600">This review covered 36 studies: 7 randomized controlled trials, 2 non-randomized controlled trials and 27 case series. It describes Q-switched Nd:YAG lasers as safe and effective, picosecond lasers as superior for blue, green and yellow pigments, and both types as effective for black tattoos. The authors call for more randomized trials.</p>

        <h2 className="mt-10 text-2xl font-bold">Side by side</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="bg-section"><tr><th className="p-3"> </th><th className="p-3">Q-switched (nanosecond)</th><th className="p-3">Picosecond</th></tr></thead>
            <tbody>{TABLE.map((r) => (<tr key={r[0]} className="border-t border-line"><td className="p-3 font-medium">{r[0]}</td><td className="p-3">{r[1]}</td><td className="p-3">{r[2]}</td></tr>))}</tbody>
          </table>
        </div>

        <h2 className="mt-10 text-2xl font-bold">Skin type</h2>
        <p className="mt-2 text-gray-600">The 2015 review says patients with darker skin types are at higher risk of complications. It recommends Q-switched Nd:YAG to reduce the risk of post-inflammatory hyper- and hypopigmentation, and suggests test spots evaluated at 4 to 6 weeks. In its comparison, hypopigmentation rates were 38% for ruby, 0% for Nd:YAG and 2% for alexandrite. None of the reviews we used shows that picosecond lasers carry a lower or higher risk of pigment changes, so ask your provider about their experience with your skin type.</p>

        <h2 className="mt-10 text-2xl font-bold">What this means for your estimate</h2>
        <p className="mt-2 text-gray-600">Our calculator does not model laser type. It adds sessions for ink colors, skin type, location and other factors using <Link className="text-primary underline" href="/kirby-desai-scale">the Kirby-Desai scale</Link>. Session counts and timing are in <Link className="text-primary underline" href="/how-long-does-tattoo-removal-take">how long removal takes</Link>, and a clinic quote checklist is on the <Link className="text-primary underline" href="/#clinic-quote">homepage</Link>. Ask each clinic which laser and wavelengths it uses for your ink colors, and <Link className="text-primary underline" href="/">estimate your own tattoo</Link>.</p>

        <h2 className="mt-10 text-2xl font-bold">Questions</h2>
        {FAQ.map((f) => (<div key={f.q} className="mt-4"><h3 className="font-semibold">{f.q}</h3><p className="mt-1 text-gray-600">{f.a}</p></div>))}
        <section className="mt-10 border-t border-line pt-6">
          <h2 className="text-lg font-bold">Sources</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-gray-600">
            <li><a className="underline" href={HG} rel="noopener">Ho SGY, Goh CL. Laser tattoo removal: a clinical update. J Cutan Aesthet Surg. 2015 (PMID 25949017)</a></li>
            <li><a className="underline" href={RE} rel="noopener">Reiter O, Atzmony L, Akerman L, et al. Picosecond lasers for tattoo removal: a systematic review. Lasers Med Sci. 2016 (PMID 27311768)</a></li>
            <li><a className="underline" href={GU} rel="noopener">Gurnani P, Williams N, Al-Hetheli G, et al. Comparing the efficacy and safety of laser treatments in tattoo removal: a systematic review. J Am Acad Dermatol. 2022 (PMID 32763326)</a></li>
          </ul>
          <p className="mt-3 text-sm text-gray-500">Last updated December 13, 2026. We read the Reiter and Gurnani findings from their abstracts and summaries, not the full papers. Educational information, not medical advice.</p>
        </section>
      </article>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
