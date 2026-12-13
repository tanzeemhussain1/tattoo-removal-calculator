import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/Site";

export const metadata: Metadata = {
  title: "Does Tattoo Removal Hurt? Aftercare Basics",
  description: "Laser tattoo removal can be uncomfortable. What the American Academy of Dermatology says about numbing, aftercare, sun protection and who should do it.",
  alternates: { canonical: "/does-tattoo-removal-hurt" },
};

const SRC = "https://www.aad.org/public/cosmetic/hair-removal/laser-tattoo-removal";
const HG = "https://pmc.ncbi.nlm.nih.gov/articles/PMC4411606/";
const FAQ = [
  { q: "Does laser tattoo removal hurt?", a: "It can be uncomfortable or painful, according to the American Academy of Dermatology. A dermatologist can numb the area with a cream or a shot." },
  { q: "How is the pain reduced during laser tattoo removal?", a: "According to a 2015 clinical review, numbing cream such as lidocaine or lidocaine/prilocaine is often applied under a covering for 45 to 60 minutes and removed before treatment. Cool air during treatment, an injection of local anesthetic, or a nerve block can also be used, alone or combined." },
  { q: "What does the skin look like right after laser tattoo removal?", a: "The same review says to expect the treated area to become red and swollen right away. Cold compresses can ease discomfort, and blisters and crusting may occur." },
  { q: "How long should I protect the area from the sun?", a: "The American Academy of Dermatology advises protecting the treated skin from the sun for 3 months, for example with clothing that blocks light." },
  { q: "Can tattoo removal leave light or dark spots?", a: "Yes. Lighter or darker spots are possible, and the American Academy of Dermatology says they usually fade within 6 to 12 months." },
  { q: "Who should not have laser tattoo removal?", a: "The American Academy of Dermatology says pregnant or breastfeeding women should not be treated, and that a healthy immune system is needed for the treatment to work. Ask a board-certified dermatologist whether it is safe for you." },
];

export default function Page() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <main>
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <nav className="text-sm text-gray-500"><Link href="/">Home</Link> / Pain and aftercare</nav>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Does tattoo removal hurt? Aftercare basics</h1>
        <div className="mt-4 rounded-r-xl border-l-4 border-primary bg-blue-50 px-5 py-4 text-ink">
          <div className="text-sm font-semibold text-primary">Short answer</div>
          <p className="mt-1">Laser tattoo removal can be uncomfortable or painful. A dermatologist can numb the area first. Afterward, follow your provider&apos;s instructions, keep the skin clean and moisturized, and protect it from the sun for 3 months.</p>
        </div>
        <p className="mt-4 text-sm text-gray-500">This page uses the American Academy of Dermatology (<a className="underline" href={SRC} rel="noopener">AAD</a>) and a 2015 peer-reviewed clinical review (<a className="underline" href={HG} rel="noopener">Ho and Goh</a>). This is general information, not medical advice. Your provider&apos;s instructions come first.</p>

        <h2 className="mt-10 text-2xl font-bold">Does laser tattoo removal hurt?</h2>
        <p className="mt-2 text-gray-600">It can. The American Academy of Dermatology says laser removal may be uncomfortable or painful. If it is a concern, ask the dermatologist about numbing. The area can be numbed with a cream or a shot before treatment.</p>
        <p className="mt-3 text-gray-600">A 2015 clinical review in the Journal of Cutaneous and Aesthetic Surgery describes the usual options. Numbing creams, such as 5% lidocaine or a 2.5% lidocaine and 2.5% prilocaine mix, are often applied under a covering for 45 to 60 minutes, then fully removed before treatment. To reduce discomfort further, clinics can use cool air during treatment, an injection of local anesthetic, a nerve block, or a combination.</p>

        <h2 className="mt-10 text-2xl font-bold">Essential aftercare steps</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-600">
          <li>Follow the instructions your dermatologist gives you.</li>
          <li>Expect the area to be red and swollen right after treatment. The 2015 clinical review says cold compresses can ease discomfort.</li>
          <li>The same review says antibiotic ointment or a plain ointment-based moisturizer can be applied for 10 to 14 days afterward. Ask your provider which one they want you to use.</li>
          <li>Keep the treated area clean and moisturized.</li>
          <li>Protect it from the sun for 3 months, for example by covering it with clothing that blocks light.</li>
        </ul>

        <h2 className="mt-10 text-2xl font-bold">Normal healing vs. side effects</h2>
        <p className="mt-2 text-gray-600">Blisters and crusting can happen. The 2015 clinical review says large blisters can be pricked with a sterile needle and dressed, which is something a clinician does, so ask your provider before touching one. Lighter or darker spots are possible after treatment and usually fade within 6 to 12 months. Scarring, texture changes and burns are more common when the work is done by untrained providers. If something looks wrong, contact your provider.</p>

        <h2 className="mt-10 text-2xl font-bold">Who should be treated, and by whom</h2>
        <p className="mt-2 text-gray-600">The American Academy of Dermatology recommends a board-certified dermatologist, who can assess your health and skin. Pregnant or breastfeeding women should not be treated, and a healthy immune system is needed for the treatment to work.</p>

        <h2 className="mt-10 text-2xl font-bold">What it costs and how long it takes</h2>
        <p className="mt-2 text-gray-600">Most tattoos need several sessions, because one treatment cannot break down all the ink and the body clears the particles gradually (<Link className="text-primary underline" href="/kirby-desai-scale">the Kirby-Desai scale</Link> predicts how many). See <Link className="text-primary underline" href="/how-long-does-tattoo-removal-take">how long the whole process takes</Link>, <Link className="text-primary underline" href="/tattoo-removal-sessions">how many sessions you may need</Link>, the <Link className="text-primary underline" href="/laser-tattoo-removal-cost">cost of laser removal</Link>, or <Link className="text-primary underline" href="/">estimate your own tattoo</Link>.</p>

        <h2 className="mt-10 text-2xl font-bold">Questions</h2>
        {FAQ.map((f) => (<div key={f.q} className="mt-4"><h3 className="font-semibold">{f.q}</h3><p className="mt-1 text-gray-600">{f.a}</p></div>))}
        <section className="mt-10 border-t border-line pt-6">
          <h2 className="text-lg font-bold">Sources</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-gray-600">
            <li><a className="underline" href={SRC} rel="noopener">American Academy of Dermatology: Laser tattoo removal</a></li>
            <li><a className="underline" href={HG} rel="noopener">Ho SGY, Goh CL. Laser tattoo removal: a clinical update. J Cutan Aesthet Surg. 2015 (PMID 25949017)</a></li>
          </ul>
          <p className="mt-3 text-sm text-gray-500">Last updated December 13, 2026. More detail will be added as further sources are checked. Educational information, not medical advice.</p>
        </section>
      </article>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
