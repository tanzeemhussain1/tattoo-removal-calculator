import type { Metadata } from "next";
import { Prose } from "@/components/Site";
export const metadata: Metadata = { title: "Terms of Use", description: "Terms of use for tattooremovalcalculator.com: educational estimates only, no medical advice, third-party clinic links and liability.", alternates: { canonical: "/terms" } };
export default function Page() {
  return (
    <Prose title="Terms of Use" updated="December 12, 2026">
      <p>By using tattooremovalcalculator.com you agree to these terms. If you do not agree, please do not use the site.</p>
      <h2>Educational estimates only</h2>
      <p>The calculator and guides give general estimates based on published research and publicly reported prices. They are not a quote, a medical opinion, or a guarantee of cost, number of sessions, timeline or results. Only a licensed provider who examines your tattoo can give you an actual quote and treatment plan.</p>
      <h2>No professional relationship</h2>
      <p>Use of the site does not create a doctor-patient or any other professional relationship. We are not a clinic and do not perform tattoo removal.</p>
      <h2>Third-party clinics and links</h2>
      <p>The site may link to or list third-party clinics. We do not operate, endorse or guarantee them unless stated, and we are not responsible for their prices, services or outcomes. Some listings may be sponsored or may earn us a referral fee; these are labeled. Always verify credentials and pricing yourself.</p>
      <h2>Acceptable use</h2>
      <p>Do not misuse the site: no scraping that burdens the service, no attempts to break or probe its security, and no use of the content to mislead others.</p>
      <h2>Intellectual property</h2>
      <p>The site design, text and calculator logic are owned by the site operator. You may quote short excerpts with a link back to the page. Third-party sources cited remain the property of their owners.</p>
      <h2>Disclaimer of warranties and limitation of liability</h2>
      <p>The site is provided &quot;as is&quot; without warranties of any kind. To the maximum extent permitted by law, we are not liable for any loss or damage arising from your use of, or reliance on, the site.</p>
      <h2>Changes</h2>
      <p>We may update these terms; continued use after a change means you accept the updated terms.</p>
      <h2>Contact</h2>
      <p><a href="mailto:hello@tanzeemhussain.com">hello@tanzeemhussain.com</a></p>
    </Prose>
  );
}
