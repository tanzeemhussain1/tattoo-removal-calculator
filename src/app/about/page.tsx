import type { Metadata } from "next";
import { Prose } from "@/components/Site";
export const metadata: Metadata = { title: "About & Methodology", description: "Who runs this site, how the estimates are built, and what they do not cover.", alternates: { canonical: "/about" } };
export default function Page() {
  return (
    <Prose title="About and methodology" updated="December 2026">
      <p>Tattoo Removal Cost Calculator is an independent decision-support tool. We are not a clinic, we do not perform removal, and our goal is to help you understand what a clinic quote should roughly look like and why.</p>
      <h2>How the estimate works</h2>
      <ul>
        <li><strong>Sessions:</strong> start from a baseline and adjust for the factors in the Kirby-Desai scale (skin type, location, ink colors, ink amount, scarring and layering). We show a range of about two sessions either side.</li>
        <li><strong>Price per session:</strong> a size-based rate with the same US planning range for every state, shown with a 15% band. The base rates are our own midpoints of publicly reported price ranges, not a clinic price list.</li>
        <li><strong>Total cost:</strong> price per session times the session range, with a 10% price margin.</li>
        <li><strong>Timeline:</strong> sessions are spaced about 6 to 8 weeks apart.</li>
      </ul>
      <h2>Where the prices come from</h2>
      <p>Per-session base rates are our own planning figures, chosen to sit inside publicly reported ranges. They are not any clinic&apos;s price list. What the sources say:</p>
      <ul>
        <li>RealSelf reports an average of <strong>$200 to $500 for a single laser session</strong> in the U.S., an overall average of $693 across 796 patient reviews, and says larger tattoos need more sessions and cost more.</li>
        <li>The American Society of Plastic Surgeons reports an average of <strong>$697</strong> for laser skin treatments such as tattoo removal, without saying whether that is per session or a total.</li>
        <li>Clinics often price by size (for example by square inch), so we scale our rate by size band: extra small $170, small $250, medium $350, large $600, extra large $800. The smallest and largest bands fall outside the $200 to $500 range because that range describes a typical session, not every size.</li>
      </ul>
      <p>We removed our earlier state adjustments (California +7%, New York +3%, Illinois -3%, Florida -7%, Texas -10%) in December 2026. They were our own assumptions, and the published state averages we found are total-treatment figures that mix tattoo sizes and session counts, so they cannot be converted into per-session adjustments reliably. The State field is kept for reference, and every state now shows the same national planning range. Local clinic prices vary by city, so ask clinics for exact quotes.</p>
      <p>In a December 2026 check of published prices, Removery lists the same pay-per-session total for a small tattoo (12 sessions, $3,768, about $314 a session) on its Houston, Chicago, Miami and Los Angeles location pages, so that chain does not publish different prices by state. One independent Manhattan dermatology practice publishes $800 per session for tattoos under 20 cm². That is a handful of data points, not a dataset, so it does not support state-level adjustments. For New York, the Manhattan practice&apos;s $800 per session is the only published local example we found, and it is far above the national planning range.</p>
      <h2>Limits you should know about</h2>
      <ul>
        <li>This is a simplified educational model, not the clinical scale itself.</li>
        <li>Prices do not vary by state in this model. Ask local clinics for exact quotes.</li>
        <li>Consultation fees, aftercare and extra sessions are not included.</li>
        <li>The content has not been reviewed by a named medical professional. We say so rather than imply otherwise.</li>
      </ul>
      <h2>Sources</h2>
      <ul>
        <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2923953/" rel="noopener noreferrer" target="_blank">Kirby and Desai, A Clinical Scale for Predicting Tattoo Removal Sessions (2009)</a></li>
        <li><a href="https://www.plasticsurgery.org/cosmetic-procedures/tattoo-removal/cost" rel="noopener noreferrer" target="_blank">American Society of Plastic Surgeons: tattoo removal cost</a></li>
        <li><a href="https://www.realself.com/laser-tattoo-removal/cost" rel="noopener noreferrer" target="_blank">RealSelf: laser tattoo removal cost</a></li>
      </ul>
      <h2>Corrections and contact</h2>
      <p>Found a mistake or want your clinic considered for the clinic directory? Email <a href="mailto:hello@tanzeemhussain.com">hello@tanzeemhussain.com</a>.</p>
    </Prose>
  );
}
