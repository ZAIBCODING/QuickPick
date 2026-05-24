import Link from "next/link";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export const metadata = {
  title: "Restaurant Details",
  description:
    "View restaurant details on QuickPick, including rating, address, hours, website, directions, and useful food search information.",

  openGraph: {
    title: "Restaurant Details | QuickPick",
    description:
      "View restaurant details on QuickPick, including rating, address, hours, website, directions, and useful food search information.",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Restaurant Details | QuickPick",
    description:
      "View restaurant details on QuickPick, including rating, address, hours, website, directions, and useful food search information.",
  },
};

export default async function Details({ params }) {
  const { id } = await params;
  const placeId = decodeURIComponent(id);

  const response = await fetch(
    `${API_BASE_URL}/api/details/${encodeURIComponent(placeId)}`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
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
          </nav>
        </header>

        <section className="mx-auto max-w-3xl px-6 py-16">
          <div className="rounded-3xl border border-red-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold text-red-600">
              Could not load restaurant details.
            </p>

            <p className="mt-2 text-neutral-600">
              Try going back to the search page and opening the restaurant
              again.
            </p>

            <Link
              href="/"
              className="mt-6 inline-flex rounded-2xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-700"
            >
              Back to search
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const restaurant = await response.json();
  const todayIndex = new Date().getDay();
  const googleTodayIndex = todayIndex === 0 ? 6 : todayIndex - 1;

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

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-rose-600">
            Restaurant details
          </p>

          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">
            {restaurant.name}
          </h1>

          <p className="mt-4 max-w-3xl text-lg text-neutral-600">
            {restaurant.address}
          </p>
        </div>

        <div className="mb-8 overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
          {restaurant.photoUrl ? (
            <img
              src={restaurant.photoUrl}
              alt={restaurant.name}
              className="h-[320px] w-full object-cover sm:h-[420px]"
            />
          ) : (
            <div className="flex h-[320px] w-full items-center justify-center bg-neutral-100 sm:h-[420px]">
              <p className="text-sm font-semibold text-neutral-500">
                No restaurant photo available
              </p>
            </div>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-neutral-500">
                    Overview
                  </p>

                  <h2 className="mt-1 text-2xl font-bold tracking-tight text-neutral-950">
                    Quick summary
                  </h2>
                </div>

                <div className="rounded-full bg-rose-50 px-4 py-2 text-sm font-bold text-rose-700">
                  {restaurant.price || "N/A"}
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-neutral-50 p-4">
                  <p className="text-sm text-neutral-500">Rating</p>
                  <p className="mt-1 text-xl font-bold text-neutral-950">
                    {restaurant.rating} stars
                  </p>
                </div>

                <div className="rounded-2xl bg-neutral-50 p-4">
                  <p className="text-sm text-neutral-500">Open now</p>
                  <p className="mt-1 text-xl font-bold text-neutral-950">
                    {restaurant.openNow === true
                      ? "Yes"
                      : restaurant.openNow === false
                        ? "No"
                        : "Unknown"}
                  </p>
                </div>

                <div className="rounded-2xl bg-neutral-50 p-4">
                  <p className="text-sm text-neutral-500">Phone</p>
                  <p className="mt-1 break-words text-base font-bold text-neutral-950">
                    {restaurant.phone || "Unavailable"}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                {restaurant.googleMapsUrl && (
                  <a
                    href={restaurant.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl bg-rose-600 px-5 py-3 text-center text-sm font-bold text-white shadow-sm transition hover:bg-rose-700"
                  >
                    Open in Google Maps
                  </a>
                )}

                {restaurant.website && (
                  <a
                    href={restaurant.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-neutral-200 bg-white px-5 py-3 text-center text-sm font-bold text-neutral-800 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                  >
                    Visit website
                  </a>
                )}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold tracking-tight text-neutral-950">
                Location
              </h2>

              <p className="mt-3 text-sm leading-6 text-neutral-600">
                {restaurant.address}
              </p>

              {restaurant.googleMapsUrl && (
                <a
                  href={restaurant.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 block rounded-2xl border border-neutral-200 bg-neutral-50 px-5 py-3 text-center text-sm font-bold text-neutral-800 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                >
                  View directions
                </a>
              )}
            </div>

            {restaurant.weekdayDescriptions?.length > 0 && (
              <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-bold uppercase tracking-wide text-rose-600">
                  Hours
                </p>

                <h2 className="mt-1 text-2xl font-bold tracking-tight text-neutral-950">
                  Opening hours
                </h2>

                <div className="mt-5 space-y-3">
                  {restaurant.weekdayDescriptions.map((day, index) => {
                    const [dayName, hours] = day.split(": ");

                    return (
                      <div
                        key={day}
                        className="grid grid-cols-[48px_1fr_auto] items-center gap-3 text-sm"
                      >
                        <p className="font-bold text-neutral-950">
                          {dayName.slice(0, 3)}
                        </p>

                        <p className="font-medium text-neutral-700">
                          {hours || "Hours unavailable"}
                        </p>

                        {index === googleTodayIndex &&
                          restaurant.openNow === true && (
                            <p className="whitespace-nowrap font-bold text-rose-600">
                              Open now
                            </p>
                          )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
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
