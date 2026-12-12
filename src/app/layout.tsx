import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tattooremovalcalculator.com"),
  title: "Tattoo Removal Cost Calculator: Laser Price & Sessions",
  description:
    "Free tattoo removal cost calculator. Estimate laser removal cost per session, total, sessions and timeline, and see why. No email needed.",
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
      <body className={`font-sans text-ink antialiased`}>{children}</body>
    </html>
  );
}
