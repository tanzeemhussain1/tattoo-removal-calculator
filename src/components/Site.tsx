import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-bold">Tattoo Removal Cost Calculator</Link>
        <nav className="hidden gap-6 text-sm sm:flex">
          <Link href="/#calculator">Calculator</Link>
          <Link href="/tattoo-removal-cost">Cost guides</Link>
          <Link href="/find-a-clinic">Find a clinic</Link>
          <Link href="/about">About</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-section px-4 py-8 text-sm text-gray-600">
      <div className="mx-auto max-w-3xl">
        <p>This site is informational only and is not medical advice. Results vary, and complete removal is not guaranteed. Consult a licensed provider about your own skin and treatment. We are not a clinic and do not perform tattoo removal.</p>
        <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/about">About &amp; methodology</Link>
          <Link href="/tattoo-removal-cost">Cost guides</Link>
          <Link href="/does-tattoo-removal-hurt">Pain &amp; aftercare</Link>
          <Link href="/kirby-desai-scale">Kirby-Desai scale</Link>
          <Link href="/how-long-does-tattoo-removal-take">How long it takes</Link>
          <Link href="/removery-cost">Removery cost</Link>
          <Link href="/find-a-clinic">Find a clinic</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms of Use</Link>
          <Link href="/disclaimer">Medical Disclaimer</Link>
        </nav>
        <p className="mt-3">© 2026 tattooremovalcalculator.com</p>
      </div>
    </footer>
  );
}

export function Prose({ title, updated, children }: { title: string; updated?: string; children: React.ReactNode }) {
  return (
    <main>
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
        {updated && <p className="mt-2 text-sm text-gray-500">Last updated: {updated}</p>}
        <div className="mt-6 space-y-4 text-gray-700 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_a]:text-primary [&_a]:underline">
          {children}
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
