import type { Metadata } from "next";
import { Prose } from "@/components/Site";
export const metadata: Metadata = { title: "Find a Tattoo Removal Clinic", description: "How to choose a tattoo removal clinic, what to ask, and how clinic listings on this site work.", alternates: { canonical: "/find-a-clinic" } };
export default function Page() {
  return (
    <Prose title="Find a tattoo removal clinic" updated="December 2026">
      <p>Once you have your estimate, the next step is a consultation. Clinics set their own prices, so get at least two quotes and compare them with your range.</p>
      <h2>What to ask every clinic</h2>
      <ul>
        <li>What counts as one session, and is the price per session or a package?</li>
        <li>What happens if I need more sessions than expected?</li>
        <li>Which laser do you use, and how many sessions do you expect for my ink colors?</li>
        <li>Who performs the treatment, and what are their credentials?</li>
        <li>What are the consultation, aftercare and other fees?</li>
      </ul>
      <h2>Clinic directory (coming soon)</h2>
      <p>We are building a directory of clinics. When it launches, any listing that involves a payment or referral fee to this site will be clearly marked <strong>Sponsored</strong>, and we will not rank clinics on payment alone without saying so.</p>
      <p>Run a clinic and want to be considered? Email <a href="mailto:hello@tanzeemhussain.com">hello@tanzeemhussain.com</a>.</p>
      <p><a href="/#calculator">Back to the calculator →</a></p>
    </Prose>
  );
}
