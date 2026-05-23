import Link from "next/link";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Read the QuickPick privacy policy and learn how search, location, and restaurant data may be handled.",

  openGraph: {
    title: "Privacy Policy | QuickPick",
    description:
      "Read the QuickPick privacy policy and learn how search, location, and restaurant data may be handled.",
    url: "/privacy",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | QuickPick",
    description:
      "Read the QuickPick privacy policy and learn how search, location, and restaurant data may be handled.",
  },
};

export default function PrivacyPage() {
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
          Privacy Policy
        </p>

        <h1 className="mt-4 max-w-4xl text-5xl font-extrabold leading-tight tracking-tight text-neutral-950 sm:text-6xl">
          How QuickPick handles your information.
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-600">
          QuickPick is built to help people find restaurants faster. This page
          explains what information may be used when you search, use your
          location, or browse restaurant guide pages.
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
              Search data
            </h2>

            <p className="mt-3 text-base leading-7 text-neutral-600">
              When you search on QuickPick, your food query, location query, and
              selected filters may be sent to the backend so restaurant results
              can be found and displayed.
            </p>
          </div>

          <div>
            <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
              02
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-neutral-950">
              Location use
            </h2>

            <p className="mt-3 text-base leading-7 text-neutral-600">
              If you choose to use your current location, your browser may ask
              for permission. QuickPick uses that location to find nearby
              restaurants and show a readable address.
            </p>
          </div>

          <div>
            <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
              03
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-neutral-950">
              Restaurant data
            </h2>

            <p className="mt-3 text-base leading-7 text-neutral-600">
              Restaurant information such as names, ratings, addresses, hours,
              directions, and photos may come from third-party data providers.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="space-y-8 text-lg leading-8 text-neutral-600">
          <div>
            <h2 className="text-2xl font-extrabold text-neutral-950">
              Information you enter
            </h2>
            <p className="mt-2">
              QuickPick may process the food, city, landmark, address, or
              filters you type into the search form. This is used to return
              restaurant results and improve the search experience.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-neutral-950">
              Location information
            </h2>
            <p className="mt-2">
              If you click the location button, your browser may provide
              latitude and longitude coordinates after you give permission. You
              can deny location permission and type a location manually instead.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-neutral-950">
              Third-party services
            </h2>
            <p className="mt-2">
              QuickPick may use third-party services for restaurant search,
              maps, directions, photos, hosting, analytics, or performance.
              These services may process requests according to their own
              policies.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-neutral-950 text-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <p className="text-sm font-extrabold uppercase tracking-wide text-rose-300">
            Your choice
          </p>

          <h2 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight">
            You can use QuickPick without sharing your current location.
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/70">
            Location access is optional. If you do not want to share your device
            location, you can search by typing a city, neighbourhood, landmark,
            or address instead.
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
