import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL("https://tattooremovalcalculator.com"),
  title: "Tattoo Removal Cost Calculator: Laser Price & Sessions",
  description:
    "Free tattoo removal cost estimate: a medium black arm tattoo is about $2,380 to $4,830 over 8 to 12 sessions. No email needed. See why.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Tattoo Removal Cost Calculator",
    description: "Estimate cost, sessions and timeline, and understand why.",
    url: "https://tattooremovalcalculator.com",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`font-sans text-ink antialiased`}>{children}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-327PTBHZF1" strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","G-327PTBHZF1");`}</Script>
      </body>
    </html>
  );
}
