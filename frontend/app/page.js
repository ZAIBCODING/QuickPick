"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import RestaurantCard from "@/components/RestaurantCard";
import HeroBackground from "@/components/HeroBackground";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export default function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [presetSearch, setPresetSearch] = useState(null);

  const resultsRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const food = params.get("food");
    const location = params.get("location");

    if (!food && !location) {
      return;
    }

    setPresetSearch({
      label: "Custom search",
      food: food || "Restaurants",
      location: location || "",
      id: Date.now(),
    });

    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  function scrollToResults() {
    setTimeout(() => {
      if (!resultsRef.current) return;

      const y =
        resultsRef.current.getBoundingClientRect().top + window.scrollY - 40;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }, 100);
  }

  async function handleSearch(searchData) {
    try {
      setLoading(true);
      setError("");
      setRestaurants([]);

      scrollToResults();

      const response = await fetch(`${API_BASE_URL}/api/search`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(searchData),
      });

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data = await response.json();
      setRestaurants(data);

      setTimeout(() => {
        scrollToResults();
      }, 100);
    } catch (err) {
      setError("Something went wrong while searching.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleRandomSearch(searchData) {
    try {
      setLoading(true);
      setError("");
      setRestaurants([]);

      scrollToResults();

      const response = await fetch(`${API_BASE_URL}/api/random`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(searchData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.log("Random search status:", response.status);
        console.log("Random search error:", errorText);
        throw new Error("Random search failed");
      }

      const data = await response.json();

      setRestaurants([data]);

      setTimeout(() => {
        scrollToResults();
      }, 100);
    } catch (err) {
      setError("Could not find a random restaurant. Try another area.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-neutral-50">
      <section className="relative min-h-[720px] overflow-hidden">
        <HeroBackground />

        <div className="relative z-10 mx-auto flex min-h-[720px] max-w-7xl flex-col px-6 pb-16 pt-8">
          <header className="flex items-center justify-between gap-6">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="cursor-pointer text-3xl font-extrabold tracking-tight text-white drop-shadow transition hover:scale-[1.02] hover:text-rose-100 sm:text-4xl"
            >
              Quick<span className="text-rose-400">Pick</span>
            </button>

            <nav className="hidden items-center gap-8 text-sm font-bold text-white drop-shadow lg:flex">
              <a
                href="#popular-searches"
                className="cursor-pointer transition hover:text-rose-300 active:scale-[0.98]"
              >
                Popular Searches
              </a>

              <a
                href="#vibes"
                className="cursor-pointer transition hover:text-rose-300 active:scale-[0.98]"
              >
                Vibes
              </a>

              <a
                href="#cities"
                className="cursor-pointer transition hover:text-rose-300 active:scale-[0.98]"
              >
                Explore Cities
              </a>
            </nav>
          </header>

          <div className="mx-auto mt-8 w-full max-w-4xl">
            <SearchBar
              onSearch={handleSearch}
              onRandomSearch={handleRandomSearch}
              presetSearch={presetSearch}
            />
          </div>

          <div className="mt-10 max-w-4xl pb-10 sm:mt-16 lg:mt-18">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-wide text-rose-300">
              Global Food Finder
            </p>

            <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white drop-shadow-lg sm:text-6xl lg:text-6xl">
              Find food that fits your cravings.
            </h1>

            <p className="mt-5 max-w-2xl text-lg font-semibold leading-8 text-white/90 drop-shadow">
              Search by cuisine, location, price, rating, and distance without
              scrolling endlessly.
            </p>
          </div>
        </div>
      </section>

      <section
        id="results"
        ref={resultsRef}
        className="mx-auto max-w-6xl px-6 py-10"
      >
        {loading && (
          <div className="mb-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-rose-100 border-t-rose-600" />

              <div>
                <p className="text-base font-bold text-neutral-950">
                  Finding restaurants...
                </p>
                <p className="mt-1 text-sm text-neutral-600">
                  Checking nearby spots that match your search.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="h-28 animate-pulse rounded-2xl bg-neutral-100" />
              <div className="h-28 animate-pulse rounded-2xl bg-neutral-100" />
              <div className="h-28 animate-pulse rounded-2xl bg-neutral-100" />
            </div>
          </div>
        )}

        {error && (
          <p className="rounded-2xl border border-red-200 bg-white p-4 text-sm font-medium text-red-600 shadow-sm">
            {error}
          </p>
        )}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant, index) => (
            <RestaurantCard key={index} restaurant={restaurant} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="mx-auto max-w-2xl text-center">
          <p
            id="how-it-works"
            className="text-sm font-bold uppercase tracking-wide text-rose-600"
          >
            How QuickPick Works
          </p>

          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
            Find a good food spot without overthinking it.
          </h2>

          <p className="mt-4 text-base leading-7 text-neutral-600">
            QuickPick helps you search by craving, location, price, distance,
            rating, and opening status. Then it shows a short list of useful
            restaurant picks.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-xl">
              🔎
            </div>

            <h3 className="text-lg font-bold text-neutral-950">
              Search what you want
            </h3>

            <p className="mt-2 text-sm leading-6 text-neutral-600">
              Enter a cuisine, craving, restaurant type, or landmark. You can
              also use your current location.
            </p>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-xl">
              ⚙️
            </div>

            <h3 className="text-lg font-bold text-neutral-950">
              Pick your filters
            </h3>

            <p className="mt-2 text-sm leading-6 text-neutral-600">
              Filter by open now, price, distance, and rating so the results
              match what you need.
            </p>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-xl">
              🍽️
            </div>

            <h3 className="text-lg font-bold text-neutral-950">
              Choose from better picks
            </h3>

            <p className="mt-2 text-sm leading-6 text-neutral-600">
              Get a clean list of nearby restaurants with ratings, distance,
              details, directions, and hours.
            </p>
          </div>
        </div>
      </section>

      <section id="popular-searches" className="mx-auto max-w-6xl px-6 py-12">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-wide text-rose-600">
            Suggested Searches
          </p>

          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
            Start with some classics.
          </h2>

          <p className="mt-4 text-base leading-7 text-neutral-600">
            Pick from some of the most popular searches, then adjust the food,
            location, and filters however you want.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Pizza in New York",
              food: "Pizza",
              location: "New York City",
              image: "/suggested/pizza.webp",
              guideSlug: "pizza-in-new-york-city",
            },
            {
              label: "Ramen in Tokyo",
              food: "Ramen",
              location: "Shibuya, Tokyo",
              image: "/suggested/ramen.webp",
              guideSlug: "ramen-in-tokyo",
            },
            {
              label: "Poutine in Montreal",
              food: "Poutine",
              location: "Montreal, Quebec",
              image: "/suggested/poutine.webp",
              guideSlug: "poutine-in-montreal",
            },
            {
              label: "Sushi in Vancouver",
              food: "Sushi",
              location: "Vancouver, BC",
              image: "/suggested/sushi.webp",
              guideSlug: "sushi-in-vancouver",
            },
            {
              label: "BBQ in Austin",
              food: "BBQ",
              location: "Austin, Texas",
              image: "/suggested/bbq.webp",
              guideSlug: "bbq-in-austin",
            },
            {
              label: "Seafood in Halifax",
              food: "Seafood",
              location: "Halifax, Nova Scotia",
              image: "/suggested/seafood.webp",
              guideSlug: "seafood-in-halifax",
            },
            {
              label: "Chinese near CN Tower",
              food: "Chinese",
              location: "CN Tower, Toronto",
              image: "/suggested/chinese.webp",
              guideSlug: "chinese-near-cn-tower",
            },
            {
              label: "Croissants in Paris",
              food: "Croissants",
              location: "Paris, France",
              image: "/suggested/croissants.webp",
              guideSlug: "croissants-in-paris",
            },
            {
              label: "Pho in Hanoi",
              food: "Pho",
              location: "Hanoi, Vietnam",
              image: "/suggested/pho.webp",
              guideSlug: "pho-in-hanoi",
            },
            {
              label: "Cheap eats",
              food: "Cheap eats",
              location: "",
              image: "/suggested/cheap-eats.webp",
            },
            {
              label: "Dessert run",
              food: "Dessert",
              location: "",
              image: "/suggested/dessert.webp",
            },
            {
              label: "Late night food",
              food: "Late night food",
              location: "",
              image: "/suggested/late-night.webp",
            },
          ].map((search) => {
            const cardContent = (
              <>
                <div className="relative h-36 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-110"
                    style={{
                      backgroundImage: `url(${search.image})`,
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                  <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-rose-600 shadow-sm backdrop-blur">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="m21 21-4.3-4.3" />
                      <circle cx="11" cy="11" r="7" />
                    </svg>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-lg font-extrabold leading-tight text-white drop-shadow">
                      {search.label}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 p-4">
                  <p className="text-sm font-medium text-neutral-600">
                    {search.guideSlug
                      ? "Open guide page"
                      : "Tap to search instantly"}
                  </p>

                  <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700 transition group-hover:bg-rose-600 group-hover:text-white">
                    {search.guideSlug ? "Guide" : "Search"}
                  </span>
                </div>
              </>
            );

            if (search.guideSlug) {
              return (
                <Link
                  key={search.label}
                  href={`/guides/${search.guideSlug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group cursor-pointer overflow-hidden rounded-3xl border border-neutral-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-rose-200 hover:shadow-xl active:scale-[0.99]"
                >
                  {cardContent}
                </Link>
              );
            }

            return (
              <button
                key={search.label}
                type="button"
                onClick={() =>
                  setPresetSearch({
                    ...search,
                    id: Date.now(),
                  })
                }
                className="group cursor-pointer overflow-hidden rounded-3xl border border-neutral-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-rose-200 hover:shadow-xl active:scale-[0.99]"
              >
                {cardContent}
              </button>
            );
          })}
        </div>
      </section>

      <section id="vibes" className="mx-auto max-w-6xl px-6 py-12">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-wide text-rose-600">
            Browse by Vibe
          </p>

          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
            Not sure what to eat? Start with the mood.
          </h2>

          <p className="mt-4 text-base leading-7 text-neutral-600">
            Pick a vibe and QuickPick will start a search around your current
            location.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Late Night",
              food: "Late night food",
              icon: "🌙",
              note: "Open-now spots for after-hours cravings.",
            },
            {
              label: "Quick Bite",
              food: "Quick bites",
              icon: "⚡",
              note: "Fast, simple food when you do not want to overthink.",
            },
            {
              label: "Coffee Break",
              food: "Coffee",
              icon: "☕",
              note: "Cafes and coffee spots nearby.",
            },
            {
              label: "Dessert Run",
              food: "Dessert",
              icon: "🍰",
              note: "Something sweet without scrolling forever.",
            },
            {
              label: "Cozy Dinner",
              food: "Nice dinner restaurants",
              icon: "🍷",
              note: "Higher-rated places for a proper meal.",
            },
            {
              label: "Group Meal",
              food: "Group friendly restaurants",
              icon: "👥",
              note: "Places that make sense when everyone is hungry.",
            },
            {
              label: "Healthy Choice",
              food: "Healthy food",
              icon: "🥗",
              note: "Cleaner options like bowls, salads, and lighter meals.",
            },
            {
              label: "Cheap Eats",
              food: "Cheap eats",
              icon: "💸",
              note: "Budget-friendly food that still looks worth trying.",
            },
          ].map((vibe) => (
            <button
              key={vibe.label}
              type="button"
              onClick={() =>
                setPresetSearch({
                  label: vibe.label,
                  food: vibe.food,
                  location: "",
                  id: Date.now(),
                })
              }
              className="group cursor-pointer rounded-3xl border border-neutral-200 bg-gradient-to-br from-white to-rose-50/50 p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-rose-200 hover:shadow-xl active:scale-[0.99]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm ring-1 ring-neutral-200 transition group-hover:scale-105 group-hover:ring-rose-200">
                  {vibe.icon}
                </div>

                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-rose-700 shadow-sm ring-1 ring-rose-100 transition group-hover:bg-rose-600 group-hover:text-white">
                  Try it
                </span>
              </div>

              <h3 className="mt-5 text-lg font-extrabold tracking-tight text-neutral-950">
                {vibe.label}
              </h3>

              <p className="mt-2 text-sm leading-6 text-neutral-600">
                {vibe.note}
              </p>
            </button>
          ))}
        </div>
      </section>
      <section id="cities" className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wide text-rose-600">
              Explore Cities
            </p>

            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
              Search for food in cities people love.
            </h2>

            <p className="mt-4 text-base leading-7 text-neutral-600">
              Pick a city and QuickPick will start with nearby restaurant ideas
              there.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              city: "Toronto",
              location: "Toronto, Ontario",
              image: "/cities/toronto.webp",
            },
            {
              city: "Montreal",
              location: "Montreal, Quebec",
              image: "/cities/montreal.webp",
            },
            {
              city: "Vancouver",
              location: "Vancouver, BC",
              image: "/cities/vancouver.webp",
            },
            {
              city: "New York",
              location: "New York City",
              image: "/cities/new-york.webp",
            },
            {
              city: "Tokyo",
              location: "Tokyo, Japan",
              image: "/cities/tokyo.webp",
            },
            {
              city: "London",
              location: "London, England",
              image: "/cities/london.webp",
            },
            {
              city: "Los Angeles",
              location: "Los Angeles, California",
              image: "/cities/los-angeles.webp",
            },
            {
              city: "Paris",
              location: "Paris, France",
              image: "/cities/paris.webp",
            },
          ].map((city) => (
            <button
              key={city.city}
              type="button"
              onClick={() =>
                setPresetSearch({
                  label: `Restaurants in ${city.city}`,
                  food: "Restaurants",
                  location: city.location,
                  id: Date.now(),
                })
              }
              className="group relative h-48 cursor-pointer overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-900 text-left shadow-sm transition hover:-translate-y-1 hover:border-rose-200 hover:shadow-xl active:scale-[0.99]"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-110"
                style={{
                  backgroundImage: `url(${city.image})`,
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />

              <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-rose-600 shadow-sm backdrop-blur">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-2xl font-extrabold tracking-tight text-white drop-shadow">
                  {city.city}
                </p>

                <div className="mt-3 inline-flex rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-neutral-900 shadow-sm backdrop-blur transition group-hover:bg-rose-600 group-hover:text-white">
                  Explore restaurants
                </div>
              </div>
            </button>
          ))}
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
