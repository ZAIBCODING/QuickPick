import Link from "next/link";

export const metadata = {
  title: "Terms of Service",
  description:
    "Read the QuickPick terms of service for using the restaurant search, guide pages, and food discovery features.",

  openGraph: {
    title: "Terms of Service | QuickPick",
    description:
      "Read the QuickPick terms of service for using the restaurant search, guide pages, and food discovery features.",
    url: "/terms",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | QuickPick",
    description:
      "Read the QuickPick terms of service for using the restaurant search, guide pages, and food discovery features.",
  },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-3xl font-extrabold tracking-tight text-neutral-950"
          >
            Quick<span className="text-rose-600">Pick</span>
          </Link>

          <Link
            href="/"
            className="rounded-full border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
          >
            Back to search
          </Link>
        </nav>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
          Terms of Service
        </p>

        <h1 className="mt-4 max-w-4xl text-5xl font-extrabold leading-tight tracking-tight text-neutral-950 sm:text-6xl">
          The basic rules for using QuickPick.
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-600">
          These terms explain how QuickPick should be used, what the site
          provides, and what users should understand when browsing restaurant
          results and guide pages.
        </p>

        <p className="mt-4 text-sm font-semibold text-neutral-500">
          Last updated: May 20, 2026
        </p>
      </section>

      <section className="border-y border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-14 md:grid-cols-3">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
              01
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-neutral-950">
              Use the site responsibly
            </h2>

            <p className="mt-3 text-base leading-7 text-neutral-600">
              QuickPick is intended for normal restaurant discovery, browsing,
              and food search. Do not misuse, overload, scrape, or interfere
              with the service.
            </p>
          </div>

          <div>
            <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
              02
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-neutral-950">
              Verify details
            </h2>

            <p className="mt-3 text-base leading-7 text-neutral-600">
              Restaurant information can change. Always confirm important
              details like hours, prices, availability, directions, and menus
              before making plans.
            </p>
          </div>

          <div>
            <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
              03
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-neutral-950">
              Third-party data
            </h2>

            <p className="mt-3 text-base leading-7 text-neutral-600">
              Some restaurant data may come from third-party providers.
              QuickPick does not control every listing, rating, photo, website,
              or map link.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
              Terms
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-neutral-950">
              What you agree to when using QuickPick.
            </h2>
          </div>

          <div className="space-y-8 text-lg leading-8 text-neutral-600">
            <div>
              <h3 className="text-xl font-extrabold text-neutral-950">
                Restaurant information
              </h3>
              <p className="mt-2">
                QuickPick provides restaurant search results, guide pages, and
                restaurant details for convenience. Results may not always be
                complete, current, or available in every location.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-neutral-950">
                No guarantee of accuracy
              </h3>
              <p className="mt-2">
                QuickPick aims to show useful information, but restaurant data
                can change quickly. Users should confirm hours, prices,
                directions, reservations, menus, dietary information, and other
                important details directly with the restaurant or provider.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-neutral-950">
                External links
              </h3>
              <p className="mt-2">
                QuickPick may link to restaurant websites, map pages,
                directions, or third-party services. QuickPick is not
                responsible for the content, policies, or availability of
                external websites.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-neutral-950">
                Acceptable use
              </h3>
              <p className="mt-2">
                You agree not to misuse QuickPick, attempt to disrupt the site,
                scrape large amounts of data, abuse APIs, or use the service in
                a way that harms other users, restaurants, or the platform.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-neutral-950">
                Changes to the service
              </h3>
              <p className="mt-2">
                QuickPick may change, update, remove, or add features over time.
                Pages, search features, guide content, and restaurant data may
                be updated as the product improves.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-neutral-950">
                Business listings and advertising
              </h3>
              <p className="mt-2">
                If QuickPick adds restaurant listings, sponsorships, featured
                placements, or advertising, those offerings may have additional
                terms or requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-950 text-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <p className="text-sm font-extrabold uppercase tracking-wide text-rose-300">
            Simple reminder
          </p>

          <h2 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight">
            QuickPick helps you choose faster, but you should still confirm
            important restaurant details.
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/70">
            Use QuickPick as a discovery tool. For final decisions, check the
            restaurant directly when details like hours, availability, pricing,
            or dietary needs matter.
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex rounded-2xl bg-white px-5 py-3 text-sm font-bold text-neutral-950 transition hover:bg-rose-50 hover:text-rose-700"
          >
            Back to QuickPick
          </Link>
        </div>
      </section>

      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="text-3xl font-extrabold tracking-tight text-neutral-950"
            >
              Quick<span className="text-rose-600">Pick</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-600">
              Find a few good food spots nearby without scrolling endlessly.
              Search by cuisine, location, price, rating, and distance.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-950">
              Explore
            </h3>

            <div className="mt-4 space-y-3 text-sm text-neutral-600">
              <Link
                href="/#popular-searches"
                className="block hover:text-rose-600"
              >
                Popular Searches
              </Link>
              <Link href="/#vibes" className="block hover:text-rose-600">
                Browse by Vibe
              </Link>
              <Link href="/#cities" className="block hover:text-rose-600">
                Explore Cities
              </Link>
              <Link href="/#how-it-works" className="block hover:text-rose-600">
                How It Works
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-950">
              For Restaurants
            </h3>

            <div className="mt-4 space-y-3 text-sm text-neutral-600">
              <Link href="/business" className="block hover:text-rose-600">
                List your restaurant
              </Link>
              <Link href="/business" className="block hover:text-rose-600">
                Advertise
              </Link>
              <Link href="/business" className="block hover:text-rose-600">
                Business inquiries
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-950">
              Company
            </h3>

            <div className="mt-4 space-y-3 text-sm text-neutral-600">
              <Link href="/about" className="block hover:text-rose-600">
                About
              </Link>
              <Link href="/contact" className="block hover:text-rose-600">
                Contact
              </Link>
              <Link href="/privacy" className="block hover:text-rose-600">
                Privacy Policy
              </Link>
              <Link href="/terms" className="block hover:text-rose-600">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-200">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-5 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 QuickPick. All rights reserved.</p>

            <p>
              Built for food discovery. Restaurant data may come from
              third-party providers.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
