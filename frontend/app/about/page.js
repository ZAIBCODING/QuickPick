import Link from "next/link";

export const metadata = {
  title: "About",
  description:
    "Learn about QuickPick, a food discovery app that helps people find better restaurant options faster.",

  openGraph: {
    title: "About QuickPick",
    description:
      "Learn about QuickPick, a food discovery app that helps people find better restaurant options faster.",
    url: "/about",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "About QuickPick",
    description:
      "Learn about QuickPick, a food discovery app that helps people find better restaurant options faster.",
  },
};

export default function AboutPage() {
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
          About QuickPick
        </p>

        <h1 className="mt-4 max-w-4xl text-5xl font-extrabold leading-tight tracking-tight text-neutral-950 sm:text-6xl">
          A faster way to find food without scrolling forever.
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-600">
          QuickPick is built around a simple idea: finding somewhere to eat
          should feel quick, clear, and useful. Instead of showing an endless
          wall of restaurant options, QuickPick helps narrow the search with
          simple filters, cleaner results, and quick restaurant details.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-2xl bg-rose-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-rose-700"
          >
            Try QuickPick
          </Link>

          <Link
            href="/#popular-searches"
            className="rounded-2xl border border-neutral-200 bg-white px-5 py-3 text-sm font-bold text-neutral-800 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
          >
            Browse searches
          </Link>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-14 md:grid-cols-3">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
              01
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-neutral-950">
              Search simply
            </h2>

            <p className="mt-3 text-base leading-7 text-neutral-600">
              Enter a food, cuisine, restaurant type, landmark, or city. You can
              also use your current location when you want results nearby.
            </p>
          </div>

          <div>
            <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
              02
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-neutral-950">
              Filter quickly
            </h2>

            <p className="mt-3 text-base leading-7 text-neutral-600">
              Narrow results by price, rating, distance, and opening status so
              the list feels more relevant to what you actually need.
            </p>
          </div>

          <div>
            <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
              03
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-neutral-950">
              Pick faster
            </h2>

            <p className="mt-3 text-base leading-7 text-neutral-600">
              Compare restaurants with ratings, distance, directions, hours, and
              details without jumping between too many tabs.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
              Why it exists
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-neutral-950">
              Restaurant discovery can feel more complicated than it needs to.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-neutral-600">
            <p>
              Most food searches give you a huge list of options. That can be
              useful, but it can also make choosing harder. QuickPick is meant
              to make the first step easier by showing a smaller, cleaner set of
              restaurants that match what you searched for.
            </p>

            <p>
              The goal is not to replace every restaurant platform. The goal is
              to help people make a faster decision when they already know the
              kind of food they want, the area they care about, or the filters
              that matter to them.
            </p>

            <p>
              QuickPick also includes guide pages, suggested searches, city
              browsing, and a random pick feature for moments when you just want
              one solid option without overthinking it.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-neutral-950 text-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <p className="text-sm font-extrabold uppercase tracking-wide text-rose-300">
            Built as a product
          </p>

          <h2 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight">
            QuickPick is designed to be simple now and expandable later.
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/70">
            The project combines live restaurant search, location tools,
            filtering, guide pages, restaurant detail pages, and a cleaner
            browsing experience. Over time, QuickPick can grow into a stronger
            food discovery platform with city pages, business pages, and more
            curated local guides.
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex rounded-2xl bg-white px-5 py-3 text-sm font-bold text-neutral-950 transition hover:bg-rose-50 hover:text-rose-700"
          >
            Start searching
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
