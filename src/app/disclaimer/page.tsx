import type { Metadata } from "next";
import { Prose } from "@/components/Site";
export const metadata: Metadata = { title: "Medical Disclaimer", description: "Medical and pricing disclaimer for tattooremovalcalculator.com: estimates are educational, not a quote or medical advice.", alternates: { canonical: "/disclaimer" } };
export default function Page() {
  return (
    <Prose title="Medical Disclaimer" updated="December 12, 2026">
      <p>The content on this site is for general information and education only. It is not medical advice and does not replace an examination by a licensed healthcare provider.</p>
      <ul>
        <li>Estimates are simplified models. Real results depend on your skin, ink, health and the laser and provider used.</li>
        <li>Complete removal is not guaranteed. Possible risks of laser tattoo removal include blistering, pigment changes and scarring; discuss them with a qualified provider.</li>
        <li>Prices shown are estimated ranges, not quotes. Clinics set their own prices, packages and fees.</li>
        <li>If you have a medical concern about a tattoo or your skin, consult a licensed provider.</li>
        <li>The estimate assumes laser removal. Other methods are not covered.</li>
      </ul>
      <p>See also our <a href="/terms">Terms of Use</a> and <a href="/about">methodology</a>.</p>
    </Prose>
  );
}
