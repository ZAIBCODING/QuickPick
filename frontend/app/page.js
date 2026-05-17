"use client";

import { useState, useRef } from "react";
import SearchBar from "@/components/SearchBar";
import RestaurantCard from "@/components/RestaurantCard";
import HeroBackground from "@/components/HeroBackground";

export default function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const resultsRef = useRef(null);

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

      const response = await fetch("http://localhost:8000/api/search", {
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

  return (
    <main className="min-h-screen bg-neutral-50">
      <section className="relative min-h-[600px] overflow-hidden">
        <HeroBackground />

        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-8">
          <header className="flex items-center justify-between gap-6">
            <div className="text-4xl font-extrabold tracking-tight text-white drop-shadow">
              Quick<span className="text-rose-400">Pick</span>
            </div>

            <nav className="hidden items-center gap-8 text-sm font-bold text-white drop-shadow lg:flex">
              <a href="#results" className="hover:text-rose-300">
                Restaurants
              </a>
              <a href="#results" className="hover:text-rose-300">
                Top Picks
              </a>
              <a href="#results" className="hover:text-rose-300">
                Near Me
              </a>
            </nav>
          </header>

          <div className="mx-auto mt-8 w-full max-w-4xl">
            <SearchBar onSearch={handleSearch} />
          </div>

          <div className="mt-24 max-w-3xl">
            <p className="mb-4 text-sm font-extrabold uppercase tracking-wide text-rose-300">
              Global Food Finder
            </p>

            <h1 className="max-w-3xl text-5xl font-extrabold leading-tight tracking-tight text-white drop-shadow-lg sm:text-6xl">
              Find food that fits your vibe.
            </h1>

            <p className="mt-5 max-w-2xl text-lg font-semibold text-white/90 drop-shadow">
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
    </main>
  );
}
