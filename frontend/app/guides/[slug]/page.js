import Link from "next/link";
import { notFound } from "next/navigation";
import { seoGuides } from "@/data/seoGuides";
import RestaurantCard from "@/components/RestaurantCard";
import GuideSearchBar from "@/components/GuideSearchBar";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = seoGuides.find((item) => item.slug === slug);

  if (!guide) {
    return {
      title: "Guide Not Found",
      description: "This QuickPick guide could not be found.",
    };
  }

  return {
    title: {
      absolute: guide.metaTitle || `${guide.title} | QuickPick`,
    },

    description:
      guide.description ||
      `Find ${guide.food?.toLowerCase()} around ${guide.location} with QuickPick.`,

    keywords: [
      guide.title,
      guide.food,
      guide.location,
      `${guide.food} in ${guide.location}`,
      `best ${guide.food} ${guide.location}`,
      "restaurants",
      "food guide",
      "QuickPick",
    ],

    alternates: {
      canonical: `/guides/${guide.slug}`,
    },

    openGraph: {
      title: guide.metaTitle || `${guide.title} | QuickPick`,
      description:
        guide.description ||
        `Find ${guide.food?.toLowerCase()} around ${guide.location} with QuickPick.`,
      url: `/guides/${guide.slug}`,
      siteName: "QuickPick",
      type: "article",
      images: [
        {
          url: guide.heroImage || guide.image || "/quickpick-og.webp",
          width: 1200,
          height: 630,
          alt: guide.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: guide.metaTitle || `${guide.title} | QuickPick`,
      description:
        guide.description ||
        `Find ${guide.food?.toLowerCase()} around ${guide.location} with QuickPick.`,
      images: [guide.heroImage || guide.image || "/quickpick-og.webp"],
    },
  };
}

export async function generateStaticParams() {
  return seoGuides.map((guide) => ({
    slug: guide.slug,
  }));
}

async function getGuideRestaurants(guide) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/search`,
      {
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
      },
    );

    if (!response.ok) {
      return [];
    }

    return await response.json();
  } catch (error) {
    console.error("Guide fetch failed:", error);
    return [];
  }
}

function getRecommendationReason(restaurant, guide, index) {
  const reasons = [];

  if (restaurant.rating) {
    reasons.push(`it has a ${restaurant.rating} star rating`);
  }

  if (restaurant.distance) {
    reasons.push(`it is about ${restaurant.distance} away`);
  }

  if (restaurant.price) {
    reasons.push(`it is listed around ${restaurant.price}`);
  }

  if (index === 0) {
    return `This is a strong first option for ${guide.food.toLowerCase()} around ${guide.location}. ${
      reasons.length > 0
        ? `QuickPick highlights it because ${reasons.join(", ")}.`
        : ""
    }`;
  }

  if (reasons.length > 0) {
    return `This spot is worth comparing because ${reasons.join(", ")}. It can be a practical choice depending on your location, budget, and timing.`;
  }

  return `This restaurant is included as a useful option to compare when searching for ${guide.food.toLowerCase()} around ${guide.location}.`;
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
        </nav>
      </header>

      <GuideSearchBar
        defaultFood={guide.food}
        defaultLocation={guide.location}
      />

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="overflow-hidden rounded-[2rem] bg-neutral-950 shadow-xl">
            <div
              className="h-[360px] bg-cover bg-center sm:h-[460px]"
              style={{
                backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0.05)), url(${
                  guide.heroImage || guide.image
                })`,
              }}
            />
          </div>

          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-rose-600">
              QuickPick Guide
            </p>

            <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-tight tracking-tight text-neutral-950 sm:text-6xl">
              {guide.title}
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-600">
              {guide.guideIntro || guide.intro || guide.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-rose-600 px-4 py-2 text-sm font-bold text-white">
                {guide.food}
              </span>

              <span className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-bold text-neutral-700">
                {guide.location}
              </span>

              <span className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-bold text-neutral-700">
                {guide.updatedAt
                  ? `Updated ${guide.updatedAt}`
                  : "Restaurant data loaded live"}
              </span>
            </div>

            <div className="mt-8 border-l-4 border-rose-600 pl-5">
              <p className="max-w-2xl text-base font-semibold leading-7 text-neutral-700">
                {guide.selectionNote ||
                  "These recommendations are based on available restaurant data such as rating, distance, price level, and search relevance. Always confirm hours, menus, and availability before visiting."}
              </p>
            </div>

            <a
              href="#restaurant-picks"
              className="mt-8 inline-flex rounded-2xl bg-neutral-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-rose-600"
            >
              View recommended places
            </a>
          </div>
        </div>

        <section className="mt-14 border-y border-neutral-200 py-10">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
                01
              </p>

              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-neutral-950">
                Search focused
              </h2>

              <p className="mt-3 text-base leading-7 text-neutral-600">
                This page focuses on {guide.food.toLowerCase()} around{" "}
                {guide.location}, so the results stay tied to one clear search
                intent.
              </p>
            </div>

            <div>
              <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
                02
              </p>

              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-neutral-950">
                Easy to compare
              </h2>

              <p className="mt-3 text-base leading-7 text-neutral-600">
                Each place is shown with useful details like rating, price,
                address, distance, and a direct link to more information.
              </p>
            </div>

            <div>
              <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
                03
              </p>

              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-neutral-950">
                Updated Recently
              </h2>

              <p className="mt-3 text-base leading-7 text-neutral-600">
                Restaurant information can change, so this guide is meant to be
                a quick starting point before checking final details.
              </p>
            </div>
          </div>
        </section>

        {guide.areas?.length > 0 && (
          <section className="mt-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
                  Areas to try
                </p>

                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-950">
                  Useful places to start nearby
                </h2>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {guide.areas.map((area) => (
                <Link
                  key={area}
                  href={{
                    pathname: "/",
                    query: {
                      food: guide.food,
                      location: area,
                    },
                  }}
                  className="rounded-full bg-neutral-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-rose-600 active:scale-[0.98]"
                >
                  {area}
                </Link>
              ))}
            </div>
          </section>
        )}

        <div id="restaurant-picks" className="mt-14">
          <div className="border-b border-neutral-200 pb-6">
            <p className="text-sm font-extrabold uppercase tracking-wide text-rose-600">
              Recommended Places
            </p>

            <div className="mt-2 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
                  Places to check out in {guide.location}
                </h2>

                <p className="mt-3 max-w-3xl text-base leading-7 text-neutral-600">
                  These are useful starting points for this search. Compare the
                  rating, distance, price, and details before choosing where to
                  go.
                </p>
              </div>
            </div>
          </div>

          {restaurants.length > 0 ? (
            <div className="divide-y divide-neutral-200">
              {restaurants.slice(0, 9).map((restaurant, index) => (
                <article
                  key={restaurant.id || index}
                  className="grid gap-5 py-8 lg:grid-cols-[72px_1fr_180px] lg:items-start"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-600 text-lg font-extrabold text-white shadow-sm">
                    {index + 1}
                  </div>

                  <div>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <h3 className="text-2xl font-extrabold tracking-tight text-neutral-950">
                        {restaurant.name}
                      </h3>

                      {restaurant.price && (
                        <span className="w-fit rounded-full bg-rose-50 px-3 py-1 text-sm font-bold text-rose-700">
                          {restaurant.price}
                        </span>
                      )}
                    </div>

                    {restaurant.address && (
                      <p className="mt-2 max-w-3xl text-base leading-7 text-neutral-600">
                        {restaurant.address}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-2">
                      {restaurant.rating && (
                        <span className="rounded-full bg-neutral-100 px-3 py-1 text-sm font-semibold text-neutral-700">
                          {restaurant.rating} stars
                        </span>
                      )}

                      {restaurant.distance && (
                        <span className="rounded-full bg-neutral-100 px-3 py-1 text-sm font-semibold text-neutral-700">
                          {restaurant.distance}
                        </span>
                      )}

                      {restaurant.tags?.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-neutral-100 px-3 py-1 text-sm font-semibold text-neutral-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="mt-4 max-w-3xl text-base leading-7 text-neutral-700">
                      This place is included as a useful option for{" "}
                      {guide.food.toLowerCase()} around {guide.location}
                      {restaurant.rating && (
                        <>
                          {" "}
                          with a listed rating of{" "}
                          <span className="font-bold">
                            {restaurant.rating} stars
                          </span>
                        </>
                      )}
                      {restaurant.distance && (
                        <>
                          {" "}
                          and a distance of{" "}
                          <span className="font-bold">
                            {restaurant.distance}
                          </span>
                        </>
                      )}
                      . It is worth comparing with the other picks before
                      deciding.
                    </p>
                  </div>

                  <div className="lg:pt-1">
                    <Link
                      href={`/restaurant/${restaurant.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full justify-center rounded-2xl border border-neutral-200 bg-white px-5 py-3 text-sm font-bold text-neutral-800 shadow-sm transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                    >
                      View details
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-neutral-200 bg-white p-8 text-center shadow-sm">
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

        <div className="mt-12 border-t border-neutral-200 pt-8">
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
