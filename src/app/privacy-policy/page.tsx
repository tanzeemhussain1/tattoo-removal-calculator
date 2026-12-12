import type { Metadata } from "next";
import { Prose } from "@/components/Site";
export const metadata: Metadata = { title: "Privacy Policy", description: "How tattooremovalcalculator.com handles your information, what the calculator stores, and what we collect when you visit.", alternates: { canonical: "/privacy-policy" } };
export default function Page() {
  return (
    <Prose title="Privacy Policy" updated="December 12, 2026">
      <p>This policy explains what information tattooremovalcalculator.com (&quot;the site&quot;, &quot;we&quot;) collects and how it is used.</p>
      <h2>The calculator runs in your browser</h2>
      <p>The answers you enter in the calculator (tattoo size, ink colors, location, skin type and so on) are used to compute your estimate inside your browser. We do not ask for your name or email to use the calculator, and we do not store your answers on our servers.</p>
      <h2>Information we may receive automatically</h2>
      <p>Like most websites, our hosting provider (Vercel) may log technical data such as IP address, browser type, pages requested and timestamps for security and operation of the service. We use Google Search Console to see how the site appears in Google Search; it reports search queries and page performance, not individual visitors.</p>
      <h2>Cookies and advertising</h2>
      <p>We use Google Analytics (GA4) to understand how visitors use the site, such as pages viewed, approximate location and device type. It sets cookies and sends this usage data to Google. We do not use it to identify you, and the calculator inputs you enter are not sent to us. You can opt out with Google&apos;s browser add-on (tools.google.com/dlpage/gaoptout) or by blocking cookies in your browser. We do not currently set advertising cookies; if we add advertising, we will update this policy and, where required, ask for your consent.</p>
      <h2>Clinic contact features</h2>
      <p>If you choose to call or contact a clinic listed on the site, that communication happens directly between you and the clinic, or through a call-tracking service we may use to measure referrals. Any information you give a clinic is handled under that clinic&apos;s own privacy practices. Clinic listings that involve a financial relationship with us will be clearly labeled as sponsored.</p>
      <h2>Sharing</h2>
      <p>We do not sell your personal information. We share data only with service providers needed to run the site (such as hosting) or where required by law.</p>
      <h2>Children</h2>
      <p>The site is intended for adults and is not directed to children under 13.</p>
      <h2>Your choices and rights</h2>
      <p>Depending on where you live (for example California), you may have rights to access or delete personal information we hold. Because we collect very little, there may be nothing to provide, but you can ask using the contact below.</p>
      <h2>Changes</h2>
      <p>We may update this policy and will change the date above when we do.</p>
      <h2>Contact</h2>
      <p>Questions: <a href="mailto:hello@tanzeemhussain.com">hello@tanzeemhussain.com</a></p>
    </Prose>
  );
}
