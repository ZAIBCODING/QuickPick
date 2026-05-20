import Link from "next/link";
import { notFound } from "next/navigation";
import { seoGuides } from "@/data/seoGuides";
import RestaurantCard from "@/components/RestaurantCard";
import GuideSearchBar from "@/components/GuideSearchBar";

const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:8000";

export async function generateStaticParams() {
  return seoGuides.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = seoGuides.find((item) => item.slug === slug);

  if (!guide) {
    return {
      title: "Guide Not Found | QuickPick",
    };
  }

  return {
    title: guide.metaTitle,
    description: guide.description,
  };
}

async function getGuideRestaurants(guide) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/search`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        food: guide.food,
        location: guide.location,
        openNow: false,
        maxPrice: null,
        maxDistance: null,
        minRating: 4.0,
        latitude: null,
        longitude: null,
      }),
    });

    if (!response.ok) {
      return [];
    }

    return await response.json();
  } catch (error) {
    console.error("Guide fetch failed:", error);
    return [];
  }
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const guide = seoGuides.find((item) => item.slug === slug);

  if (!guide) {
    notFound();
  }

  const restaurants = await getGuideRestaurants(guide);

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
          <GuideSearchBar
            defaultFood={guide.food}
            defaultLocation={guide.location}
          />
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="overflow-hidden rounded-[2rem] bg-neutral-950 shadow-xl">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
            <div className="relative min-h-[320px] overflow-hidden lg:min-h-[460px]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${guide.heroImage || guide.image})`,
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent lg:bg-gradient-to-r lg:from-black/20 lg:via-black/10 lg:to-neutral-950" />

              <div className="absolute bottom-6 left-6 right-6 lg:hidden">
                <p className="text-sm font-bold uppercase tracking-wide text-rose-300">
                  QuickPick Guide
                </p>

                <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-white">
                  {guide.title}
                </h1>
              </div>
            </div>

            <div className="flex flex-col justify-center p-7 text-white sm:p-10 lg:p-12">
              <p className="hidden text-sm font-bold uppercase tracking-wide text-rose-300 lg:block">
                QuickPick Guide
              </p>

              <h1 className="hidden text-5xl font-extrabold leading-tight tracking-tight lg:block">
                {guide.title}
              </h1>

              <p className="mt-4 text-base leading-7 text-white/75 lg:text-lg">
                {guide.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                <span className="rounded-full bg-rose-500 px-4 py-2 text-sm font-bold text-white">
                  {guide.food}
                </span>

                <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/15">
                  {guide.location}
                </span>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
                  <p className="text-xs font-bold uppercase tracking-wide text-white/50">
                    Search type
                  </p>
                  <p className="mt-1 font-bold text-white">Food guide</p>
                </div>

                <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
                  <p className="text-xs font-bold uppercase tracking-wide text-white/50">
                    Area
                  </p>
                  <p className="mt-1 font-bold text-white">{guide.location}</p>
                </div>
              </div>

              <a
                href="#restaurant-picks"
                className="mt-8 inline-flex w-fit rounded-2xl bg-white px-5 py-3 text-sm font-bold text-neutral-950 transition hover:bg-rose-50 hover:text-rose-700"
              >
                View restaurant picks
              </a>
            </div>
          </div>
        </div>

        <section className="mt-12 space-y-10">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-rose-500">
                About this guide
              </p>

              <h2 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">
                A better way to explore {guide.title.toLowerCase()}.
              </h2>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-600">
                {guide.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full bg-rose-600 px-4 py-2 text-sm font-bold text-white shadow-sm">
                  {guide.food}
                </span>

                <span className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-700">
                  {guide.location}
                </span>

                <span className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-700">
                  Curated quick guide
                </span>
              </div>

              <div className="mt-8 max-w-2xl border-l-4 border-rose-500 pl-5">
                <p className="text-base font-semibold leading-7 text-neutral-700">
                  Use this page to compare a few strong options quickly, then
                  jump into the restaurant cards below for ratings, distance,
                  and details.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-100 text-sm font-extrabold text-rose-600">
                  01
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight text-neutral-950">
                    What this search finds
                  </h3>

                  <p className="mt-2 text-base leading-7 text-neutral-600">
                    Pizza shops, slice spots, casual pizzerias, and sit-down
                    restaurants serving pizza.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-extrabold text-amber-700">
                  02
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight text-neutral-950">
                    Good for
                  </h3>

                  <p className="mt-2 text-base leading-7 text-neutral-600">
                    Quick meals, late-night food, casual hangouts, and classic
                    city food spots.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-sm font-extrabold text-white">
                  03
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight text-neutral-950">
                    How QuickPick helps
                  </h3>

                  <p className="mt-2 text-base leading-7 text-neutral-600">
                    Compare ratings, distance, price, directions, and restaurant
                    details from one clean page.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] bg-neutral-950 px-6 py-8 text-white shadow-xl sm:px-8 sm:py-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-rose-300">
                  Areas to try
                </p>

                <h3 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Good places to start nearby
                </h3>

                <p className="mt-3 text-base leading-7 text-white/70">
                  Start with one of these well-known areas if you want a better
                  spread of results.
                </p>
              </div>

              <a
                href="#restaurant-picks"
                className="inline-flex w-fit rounded-2xl bg-white px-5 py-3 text-sm font-bold text-neutral-950 transition hover:bg-rose-50 hover:text-rose-700"
              >
                Jump to restaurant picks
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {(
                guide.areas || [
                  "Manhattan",
                  "Brooklyn",
                  "Queens",
                  "Lower East Side",
                ]
              ).map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-rose-300/40 hover:bg-rose-400/15"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>

        <div id="restaurant-picks" className="mt-10">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-rose-600">
                Restaurant Picks
              </p>

              <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-neutral-950">
                Places to check out
              </h2>
            </div>

            <p className="text-sm text-neutral-500">
              Results are pulled from live restaurant data.
            </p>
          </div>

          {restaurants.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {restaurants.map((restaurant, index) => (
                <RestaurantCard
                  key={restaurant.id || index}
                  restaurant={restaurant}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
              <p className="text-lg font-bold text-neutral-950">
                No restaurants loaded yet.
              </p>

              <p className="mt-2 text-neutral-600">
                Try again later or use the main QuickPick search.
              </p>

              <Link
                href="/"
                className="mt-6 inline-flex rounded-2xl bg-rose-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-rose-700"
              >
                Search manually
              </Link>
            </div>
          )}
        </div>

        <div className="mt-10 border-t border-neutral-200 pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-rose-600">
                More Guides
              </p>

              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-neutral-950">
                Keep exploring
              </h2>
            </div>

            <Link
              href="/"
              className="w-fit rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-bold text-neutral-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
            >
              Back to main search
            </Link>
          </div>

          <div className="mt-5 flex gap-3 overflow-x-auto pb-2">
            {seoGuides
              .filter((item) => item.slug !== guide.slug)
              .slice(0, 6)
              .map((item) => (
                <Link
                  key={item.slug}
                  href={`/guides/${item.slug}`}
                  className="min-w-[220px] rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-rose-200 hover:bg-rose-50 hover:shadow-md"
                >
                  <p className="text-base font-extrabold text-neutral-950">
                    {item.title}
                  </p>

                  <p className="mt-1 text-sm text-neutral-600">
                    {item.location}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-3xl font-extrabold tracking-tight text-neutral-950">
              Quick<span className="text-rose-600">Pick</span>
            </p>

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
              <a href="#popular-searches" className="block hover:text-rose-600">
                Popular Searches
              </a>
              <a href="#vibes" className="block hover:text-rose-600">
                Browse by Vibe
              </a>
              <a href="#cities" className="block hover:text-rose-600">
                Explore Cities
              </a>
              <a href="#how-it-works" className="block hover:text-rose-600">
                How It Works
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-950">
              For Restaurants
            </h3>

            <div className="mt-4 space-y-3 text-sm text-neutral-600">
              <a href="#" className="block hover:text-rose-600">
                List your restaurant
              </a>
              <a href="#" className="block hover:text-rose-600">
                Advertise
              </a>
              <a href="#" className="block hover:text-rose-600">
                Business inquiries
              </a>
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
              <a href="#" className="block hover:text-rose-600">
                Contact
              </a>
              <a href="/privacy" className="block hover:text-rose-600">
                Privacy Policy
              </a>
              <a href="/terms" className="block hover:text-rose-600">
                Terms of Service
              </a>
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
