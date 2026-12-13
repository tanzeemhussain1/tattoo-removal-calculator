import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <svg aria-hidden="true" viewBox="0 0 40 40" width="32" height="32" fill="none">
            <rect width="40" height="40" rx="10" fill="#2563EB" />
            <path d="M20 9A11 11 0 0 0 9 20A11 11 0 0 0 20 31" stroke="#FFFFFF" strokeWidth="2.75" strokeLinecap="round" />
            <path d="M20 31A11 11 0 0 0 31 20A11 11 0 0 0 20 9" stroke="#BFDBFE" strokeWidth="2.75" strokeLinecap="round" strokeDasharray="2.5 4.5" />
            <circle cx="20" cy="20" r="3.5" fill="#FFFFFF" />
            <path d="M26.5 13.5L22 18" stroke="#F59E0B" strokeWidth="2.75" strokeLinecap="round" />
          </svg>
          <span>Tattoo Removal <span className="text-primary">Cost Calculator</span></span>
        </Link>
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
    <footer className="bg-[#0F172A] px-4 pb-24 pt-8 text-sm text-[#CBD5E1] lg:pb-8 [&_a]:transition-colors [&_a:hover]:text-white [&_a:hover]:underline">
      <div className="mx-auto max-w-6xl">
        <p className="max-w-3xl">This site is informational only and is not medical advice. Results vary, and complete removal is not guaranteed. Consult a licensed provider about your own skin and treatment. We are not a clinic and do not perform tattoo removal.</p>
        <nav className="mt-6 grid gap-6 border-t border-[#1E293B] pt-6 sm:grid-cols-3">
          <div>
            <h3 className="mb-2 font-semibold text-white">Calculator and tools</h3>
            <ul className="space-y-1.5"><li><Link href="/">Cost calculator</Link></li><li><Link href="/tattoo-removal-cost">Cost guides</Link></li><li><Link href="/find-a-clinic">Find a clinic</Link></li></ul>
          </div>
          <div>
            <h3 className="mb-2 font-semibold text-white">Clinical and pricing guides</h3>
            <ul className="space-y-1.5"><li><Link href="/kirby-desai-scale">Kirby-Desai scale</Link></li><li><Link href="/how-long-does-tattoo-removal-take">How long it takes</Link></li><li><Link href="/does-tattoo-removal-hurt">Pain &amp; aftercare</Link></li><li><Link href="/picosecond-vs-q-switched-lasers">Picosecond vs Q-switched</Link></li><li><Link href="/removery-cost">Removery cost</Link></li></ul>
          </div>
          <div>
            <h3 className="mb-2 font-semibold text-white">Legal and methodology</h3>
            <ul className="space-y-1.5"><li><Link href="/about">About &amp; methodology</Link></li><li><Link href="/privacy-policy">Privacy Policy</Link></li><li><Link href="/terms">Terms of Use</Link></li><li><Link href="/disclaimer">Medical Disclaimer</Link></li></ul>
          </div>
        </nav>
        <p className="mt-6">© 2026 tattooremovalcalculator.com</p>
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
